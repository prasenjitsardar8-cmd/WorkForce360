import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('rosters')
export class Roster {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employee_id!: string;

  @Column()
  roster_date!: Date;

  @Column()
  expected_status!: string;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  created_at!: Date;
}