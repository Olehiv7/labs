export class Order {
  constructor(products = []) {
    this.products = [...products];
  }

  addProduct(product) {
    this.products.push(product);
  }

  get totalAmount() {
    return this.products.reduce((sum, item) => sum + item.price, 0);
  }

  getSummary() {
    const itemsList = this.products.map((item) => item.getInfo()).join("; ");
    return `Товари: ${itemsList || "немає"} | Загальна сума: ${this.totalAmount} грн`;
  }
}