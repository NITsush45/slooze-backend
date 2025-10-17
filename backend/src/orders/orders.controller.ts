import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request, Patch } from '@nestjs/common'; // Added Patch import
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { UserRole } from '../entities/user.entity';

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  create(@Body() createOrderDto: any, @Request() req) {
    return this.ordersService.create(createOrderDto, req.user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  findAll(@Request() req) {
    return this.ordersService.findAll(req.user);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  findOne(@Param('id') id: string, @Request() req) {
    return this.ordersService.findOne(+id, req.user);
  }

  @Patch(':id/cancel') // Now Patch is available
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  cancelOrder(@Param('id') id: string, @Request() req) {
    return this.ordersService.cancelOrder(+id, req.user);
  }

  @Patch(':id/confirm')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  confirmOrder(@Param('id') id: string, @Request() req) {
    return this.ordersService.confirmOrder(+id, req.user);
  }

  @Patch(':id/complete')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  completeOrder(@Param('id') id: string, @Request() req) {
    return this.ordersService.completeOrder(+id, req.user);
  }

  @Patch(':id/status')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  updateStatus(@Param('id') id: string, @Body() body: { status: string }, @Request() req) {
    return this.ordersService.updateStatus(+id, body.status, req.user);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  cancel(@Param('id') id: string, @Request() req) {
    return this.ordersService.cancel(+id, req.user);
  }
}