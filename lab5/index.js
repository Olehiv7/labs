import { Product } from "./models/Product.js";
import { Customer } from "./models/Customer.js";
import { Order } from "./models/Order.js";

const laptop = new Product("Ноутбук", 32000, "Електроніка");
const mouse = new Product("Бездротова миша", 1200, "Аксесуари");
const keyboard = new Product("Механічна клавіатура", 3500, "Аксесуари");

const customer = new Customer("Олег Іванів");

const order1 = new Order([laptop, mouse]);
const order2 = new Order([keyboard]);

customer.addOrder(order1);
customer.addOrder(order2);

const lines = [
  customer.getInfo(),
  "",
  customer.printOrders()
];

const outputText = lines.join("\n");
console.log(outputText);

const consoleEl = document.getElementById("console-output");
if (consoleEl) {
  consoleEl.textContent = outputText;
}

const listEl = document.getElementById("orders-list");
if (listEl) {
  listEl.innerHTML = "";
  customer.getOrders().forEach((order, idx) => {
    const row = document.createElement("div");
    row.className = "task-row";

    const title = document.createElement("div");
    title.className = "task-title";
    title.innerHTML = `<strong>Замовлення #${idx + 1}</strong><code>${order.products.map((p) => p.name).join(", ")}</code>`;

    const badge = document.createElement("span");
    badge.className = "task-value";
    badge.textContent = `${order.totalAmount} грн`;

    row.appendChild(title);
    row.appendChild(badge);
    listEl.appendChild(row);
  });
}