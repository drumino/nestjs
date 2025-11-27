import { Test, TestingModule } from '@nestjs/testing';
import { VehiculeRepository } from './vehicule.repository';

describe('VehiculeRepository', () => {
  let provider: VehiculeRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VehiculeRepository],
    }).compile();

    provider = module.get<VehiculeRepository>(VehiculeRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
