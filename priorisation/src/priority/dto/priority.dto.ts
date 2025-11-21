import { IsOptional, IsInt, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class PriorityListDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 50;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset?: number = 0;

  @IsOptional()
  @IsString()
  region?: string;

  @IsOptional()
  @IsString()
  minSeverity?: string;
}

export class UpdateSegmentDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  trafficImportance?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  accessibilityScore?: number;
}
