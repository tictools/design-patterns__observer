import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type MockInstance,
} from "vitest";

import { LogisticObserver } from "./LogisticsObserver.ts";

import type { Order } from "../types/Order.ts";

describe("LogisticObserver", () => {
  let consoleSpy: MockInstance;
  let observer: LogisticObserver;

  beforeEach(() => {
    observer = new LogisticObserver();
    consoleSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    consoleSpy.mockRestore();
  });

  it("logs message when order status is SHIPPED", () => {
    const order: Order = {
      id: "1",
      customerEmail: "a@b.com",
      total: 50,
      status: "SHIPPED",
    };

    observer.update(order);

    expect(consoleSpy).toHaveBeenCalledWith(
      "[LOGISTICS] Order marked as shipped:",
      order.id
    );
  });

  it("logs message when order status is CREATED", () => {
    const order: Order = {
      id: "2",
      customerEmail: "b@c.com",
      total: 80,
      status: "CREATED",
    };

    observer.update(order);

    expect(consoleSpy).toHaveBeenCalledWith(
      "[LOGISTICS] Notifying logistics for order:",
      order.id
    );
  });

  it("does nothing for other statuses", () => {
    const order: Order = {
      id: "3",
      customerEmail: "c@d.com",
      total: 100,
      status: "CANCELLED",
    };

    observer.update(order);

    expect(consoleSpy).not.toHaveBeenCalled();
  });
});
