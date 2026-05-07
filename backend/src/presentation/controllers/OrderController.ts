import { Request, Response } from "express";
import {
  CreateOrderUseCase,
  GetOrderUseCase,
  GetUserOrdersUseCase,
  UpdateOrderUseCase,
} from "./../../application/use_cases/OrderUseCases";
import { OrderRepository } from "./../../infrastructure/persistence/repositories/OrderRepository";
import { ProductRepository } from "./../../infrastructure/persistence/repositories/ProductRepository";
import { CreateOrderDTO, UpdateOrderDTO } from "./";

const orderRepository = new OrderRepository();
const productRepository = new ProductRepository();

export class OrderController {
  async createOrder(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const { productId, quantity, shippingAddress, paymentMethod } = req.body;

      // Get product details
      const product = await productRepository.findById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.stock < quantity) {
        return res.status(400).json({ message: "Insufficient stock" });
      }

      const totalPrice = product.price * quantity;

      const createOrderUseCase = new CreateOrderUseCase(orderRepository);
      const order = await createOrderUseCase.execute({
        productId,
        quantity,
        shippingAddress,
        paymentMethod,
        userId,
        sellerId: product.sellerId,
        totalPrice,
      });

      // Update product stock
      await productRepository.update(productId, {
        stock: product.stock - quantity,
      });

      res.status(201).json({
        message: "Order created successfully",
        order,
      });
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  }

  async getOrder(req: Request, res: Response): Promise<any> {
    try {
      const { id } = req.params;
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!id) {
        return res.status(400).json({ message: "Order ID is required" });
      }

      const getOrderUseCase = new GetOrderUseCase(orderRepository);
      const order = await getOrderUseCase.execute(id);

      // Verify ownership or seller role
      if (order.userId !== userId && order.sellerId !== userId) {
        return res
          .status(403)
          .json({ message: "You can only view your own orders" });
      }

      return res.json({
        message: "Order retrieved successfully",
        order,
      });
    } catch (error) {
      return res.status(404).json({ message: (error as Error).message });
    }
  }

  async getUserOrders(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const { page = 1, limit = 20 } = req.query;

      const getUserOrdersUseCase = new GetUserOrdersUseCase(orderRepository);
      const orders = await getUserOrdersUseCase.execute(userId);

      return res.json({
        message: "Orders retrieved successfully",
        data: orders,
        total: orders.length,
        page,
        limit,
      });
    } catch (error) {
      return res.status(500).json({ message: (error as Error).message });
    }
  }

  async updateOrder(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!id) {
        return res.status(400).json({ message: "Order ID is required" });
      }

      const order = await orderRepository.findById(id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      // Only seller can update order status
      if (order.sellerId !== userId) {
        return res
          .status(403)
          .json({ message: "Only seller can update order" });
      }

      const updateOrderUseCase = new UpdateOrderUseCase(orderRepository);
      const updatedOrder = await updateOrderUseCase.execute({
        id,
        data: req.body,
      });

      return res.json({
        message: "Order updated successfully",
        order: updatedOrder,
      });
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }

  async cancelOrder(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;
      const { id } = req.params;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (!id) {
        return res.status(400).json({ message: "Order ID is required" });
      }

      const order = await orderRepository.findById(id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      if (order.userId !== userId) {
        return res
          .status(403)
          .json({ message: "You can only cancel your own orders" });
      }

      if (["shipped", "delivered", "cancelled"].includes(order.status)) {
        return res.status(400).json({ message: "Cannot cancel this order" });
      }

      const updatedOrder = await orderRepository.update(id, {
        status: "cancelled",
      });

      return res.json({
        message: "Order cancelled successfully",
        order: updatedOrder,
      });
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }
}

export const orderController = new OrderController();
