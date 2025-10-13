# Practical Challenge: Notification System for `Order` with Observer Pattern

## General Description

This challenge starts from an intentionally poorly designed order service (`OrderService`): it integrates notification logic (logistics, accounting, customer email) within the same service, creating high coupling and making testing difficult.

The goal is to refactor this code to apply the **Observer Pattern**, separate responsibilities, and ensure automated tests (Vitest).

## Repository Structure

The repository contains two branches:

- `starter/observer` → contains the initial (badly designed) code.
- `refactor/observer` → contains the refactored version with the Observer Pattern.

The main code is located in the `./src` directory. Please note that no directories should include the word `starter` or `solution`; instead, use semantic names like `services`, `lib`, and `observers`.

### Final structure example:

```
./src
  ├── services/OrderService.ts
  ├── types/index.ts
  ├── lib/observer.ts
  └── observers/
      ├── LogisticsObserver.ts
      ├── AccountsObserver.ts
      └── EmailObserver.ts
/tests
  └── OrderService.spec.ts
```

---

## Challenge Criteria

- Target duration: 2–4 hours
- You will need to achieve:

  - Refactored code applying the Observer Pattern
  - Test suite covering the subject and at least 3 observers
  - Minimal documentation (README + CHALLENGE)

## Technical Requirements

- Node.js project with TypeScript
- Tests with Vitest
- Do not use external libraries for pub/sub (implement your own)

## Points of Attention

- Notifications must be asynchronous (`Promise<void>` allowed)
- The subject must not know the internal logic of the observers
- The subject must be able to subscribe and unsubscribe observers dynamically

---

## Initial Code (badly implemented)

Create `src/services/OrderService.ts` with the following content:

```ts
// src/services/OrderService.ts
import type { Order } from "../types";

export class OrderService {
  // Simple in-memory storage
  private orders: Order[] = [];

  createOrder(order: Order) {
    this.orders.push(order);
    // Notifications: INCORRECT AND COUPLED LOGIC
    // Logistics team
    if (order.status === "CREATED") {
      // simulate external call
      console.log("[LOGISTICS] Notifying logistics for order:", order.id);
    }

    // Accounting
    console.log("[ACCOUNTS] Registering transaction for order:", order.id);

    // Email to customer
    console.log(
      `[EMAIL] Sending email to ${order.customerEmail} for order ${order.id}`
    );

    return order;
  }

  shipOrder(orderId: string) {
    const order = this.orders.find((o) => o.id === orderId);
    if (!order) throw new Error("Order not found");
    order.status = "SHIPPED";

    // Embedded notifications — COUPLING
    console.log("[LOGISTICS] Order marked as shipped:", order.id);
    console.log("[ACCOUNTS] Invoice order:", order.id);
    console.log("[EMAIL] Notify customer of shipment:", order.customerEmail);

    return order;
  }
}
```

Create `src/types/index.ts`:

```ts
// src/types/index.ts
export type OrderStatus = "CREATED" | "SHIPPED" | "CANCELLED";

export interface Order {
  id: string;
  customerEmail: string;
  total: number;
  status: OrderStatus;
}
```

---

## Initial Tests (should fail)

Create `tests/OrderService.spec.ts` with Vitest and expectations that will confirm the bad design (and that the solution should make pass):

```ts
// tests/order.service.spec.ts
import { describe, it, expect, vi } from "vitest";
import { OrderService } from "../src/services/OrderService";

describe("OrderService - starter (badly designed)", () => {
  it("createOrder calls integrated notifications (depends on console.log)", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    const service = new OrderService();
    const order = {
      id: "1",
      customerEmail: "a@b.com",
      total: 10,
      status: "CREATED",
    } as any;

    service.createOrder(order);

    // We expect multiple logs to be called (logistics, accounts, email)
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it("shipOrder integrated logic also logs", () => {
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});
    const service = new OrderService();
    const order = {
      id: "2",
      customerEmail: "c@d.com",
      total: 20,
      status: "CREATED",
    } as any;
    service.createOrder(order);

    service.shipOrder("2");

    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
```

> [!NOTE]
> These tests verify that the current implementation is tightly coupled to `console.log`. After refactoring, you will replace these tests with ones verifying Observer mechanics.

---

## Step-by-step Tasks (refactoring guide)

### Phase 1 — Subject Design

1. Create `src/lib/observer.ts` with `Subject` and `Observer` interfaces.
2. Implement `OrderSubject` with `subscribe`, `unsubscribe`, and `notify` methods.
3. Notifications should be asynchronous (`Promise.all` inside `notify`).

### Phase 2 — Observer Implementations

1. Create 3 observers: `LogisticsObserver`, `AccountsObserver`, and `EmailObserver` in `src/observers/`.
2. Each must implement `dispatch(event, payload)`.
3. Avoid complex logic in `dispatch`: use simulated `console.log` for testing with mocks.

### Phase 3 — Integration with `OrderService`

1. Rewrite `OrderService` to depend on `OrderSubject` instead of direct logs.
2. Call `subject.notify(event, payload)` where notifications previously occurred.
3. Register observers at app startup or via a `registerObservers()` function.

### Phase 4 — Tests and TDD

1. Replace log-based tests with:

   - Tests that subscribe mock observers and verify they receive the correct event.
   - Tests that verify unsubscribeed observers stop receiving notifications.

2. Add error handling tests (ensure one failing observer does not stop others).

---

## Acceptance Criteria

1. `OrderService` no longer contains `console.log` for notifications.
2. At least 3 registerable observers exist.
3. Tests cover:

   - Subscribing and notifying observers.
   - Unsubscribing observers.
   - Error resilience (one observer failing does not stop others).

4. Code is readable, testable, and aligned with the `README.md` best practices.

---

## Optional Extensions

- Add event filters to `subscribe` (observer subscribes only to specific events).
- Add observer priorities (notification order control).
- Simulate async APIs in observers (mocked HTTP calls).
- Persist notifications to a queue for later processing.

---

## Pedagogical Notes for the Mentor

- Guide learners step by step: implement `Subject` before `Observer` classes.
- Encourage TDD (write failing tests first, then refactor).
- Discuss error handling and async implications explicitly.
