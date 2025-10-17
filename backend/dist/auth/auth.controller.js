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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const roles_guard_1 = require("../guards/roles.guard");
const roles_decorator_1 = require("../decorators/roles.decorator");
const user_entity_1 = require("../entities/user.entity");
let AuthController = class AuthController {
    constructor(authService) {
        this.authService = authService;
    }
    async login(loginDto) {
        try {
            const user = await this.authService.validateUser(loginDto.username, loginDto.password);
            if (!user) {
                throw new common_1.UnauthorizedException('Invalid credentials');
            }
            return this.authService.login(user);
        }
        catch (error) {
            console.error('Login controller error:', error);
            if (error instanceof common_1.UnauthorizedException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Login failed');
        }
    }
    async register(registerDto) {
        try {
            if (!registerDto.username || !registerDto.password || !registerDto.country) {
                throw new common_1.BadRequestException('Username, password, and country are required');
            }
            if (registerDto.username.length < 3) {
                throw new common_1.BadRequestException('Username must be at least 3 characters long');
            }
            if (registerDto.password.length < 6) {
                throw new common_1.BadRequestException('Password must be at least 6 characters long');
            }
            if (!['india', 'america'].includes(registerDto.country.toLowerCase())) {
                throw new common_1.BadRequestException('Country must be either india or america');
            }
            return await this.authService.register(registerDto);
        }
        catch (error) {
            console.error('Register controller error:', error);
            if (error instanceof common_1.ConflictException) {
                throw error;
            }
            if (error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Registration failed');
        }
    }
    async registerManager(registerDto) {
        try {
            if (!registerDto.username || !registerDto.password || !registerDto.country) {
                throw new common_1.BadRequestException('Username, password, and country are required');
            }
            if (registerDto.username.length < 3) {
                throw new common_1.BadRequestException('Username must be at least 3 characters long');
            }
            if (registerDto.password.length < 6) {
                throw new common_1.BadRequestException('Password must be at least 6 characters long');
            }
            if (!['india', 'america'].includes(registerDto.country.toLowerCase())) {
                throw new common_1.BadRequestException('Country must be either india or america');
            }
            return await this.authService.registerManager(registerDto);
        }
        catch (error) {
            console.error('Register manager controller error:', error);
            if (error instanceof common_1.ConflictException) {
                throw error;
            }
            if (error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Manager registration failed');
        }
    }
    async registerAdmin(registerDto) {
        try {
            if (!registerDto.username || !registerDto.password) {
                throw new common_1.BadRequestException('Username and password are required');
            }
            if (registerDto.username.length < 3) {
                throw new common_1.BadRequestException('Username must be at least 3 characters long');
            }
            if (registerDto.password.length < 6) {
                throw new common_1.BadRequestException('Password must be at least 6 characters long');
            }
            return await this.authService.registerAdmin(registerDto);
        }
        catch (error) {
            console.error('Register admin controller error:', error);
            if (error instanceof common_1.ConflictException) {
                throw error;
            }
            if (error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Admin registration failed');
        }
    }
    getProfile(req) {
        return req.user;
    }
    async checkUsername(username) {
        try {
            if (!username) {
                throw new common_1.BadRequestException('Username is required');
            }
            const isAvailable = await this.authService.isUsernameAvailable(username);
            return { available: isAvailable };
        }
        catch (error) {
            console.error('Check username error:', error);
            throw new common_1.InternalServerErrorException('Could not check username availability');
        }
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Post)('register-manager'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerManager", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    (0, common_1.Post)('register-admin'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "registerAdmin", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('profile'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Get)('check-username/:username'),
    __param(0, (0, common_1.Body)('username')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "checkUsername", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map