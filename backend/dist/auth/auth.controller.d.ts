import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(loginDto: {
        username: string;
        password: string;
    }): Promise<{
        access_token: string;
        user: {
            id: any;
            username: any;
            role: any;
            country: any;
        };
    }>;
    register(registerDto: {
        username: string;
        password: string;
        country: string;
    }): Promise<{
        message: string;
        user: {
            id: number;
            username: string;
            role: string;
            country: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            orders: import("../entities/order.entity").Order[];
            paymentMethod: import("../entities/payment-method.entity").PaymentMethod;
        };
    }>;
    registerManager(registerDto: {
        username: string;
        password: string;
        country: string;
    }): Promise<{
        message: string;
        user: {
            id: number;
            username: string;
            role: string;
            country: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            orders: import("../entities/order.entity").Order[];
            paymentMethod: import("../entities/payment-method.entity").PaymentMethod;
        };
    }>;
    registerAdmin(registerDto: {
        username: string;
        password: string;
    }): Promise<{
        message: string;
        user: {
            id: number;
            username: string;
            role: string;
            country: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            orders: import("../entities/order.entity").Order[];
            paymentMethod: import("../entities/payment-method.entity").PaymentMethod;
        };
    }>;
    getProfile(req: any): any;
    checkUsername(username: string): Promise<{
        available: boolean;
    }>;
}
