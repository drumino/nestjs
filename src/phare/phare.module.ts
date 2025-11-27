import { Module } from '@nestjs/common';
import { PhareService } from './phare.service';
import { PhareRepository } from './phare.repository/phare.repository';
import { PhareController } from './phare.controller';

@Module({
  providers: [PhareService, PhareRepository],
  exports: [PhareService, PhareRepository],
  controllers: [PhareController]
})
export class PhareModule {}
