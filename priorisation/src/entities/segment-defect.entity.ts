import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { RoadSegment } from './road-segment.entity';

@Entity('segment_defects')
export class SegmentDefect {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  segmentId: string;

  @ManyToOne(() => RoadSegment)
  @JoinColumn({ name: 'segmentId' })
  segment: RoadSegment;

  @Column({ type: 'int', default: 0 })
  totalDefects: number;

  @Column({ type: 'int', default: 0 })
  criticalCount: number;

  @Column({ type: 'int', default: 0 })
  highCount: number;

  @Column({ type: 'int', default: 0 })
  mediumCount: number;

  @Column({ type: 'int', default: 0 })
  lowCount: number;

  @Column({ type: 'float', default: 0 })
  averageSeverity: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  lastUpdated: Date;
}
