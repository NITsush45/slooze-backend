import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { UserRole } from '../entities/user.entity';

@Controller('payment')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Get('method')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.MEMBER)
  getPaymentMethod(@Request() req) {
    return this.paymentService.getUserPaymentMethod(req.user.userId);
  }

  @Put('method')
  @Roles(UserRole.ADMIN)
  updatePaymentMethod(@Body() updatePaymentDto: any, @Request() req) {
    return this.paymentService.updatePaymentMethod(req.user.userId, updatePaymentDto);
  }
}