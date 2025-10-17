"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../entities/user.entity");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
let AuthService = class AuthService {
    constructor(usersRepository, jwtService) {
        this.usersRepository = usersRepository;
        this.jwtService = jwtService;
    }
    async validateUser(username, password) {
        try {
            const user = await this.usersRepository.findOne({
                where: { username }
            });
            if (user && await bcrypt.compare(password, user.password)) {
                const { password, ...result } = user;
                return result;
            }
            return null;
        }
        catch (error) {
            console.error('Error validating user:', error);
            throw new common_1.InternalServerErrorException('Error during authentication');
        }
    }
    async login(user) {
        const payload = {
            username: user.username,
            sub: user.id,
            role: user.role,
            country: user.country
        };
        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                country: user.country
            }
        };
    }
    async register(registerDto) {
        try {
            const existingUser = await this.usersRepository.findOne({
                where: { username: registerDto.username }
            });
            if (existingUser) {
                throw new common_1.ConflictException('Username already exists');
            }
            const validCountries = Object.values(user_entity_1.Country);
            if (!validCountries.includes(registerDto.country)) {
                throw new common_1.BadRequestException('Invalid country. Must be either india or america');
            }
            const hashedPassword = await bcrypt.hash(registerDto.password, 10);
            const user = this.usersRepository.create({
                username: registerDto.username,
                password: hashedPassword,
                role: user_entity_1.UserRole.MEMBER,
                country: registerDto.country,
            });
            const savedUser = await this.usersRepository.save(user);
            const { password, ...result } = savedUser;
            return {
                message: 'User registered successfully',
                user: result,
            };
        }
        catch (error) {
            console.error('Registration error:', error);
            if (error instanceof common_1.ConflictException || error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Registration failed');
        }
    }
    async registerManager(registerDto) {
        try {
            const existingUser = await this.usersRepository.findOne({
                where: { username: registerDto.username }
            });
            if (existingUser) {
                throw new common_1.ConflictException('Username already exists');
            }
            const validCountries = Object.values(user_entity_1.Country);
            if (!validCountries.includes(registerDto.country)) {
                throw new common_1.BadRequestException('Invalid country. Must be either india or america');
            }
            const hashedPassword = await bcrypt.hash(registerDto.password, 10);
            const user = this.usersRepository.create({
                username: registerDto.username,
                password: hashedPassword,
                role: user_entity_1.UserRole.MANAGER,
                country: registerDto.country,
            });
            const savedUser = await this.usersRepository.save(user);
            const { password, ...result } = savedUser;
            return {
                message: 'Manager registered successfully',
                user: result,
            };
        }
        catch (error) {
            console.error('Manager registration error:', error);
            if (error instanceof common_1.ConflictException || error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Manager registration failed');
        }
    }
    async registerAdmin(registerDto) {
        try {
            const existingUser = await this.usersRepository.findOne({
                where: { username: registerDto.username }
            });
            if (existingUser) {
                throw new common_1.ConflictException('Username already exists');
            }
            const hashedPassword = await bcrypt.hash(registerDto.password, 10);
            const user = this.usersRepository.create({
                username: registerDto.username,
                password: hashedPassword,
                role: user_entity_1.UserRole.ADMIN,
                country: null,
            });
            const savedUser = await this.usersRepository.save(user);
            const { password, ...result } = savedUser;
            return {
                message: 'Admin registered successfully',
                user: result,
            };
        }
        catch (error) {
            console.error('Admin registration error:', error);
            if (error instanceof common_1.ConflictException || error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Admin registration failed');
        }
    }
    async isUsernameAvailable(username) {
        try {
            const user = await this.usersRepository.findOne({
                where: { username }
            });
            return !user;
        }
        catch (error) {
            console.error('Error checking username availability:', error);
            throw new common_1.InternalServerErrorException('Could not check username availability');
        }
    }
    async findById(id) {
        return this.usersRepository.findOne({
            where: { id }
        });
    }
    async findByUsername(username) {
        return this.usersRepository.findOne({
            where: { username }
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map