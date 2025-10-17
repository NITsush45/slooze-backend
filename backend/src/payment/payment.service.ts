import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentMethod } from '../entities/payment-method.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(PaymentMethod)
    private paymentMethodRepository: Repository<PaymentMethod>,
  ) {}

  async getUserPaymentMethod(userId: number): Promise<any> {
    return this.paymentMethodRepository.findOne({ where: { user: { id: userId } } });
  }

  async updatePaymentMethod(userId: number, updatePaymentDto: any): Promise<any> {
    let paymentMethod = await this.paymentMethodRepository.findOne({ where: { user: { id: userId } } });

    if (paymentMethod) {
      // Update existing
      await this.paymentMethodRepository.update(paymentMethod.id, updatePaymentDto);
      return this.paymentMethodRepository.findOne({ where: { id: paymentMethod.id } });
    } else {
      // Create new
      const newPaymentMethod = this.paymentMethodRepository.create({
        ...updatePaymentDto,
        user: { id: userId }
      });
      return this.paymentMethodRepository.save(newPaymentMethod);
    }
  }
}