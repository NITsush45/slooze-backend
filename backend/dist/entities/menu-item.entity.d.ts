import { Restaurant } from './restaurant.entity';
export declare class MenuItem {
    id: number;
    name: string;
    price: number;
    description: string;
    category: string;
    restaurant: Restaurant;
}
