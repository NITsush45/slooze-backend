import { OrdersService } from './orders.service';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(createOrderDto: any, req: any): Promise<import("../entities/order.entity").Order>;
    findAll(req: any): Promise<import("../entities/order.entity").Order[]>;
    findOne(id: string, req: any): Promise<import("../entities/order.entity").Order>;
    cancelOrder(id: string, req: any): Promise<import("../entities/order.entity").Order>;
    confirmOrder(id: string, req: any): Promise<import("../entities/order.entity").Order>;
    completeOrder(id: string, req: any): Promise<import("../entities/order.entity").Order>;
    updateStatus(id: string, body: {
        status: string;
    }, req: any): Promise<import("../entities/order.entity").Order>;
    cancel(id: string, req: any): Promise<import("../entities/order.entity").Order>;
}
