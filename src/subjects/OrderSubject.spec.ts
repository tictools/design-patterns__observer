import { beforeEach, describe, expect, it, vi } from "vitest";

import { OrderSubject } from "./OrderSubject.ts";

import type { Observer } from "../observers/Observer.ts";
import type { Order } from "../types/Order.ts";

describe("OrderSubject", () => {
  let subject: OrderSubject;
  let mockObserverA: Observer;
  let mockObserverB: Observer;
  let order: Order;

  beforeEach(() => {
    subject = new OrderSubject();

    mockObserverA = { update: vi.fn() };
    mockObserverB = { update: vi.fn() };

    order = {
      id: "1",
      customerEmail: "test@example.com",
      total: 100,
      status: "CREATED",
    } as Order;
  });

  it("should subscribe an observer and notify it", () => {
    subject.subscribe({ key: "A", observer: mockObserverA });
    subject.notify(order);

    expect(mockObserverA.update).toHaveBeenCalledTimes(1);
    expect(mockObserverA.update).toHaveBeenCalledWith(order);
  });

  it("should notify all subscribed observers", () => {
    subject.subscribe({ key: "A", observer: mockObserverA });
    subject.subscribe({ key: "B", observer: mockObserverB });

    subject.notify(order);

    expect(mockObserverA.update).toHaveBeenCalledWith(order);
    expect(mockObserverB.update).toHaveBeenCalledWith(order);
  });

  it("should not duplicate an observer with the same key", () => {
    subject.subscribe({ key: "A", observer: mockObserverA });
    subject.subscribe({ key: "A", observer: mockObserverB });

    subject.notify(order);

    expect(mockObserverA.update).toHaveBeenCalledTimes(1);
    expect(mockObserverB.update).not.toHaveBeenCalled();
  });

  it("should unsubscribe correctly", () => {
    const unsubscribeA = subject.subscribe({
      key: "A",
      observer: mockObserverA,
    });
    subject.subscribe({ key: "B", observer: mockObserverB });

    unsubscribeA();
    subject.notify(order);

    expect(mockObserverA.update).not.toHaveBeenCalled();
    expect(mockObserverB.update).toHaveBeenCalledTimes(1);
  });
});
