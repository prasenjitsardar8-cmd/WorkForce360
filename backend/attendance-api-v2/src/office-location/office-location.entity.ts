import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

@Entity('office_locations')
export class OfficeLocation {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  office_name!: string;

  @Column()
  address!: string;

  @Column('decimal')
  latitude!: number;

  @Column('decimal')
  longitude!: number;

  @Column()
  radius_meters!: number;
}