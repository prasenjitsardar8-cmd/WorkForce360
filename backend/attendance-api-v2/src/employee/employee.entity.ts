import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('employees')
export class Employee {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employee_code!: string;

  @Column()
  first_name!: string;

  @Column()
  last_name!: string;

  @Column()
  email!: string;
}