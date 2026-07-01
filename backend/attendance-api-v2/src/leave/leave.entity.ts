import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('leaves')
export class Leave {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employee_id!: string;

  @Column()
  leave_type!: string;

  @Column()
  start_date!: Date;

  @Column()
  end_date!: Date;

  @Column({
    nullable: true,
  })
  reason!: string;

  @Column({
    default: 'PENDING',
  })
  status!: string;

  @Column({
    nullable: true,
  })
  approved_by!: string;

  @Column({
    nullable: true,
    type: 'timestamp',
  })
  approved_at!: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  created_at!: Date;
}