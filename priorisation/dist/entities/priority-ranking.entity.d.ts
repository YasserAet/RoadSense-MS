import { RoadSegment } from './road-segment.entity';
export declare class PriorityRanking {
    id: string;
    segmentId: string;
    segment: RoadSegment;
    priorityScore: number;
    rank: number;
    estimatedCost: number;
    accessibilityScore: number;
    computedAt: Date;
}
