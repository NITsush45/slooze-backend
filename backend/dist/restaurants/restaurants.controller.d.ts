import { RestaurantsService } from './restaurants.service';
export declare class RestaurantsController {
    private readonly restaurantsService;
    constructor(restaurantsService: RestaurantsService);
    findAll(): Promise<import("../entities/restaurant.entity").Restaurant[]>;
    findOne(id: string): Promise<import("../entities/restaurant.entity").Restaurant>;
    getMenu(id: string): Promise<import("../entities/menu-item.entity").MenuItem[]>;
}
