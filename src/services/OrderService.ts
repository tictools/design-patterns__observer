import type { Subject } from "../subjects/Subject.ts";
import type { Order } from "../types/Order.ts";

export class OrderService {
  // Simple in-memory storage
  // Respository pattern should be implemented
  private readonly orders: Order[] = [];
  private readonly subject: Subject<Order>;

  constructor(subject: Subject<Order>) {
    this.subject = subject;
  }

  createOrder(order: Order) {
    this.orders.push(order);

    console.log(`\n 🚀 Order creaded`);
    this.subject.notify(order);

    return order;
  }

  shipOrder(orderId: string) {
    const order = this.orders.find((o) => o.id === orderId);
    if (!order) throw new Error("Order not found");

    order.status = "SHIPPED";

    console.log(`\n 🚀 Order shipped`);
    this.subject.notify(order);

    return order;
  }
}
