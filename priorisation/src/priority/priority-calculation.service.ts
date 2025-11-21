import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RoadSegment } from '../entities/road-segment.entity';
import { SegmentDefect } from '../entities/segment-defect.entity';
import { CostEstimationService } from './cost-estimation.service';

@Injectable()
export class PriorityCalculationService {
  private severityWeight: number;
  private trafficWeight: number;
  private densityWeight: number;
  private costEfficiencyWeight: number;
  private accessibilityPenalty: number;

  constructor(
    private configService: ConfigService,
    private costEstimationService: CostEstimationService,
  ) {
    this.severityWeight = parseFloat(this.configService.get('SEVERITY_WEIGHT') || '0.4');
    this.trafficWeight = parseFloat(this.configService.get('TRAFFIC_WEIGHT') || '0.25');
    this.densityWeight = parseFloat(this.configService.get('DENSITY_WEIGHT') || '0.2');
    this.costEfficiencyWeight = parseFloat(
      this.configService.get('COST_EFFICIENCY_WEIGHT') || '0.1',
    );
    this.accessibilityPenalty = parseFloat(
      this.configService.get('ACCESSIBILITY_PENALTY') || '0.05',
    );
  }

  calculatePriorityScore(segment: RoadSegment, defects: SegmentDefect): number {
    // Normalize severity (0-1 scale)
    const normalizedSeverity = defects.averageSeverity / 3; // Assuming 0-3 scale

    // Normalize traffic importance (0-1 scale)
    const normalizedTraffic = segment.trafficImportance / 10;

    // Calculate defects per km
    const defectsPerKm =
      segment.lengthMeters > 0 ? (defects.totalDefects / segment.lengthMeters) * 1000 : 0;
    const normalizedDensity = Math.min(defectsPerKm / 10, 1); // Cap at 10 defects/km

    // Calculate cost efficiency
    const estimatedCost = this.calculateEstimatedCost(segment, defects);
    const costEfficiency =
      estimatedCost > 0 ? (defects.averageSeverity * defects.totalDefects) / estimatedCost : 0;
    const normalizedCostEfficiency = Math.min(costEfficiency, 1);

    // Default accessibility penalty (lower is better)
    const accessibilityNormalized = 5 / 10; // Assuming 0-10 scale, 5 is default

    // Calculate weighted priority score
    const priorityScore =
      this.severityWeight * normalizedSeverity +
      this.trafficWeight * normalizedTraffic +
      this.densityWeight * normalizedDensity +
      this.costEfficiencyWeight * normalizedCostEfficiency -
      this.accessibilityPenalty * accessibilityNormalized;

    return Math.max(0, Math.min(100, priorityScore * 100)); // Scale to 0-100
  }

  calculateEstimatedCost(segment: RoadSegment, defects: SegmentDefect): number {
    return this.costEstimationService.estimateCost(segment, defects);
  }
}
