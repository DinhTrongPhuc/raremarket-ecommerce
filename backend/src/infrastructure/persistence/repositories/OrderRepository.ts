import { OrderModel, IOrderDocument } from "../schemas.js";
import { IOrderRepository } from "../../../domain/interfaces/index.js";
import { Order } from "../../../domain/entities/index.js";

export class OrderRepository implements IOrderRepository {
  async create(data: Partial<Order>): Promise<Order> {
    try {
      const order = new OrderModel(data);
      const savedOrder = await order.save();
      return this.mapToEntity(savedOrder);
    } catch (error) {
      throw new Error(`Failed to create order: ${error}`);
    }
  }

  async findById(id: string): Promise<Order | null> {
    try {
      const order = await OrderModel.findById(id);
      return order ? this.mapToEntity(order) : null;
    } catch (error) {
      throw new Error(`Failed to find order: ${error}`);
    }
  }

  async findAll(page: number = 1, limit: number = 20): Promise<Order[]> {
    try {
      const skip = (page - 1) * limit;
      const orders = await OrderModel.find()
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });
      return orders.map((order) => this.mapToEntity(order));
    } catch (error) {
      throw new Error(`Failed to find orders: ${error}`);
    }
  }

  async findByUserId(userId: string): Promise<Order[]> {
    try {
      const orders = await OrderModel.find({ userId }).sort({ createdAt: -1 });
      return orders.map((order) => this.mapToEntity(order));
    } catch (error) {
      throw new Error(`Failed to find orders by user: ${error}`);
    }
  }

  async findBySellerId(sellerId: string): Promise<Order[]> {
    try {
      const orders = await OrderModel.find({ sellerId }).sort({
        createdAt: -1,
      });
      return orders.map((order) => this.mapToEntity(order));
    } catch (error) {
      throw new Error(`Failed to find orders by seller: ${error}`);
    }
  }

  async update(id: string, data: Partial<Order>): Promise<Order | null> {
    try {
      const order = await OrderModel.findByIdAndUpdate(id, data, { new: true });
      return order ? this.mapToEntity(order) : null;
    } catch (error) {
      throw new Error(`Failed to update order: ${error}`);
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await OrderModel.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      throw new Error(`Failed to delete order: ${error}`);
    }
  }

  private mapToEntity(doc: IOrderDocument): Order {
    const order = new Order(
      doc._id.toString(),
      doc.userId.toString(),
      doc.sellerId.toString(),
      doc.productId.toString(),
      doc.quantity,
      doc.totalPrice,
      doc.shippingAddress,
    );
    order.status = doc.status;
    order.paymentMethod = doc.paymentMethod;
    order.trackingNumber = doc.trackingNumber || undefined;
    order.createdAt = doc.createdAt;
    order.updatedAt = doc.updatedAt;
    return order;
  }
}
