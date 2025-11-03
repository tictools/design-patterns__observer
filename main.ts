import { AccountObserver } from "./src/observers/AccountObserver.ts";
import { EmailObserver } from "./src/observers/EmailObserver.ts";
import { LogisticObserver } from "./src/observers/LogisticsObserver.ts";
import { OrderService } from "./src/services/OrderService.ts";
import { OrderSubject } from "./src/subjects/OrderSubject.ts";
import type { Order } from "./src/types/Order.ts";

console.log(`📝 SUBSCRIBING OBSERVERS`);
const accountObserver = new AccountObserver();
const emailObserver = new EmailObserver();
const logisticObserver = new LogisticObserver();

const orderSubject = new OrderSubject();
const unsubscribeAccount = orderSubject.subscribe({
  key: "accountObserver",
  observer: accountObserver,
});
const unsubscribeEmail = orderSubject.subscribe({
  key: "emailObserver",
  observer: emailObserver,
});
const unsubscribeLogistics = orderSubject.subscribe({
  key: "logisticObserver",
  observer: logisticObserver,
});

const orderService = new OrderService(orderSubject);

const order: Order = {
  id: "order-123",
  customerEmail: "test@mail.com",
  total: 2,
  status: "CREATED",
};

orderService.createOrder(order);

orderService.shipOrder(order.id);

console.log(`\n📝 UNSUBSCRIBING OBSERVERS`);
unsubscribeAccount();
unsubscribeEmail();
unsubscribeLogistics();
