import { Test, TestingModule } from '@nestjs/testing';
import { GeoEventService } from './geo-event.service';

describe('GeoEventService', () => {
  let service: GeoEventService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GeoEventService],
    }).compile();

    service = module.get<GeoEventService>(GeoEventService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
