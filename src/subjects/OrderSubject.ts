import type { Observer } from "../observers/Observer.ts";
import type { Order } from "../types/Order.ts";
import type { Subject } from "./Subject.ts";

export class OrderSubject implements Subject<Order> {
  private readonly observers = new Map<string, Observer>();

  subscribe({
    key,
    observer,
  }: {
    key: string;
    observer: Observer;
  }): () => void {
    const currentObserver = this.observers.get(key);

    if (!currentObserver) {
      this.observers.set(key, observer);
      console.log(`→ ${key} subscribed`);
    }

    return () => {
      this.observers.delete(key);
      console.log(`→ ${key} unsubscribed`);
    };
  }

  notify(payload: Order): void {
    for (const observer of this.observers.values()) {
      observer.update(payload);
    }
  }
}
