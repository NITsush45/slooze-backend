import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { MenuItem } from '../entities/menu-item.entity';
import { User, UserRole } from '../entities/user.entity';
import { Restaurant } from '../entities/restaurant.entity';

@Injectable()
export class OrdersService { // Make sure this line says "export class OrdersService"
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepository: Repository<OrderItem>,
    @InjectRepository(MenuItem)
    private menuItemsRepository: Repository<MenuItem>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Restaurant)
    private restaurantsRepository: Repository<Restaurant>,
  ) {}

  async create(createOrderDto: any, userId: number): Promise<Order> {
    const { items, restaurantId } = createOrderDto;

    // Validate restaurant exists
    const restaurant = await this.restaurantsRepository.findOne({
      where: { id: restaurantId },
    });

    if (!restaurant) {
      throw new NotFoundException(
        `Restaurant with ID ${restaurantId} not found`,
      );
    }

    let totalAmount = 0;
    const orderItems: Partial<OrderItem>[] = [];

    // Validate menu items and calculate total
    for (const item of items) {
      const menuItem = await this.menuItemsRepository.findOne({
        where: { id: item.menuItemId },
        relations: ['restaurant'],
      });

      if (!menuItem) {
        throw new NotFoundException(`Menu item ${item.menuItemId} not found`);
      }

      totalAmount += menuItem.price * item.quantity;

      const orderItem: Partial<OrderItem> = {
        menuItem,
        quantity: item.quantity,
        price: menuItem.price,
        name: menuItem.name,
      };

      orderItems.push(orderItem);
    }

    // Create the order with proper relations
    const order = this.ordersRepository.create({
      user: { id: userId },
      restaurant: { id: restaurantId },
      totalAmount,
      status: 'pending',
    });

    const savedOrder = await this.ordersRepository.save(order);

    // Create and save order items
    for (const orderItemData of orderItems) {
      const orderItem = this.orderItemsRepository.create({
        ...orderItemData,
        order: savedOrder,
      });
      await this.orderItemsRepository.save(orderItem);
    }

    // Return the complete order with relations
    return await this.ordersRepository.findOne({
      where: { id: savedOrder.id },
      relations: ['orderItems', 'orderItems.menuItem', 'restaurant', 'user'],
    });
  }

  async findAll(user: any): Promise<Order[]> {
    let query = this.ordersRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect('orderItems.menuItem', 'menuItem')
      .leftJoinAndSelect('order.restaurant', 'restaurant')
      .leftJoinAndSelect('order.user', 'user')
      .orderBy('order.createdAt', 'DESC');

    if (user.role === UserRole.MEMBER) {
      query = query.where('order.user.id = :userId', { userId: user.id });
    } else if (user.role === UserRole.MANAGER) {
      query = query.where('user.country = :country', { country: user.country });
    }

    return query.getMany();
  }

  async findOne(id: number, user: any): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id },
      relations: ['orderItems', 'orderItems.menuItem', 'user', 'restaurant'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (user.role === UserRole.MEMBER && order.user.id !== user.id) {
      throw new ForbiddenException('Access denied');
    }

    if (user.role === UserRole.MANAGER && order.user.country !== user.country) {
      throw new ForbiddenException('Access denied to orders from this country');
    }

    return order;
  }

  async cancel(id: number, user: any): Promise<Order> {
    const order = await this.findOne(id, user);

    if (order.status === 'completed' || order.status === 'cancelled') {
      throw new ConflictException(
        `Cannot cancel order with status: ${order.status}`,
      );
    }

    order.status = 'cancelled';
    return this.ordersRepository.save(order);
  }

  async updateStatus(id: number, status: string, user: any): Promise<Order> {
    const order = await this.findOne(id, user);

    const validStatuses = ['pending', 'preparing', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      throw new ConflictException(`Invalid status: ${status}`);
    }

    order.status = status;
    return this.ordersRepository.save(order);
  }

  async getUserOrders(userId: number): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { user: { id: userId } },
      relations: ['orderItems', 'orderItems.menuItem', 'restaurant'],
      order: { createdAt: 'DESC' },
    });
  }

  async cancelOrder(id: number, user: any): Promise<Order> {
    const order = await this.findOne(id, user);
    
    // Only allow cancelling pending or preparing orders
    if (order.status === 'completed') {
      throw new ConflictException('Cannot cancel a completed order');
    }
    
    if (order.status === 'cancelled') {
      throw new ConflictException('Order is already cancelled');
    }

    order.status = 'cancelled';
    return this.ordersRepository.save(order);
  }

  async confirmOrder(id: number, user: any): Promise<Order> {
    const order = await this.findOne(id, user);
    
    // Only allow confirming pending orders
    if (order.status !== 'pending') {
      throw new ConflictException(`Cannot confirm order with status: ${order.status}`);
    }

    order.status = 'preparing';
    return this.ordersRepository.save(order);
  }

  async completeOrder(id: number, user: any): Promise<Order> {
    const order = await this.findOne(id, user);
    
    // Only allow completing preparing orders
    if (order.status !== 'preparing') {
      throw new ConflictException(`Cannot complete order with status: ${order.status}`);
    }

    order.status = 'completed';
    return this.ordersRepository.save(order);
  }
}