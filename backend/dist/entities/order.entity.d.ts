import { User } from './user.entity';
import { Restaurant } from './restaurant.entity';
import { OrderItem } from './order-item.entity';
export declare class Order {
    id: number;
    user: User;
    restaurant: Restaurant;
    totalAmount: number;
    status: string;
    createdAt: Date;
    orderItems: OrderItem[];
}
