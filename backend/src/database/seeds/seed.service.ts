import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole, Country } from '../../entities/user.entity';
import { Restaurant } from '../../entities/restaurant.entity';
import { MenuItem } from '../../entities/menu-item.entity';
import { PaymentMethod, PaymentType } from '../../entities/payment-method.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Restaurant)
    private restaurantsRepository: Repository<Restaurant>,
    @InjectRepository(MenuItem)
    private menuItemsRepository: Repository<MenuItem>,
    @InjectRepository(PaymentMethod)
    private paymentMethodsRepository: Repository<PaymentMethod>,
  ) {}

  async seed() {
    await this.seedRestaurants();
    await this.seedMenuItems();
    console.log('Database seeding completed!');
  }

  private async seedRestaurants() {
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

  private async seedMenuItems() {
    const menuItems = [
      // Indian restaurant items
      { name: 'Butter Chicken', price: 12.99, description: 'Creamy butter chicken', category: 'Main Course', restaurantId: 1 },
      { name: 'Biryani', price: 10.99, description: 'Hyderabadi biryani', category: 'Main Course', restaurantId: 1 },
      { name: 'Tandoori Roti', price: 2.99, description: 'Freshly baked roti', category: 'Bread', restaurantId: 1 },
      { name: 'Palak Paneer', price: 11.99, description: 'Spinach with cottage cheese', category: 'Main Course', restaurantId: 2 },
      { name: 'Dal Makhani', price: 9.99, description: 'Creamy black lentils', category: 'Main Course', restaurantId: 2 },
      
      // American restaurant items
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
}