import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { MenuItem } from '../entities/menu-item.entity';
import { User } from '../entities/user.entity';
import { Restaurant } from '../entities/restaurant.entity';
export declare class OrdersService {
    private ordersRepository;
    private orderItemsRepository;
    private menuItemsRepository;
    private usersRepository;
    private restaurantsRepository;
    constructor(ordersRepository: Repository<Order>, orderItemsRepository: Repository<OrderItem>, menuItemsRepository: Repository<MenuItem>, usersRepository: Repository<User>, restaurantsRepository: Repository<Restaurant>);
    create(createOrderDto: any, userId: number): Promise<Order>;
    findAll(user: any): Promise<Order[]>;
    findOne(id: number, user: any): Promise<Order>;
    cancel(id: number, user: any): Promise<Order>;
    updateStatus(id: number, status: string, user: any): Promise<Order>;
    getUserOrders(userId: number): Promise<Order[]>;
    cancelOrder(id: number, user: any): Promise<Order>;
    confirmOrder(id: number, user: any): Promise<Order>;
    completeOrder(id: number, user: any): Promise<Order>;
}
