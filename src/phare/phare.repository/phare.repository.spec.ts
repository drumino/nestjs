import { Test, TestingModule } from '@nestjs/testing';
import { PhareRepository } from './phare.repository';

describe('PhareRepository', () => {
  let provider: PhareRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PhareRepository],
    }).compile();

    provider = module.get<PhareRepository>(PhareRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
