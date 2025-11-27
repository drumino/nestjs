import { Test, TestingModule } from '@nestjs/testing';
import { AudioRepository } from './audio.repository';

describe('AudioRepository', () => {
  let provider: AudioRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AudioRepository],
    }).compile();

    provider = module.get<AudioRepository>(AudioRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
