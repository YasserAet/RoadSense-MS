import { PriorityRanking } from '../entities/priority-ranking.entity';
export declare class InterventionPlanService {
    generatePlan(rankings: PriorityRanking[], budget?: number): {
        plan: any[];
        totalSegments: number;
        totalCost: number;
        remainingBudget: number;
        estimatedDuration: string;
    };
    private estimateDuration;
}
