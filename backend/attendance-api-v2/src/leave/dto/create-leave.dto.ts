export class CreateLeaveDto {
  employee_id!: string;
  leave_type!: string;
  start_date!: Date;
  end_date!: Date;
  reason!: string;
}