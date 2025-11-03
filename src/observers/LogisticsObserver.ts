import type { Order } from "../types/Order.ts";
import type { Observer } from "./Observer.ts";

export class LogisticObserver implements Observer {
  update(order: Order) {
    if (order.status === "SHIPPED") {
      console.log("[LOGISTICS] Order marked as shipped:", order.id);
    }

    if (order.status === "CREATED") {
      console.log("[LOGISTICS] Notifying logistics for order:", order.id);
    }
  }
}
