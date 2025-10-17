import { User } from './user.entity';
export declare enum PaymentType {
    CREDIT_CARD = "credit_card",
    DEBIT_CARD = "debit_card",
    PAYPAL = "paypal"
}
export declare class PaymentMethod {
    id: number;
    user: User;
    type: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    holderName: string;
}
