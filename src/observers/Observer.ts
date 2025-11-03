import type { Order } from "../types/Order.ts";

export interface Observer {
  update: (order: Order) => void;
}
