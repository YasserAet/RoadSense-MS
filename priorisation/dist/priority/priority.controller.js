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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriorityController = void 0;
const common_1 = require("@nestjs/common");
const priority_service_1 = require("./priority.service");
const priority_dto_1 = require("./dto/priority.dto");
let PriorityController = class PriorityController {
    constructor(priorityService) {
        this.priorityService = priorityService;
    }
    async getPriorityList(queryDto) {
        return this.priorityService.getPriorityList(queryDto);
    }
    async getSegmentDetails(id) {
        return this.priorityService.getSegmentDetails(id);
    }
    async recalculatePriorities() {
        return this.priorityService.recalculatePriorities();
    }
    async getInterventionPlan(budget) {
        return this.priorityService.getInterventionPlan(budget);
    }
    async getStatistics() {
        return this.priorityService.getStatistics();
    }
    async updateSegment(id, updateDto) {
        return this.priorityService.updateSegment(id, updateDto);
    }
};
exports.PriorityController = PriorityController;
__decorate([
    (0, common_1.Get)('list'),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [priority_dto_1.PriorityListDto]),
    __metadata("design:returntype", Promise)
], PriorityController.prototype, "getPriorityList", null);
__decorate([
    (0, common_1.Get)('segment/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PriorityController.prototype, "getSegmentDetails", null);
__decorate([
    (0, common_1.Post)('recalculate'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PriorityController.prototype, "recalculatePriorities", null);
__decorate([
    (0, common_1.Get)('intervention-plan'),
    __param(0, (0, common_1.Query)('budget')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PriorityController.prototype, "getInterventionPlan", null);
__decorate([
    (0, common_1.Get)('statistics'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PriorityController.prototype, "getStatistics", null);
__decorate([
    (0, common_1.Patch)('segment/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, priority_dto_1.UpdateSegmentDto]),
    __metadata("design:returntype", Promise)
], PriorityController.prototype, "updateSegment", null);
exports.PriorityController = PriorityController = __decorate([
    (0, common_1.Controller)('priority'),
    __metadata("design:paramtypes", [priority_service_1.PriorityService])
], PriorityController);
//# sourceMappingURL=priority.controller.js.map