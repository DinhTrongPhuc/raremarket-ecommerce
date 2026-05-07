import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import {
  PaymentGatewayService,
  type PaymentProvider,
} from "./../../infrastructure/services/PaymentGatewayService";
import { OrderRepository } from "./../../infrastructure/persistence/repositories/OrderRepository";
import { ProductRepository } from "./../../infrastructure/persistence/repositories/ProductRepository";

const orderRepository = new OrderRepository();
const productRepository = new ProductRepository();
const paymentGatewayService = new PaymentGatewayService();

interface PaymentItem {
  productId: string;
  quantity: number;
}

interface PaymentSessionData {
  userId: string;
  shippingAddress: string;
  items: PaymentItem[];
}

const supportedProviders: PaymentProvider[] = ["momo", "zalopay"];

export class PaymentController {
  async createPayment(req: Request, res: Response): Promise<any> {
    try {
      const provider = req.params.provider as PaymentProvider;
      if (!supportedProviders.includes(provider)) {
        return res
          .status(400)
          .json({ message: "Unsupported payment provider" });
      }

      const userId = req.userId;
      const { items, shippingAddress } = req.body as {
        items: PaymentItem[];
        shippingAddress: string;
      };

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "Cart items are required" });
      }

      if (!shippingAddress?.trim()) {
        return res
          .status(400)
          .json({ message: "Shipping address is required" });
      }

      const validatedItems: PaymentItem[] = [];
      let totalPrice = 0;

      for (const item of items) {
        if (!item.productId || !item.quantity || item.quantity <= 0) {
          return res.status(400).json({ message: "Invalid cart item data" });
        }

        const product = await productRepository.findById(item.productId);
        if (!product) {
          return res
            .status(404)
            .json({ message: `Product ${item.productId} not found` });
        }

        if (product.stock < item.quantity) {
          return res
            .status(400)
            .json({ message: `Insufficient stock for ${product.name}` });
        }

        totalPrice += product.price * item.quantity;
        validatedItems.push({
          productId: item.productId,
          quantity: item.quantity,
        });
      }

      const paymentId = uuidv4();
      const redirectUrl =
        process.env[
          provider === "momo" ? "MOMO_RETURN_URL" : "ZALOPAY_RETURN_URL"
        ] || `${process.env.APP_URL || "http://localhost:5173"}/payment-result`;
      const ipnUrl =
        process.env[
          provider === "momo" ? "MOMO_NOTIFY_URL" : "ZALOPAY_NOTIFY_URL"
        ] ||
        `${process.env.APP_URL || "http://localhost:5000"}/api/payments/${provider}/notify`;

      const extraData: PaymentSessionData = {
        userId,
        shippingAddress: shippingAddress.trim(),
        items: validatedItems,
      };

      const createOrderResult = await paymentGatewayService.createOrder(
        provider,
        {
          orderId: paymentId,
          amount: totalPrice,
          description: `RareMarket payment (${provider})`,
          redirectUrl,
          ipnUrl,
          extraData: JSON.stringify(extraData),
        },
      );

      return res.status(200).json({
        paymentUrl: createOrderResult.paymentUrl,
        transactionRef: createOrderResult.transactionRef,
      });
    } catch (error) {
      return res.status(500).json({ message: (error as Error).message });
    }
  }

  async handleNotify(req: Request, res: Response): Promise<any> {
    try {
      const provider = req.params.provider as PaymentProvider;
      if (!supportedProviders.includes(provider)) {
        return res
          .status(400)
          .json({ message: "Unsupported payment provider" });
      }

      const result = await paymentGatewayService.verifyWebhook(provider, {
        rawBody: req.body as Record<string, unknown>,
      });

      if (!result.isValid) {
        return res.status(400).json({
          message: `Invalid ${provider} webhook signature`,
        });
      }

      const extraDataRaw =
        (result.raw as Record<string, unknown>)?.extraData ||
        (req.body as Record<string, unknown>)?.extraData;
      const extraDataString =
        typeof extraDataRaw === "string" ? extraDataRaw : undefined;

      if (!extraDataString) {
        return res
          .status(400)
          .json({ message: "Missing payment session data" });
      }

      const sessionData: PaymentSessionData = JSON.parse(extraDataString);

      if (result.status !== "success") {
        return res.status(200).json({
          message: `Payment status is ${result.status}`,
          status: result.status,
        });
      }

      const createdOrders = [];
      for (const item of sessionData.items) {
        const product = await productRepository.findById(item.productId);
        if (!product) {
          continue;
        }

        if (product.stock < item.quantity) {
          continue;
        }

        await productRepository.update(item.productId, {
          stock: product.stock - item.quantity,
        });

        const order = await orderRepository.create({
          id: uuidv4(),
          userId: sessionData.userId,
          sellerId: product.sellerId,
          productId: item.productId,
          quantity: item.quantity,
          totalPrice: product.price * item.quantity,
          shippingAddress: sessionData.shippingAddress,
          paymentMethod: provider,
          status: "confirmed",
        });

        createdOrders.push(order.id);
      }

      return res.status(200).json({
        message: `${provider} webhook processed`,
        status: result.status,
        orderIds: createdOrders,
      });
    } catch (error) {
      return res.status(500).json({ message: (error as Error).message });
    }
  }
}

export const paymentController = new PaymentController();
