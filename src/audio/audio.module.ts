import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { AudioRepository } from './audio.repository/audio.repository';
import { AudioController } from './audio.controller';

@Module({
  providers: [AudioService, AudioRepository],
  exports: [AudioService, AudioRepository],
  controllers: [AudioController]
})
export class AudioModule {}
