import { Repository } from 'typeorm';
import { RoadSegment } from '../entities/road-segment.entity';
import { SegmentDefect } from '../entities/segment-defect.entity';
import { PriorityRanking } from '../entities/priority-ranking.entity';
import { PriorityCalculationService } from './priority-calculation.service';
import { InterventionPlanService } from './intervention-plan.service';
import { PriorityListDto, UpdateSegmentDto } from './dto/priority.dto';
export declare class PriorityService {
    private roadSegmentRepo;
    private segmentDefectRepo;
    private priorityRankingRepo;
    private priorityCalculationService;
    private interventionPlanService;
    constructor(roadSegmentRepo: Repository<RoadSegment>, segmentDefectRepo: Repository<SegmentDefect>, priorityRankingRepo: Repository<PriorityRanking>, priorityCalculationService: PriorityCalculationService, interventionPlanService: InterventionPlanService);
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
        segment: RoadSegment;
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
    private updateRanks;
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
