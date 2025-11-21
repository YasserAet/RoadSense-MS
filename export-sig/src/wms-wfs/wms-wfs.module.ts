import { Module } from '@nestjs/common';
import { WmsWfsController } from './wms-wfs.controller';
import { WmsWfsService } from './wms-wfs.service';

@Module({
  controllers: [WmsWfsController],
  providers: [WmsWfsService],
})
export class WmsWfsModule {}
