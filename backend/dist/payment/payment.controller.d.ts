import { PaymentService } from './payment.service';
export declare class PaymentController {
    private readonly paymentService;
    constructor(paymentService: PaymentService);
    getPaymentMethod(req: any): Promise<any>;
    updatePaymentMethod(updatePaymentDto: any, req: any): Promise<any>;
}
