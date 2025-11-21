"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterventionPlanService = void 0;
const common_1 = require("@nestjs/common");
let InterventionPlanService = class InterventionPlanService {
    generatePlan(rankings, budget) {
        const plan = [];
        let totalCost = 0;
        let remainingBudget = budget || Infinity;
        const sortedRankings = [...rankings].sort((a, b) => a.rank - b.rank);
        for (const ranking of sortedRankings) {
            if (budget && totalCost + ranking.estimatedCost > budget) {
                continue;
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
            if (budget && remainingBudget <= 0)
                break;
        }
        return {
            plan,
            totalSegments: plan.length,
            totalCost,
            remainingBudget: budget ? Math.max(0, remainingBudget) : null,
            estimatedDuration: this.estimateDuration(plan.length),
        };
    }
    estimateDuration(segmentCount) {
        const days = segmentCount * 2;
        const weeks = Math.ceil(days / 5);
        if (weeks < 4) {
            return `${days} days`;
        }
        else if (weeks < 52) {
            return `${weeks} weeks`;
        }
        else {
            const months = Math.ceil(weeks / 4);
            return `${months} months`;
        }
    }
};
exports.InterventionPlanService = InterventionPlanService;
exports.InterventionPlanService = InterventionPlanService = __decorate([
    (0, common_1.Injectable)()
], InterventionPlanService);
//# sourceMappingURL=intervention-plan.service.js.map