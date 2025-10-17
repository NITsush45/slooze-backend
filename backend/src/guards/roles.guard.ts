import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../entities/user.entity';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get<UserRole[]>('roles', context.getHandler());
    
    if (!requiredRoles) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const { user } = request;

    if (!user) {
      throw new ForbiddenException('Authentication required');
    }

    // Check role hierarchy if needed
    const userRoleLevel = this.getRoleLevel(user.role);
    const requiredRoleLevel = Math.min(...requiredRoles.map(role => this.getRoleLevel(role)));

    const hasAccess = requiredRoles.includes(user.role) || userRoleLevel <= requiredRoleLevel;

    if (!hasAccess) {
      throw new ForbiddenException(
        `Insufficient permissions. Your role: ${user.role}. Required: ${requiredRoles.join(' or ')}`
      );
    }

    return true;
  }

  private getRoleLevel(role: UserRole): number {
    const roleLevels = {
      [UserRole.ADMIN]: 1,
      [UserRole.MANAGER]: 2,
      [UserRole.MEMBER]: 3,
    };
    return roleLevels[role] || 999;
  }
}