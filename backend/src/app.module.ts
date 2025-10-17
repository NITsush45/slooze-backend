import { Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentModule } from './payment/payment.module';
import { SeedService } from './database/seeds/seed.service';
import { User } from './entities/user.entity';
import { Restaurant } from './entities/restaurant.entity';
import { MenuItem } from './entities/menu-item.entity';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { PaymentMethod } from './entities/payment-method.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [User, Restaurant, MenuItem, Order, OrderItem, PaymentMethod],
      synchronize: true,
    }),
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Database configuration
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const isProduction = configService.get('NODE_ENV') === 'production';
        
        // Use PostgreSQL in production, SQLite in development
        if (isProduction) {
          // PostgreSQL configuration for production (Render)
          return {
            type: 'postgres',
            url: configService.get('DATABASE_URL'),
            entities: [User, Restaurant, MenuItem, Order, OrderItem, PaymentMethod],
            synchronize: true, // Set to false in production with migrations for better safety
            ssl: {
              rejectUnauthorized: false, // Required for Render PostgreSQL
            },
            logging: false,
          };
        } else {
          // SQLite configuration for development
          return {
            type: 'sqlite',
            database: 'database.sqlite',
            entities: [User, Restaurant, MenuItem, Order, OrderItem, PaymentMethod],
            synchronize: true,
            logging: true,
          };
        }
      },
      inject: [ConfigService],
    }),

    TypeOrmModule.forFeature([User, Restaurant, MenuItem, PaymentMethod]),
    AuthModule,
    RestaurantsModule,
    OrdersModule,
    PaymentModule,
  ],
  controllers: [AppController],
  providers: [AppService, SeedService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly seedService: SeedService) {}

  async onModuleInit() {
    // Only seed in development or if explicitly enabled
    if (process.env.NODE_ENV !== 'production' || process.env.ENABLE_SEEDING === 'true') {
      try {
        await this.seedService.seed();
        console.log('Database seeded successfully!');
      } catch (error) {
        console.error('Error seeding database:', error);
      }
    }
  }
}