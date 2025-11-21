import { Controller, Get, Query, Res, StreamableFile } from '@nestjs/common';
import { Response } from 'express';
import { ExportService } from './export.service';
import { ExportFormatDto, ExportFilterDto } from './dto/export.dto';

@Controller('export')
export class ExportController {
  constructor(private readonly exportService: ExportService) {}

  @Get('map')
  async exportMap(
    @Query() filterDto: ExportFilterDto,
    @Query('format') format: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    if (format === 'geojson') {
      const geojson = await this.exportService.exportGeoJSON(filterDto);
      res.set({
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="roadsense-export-${Date.now()}.geojson"`,
      });
      return geojson;
    } else if (format === 'shapefile') {
      const buffer = await this.exportService.exportShapefile(filterDto);
      res.set({
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="roadsense-export-${Date.now()}.zip"`,
      });
      return new StreamableFile(buffer);
    }

    throw new Error('Invalid export format. Use geojson or shapefile');
  }

  @Get('mbtiles')
  async exportMBTiles(
    @Query('zoom_min') zoomMin: number,
    @Query('zoom_max') zoomMax: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const buffer = await this.exportService.exportMBTiles(
      zoomMin || 8,
      zoomMax || 18,
    );
    res.set({
      'Content-Type': 'application/vnd.mapbox-vector-tile',
      'Content-Disposition': `attachment; filename="roadsense-tiles-${Date.now()}.mbtiles"`,
    });
    return new StreamableFile(buffer);
  }

  @Get('custom')
  async exportCustom(
    @Query() exportDto: ExportFormatDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.exportService.exportCustom(exportDto);
    res.set({
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="roadsense-custom-${Date.now()}.json"`,
    });
    return result;
  }
}
