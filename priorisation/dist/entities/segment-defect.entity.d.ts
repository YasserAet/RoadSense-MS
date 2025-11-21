import { RoadSegment } from './road-segment.entity';
export declare class SegmentDefect {
    id: string;
    segmentId: string;
    segment: RoadSegment;
    totalDefects: number;
    criticalCount: number;
    highCount: number;
    mediumCount: number;
    lowCount: number;
    averageSeverity: number;
    lastUpdated: Date;
}
