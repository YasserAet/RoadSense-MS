"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriorityModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const priority_controller_1 = require("./priority.controller");
const priority_service_1 = require("./priority.service");
const priority_calculation_service_1 = require("./priority-calculation.service");
const cost_estimation_service_1 = require("./cost-estimation.service");
const intervention_plan_service_1 = require("./intervention-plan.service");
const road_segment_entity_1 = require("../entities/road-segment.entity");
const segment_defect_entity_1 = require("../entities/segment-defect.entity");
const priority_ranking_entity_1 = require("../entities/priority-ranking.entity");
let PriorityModule = class PriorityModule {
};
exports.PriorityModule = PriorityModule;
exports.PriorityModule = PriorityModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([road_segment_entity_1.RoadSegment, segment_defect_entity_1.SegmentDefect, priority_ranking_entity_1.PriorityRanking])],
        controllers: [priority_controller_1.PriorityController],
        providers: [
            priority_service_1.PriorityService,
            priority_calculation_service_1.PriorityCalculationService,
            cost_estimation_service_1.CostEstimationService,
            intervention_plan_service_1.InterventionPlanService,
        ],
    })
], PriorityModule);
//# sourceMappingURL=priority.module.js.map