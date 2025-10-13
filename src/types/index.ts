// src/types/index.ts
export type OrderStatus = "CREATED" | "SHIPPED" | "CANCELLED";

export interface Order {
  id: string;
  customerEmail: string;
  total: number;
  status: OrderStatus;
}
