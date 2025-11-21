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
exports.PriorityService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const schedule_1 = require("@nestjs/schedule");
const road_segment_entity_1 = require("../entities/road-segment.entity");
const segment_defect_entity_1 = require("../entities/segment-defect.entity");
const priority_ranking_entity_1 = require("../entities/priority-ranking.entity");
const priority_calculation_service_1 = require("./priority-calculation.service");
const intervention_plan_service_1 = require("./intervention-plan.service");
let PriorityService = class PriorityService {
    constructor(roadSegmentRepo, segmentDefectRepo, priorityRankingRepo, priorityCalculationService, interventionPlanService) {
        this.roadSegmentRepo = roadSegmentRepo;
        this.segmentDefectRepo = segmentDefectRepo;
        this.priorityRankingRepo = priorityRankingRepo;
        this.priorityCalculationService = priorityCalculationService;
        this.interventionPlanService = interventionPlanService;
    }
    async getPriorityList(queryDto) {
        const { limit, offset, region, minSeverity } = queryDto;
        const query = this.priorityRankingRepo
            .createQueryBuilder('ranking')
            .leftJoinAndSelect('ranking.segment', 'segment')
            .leftJoinAndSelect('segment_defects', 'defects', 'defects.segmentId = segment.id')
            .orderBy('ranking.rank', 'ASC')
            .take(limit)
            .skip(offset);
        if (region) {
            query.andWhere('segment.region = :region', { region });
        }
        if (minSeverity) {
            const severityMap = { low: 0, medium: 1, high: 2, critical: 3 };
            query.andWhere('defects.averageSeverity >= :minSeverity', {
                minSeverity: severityMap[minSeverity] || 0,
            });
        }
        const [rankings, total] = await query.getManyAndCount();
        const data = rankings.map(ranking => ({
            id: ranking.segment.id,
            segmentName: ranking.segment.segmentName,
            geometry: ranking.segment.geometry,
            region: ranking.segment.region,
            trafficImportance: ranking.segment.trafficImportance,
            lengthMeters: ranking.segment.lengthMeters,
            totalDefects: 0,
            criticalCount: 0,
            highCount: 0,
            mediumCount: 0,
            lowCount: 0,
            averageSeverity: 0,
            priorityScore: ranking.priorityScore,
            rank: ranking.rank,
            estimatedCost: ranking.estimatedCost,
            accessibilityScore: ranking.accessibilityScore,
            createdAt: ranking.segment.createdAt,
        }));
        return { data, total };
    }
    async getSegmentDetails(id) {
        const segment = await this.roadSegmentRepo.findOne({ where: { id } });
        const defects = await this.segmentDefectRepo.findOne({ where: { segmentId: id } });
        const ranking = await this.priorityRankingRepo.findOne({ where: { segmentId: id } });
        return {
            ...segment,
            ...defects,
            ...ranking,
        };
    }
    async recalculatePriorities() {
        console.log('Starting priority recalculation...');
        const segments = await this.roadSegmentRepo.find();
        for (const segment of segments) {
            const defects = await this.segmentDefectRepo.findOne({
                where: { segmentId: segment.id },
            });
            if (!defects)
                continue;
            const priorityScore = this.priorityCalculationService.calculatePriorityScore(segment, defects);
            const estimatedCost = this.priorityCalculationService.calculateEstimatedCost(segment, defects);
            let ranking = await this.priorityRankingRepo.findOne({
                where: { segmentId: segment.id },
            });
            if (ranking) {
                ranking.priorityScore = priorityScore;
                ranking.estimatedCost = estimatedCost;
                ranking.computedAt = new Date();
            }
            else {
                ranking = this.priorityRankingRepo.create({
                    segmentId: segment.id,
                    priorityScore,
                    estimatedCost,
                    accessibilityScore: 5,
                });
            }
            await this.priorityRankingRepo.save(ranking);
        }
        await this.updateRanks();
        console.log('Priority recalculation completed');
        return { message: 'Priorities recalculated successfully' };
    }
    async updateRanks() {
        const rankings = await this.priorityRankingRepo.find({
            order: { priorityScore: 'DESC' },
        });
        for (let i = 0; i < rankings.length; i++) {
            rankings[i].rank = i + 1;
            await this.priorityRankingRepo.save(rankings[i]);
        }
    }
    async getInterventionPlan(budget) {
        const rankings = await this.priorityRankingRepo.find({
            relations: ['segment'],
            order: { rank: 'ASC' },
        });
        return this.interventionPlanService.generatePlan(rankings, budget);
    }
    async getStatistics() {
        const totalSegments = await this.roadSegmentRepo.count();
        const totalRankings = await this.priorityRankingRepo.count();
        const avgPriorityScore = await this.priorityRankingRepo
            .createQueryBuilder('ranking')
            .select('AVG(ranking.priorityScore)', 'avg')
            .getRawOne();
        const totalEstimatedCost = await this.priorityRankingRepo
            .createQueryBuilder('ranking')
            .select('SUM(ranking.estimatedCost)', 'total')
            .getRawOne();
        return {
            totalSegments,
            totalRankings,
            averagePriorityScore: parseFloat(avgPriorityScore.avg) || 0,
            totalEstimatedCost: parseFloat(totalEstimatedCost.total) || 0,
        };
    }
    async updateSegment(id, updateDto) {
        const segment = await this.roadSegmentRepo.findOne({ where: { id } });
        if (!segment) {
            throw new Error('Segment not found');
        }
        if (updateDto.trafficImportance !== undefined) {
            segment.trafficImportance = updateDto.trafficImportance;
        }
        await this.roadSegmentRepo.save(segment);
        if (updateDto.accessibilityScore !== undefined) {
            const ranking = await this.priorityRankingRepo.findOne({
                where: { segmentId: id },
            });
            if (ranking) {
                ranking.accessibilityScore = updateDto.accessibilityScore;
                await this.priorityRankingRepo.save(ranking);
            }
        }
        const defects = await this.segmentDefectRepo.findOne({ where: { segmentId: id } });
        if (defects) {
            const priorityScore = this.priorityCalculationService.calculatePriorityScore(segment, defects);
            const ranking = await this.priorityRankingRepo.findOne({
                where: { segmentId: id },
            });
            if (ranking) {
                ranking.priorityScore = priorityScore;
                await this.priorityRankingRepo.save(ranking);
            }
        }
        await this.updateRanks();
        return { message: 'Segment updated successfully' };
    }
};
exports.PriorityService = PriorityService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_2AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PriorityService.prototype, "recalculatePriorities", null);
exports.PriorityService = PriorityService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(road_segment_entity_1.RoadSegment)),
    __param(1, (0, typeorm_1.InjectRepository)(segment_defect_entity_1.SegmentDefect)),
    __param(2, (0, typeorm_1.InjectRepository)(priority_ranking_entity_1.PriorityRanking)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        priority_calculation_service_1.PriorityCalculationService,
        intervention_plan_service_1.InterventionPlanService])
], PriorityService);
//# sourceMappingURL=priority.service.js.map