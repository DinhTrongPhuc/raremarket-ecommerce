import { OrderRepository } from "@infrastructure/persistence/repositories/OrderRepository";
import {
  CreateOrderDTO,
  UpdateOrderDTO,
  OrderResponseDTO,
} from "@application/dtos";
import { IUseCase } from "@domain/interfaces";
import { v4 as uuidv4 } from "uuid";

export class CreateOrderUseCase implements IUseCase<
  CreateOrderDTO & { userId: string; sellerId: string; totalPrice: number },
  OrderResponseDTO
> {
  constructor(private orderRepository: OrderRepository) {}

  async execute(
    request: CreateOrderDTO & {
      userId: string;
      sellerId: string;
      totalPrice: number;
    },
  ): Promise<OrderResponseDTO> {
    const order = await this.orderRepository.create({
      id: uuidv4(),
      userId: request.userId,
      sellerId: request.sellerId,
      productId: request.productId,
      quantity: request.quantity,
      totalPrice: request.totalPrice,
      shippingAddress: request.shippingAddress,
      status: "pending",
      paymentMethod: request.paymentMethod,
    });

    return {
      id: order.id,
      userId: order.userId,
      sellerId: order.sellerId,
      productId: order.productId,
      quantity: order.quantity,
      totalPrice: order.totalPrice,
      status: order.status,
      shippingAddress: order.shippingAddress,
      paymentMethod: order.paymentMethod,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
    };
  }
}

export class GetOrderUseCase implements IUseCase<string, OrderResponseDTO> {
  constructor(private orderRepository: OrderRepository) {}

  async execute(orderId: string): Promise<OrderResponseDTO> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) {
      throw new Error("Order not found");
    }

    return {
      id: order.id,
      userId: order.userId,
      sellerId: order.sellerId,
      productId: order.productId,
      quantity: order.quantity,
      totalPrice: order.totalPrice,
      status: order.status,
      shippingAddress: order.shippingAddress,
      paymentMethod: order.paymentMethod,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
    };
  }
}

export class GetUserOrdersUseCase implements IUseCase<string, any> {
  constructor(private orderRepository: OrderRepository) {}

  async execute(userId: string): Promise<any> {
    const orders = await this.orderRepository.findByUserId(userId);
    return orders.map((order) => ({
      id: order.id,
      userId: order.userId,
      sellerId: order.sellerId,
      productId: order.productId,
      quantity: order.quantity,
      totalPrice: order.totalPrice,
      status: order.status,
      shippingAddress: order.shippingAddress,
      paymentMethod: order.paymentMethod,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
    }));
  }
}

export class UpdateOrderUseCase implements IUseCase<
  { id: string; data: UpdateOrderDTO },
  OrderResponseDTO
> {
  constructor(private orderRepository: OrderRepository) {}

  async execute(request: {
    id: string;
    data: UpdateOrderDTO;
  }): Promise<OrderResponseDTO> {
    const order = await this.orderRepository.update(request.id, request.data);
    if (!order) {
      throw new Error("Order not found");
    }

    return {
      id: order.id,
      userId: order.userId,
      sellerId: order.sellerId,
      productId: order.productId,
      quantity: order.quantity,
      totalPrice: order.totalPrice,
      status: order.status,
      shippingAddress: order.shippingAddress,
      paymentMethod: order.paymentMethod,
      trackingNumber: order.trackingNumber,
      createdAt: order.createdAt,
    };
  }
}
