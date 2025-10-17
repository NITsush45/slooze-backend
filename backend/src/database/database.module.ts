import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seeds/seed.service';
import { User } from '../entities/user.entity';
import { Restaurant } from '../entities/restaurant.entity';
import { MenuItem } from '../entities/menu-item.entity';
import { PaymentMethod } from '../entities/payment-method.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Restaurant, MenuItem, PaymentMethod])],
  providers: [SeedService],
})
export class DatabaseModule {}