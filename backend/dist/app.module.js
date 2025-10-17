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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const restaurants_module_1 = require("./restaurants/restaurants.module");
const orders_module_1 = require("./orders/orders.module");
const payment_module_1 = require("./payment/payment.module");
const seed_service_1 = require("./database/seeds/seed.service");
const user_entity_1 = require("./entities/user.entity");
const restaurant_entity_1 = require("./entities/restaurant.entity");
const menu_item_entity_1 = require("./entities/menu-item.entity");
const order_entity_1 = require("./entities/order.entity");
const order_item_entity_1 = require("./entities/order-item.entity");
const payment_method_entity_1 = require("./entities/payment-method.entity");
let AppModule = class AppModule {
    constructor(seedService) {
        this.seedService = seedService;
    }
    async onModuleInit() {
        try {
            await this.seedService.seed();
            console.log('Database seeded successfully!');
        }
        catch (error) {
            console.error('Error seeding database:', error);
        }
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: 'database.sqlite',
                entities: [user_entity_1.User, restaurant_entity_1.Restaurant, menu_item_entity_1.MenuItem, order_entity_1.Order, order_item_entity_1.OrderItem, payment_method_entity_1.PaymentMethod],
                synchronize: true,
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User, restaurant_entity_1.Restaurant, menu_item_entity_1.MenuItem, payment_method_entity_1.PaymentMethod]),
            auth_module_1.AuthModule,
            restaurants_module_1.RestaurantsModule,
            orders_module_1.OrdersModule,
            payment_module_1.PaymentModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService, seed_service_1.SeedService],
    }),
    __metadata("design:paramtypes", [seed_service_1.SeedService])
], AppModule);
//# sourceMappingURL=app.module.js.map