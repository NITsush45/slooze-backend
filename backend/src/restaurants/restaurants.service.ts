import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Restaurant } from '../entities/restaurant.entity';
import { MenuItem } from '../entities/menu-item.entity';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private restaurantsRepository: Repository<Restaurant>,
    @InjectRepository(MenuItem)
    private menuItemsRepository: Repository<MenuItem>,
  ) {}

  findAll(): Promise<Restaurant[]> {
    return this.restaurantsRepository.find({ relations: ['menuItems'] });
  }

  async findOne(id: number): Promise<Restaurant> {
    const restaurant = await this.restaurantsRepository.findOne({ 
      where: { id },
      relations: ['menuItems']
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    return restaurant;
  }

  getMenu(restaurantId: number): Promise<MenuItem[]> {
    return this.menuItemsRepository.find({ 
      where: { restaurant: { id: restaurantId } }
    });
  }
}