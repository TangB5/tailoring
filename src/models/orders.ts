import {  OrderProps, OrderItemProps,  } from "@/types/type";


// -------------------- Classe Order --------------------
export class Order {
  constructor(private props: OrderProps) {}

  // -------------------- Getters --------------------
  get id() { return this.props.id; }
  get customerId() { return this.props.customerId; }
  get items() { return this.props.items; }
  get totalAmount() { return this.props.totalAmount; }
  get currency() { return this.props.currency; }
  get status() { return this.props.status; }
  get paymentMethod() { return this.props.paymentMethod; }
  get shippingAddress() { return this.props.shippingAddress; }
  get createdAt() { return this.props.createdAt; }
  get updatedAt() { return this.props.updatedAt; }

  // -------------------- Comportements --------------------
  addItem(item: OrderItemProps): void {
    this.props.items.push(item);
  }

  removeItem(productId: number): void {
    this.props.items = this.props.items.filter(i => i.productId !== productId);
  }

  calculateTotal(): number {
    return this.props.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  updateStatus(status: OrderProps["status"]): void {
    this.props.status = status;
  }

  isPaid(): boolean {
    return this.props.status === "paid";
  }

  isShipped(): boolean {
    return this.props.status === "shipped";
  }

  isDelivered(): boolean {
    return this.props.status === "delivered";
  }

  hasProduct(productId: number): boolean {
    return this.props.items.some(i => i.productId === productId);
  }
}
