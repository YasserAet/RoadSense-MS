import { PriorityService } from './priority.service';
import { PriorityListDto, UpdateSegmentDto } from './dto/priority.dto';
export declare class PriorityController {
    private readonly priorityService;
    constructor(priorityService: PriorityService);
    getPriorityList(queryDto: PriorityListDto): Promise<{
        data: {
            id: string;
            segmentName: string;
            geometry: any;
            region: string;
            trafficImportance: number;
            lengthMeters: number;
            totalDefects: number;
            criticalCount: number;
            highCount: number;
            mediumCount: number;
            lowCount: number;
            averageSeverity: number;
            priorityScore: number;
            rank: number;
            estimatedCost: number;
            accessibilityScore: number;
            createdAt: Date;
        }[];
        total: number;
    }>;
    getSegmentDetails(id: string): Promise<{
        id: string;
        segmentId: string;
        segment: import("../entities/road-segment.entity").RoadSegment;
        priorityScore: number;
        rank: number;
        estimatedCost: number;
        accessibilityScore: number;
        computedAt: Date;
        totalDefects: number;
        criticalCount: number;
        highCount: number;
        mediumCount: number;
        lowCount: number;
        averageSeverity: number;
        lastUpdated: Date;
        geometry: any;
        segmentName: string;
        trafficImportance: number;
        lengthMeters: number;
        region: string;
        createdAt: Date;
    }>;
    recalculatePriorities(): Promise<{
        message: string;
    }>;
    getInterventionPlan(budget?: number): Promise<{
        plan: any[];
        totalSegments: number;
        totalCost: number;
        remainingBudget: number;
        estimatedDuration: string;
    }>;
    getStatistics(): Promise<{
        totalSegments: number;
        totalRankings: number;
        averagePriorityScore: number;
        totalEstimatedCost: number;
    }>;
    updateSegment(id: string, updateDto: UpdateSegmentDto): Promise<{
        message: string;
    }>;
}
