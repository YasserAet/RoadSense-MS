import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PriorityController } from './priority.controller';
import { PriorityService } from './priority.service';
import { PriorityCalculationService } from './priority-calculation.service';
import { CostEstimationService } from './cost-estimation.service';
import { InterventionPlanService } from './intervention-plan.service';
import { RoadSegment } from '../entities/road-segment.entity';
import { SegmentDefect } from '../entities/segment-defect.entity';
import { PriorityRanking } from '../entities/priority-ranking.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RoadSegment, SegmentDefect, PriorityRanking])],
  controllers: [PriorityController],
  providers: [
    PriorityService,
    PriorityCalculationService,
    CostEstimationService,
    InterventionPlanService,
  ],
})
export class PriorityModule {}
