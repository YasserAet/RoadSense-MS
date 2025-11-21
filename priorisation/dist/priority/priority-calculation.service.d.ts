import { ConfigService } from '@nestjs/config';
import { RoadSegment } from '../entities/road-segment.entity';
import { SegmentDefect } from '../entities/segment-defect.entity';
import { CostEstimationService } from './cost-estimation.service';
export declare class PriorityCalculationService {
    private configService;
    private costEstimationService;
    private severityWeight;
    private trafficWeight;
    private densityWeight;
    private costEfficiencyWeight;
    private accessibilityPenalty;
    constructor(configService: ConfigService, costEstimationService: CostEstimationService);
    calculatePriorityScore(segment: RoadSegment, defects: SegmentDefect): number;
    calculateEstimatedCost(segment: RoadSegment, defects: SegmentDefect): number;
}
