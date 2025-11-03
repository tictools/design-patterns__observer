import type { Observer } from "../observers/Observer.ts";

export interface Subject<T> {
  subscribe: ({
    key,
    observer,
  }: {
    key: string;
    observer: Observer;
  }) => () => void;
  notify: (payload: T) => void;
}
