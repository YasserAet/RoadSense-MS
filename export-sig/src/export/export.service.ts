import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Defect } from '../entities/defect.entity';
import { RoadSegment } from '../entities/road-segment.entity';
import { ExportFilterDto, ExportFormatDto } from './dto/export.dto';
import * as fs from 'fs';
import * as path from 'path';
import * as archiver from 'archiver';

@Injectable()
export class ExportService {
  constructor(
    @InjectRepository(Defect)
    private defectRepository: Repository<Defect>,
    @InjectRepository(RoadSegment)
    private roadSegmentRepository: Repository<RoadSegment>,
  ) {}

  async exportGeoJSON(filters: ExportFilterDto): Promise<any> {
    // Build query
    const query = this.defectRepository.createQueryBuilder('defect');

    // Apply filters
    if (filters.bbox) {
      const [minLng, minLat, maxLng, maxLat] = filters.bbox.split(',').map(Number);
      query.andWhere(
        `ST_Within(defect.coordinates, ST_MakeEnvelope(:minLng, :minLat, :maxLng, :maxLat, 4326))`,
        { minLng, minLat, maxLng, maxLat },
      );
    }

    if (filters.severity) {
      query.andWhere('defect.severity = :severity', { severity: filters.severity });
    }

    if (filters.date_range) {
      const [start, end] = filters.date_range.split(',');
      query.andWhere('defect.detectedAt BETWEEN :start AND :end', {
        start,
        end,
      });
    }

    const defects = await query.getMany();

    // Convert to GeoJSON
    const geojson = {
      type: 'FeatureCollection',
      features: defects.map(defect => ({
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [
            (defect.coordinates as any).coordinates[0],
            (defect.coordinates as any).coordinates[1],
          ],
        },
        properties: {
          id: defect.id,
          type: defect.type,
          severity: defect.severity,
          confidence: defect.confidence,
          area: defect.area,
          detectedAt: defect.detectedAt,
          segmentId: defect.segmentId,
          imageUrl: defect.imageUrl,
        },
      })),
    };

    return geojson;
  }

  async exportShapefile(filters: ExportFilterDto): Promise<Buffer> {
    // This is a simplified version - in production, use GDAL to generate proper shapefiles
    const geojson = await this.exportGeoJSON(filters);
    
    // Create a temporary directory
    const tempDir = path.join(process.cwd(), 'temp', `export-${Date.now()}`);
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    // Save GeoJSON (in real implementation, convert to shapefile using GDAL)
    const geojsonPath = path.join(tempDir, 'defects.geojson');
    fs.writeFileSync(geojsonPath, JSON.stringify(geojson));

    // Create ZIP archive
    const output = fs.createWriteStream(path.join(tempDir, 'export.zip'));
    const archive = archiver('zip', { zlib: { level: 9 } });

    return new Promise((resolve, reject) => {
      output.on('close', () => {
        const buffer = fs.readFileSync(path.join(tempDir, 'export.zip'));
        // Clean up temp files
        fs.rmSync(tempDir, { recursive: true, force: true });
        resolve(buffer);
      });

      archive.on('error', err => {
        reject(err);
      });

      archive.pipe(output);
      archive.file(geojsonPath, { name: 'defects.geojson' });
      
      // Add .prj file for WGS84
      const prjContent = 'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563]],PRIMEM["Greenwich",0],UNIT["degree",0.0174532925199433]]';
      archive.append(prjContent, { name: 'defects.prj' });
      
      archive.finalize();
    });
  }

  async exportMBTiles(zoomMin: number, zoomMax: number): Promise<Buffer> {
    // This is a placeholder - in production, use mapbox/tippecanoe or similar
    // to generate actual MBTiles from the data
    
    // For now, return a simple buffer with metadata
    const metadata = {
      name: 'RoadSense Defects',
      format: 'pbf',
      bounds: '-180,-85,180,85',
      center: '0,0,0',
      minzoom: zoomMin,
      maxzoom: zoomMax,
      description: 'RoadSense defect data as vector tiles',
    };

    return Buffer.from(JSON.stringify(metadata));
  }

  async exportCustom(exportDto: ExportFormatDto): Promise<any> {
    const filters: ExportFilterDto = {
      bbox: exportDto.bbox,
      severity: exportDto.severity,
      date_range: exportDto.dateRange,
    };

    const geojson = await this.exportGeoJSON(filters);

    return {
      data: geojson,
      metadata: {
        exportedAt: new Date(),
        format: exportDto.format || 'geojson',
        projection: exportDto.projection || 'EPSG:4326',
        totalFeatures: geojson.features.length,
      },
    };
  }
}
