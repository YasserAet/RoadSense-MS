import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RoadSegment } from '../entities/road-segment.entity';
import { SegmentDefect } from '../entities/segment-defect.entity';

@Injectable()
export class CostEstimationService {
  private costPerCrack: number;
  private costPerPothole: number;
  private costPerOther: number;

  constructor(private configService: ConfigService) {
    this.costPerCrack = parseFloat(this.configService.get('COST_PER_CRACK') || '50');
    this.costPerPothole = parseFloat(this.configService.get('COST_PER_POTHOLE') || '200');
    this.costPerOther = parseFloat(this.configService.get('COST_PER_OTHER') || '100');
  }

  estimateCost(segment: RoadSegment, defects: SegmentDefect): number {
    // Base cost calculation
    // Assuming distribution: cracks 60%, potholes 30%, other 10%
    const estimatedCracks = defects.totalDefects * 0.6;
    const estimatedPotholes = defects.totalDefects * 0.3;
    const estimatedOther = defects.totalDefects * 0.1;

    let baseCost =
      estimatedCracks * this.costPerCrack +
      estimatedPotholes * this.costPerPothole +
      estimatedOther * this.costPerOther;

    // Apply severity multiplier
    const severityMultiplier = this.getSeverityMultiplier(defects.averageSeverity);
    baseCost *= severityMultiplier;

    // Apply length factor (longer segments cost more per defect due to logistics)
    const lengthFactor = 1 + Math.min(segment.lengthMeters / 10000, 0.2); // Up to 20% increase
    baseCost *= lengthFactor;

    // Critical defects require immediate attention and specialized equipment
    const criticalPremium = defects.criticalCount * 500;

    return baseCost + criticalPremium;
  }

  private getSeverityMultiplier(averageSeverity: number): number {
    // Average severity is 0-3 scale
    if (averageSeverity >= 2.5) return 1.5; // High severity
    if (averageSeverity >= 1.5) return 1.2; // Medium severity
    if (averageSeverity >= 0.5) return 1.0; // Low severity
    return 0.8; // Very low severity
  }
}
