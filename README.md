# README.md

# Observer Pattern

## Summary

The **Observer Pattern** belongs to the group of behavioral patterns. It allows an object (the _Subject_) to maintain a list of other objects (_Observers_) and automatically notify them when its state changes. This reduces coupling between components and facilitates extensibility: new observers can be added without modifying the subject.

## Intent

- Define a one-to-many dependency between objects.
- Ensure that when the subject changes, all interested observers are notified.

## When to use it

- Notification systems (internal or external)
- Lightweight event-driven or pub/sub architectures
- UIs that need to reflect state changes in multiple components
- Integration with WebSockets or services that propagate events

## Components

- **Subject (or Observable)**: exposes methods to register, remove, and notify observers.
- **Observer**: defines the interface that observers must implement (e.g., `dispatch(event)`).
- **ConcreteSubject / ConcreteObserver**: concrete implementations that encapsulate state and reaction.

## Benefits

- Decoupling between emitter and receivers
- Increased flexibility and extensibility
- Improved testing since observers and the subject can be tested in isolation

## Risks and anti-patterns

- **Memory leaks**: not removing observers when they are no longer needed.
- **Over-notification**: notifying too much data or too often (can affect performance).
- **Implicit order dependency**: if observers depend on each other, notification order matters and creates coupling.

## Simple example in TypeScript

```ts
// Interfaces
export type EventType = "ORDER_CREATED" | "ORDER_SHIPPED" | "ORDER_CANCELLED";

export interface Observer {
  dispatch(event: EventType, payload?: unknown): Promise<void> | void;
}

export interface Subject {
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(event: EventType, payload?: unknown): Promise<void[]>;
}

// Subject implementation
export class OrderSubject implements Subject {
  private observers = new Set<Observer>();

  subscribe(observer: Observer) {
    this.observers.add(observer);
  }

  unsubscribe(observer: Observer) {
    this.observers.delete(observer);
  }

  async notify(event: EventType, payload?: unknown) {
    const promises = Array.from(this.observers).map((observer) =>
      Promise.resolve(observer.dispatch(event, payload))
    );
    return Promise.all(promises);
  }
}

// Example observer
export class LogisticsObserver implements Observer {
  async dispatch(event: EventType, payload?: any) {
    if (event === "ORDER_SHIPPED") {
      // perform logistics action
      console.log("Logistics: prepare shipment for", payload.orderId);
    }
  }
}
```

## Best practices

- Make `dispatch` idempotent or catch errors to prevent a failed observer from blocking the rest.
- Avoid sending too much data in each notification; provide only the identifier and let the observer fetch details if needed.
- Manage the lifecycle of observers: unsubscribe when no longer needed.
- Test subject and observers with isolated tests (mocks / spies).

## Recommended reading

- _Design Patterns_ — Gamma et al. (Observer chapter)
- Articles on pub/sub and scalability implications
