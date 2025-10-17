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
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../entities/user.entity");
const restaurant_entity_1 = require("../../entities/restaurant.entity");
const menu_item_entity_1 = require("../../entities/menu-item.entity");
const payment_method_entity_1 = require("../../entities/payment-method.entity");
let SeedService = class SeedService {
    constructor(usersRepository, restaurantsRepository, menuItemsRepository, paymentMethodsRepository) {
        this.usersRepository = usersRepository;
        this.restaurantsRepository = restaurantsRepository;
        this.menuItemsRepository = menuItemsRepository;
        this.paymentMethodsRepository = paymentMethodsRepository;
    }
    async seed() {
        await this.seedRestaurants();
        await this.seedMenuItems();
        console.log('Database seeding completed!');
    }
    async seedRestaurants() {
        const restaurants = [
            {
                name: 'Spice Palace',
                country: 'india',
                description: 'Authentic Indian cuisine'
            },
            {
                name: 'Mumbai Masala',
                country: 'india',
                description: 'North Indian specialties'
            },
            {
                name: 'Burger Hub',
                country: 'america',
                description: 'American burgers and fries'
            },
            {
                name: 'NY Pizza',
                country: 'america',
                description: 'New York style pizza'
            }
        ];
        for (const restaurantData of restaurants) {
            const existingRestaurant = await this.restaurantsRepository.findOne({ where: { name: restaurantData.name } });
            if (!existingRestaurant) {
                const restaurant = this.restaurantsRepository.create(restaurantData);
                await this.restaurantsRepository.save(restaurant);
                console.log(`Created restaurant: ${restaurantData.name}`);
            }
        }
    }
    async seedMenuItems() {
        const menuItems = [
            { name: 'Butter Chicken', price: 12.99, description: 'Creamy butter chicken', category: 'Main Course', restaurantId: 1 },
            { name: 'Biryani', price: 10.99, description: 'Hyderabadi biryani', category: 'Main Course', restaurantId: 1 },
            { name: 'Tandoori Roti', price: 2.99, description: 'Freshly baked roti', category: 'Bread', restaurantId: 1 },
            { name: 'Palak Paneer', price: 11.99, description: 'Spinach with cottage cheese', category: 'Main Course', restaurantId: 2 },
            { name: 'Dal Makhani', price: 9.99, description: 'Creamy black lentils', category: 'Main Course', restaurantId: 2 },
            { name: 'Classic Burger', price: 8.99, description: 'Beef burger with cheese', category: 'Burgers', restaurantId: 3 },
            { name: 'Cheese Pizza', price: 14.99, description: 'Large cheese pizza', category: 'Pizza', restaurantId: 4 },
            { name: 'French Fries', price: 3.99, description: 'Crispy fries', category: 'Sides', restaurantId: 3 },
        ];
        for (const menuItemData of menuItems) {
            const existingItem = await this.menuItemsRepository.findOne({
                where: {
                    name: menuItemData.name,
                    restaurant: { id: menuItemData.restaurantId }
                }
            });
            if (!existingItem) {
                const menuItem = this.menuItemsRepository.create({
                    name: menuItemData.name,
                    price: menuItemData.price,
                    description: menuItemData.description,
                    category: menuItemData.category,
                    restaurant: { id: menuItemData.restaurantId }
                });
                await this.menuItemsRepository.save(menuItem);
                console.log(`Created menu item: ${menuItemData.name}`);
            }
        }
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(restaurant_entity_1.Restaurant)),
    __param(2, (0, typeorm_1.InjectRepository)(menu_item_entity_1.MenuItem)),
    __param(3, (0, typeorm_1.InjectRepository)(payment_method_entity_1.PaymentMethod)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map