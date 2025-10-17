import { Repository } from 'typeorm';
import { PaymentMethod } from '../entities/payment-method.entity';
export declare class PaymentService {
    private paymentMethodRepository;
    constructor(paymentMethodRepository: Repository<PaymentMethod>);
    getUserPaymentMethod(userId: number): Promise<any>;
    updatePaymentMethod(userId: number, updatePaymentDto: any): Promise<any>;
}
