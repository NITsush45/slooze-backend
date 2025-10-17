import { Order } from './order.entity';
import { PaymentMethod } from './payment-method.entity';
export declare enum UserRole {
    ADMIN = "admin",
    MANAGER = "manager",
    MEMBER = "member"
}
export declare enum Country {
    INDIA = "india",
    AMERICA = "america"
}
export declare class User {
    id: number;
    username: string;
    password: string;
    role: string;
    country: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    orders: Order[];
    paymentMethod: PaymentMethod;
    isAdmin(): boolean;
    isManager(): boolean;
    isMember(): boolean;
    hasAccessToCountry(country: string): boolean;
}
