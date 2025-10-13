import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OrderService } from "../services/OrderService";

describe("OrderService - starter (badly designed)", () => {
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
  });

  it("createOrder calls integrated notifications (depends on console.log)", () => {
    const service = new OrderService();

    const order = {
      id: "1",
      customerEmail: "a@b.com",
      total: 10,
      status: "CREATED",
    } as any;

    service.createOrder(order);

    expect(consoleLogSpy).toHaveBeenCalled();
    consoleLogSpy.mockRestore();
  });

  it("shipOrder integrated logic also logs", () => {
    const service = new OrderService();
    const order = {
      id: "2",
      customerEmail: "c@d.com",
      total: 20,
      status: "CREATED",
    } as any;

    service.createOrder(order);
    service.shipOrder("2");

    expect(consoleLogSpy).toHaveBeenCalled();
    consoleLogSpy.mockRestore();
  });
});
