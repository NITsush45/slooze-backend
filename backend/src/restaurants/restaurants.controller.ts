import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { UserRole } from '../entities/user.entity';

@Controller('restaurants')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  findAll() {
    return this.restaurantsService.findAll();
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  findOne(@Param('id') id: string) {
    return this.restaurantsService.findOne(+id);
  }

  @Get(':id/menu')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  getMenu(@Param('id') id: string) {
    return this.restaurantsService.getMenu(+id);
  }
}