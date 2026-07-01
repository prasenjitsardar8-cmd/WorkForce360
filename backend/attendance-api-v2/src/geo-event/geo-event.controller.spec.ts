import { Test, TestingModule } from '@nestjs/testing';
import { GeoEventController } from './geo-event.controller';

describe('GeoEventController', () => {
  let controller: GeoEventController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GeoEventController],
    }).compile();

    controller = module.get<GeoEventController>(GeoEventController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
