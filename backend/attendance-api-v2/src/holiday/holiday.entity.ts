import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('holidays')
export class Holiday {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  holiday_date!: Date;

  @Column()
  holiday_name!: string;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  created_at!: Date;
}