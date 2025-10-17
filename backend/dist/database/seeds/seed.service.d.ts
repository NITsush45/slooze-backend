import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
import { Restaurant } from '../../entities/restaurant.entity';
import { MenuItem } from '../../entities/menu-item.entity';
import { PaymentMethod } from '../../entities/payment-method.entity';
export declare class SeedService {
    private usersRepository;
    private restaurantsRepository;
    private menuItemsRepository;
    private paymentMethodsRepository;
    constructor(usersRepository: Repository<User>, restaurantsRepository: Repository<Restaurant>, menuItemsRepository: Repository<MenuItem>, paymentMethodsRepository: Repository<PaymentMethod>);
    seed(): Promise<void>;
    private seedRestaurants;
    private seedMenuItems;
}
