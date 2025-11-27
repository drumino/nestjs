import { Test, TestingModule } from '@nestjs/testing';
import { MoteurRepository } from './moteur.repository';

describe('MoteurRepository', () => {
  let provider: MoteurRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MoteurRepository],
    }).compile();

    provider = module.get<MoteurRepository>(MoteurRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
