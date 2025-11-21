import { Entity, Column, PrimaryGeneratedColumn, Point } from 'typeorm';

@Entity('defects')
export class Defect {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ['crack', 'pothole', 'other'] })
  type: string;

  @Column({ type: 'enum', enum: ['low', 'medium', 'high', 'critical'] })
  severity: string;

  @Column('geometry', { spatialFeatureType: 'Point', srid: 4326 })
  coordinates: Point;

  @Column('float')
  confidence: number;

  @Column('float', { nullable: true })
  area: number;

  @Column({ type: 'varchar', nullable: true })
  segmentId: string;

  @Column({ type: 'varchar', nullable: true })
  imageUrl: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  detectedAt: Date;
}
