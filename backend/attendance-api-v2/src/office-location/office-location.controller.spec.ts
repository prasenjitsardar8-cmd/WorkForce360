import { Test, TestingModule } from '@nestjs/testing';
import { OfficeLocationController } from './office-location.controller';

describe('OfficeLocationController', () => {
  let controller: OfficeLocationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OfficeLocationController],
    }).compile();

    controller = module.get<OfficeLocationController>(OfficeLocationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
