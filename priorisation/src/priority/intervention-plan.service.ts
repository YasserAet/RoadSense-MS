import { Injectable } from '@nestjs/common';
import { PriorityRanking } from '../entities/priority-ranking.entity';

@Injectable()
export class InterventionPlanService {
  generatePlan(rankings: PriorityRanking[], budget?: number) {
    const plan = [];
    let totalCost = 0;
    let remainingBudget = budget || Infinity;

    // Group nearby segments for efficiency
    const sortedRankings = [...rankings].sort((a, b) => a.rank - b.rank);

    for (const ranking of sortedRankings) {
      if (budget && totalCost + ranking.estimatedCost > budget) {
        continue; // Skip if exceeds budget
      }

      plan.push({
        rank: ranking.rank,
        segmentId: ranking.segmentId,
        segmentName: ranking.segment?.segmentName,
        priorityScore: ranking.priorityScore,
        estimatedCost: ranking.estimatedCost,
        accessibilityScore: ranking.accessibilityScore,
      });

      totalCost += ranking.estimatedCost;
      remainingBudget -= ranking.estimatedCost;

      if (budget && remainingBudget <= 0) break;
    }

    return {
      plan,
      totalSegments: plan.length,
      totalCost,
      remainingBudget: budget ? Math.max(0, remainingBudget) : null,
      estimatedDuration: this.estimateDuration(plan.length),
    };
  }

  private estimateDuration(segmentCount: number): string {
    // Assume 2 days per segment on average
    const days = segmentCount * 2;
    const weeks = Math.ceil(days / 5); // Working days

    if (weeks < 4) {
      return `${days} days`;
    } else if (weeks < 52) {
      return `${weeks} weeks`;
    } else {
      const months = Math.ceil(weeks / 4);
      return `${months} months`;
    }
  }
}
