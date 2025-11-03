import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type MockInstance,
} from "vitest";

import { AccountObserver } from "./AccountObserver.ts";

import type { Order } from "../types/Order.ts";

describe("AccountObserver", () => {
  let consoleSpy: MockInstance;
  let observer: AccountObserver;

  beforeEach(() => {
    observer = new AccountObserver();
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
      "[ACCOUNTS] Invoice order:",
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
      "[ACCOUNTS] Registering transaction for order:",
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
