import { Repository } from 'typeorm';
import { Restaurant } from '../entities/restaurant.entity';
import { MenuItem } from '../entities/menu-item.entity';
export declare class RestaurantsService {
    private restaurantsRepository;
    private menuItemsRepository;
    constructor(restaurantsRepository: Repository<Restaurant>, menuItemsRepository: Repository<MenuItem>);
    findAll(): Promise<Restaurant[]>;
    findOne(id: number): Promise<Restaurant>;
    getMenu(restaurantId: number): Promise<MenuItem[]>;
}
