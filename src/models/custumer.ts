import { CustomerProps, OrderProps, NotificationProps } from "@/types/type";

export class Customer {
  constructor(private props: CustomerProps) {}

  // -------------------- Getters --------------------
  get id() { return this.props.id; }
  get firstName() { return this.props.firstName; }
  get lastName() { return this.props.lastName; }
  get email() { return this.props.email; }
  get phone() { return this.props.phone; }
  get address() { return this.props.address; }
  get createdAt() { return this.props.createdAt; }
  get updatedAt() { return this.props.updatedAt; }
  get orders() { return this.props.orders ?? []; }
  get notifications() { return this.props.notifications ?? []; }

  // -------------------- Comportements --------------------
  addOrder(order: OrderProps): void {
    if (!this.props.orders) this.props.orders = [];
    this.props.orders.push(order);
  }

  addNotification(notification: NotificationProps): void {
    if (!this.props.notifications) this.props.notifications = [];
    this.props.notifications.push(notification);
  }

  getFullName(): string {
    return `${this.props.firstName} ${this.props.lastName}`;
  }

  getUnreadNotifications(): NotificationProps[] {
    return this.notifications.filter(n => !n.read);
  }

  markNotificationAsRead(notificationId: number): void {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) notification.read = true;
  }
}

