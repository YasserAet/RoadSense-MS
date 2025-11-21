import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import { RoadSegment } from '../entities/road-segment.entity';
import { SegmentDefect } from '../entities/segment-defect.entity';
import { PriorityRanking } from '../entities/priority-ranking.entity';
import { PriorityCalculationService } from './priority-calculation.service';
import { InterventionPlanService } from './intervention-plan.service';
import { PriorityListDto, UpdateSegmentDto } from './dto/priority.dto';

@Injectable()
export class PriorityService {
  constructor(
    @InjectRepository(RoadSegment)
    private roadSegmentRepo: Repository<RoadSegment>,
    @InjectRepository(SegmentDefect)
    private segmentDefectRepo: Repository<SegmentDefect>,
    @InjectRepository(PriorityRanking)
    private priorityRankingRepo: Repository<PriorityRanking>,
    private priorityCalculationService: PriorityCalculationService,
    private interventionPlanService: InterventionPlanService,
  ) {}

  async getPriorityList(queryDto: PriorityListDto) {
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
      totalDefects: 0, // Will be populated from join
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

  async getSegmentDetails(id: string) {
    const segment = await this.roadSegmentRepo.findOne({ where: { id } });
    const defects = await this.segmentDefectRepo.findOne({ where: { segmentId: id } });
    const ranking = await this.priorityRankingRepo.findOne({ where: { segmentId: id } });

    return {
      ...segment,
      ...defects,
      ...ranking,
    };
  }

  @Cron(CronExpression.EVERY_DAY_AT_2AM)
  async recalculatePriorities() {
    console.log('Starting priority recalculation...');

    // Get all segments with defects
    const segments = await this.roadSegmentRepo.find();

    for (const segment of segments) {
      const defects = await this.segmentDefectRepo.findOne({
        where: { segmentId: segment.id },
      });

      if (!defects) continue;

      const priorityScore = this.priorityCalculationService.calculatePriorityScore(
        segment,
        defects,
      );

      const estimatedCost = this.priorityCalculationService.calculateEstimatedCost(
        segment,
        defects,
      );

      // Update or create ranking
      let ranking = await this.priorityRankingRepo.findOne({
        where: { segmentId: segment.id },
      });

      if (ranking) {
        ranking.priorityScore = priorityScore;
        ranking.estimatedCost = estimatedCost;
        ranking.computedAt = new Date();
      } else {
        ranking = this.priorityRankingRepo.create({
          segmentId: segment.id,
          priorityScore,
          estimatedCost,
          accessibilityScore: 5, // Default
        });
      }

      await this.priorityRankingRepo.save(ranking);
    }

    // Update ranks based on priority scores
    await this.updateRanks();

    console.log('Priority recalculation completed');
    return { message: 'Priorities recalculated successfully' };
  }

  private async updateRanks() {
    const rankings = await this.priorityRankingRepo.find({
      order: { priorityScore: 'DESC' },
    });

    for (let i = 0; i < rankings.length; i++) {
      rankings[i].rank = i + 1;
      await this.priorityRankingRepo.save(rankings[i]);
    }
  }

  async getInterventionPlan(budget?: number) {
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

  async updateSegment(id: string, updateDto: UpdateSegmentDto) {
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

    // Recalculate priority for this segment
    const defects = await this.segmentDefectRepo.findOne({ where: { segmentId: id } });
    if (defects) {
      const priorityScore = this.priorityCalculationService.calculatePriorityScore(
        segment,
        defects,
      );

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
}
