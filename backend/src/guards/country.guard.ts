import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class CountryGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    
    // Admin has access to all countries
    if (user.role === 'admin') {
      return true;
    }

    // For restaurant queries, filter by country
    if (request.route.path === '/restaurants') {
      // This will be handled in the service layer
      return true;
    }

    return true;
  }
}