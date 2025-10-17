import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { User } from './user.entity';

export enum PaymentType {
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  PAYPAL = 'paypal'
}

@Entity()
export class PaymentMethod {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => User, user => user.paymentMethod)
  user!: User;

  @Column('text') // Changed from enum to text
  type!: string;

  @Column()
  cardNumber!: string;

  @Column()
  expiryDate!: string;

  @Column()
  cvv!: string;

  @Column()
  holderName!: string;
}