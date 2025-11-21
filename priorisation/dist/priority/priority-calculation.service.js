"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriorityCalculationService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const cost_estimation_service_1 = require("./cost-estimation.service");
let PriorityCalculationService = class PriorityCalculationService {
    constructor(configService, costEstimationService) {
        this.configService = configService;
        this.costEstimationService = costEstimationService;
        this.severityWeight = parseFloat(this.configService.get('SEVERITY_WEIGHT') || '0.4');
        this.trafficWeight = parseFloat(this.configService.get('TRAFFIC_WEIGHT') || '0.25');
        this.densityWeight = parseFloat(this.configService.get('DENSITY_WEIGHT') || '0.2');
        this.costEfficiencyWeight = parseFloat(this.configService.get('COST_EFFICIENCY_WEIGHT') || '0.1');
        this.accessibilityPenalty = parseFloat(this.configService.get('ACCESSIBILITY_PENALTY') || '0.05');
    }
    calculatePriorityScore(segment, defects) {
        const normalizedSeverity = defects.averageSeverity / 3;
        const normalizedTraffic = segment.trafficImportance / 10;
        const defectsPerKm = segment.lengthMeters > 0 ? (defects.totalDefects / segment.lengthMeters) * 1000 : 0;
        const normalizedDensity = Math.min(defectsPerKm / 10, 1);
        const estimatedCost = this.calculateEstimatedCost(segment, defects);
        const costEfficiency = estimatedCost > 0 ? (defects.averageSeverity * defects.totalDefects) / estimatedCost : 0;
        const normalizedCostEfficiency = Math.min(costEfficiency, 1);
        const accessibilityNormalized = 5 / 10;
        const priorityScore = this.severityWeight * normalizedSeverity +
            this.trafficWeight * normalizedTraffic +
            this.densityWeight * normalizedDensity +
            this.costEfficiencyWeight * normalizedCostEfficiency -
            this.accessibilityPenalty * accessibilityNormalized;
        return Math.max(0, Math.min(100, priorityScore * 100));
    }
    calculateEstimatedCost(segment, defects) {
        return this.costEstimationService.estimateCost(segment, defects);
    }
};
exports.PriorityCalculationService = PriorityCalculationService;
exports.PriorityCalculationService = PriorityCalculationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        cost_estimation_service_1.CostEstimationService])
], PriorityCalculationService);
//# sourceMappingURL=priority-calculation.service.js.map