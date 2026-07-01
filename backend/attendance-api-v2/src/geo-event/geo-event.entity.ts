import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('geo_events')
export class GeoEvent {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  employee_id!: string;

  @Column('decimal')
  latitude!: number;

  @Column('decimal')
  longitude!: number;

  @Column('decimal')
  accuracy!: number;

  @Column()
  device_id!: string;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  captured_at!: Date;
}