import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { MenuItem } from './menu-item.entity';

@Entity()
export class Restaurant {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column('text') // Changed from enum to text
  country!: string;

  @Column()
  description!: string;

  @OneToMany(() => MenuItem, menuItem => menuItem.restaurant)
  menuItems!: MenuItem[];
}