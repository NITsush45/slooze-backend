"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("../entities/order.entity");
const order_item_entity_1 = require("../entities/order-item.entity");
const menu_item_entity_1 = require("../entities/menu-item.entity");
const user_entity_1 = require("../entities/user.entity");
const restaurant_entity_1 = require("../entities/restaurant.entity");
let OrdersService = class OrdersService {
    constructor(ordersRepository, orderItemsRepository, menuItemsRepository, usersRepository, restaurantsRepository) {
        this.ordersRepository = ordersRepository;
        this.orderItemsRepository = orderItemsRepository;
        this.menuItemsRepository = menuItemsRepository;
        this.usersRepository = usersRepository;
        this.restaurantsRepository = restaurantsRepository;
    }
    async create(createOrderDto, userId) {
        const { items, restaurantId } = createOrderDto;
        const restaurant = await this.restaurantsRepository.findOne({
            where: { id: restaurantId },
        });
        if (!restaurant) {
            throw new common_1.NotFoundException(`Restaurant with ID ${restaurantId} not found`);
        }
        let totalAmount = 0;
        const orderItems = [];
        for (const item of items) {
            const menuItem = await this.menuItemsRepository.findOne({
                where: { id: item.menuItemId },
                relations: ['restaurant'],
            });
            if (!menuItem) {
                throw new common_1.NotFoundException(`Menu item ${item.menuItemId} not found`);
            }
            totalAmount += menuItem.price * item.quantity;
            const orderItem = {
                menuItem,
                quantity: item.quantity,
                price: menuItem.price,
                name: menuItem.name,
            };
            orderItems.push(orderItem);
        }
        const order = this.ordersRepository.create({
            user: { id: userId },
            restaurant: { id: restaurantId },
            totalAmount,
            status: 'pending',
        });
        const savedOrder = await this.ordersRepository.save(order);
        for (const orderItemData of orderItems) {
            const orderItem = this.orderItemsRepository.create({
                ...orderItemData,
                order: savedOrder,
            });
            await this.orderItemsRepository.save(orderItem);
        }
        return await this.ordersRepository.findOne({
            where: { id: savedOrder.id },
            relations: ['orderItems', 'orderItems.menuItem', 'restaurant', 'user'],
        });
    }
    async findAll(user) {
        let query = this.ordersRepository
            .createQueryBuilder('order')
            .leftJoinAndSelect('order.orderItems', 'orderItems')
            .leftJoinAndSelect('orderItems.menuItem', 'menuItem')
            .leftJoinAndSelect('order.restaurant', 'restaurant')
            .leftJoinAndSelect('order.user', 'user')
            .orderBy('order.createdAt', 'DESC');
        if (user.role === user_entity_1.UserRole.MEMBER) {
            query = query.where('order.user.id = :userId', { userId: user.id });
        }
        else if (user.role === user_entity_1.UserRole.MANAGER) {
            query = query.where('user.country = :country', { country: user.country });
        }
        return query.getMany();
    }
    async findOne(id, user) {
        const order = await this.ordersRepository.findOne({
            where: { id },
            relations: ['orderItems', 'orderItems.menuItem', 'user', 'restaurant'],
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (user.role === user_entity_1.UserRole.MEMBER && order.user.id !== user.id) {
            throw new common_1.ForbiddenException('Access denied');
        }
        if (user.role === user_entity_1.UserRole.MANAGER && order.user.country !== user.country) {
            throw new common_1.ForbiddenException('Access denied to orders from this country');
        }
        return order;
    }
    async cancel(id, user) {
        const order = await this.findOne(id, user);
        if (order.status === 'completed' || order.status === 'cancelled') {
            throw new common_1.ConflictException(`Cannot cancel order with status: ${order.status}`);
        }
        order.status = 'cancelled';
        return this.ordersRepository.save(order);
    }
    async updateStatus(id, status, user) {
        const order = await this.findOne(id, user);
        const validStatuses = ['pending', 'preparing', 'completed', 'cancelled'];
        if (!validStatuses.includes(status)) {
            throw new common_1.ConflictException(`Invalid status: ${status}`);
        }
        order.status = status;
        return this.ordersRepository.save(order);
    }
    async getUserOrders(userId) {
        return this.ordersRepository.find({
            where: { user: { id: userId } },
            relations: ['orderItems', 'orderItems.menuItem', 'restaurant'],
            order: { createdAt: 'DESC' },
        });
    }
    async cancelOrder(id, user) {
        const order = await this.findOne(id, user);
        if (order.status === 'completed') {
            throw new common_1.ConflictException('Cannot cancel a completed order');
        }
        if (order.status === 'cancelled') {
            throw new common_1.ConflictException('Order is already cancelled');
        }
        order.status = 'cancelled';
        return this.ordersRepository.save(order);
    }
    async confirmOrder(id, user) {
        const order = await this.findOne(id, user);
        if (order.status !== 'pending') {
            throw new common_1.ConflictException(`Cannot confirm order with status: ${order.status}`);
        }
        order.status = 'preparing';
        return this.ordersRepository.save(order);
    }
    async completeOrder(id, user) {
        const order = await this.findOne(id, user);
        if (order.status !== 'preparing') {
            throw new common_1.ConflictException(`Cannot complete order with status: ${order.status}`);
        }
        order.status = 'completed';
        return this.ordersRepository.save(order);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItem)),
    __param(2, (0, typeorm_1.InjectRepository)(menu_item_entity_1.MenuItem)),
    __param(3, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(4, (0, typeorm_1.InjectRepository)(restaurant_entity_1.Restaurant)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrdersService);
//# sourceMappingURL=orders.service.js.map