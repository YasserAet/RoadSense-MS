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
exports.CostEstimationService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let CostEstimationService = class CostEstimationService {
    constructor(configService) {
        this.configService = configService;
        this.costPerCrack = parseFloat(this.configService.get('COST_PER_CRACK') || '50');
        this.costPerPothole = parseFloat(this.configService.get('COST_PER_POTHOLE') || '200');
        this.costPerOther = parseFloat(this.configService.get('COST_PER_OTHER') || '100');
    }
    estimateCost(segment, defects) {
        const estimatedCracks = defects.totalDefects * 0.6;
        const estimatedPotholes = defects.totalDefects * 0.3;
        const estimatedOther = defects.totalDefects * 0.1;
        let baseCost = estimatedCracks * this.costPerCrack +
            estimatedPotholes * this.costPerPothole +
            estimatedOther * this.costPerOther;
        const severityMultiplier = this.getSeverityMultiplier(defects.averageSeverity);
        baseCost *= severityMultiplier;
        const lengthFactor = 1 + Math.min(segment.lengthMeters / 10000, 0.2);
        baseCost *= lengthFactor;
        const criticalPremium = defects.criticalCount * 500;
        return baseCost + criticalPremium;
    }
    getSeverityMultiplier(averageSeverity) {
        if (averageSeverity >= 2.5)
            return 1.5;
        if (averageSeverity >= 1.5)
            return 1.2;
        if (averageSeverity >= 0.5)
            return 1.0;
        return 0.8;
    }
};
exports.CostEstimationService = CostEstimationService;
exports.CostEstimationService = CostEstimationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], CostEstimationService);
//# sourceMappingURL=cost-estimation.service.js.map