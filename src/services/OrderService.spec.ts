// src/services/OrderService.spec.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OrderService } from "../services/OrderService.ts";
import type { Subject } from "../subjects/Subject.ts";
import type { Order } from "../types/Order.ts";

describe("OrderService - decoupled version", () => {
  let mockSubject: Subject<Order>;
  let notifySpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    notifySpy = vi.fn();

    mockSubject = {
      subscribe: vi.fn(),
      notify: notifySpy as unknown as (payload: Order) => void,
    } as Subject<Order>;
  });

  it("createOrder notifies observers with created order", () => {
    const service = new OrderService(mockSubject);

    const order = {
      id: "1",
      customerEmail: "a@b.com",
      total: 10,
      status: "CREATED",
    } as Order;

    service.createOrder(order);

    expect(notifySpy).toHaveBeenCalledTimes(1);
    expect(notifySpy).toHaveBeenCalledWith(order);
  });

  it("shipOrder updates order and notifies observers", () => {
    const service = new OrderService(mockSubject);
    const order = {
      id: "2",
      customerEmail: "c@d.com",
      total: 20,
      status: "CREATED",
    } as Order;

    service.createOrder(order);
    service.shipOrder("2");

    expect(notifySpy).toHaveBeenCalledTimes(2);
    expect(notifySpy).toHaveBeenLastCalledWith({
      ...order,
      status: "SHIPPED",
    });
  });

  it("shipOrder throws if order not found", () => {
    const service = new OrderService(mockSubject);

    expect(() => service.shipOrder("999")).toThrow("Order not found");
    expect(notifySpy).not.toHaveBeenCalled();
  });
});
