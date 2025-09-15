// Détails d’un produit
export interface ProductProps {
  id: number;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  currency: string; // XAF, EUR, ...
  imageUrl: string;
  category: string[];
  tags?: string[];
  stock: number;
  sku: string; // identifiant unique produit
  slug: string; // pour les URL SEO
  brand?: string;
  origin: string; 
  rating?: number;
  likes?: number;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  weight?: number;
  dimensions?: { width: number; height: number; depth: number };
  createdAt: Date;
  updatedAt?: Date;
  status: "draft" | "published" | "archived";
  gender?: "men" | "women" | "unisex";
}

// Détails d’un produit dans une commande
export interface OrderItemProps {
  productId: number;
  quantity: number;
  price: number; // prix au moment de l’achat
  color : string;
}

// Détails d’une commande
export interface OrderProps {
  id: number;
  customerId: number;
  items: OrderItemProps[];
  totalAmount: number;
  currency: string;
  status: "pending" | "paid" | "shipped" | "delivered" | "cancelled";
  paymentMethod: "cash_on_delivery" | "mobile_money" | "card" | "orange_money";
  shippingAddress: CustomerProps["address"];
  createdAt: Date;
  updatedAt?: Date;
}

// Détails d’un client
export interface CustomerProps {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address: {
    street: string;
    city: string;
    region: string; 
    country: string;
    postalCode?: string;
  };
  createdAt: Date;
  updatedAt?: Date;
  orders?: OrderProps[];
  notifications?: NotificationProps[]; // ajout des notifications
}

// Détails d’une vente
export interface SaleProps {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  revenue: number;
  createdAt: Date;
}

// Notification pour un client
export interface NotificationProps {
  id: number;
  customerId: number;
  message: string;
  createdAt: Date;
  read: boolean;
}
