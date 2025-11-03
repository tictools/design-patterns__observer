import type { Order } from "../types/Order.ts";
import type { Observer } from "./Observer.ts";

export class AccountObserver implements Observer {
  update(order: Order) {
    if (order.status === "SHIPPED") {
      console.log("[ACCOUNTS] Invoice order:", order.id);
    }

    if (order.status === "CREATED") {
      console.log("[ACCOUNTS] Registering transaction for order:", order.id);
    }
  }
}
