import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('attendance_records')
export class AttendanceRecord {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employee_id!: string;

  @Column()
  attendance_date!: Date;

  @Column()
  status!: string;

  @Column()
  office_minutes!: number;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  @Column({
  nullable: true,
})
compliance_status!: string;

  created_at!: Date;
}