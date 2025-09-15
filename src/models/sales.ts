import { SaleProps } from "@/types/type";

export class Sale {
    
  constructor(private props: SaleProps) {}

  // -------------------- Getters --------------------
  get id() { return this.props.id; }
  get orderId() { return this.props.orderId; }
  get productId() { return this.props.productId; }
  get quantity() { return this.props.quantity; }
  get revenue() { return this.props.revenue; }
  get createdAt() { return this.props.createdAt; }

  // -------------------- Comportements --------------------

  updateQuantity(qty: number): void {
    if (qty < 0) throw new Error("La quantité ne peut pas être négative");
    this.props.quantity = qty;
    this.updateRevenue();
  }

  updateRevenue(pricePerUnit?: number): void {
    if (pricePerUnit !== undefined) {
      this.props.revenue = this.props.quantity * pricePerUnit;
    }
  }

  addQuantity(qty: number, pricePerUnit?: number): void {
    if (qty <= 0) return;
    this.props.quantity += qty;
    this.updateRevenue(pricePerUnit);
  }

  isValid(): boolean {
    return this.props.quantity > 0 && this.props.revenue > 0;
  }
}
