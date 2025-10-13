// src/services/OrderService.ts

import { Order } from "../types";

export class OrderService {
  // Simple in-memory storage
  // Respository pattern should be implemented
  private orders: Order[] = [];

  createOrder(order: Order) {
    this.orders.push(order);

    // Notifications: INCORRECT AND COUPLED LOGIC

    // Logistics team
    if (order.status === "CREATED") {
      // simulate external call
      console.log("[LOGISTICS] Notifying logistics for order:", order.id);
    }

    // Accounting
    console.log("[ACCOUNTS] Registering transaction for order:", order.id);

    // Email to customer
    console.log(
      `[EMAIL] Sending email to ${order.customerEmail} for order ${order.id}`
    );

    return order;
  }

  shipOrder(orderId: string) {
    const order = this.orders.find((o) => o.id === orderId);
    if (!order) throw new Error("Order not found");
    order.status = "SHIPPED";

    // Embedded notifications — COUPLING
    console.log("[LOGISTICS] Order marked as shipped:", order.id);
    console.log("[ACCOUNTS] Invoice order:", order.id);
    console.log("[EMAIL] Notify customer of shipment:", order.customerEmail);

    return order;
  }
}
