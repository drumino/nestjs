import { Test, TestingModule } from '@nestjs/testing';
import { GenerateurRepository } from './generateur.repository';

describe('GenerateurRepository', () => {
  let provider: GenerateurRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GenerateurRepository],
    }).compile();

    provider = module.get<GenerateurRepository>(GenerateurRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
