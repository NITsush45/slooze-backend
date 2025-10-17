import { AppService } from './app.service';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
export declare class AppController {
    private readonly appService;
    private usersRepository;
    constructor(appService: AppService, usersRepository: Repository<User>);
    getProfile(req: any): any;
    getAllUsers(): Promise<{
        users: User[];
    }>;
}
