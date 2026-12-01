import { User } from "./User.js";

export class Customer extends User {
  constructor(name, orders = []) {
    super(name);
    this.orders = [...orders];
  }

  addOrder(order) {
    this.orders.push(order);
  }

  getOrders() {
    return this.orders;
  }

  printOrders() {
    if (this.orders.length === 0) {
      return `${this.name} ще не має замовлень.`;
    }
    return this.orders
      .map((order, index) => `Замовлення #${index + 1}: ${order.getSummary()}`)
      .join("\n");
  }
}