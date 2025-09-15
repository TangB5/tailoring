import { ProductProps } from "@/types/type";

export class Product {
  constructor(private props: ProductProps) {}

  // -------------------- Getters basiques --------------------
  get id() { return this.props.id; }
  get title() { return this.props.title; }
  get description() { return this.props.description; }
  get price() { return this.props.price; }
  get oldPrice() { return this.props.oldPrice; }
  get currency() { return this.props.currency; }
  get imageUrl() { return this.props.imageUrl; }
  get category() { return this.props.category; }
  get tags() { return this.props.tags ?? []; }
  get stock() { return this.props.stock; }
  get sku() { return this.props.sku; }
  get slug() { return this.props.slug; }
  get brand() { return this.props.brand; }
  get origin() { return this.props.origin; }
  get rating() { return this.props.rating ?? 0; }
  get likes() { return this.props.likes ?? 0; }
  get isNewArrival() { return this.props.isNewArrival ?? false; }
  get isBestSeller() { return this.props.isBestSeller ?? false; }
  get weight() { return this.props.weight; }
  get dimensions() { return this.props.dimensions; }
  get createdAt() { return this.props.createdAt; }
  get updatedAt() { return this.props.updatedAt; }
  get status() { return this.props.status; }

  // -------------------- Calculs / Logique --------------------
  get discountPercentage(): number {
    if (!this.props.oldPrice || this.props.oldPrice <= this.props.price) return 0;
    return Math.round(((this.props.oldPrice - this.props.price) / this.props.oldPrice) * 100);
  }

  get isInStock(): boolean {
    return this.props.stock > 0;
  }

  like(): void {
    if (this.props.likes === undefined) this.props.likes = 0;
    this.props.likes++;
  }

  dislike(): void {
    if (!this.props.likes || this.props.likes <= 0) return;
    this.props.likes--;
  }

  formatPrice(locale: string = "fr-FR", currency?: string): string {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currency ?? this.props.currency,
    }).format(this.props.price);
  }

  get shortDescription(): string {
    return this.props.description.length > 100
      ? this.props.description.slice(0, 100) + "..."
      : this.props.description;
  }

  hasTag(tag: string): boolean {
    return this.tags.includes(tag);
  }

  addTag(tag: string): void {
    if (!this.props.tags) this.props.tags = [];
    if (!this.props.tags.includes(tag)) this.props.tags.push(tag);
  }

  removeTag(tag: string): void {
    if (!this.props.tags) return;
    this.props.tags = this.props.tags.filter(t => t !== tag);
  }
}




// export enum ProductCategory {
//   NDOP = 'ndop',
//   TRADITIONAL = 'traditional',
//   MODERN = 'modern',
//   ACCESSORIES = 'accessories',
//   SETS = 'sets'


// export enum ProductGender {
//   MEN = 'men',
//   WOMEN = 'women',
//   UNISEX = 'unisex'
// }

