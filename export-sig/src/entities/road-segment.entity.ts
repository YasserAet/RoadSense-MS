import { Entity, Column, PrimaryGeneratedColumn, LineString } from 'typeorm';

@Entity('road_segments')
export class RoadSegment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('geometry', { spatialFeatureType: 'LineString', srid: 4326 })
  geometry: LineString;

  @Column({ type: 'varchar', length: 255 })
  segmentName: string;

  @Column({ type: 'int' })
  trafficImportance: number;

  @Column('float')
  lengthMeters: number;

  @Column({ type: 'varchar', length: 100 })
  region: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
