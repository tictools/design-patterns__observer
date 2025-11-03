import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type MockInstance,
} from "vitest";

import { EmailObserver } from "./EmailObserver.ts";

import type { Order } from "../types/Order.ts";

describe("EmailObserver", () => {
  let consoleSpy: MockInstance;
  let observer: EmailObserver;

  beforeEach(() => {
    observer = new EmailObserver();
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
      "[EMAIL] Notify customer of shipment:",
      order.customerEmail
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
      "[EMAIL] Sending email to b@c.com for order 2"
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
