import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private usersRepository;
    private jwtService;
    constructor(usersRepository: Repository<User>, jwtService: JwtService);
    validateUser(username: string, password: string): Promise<any>;
    login(user: any): Promise<{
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
    isUsernameAvailable(username: string): Promise<boolean>;
    findById(id: number): Promise<User | null>;
    findByUsername(username: string): Promise<User | null>;
}
