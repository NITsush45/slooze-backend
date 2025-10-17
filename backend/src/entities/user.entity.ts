import { Entity, PrimaryGeneratedColumn, Column, OneToMany, OneToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Order } from './order.entity';
import { PaymentMethod } from './payment-method.entity';

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  MEMBER = 'member'
}

export enum Country {
  INDIA = 'india',
  AMERICA = 'america'
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  username!: string;

  @Column()
  password!: string;

  // Use simple string type for SQLite compatibility
  @Column('text', { default: UserRole.MEMBER })
  role!: string;

  // Use simple string type for SQLite compatibility
  @Column('text', { nullable: true })
  country!: string | null;

  @Column({ default: true })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => Order, order => order.user)
  orders!: Order[];

  @OneToOne(() => PaymentMethod, paymentMethod => paymentMethod.user, { 
    cascade: true,
    eager: false
  })
  @JoinColumn()
  paymentMethod!: PaymentMethod;

  // Helper methods with type assertions
  isAdmin(): boolean {
    return this.role === UserRole.ADMIN;
  }

  isManager(): boolean {
    return this.role === UserRole.MANAGER;
  }

  isMember(): boolean {
    return this.role === UserRole.MEMBER;
  }

  hasAccessToCountry(country: string): boolean {
    if (this.isAdmin()) return true;
    if (this.isManager()) return this.country === country;
    return true;
  }
}