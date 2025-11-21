import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExportController } from './export.controller';
import { ExportService } from './export.service';
import { Defect } from '../entities/defect.entity';
import { RoadSegment } from '../entities/road-segment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Defect, RoadSegment])],
  controllers: [ExportController],
  providers: [ExportService],
})
export class ExportModule {}
