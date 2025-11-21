import { ConfigService } from '@nestjs/config';
import { RoadSegment } from '../entities/road-segment.entity';
import { SegmentDefect } from '../entities/segment-defect.entity';
export declare class CostEstimationService {
    private configService;
    private costPerCrack;
    private costPerPothole;
    private costPerOther;
    constructor(configService: ConfigService);
    estimateCost(segment: RoadSegment, defects: SegmentDefect): number;
    private getSeverityMultiplier;
}
