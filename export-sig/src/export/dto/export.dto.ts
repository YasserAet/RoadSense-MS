import { IsOptional, IsString, IsEnum } from 'class-validator';

export class ExportFilterDto {
  @IsOptional()
  @IsString()
  bbox?: string; // Format: "minLng,minLat,maxLng,maxLat"

  @IsOptional()
  @IsEnum(['low', 'medium', 'high', 'critical'])
  severity?: string;

  @IsOptional()
  @IsString()
  date_range?: string; // Format: "2024-01-01,2024-12-31"

  @IsOptional()
  @IsString()
  region?: string;
}

export class ExportFormatDto {
  @IsOptional()
  @IsEnum(['geojson', 'shapefile', 'kml', 'gpx'])
  format?: string;

  @IsOptional()
  @IsString()
  projection?: string; // e.g., "EPSG:4326", "EPSG:3857"

  @IsOptional()
  @IsString()
  bbox?: string;

  @IsOptional()
  @IsString()
  severity?: string;

  @IsOptional()
  @IsString()
  dateRange?: string;
}
