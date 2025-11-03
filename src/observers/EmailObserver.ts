import type { Order } from "../types/Order.ts";
import type { Observer } from "./Observer.ts";

export class EmailObserver implements Observer {
  update(order: Order) {
    if (order.status === "SHIPPED") {
      console.log("[EMAIL] Notify customer of shipment:", order.customerEmail);
    }

    if (order.status === "CREATED") {
      console.log(
        `[EMAIL] Sending email to ${order.customerEmail} for order ${order.id}`
      );
    }
  }
}
