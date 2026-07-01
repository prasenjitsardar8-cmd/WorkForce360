import { Test, TestingModule } from '@nestjs/testing';
import { AttendanceEngineService } from './attendance-engine.service';

describe('AttendanceEngineService', () => {
  let service: AttendanceEngineService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AttendanceEngineService],
    }).compile();

    service = module.get<AttendanceEngineService>(AttendanceEngineService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
