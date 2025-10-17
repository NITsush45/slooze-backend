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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesGuard = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const user_entity_1 = require("../entities/user.entity");
let RolesGuard = class RolesGuard {
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const requiredRoles = this.reflector.get('roles', context.getHandler());
        if (!requiredRoles) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const { user } = request;
        if (!user) {
            throw new common_1.ForbiddenException('Authentication required');
        }
        const userRoleLevel = this.getRoleLevel(user.role);
        const requiredRoleLevel = Math.min(...requiredRoles.map(role => this.getRoleLevel(role)));
        const hasAccess = requiredRoles.includes(user.role) || userRoleLevel <= requiredRoleLevel;
        if (!hasAccess) {
            throw new common_1.ForbiddenException(`Insufficient permissions. Your role: ${user.role}. Required: ${requiredRoles.join(' or ')}`);
        }
        return true;
    }
    getRoleLevel(role) {
        const roleLevels = {
            [user_entity_1.UserRole.ADMIN]: 1,
            [user_entity_1.UserRole.MANAGER]: 2,
            [user_entity_1.UserRole.MEMBER]: 3,
        };
        return roleLevels[role] || 999;
    }
};
exports.RolesGuard = RolesGuard;
exports.RolesGuard = RolesGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [core_1.Reflector])
], RolesGuard);
//# sourceMappingURL=roles.guard.js.map