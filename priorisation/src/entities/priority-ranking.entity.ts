import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { RoadSegment } from './road-segment.entity';

@Entity('priority_rankings')
export class PriorityRanking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  segmentId: string;

  @ManyToOne(() => RoadSegment)
  @JoinColumn({ name: 'segmentId' })
  segment: RoadSegment;

  @Column({ type: 'float' })
  priorityScore: number;

  @Column({ type: 'int' })
  rank: number;

  @Column({ type: 'float' })
  estimatedCost: number;

  @Column({ type: 'int' })
  accessibilityScore: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  computedAt: Date;
}
