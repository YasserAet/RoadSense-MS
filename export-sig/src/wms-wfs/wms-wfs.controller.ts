import { Controller, Get, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { WmsWfsService } from './wms-wfs.service';

@Controller()
export class WmsWfsController {
  constructor(private readonly wmsWfsService: WmsWfsService) {}

  @Get('wms')
  async proxyWMS(@Query() query: any, @Res() res: Response) {
    const result = await this.wmsWfsService.proxyWMSRequest(query);
    
    if (query.request === 'GetMap') {
      res.set('Content-Type', 'image/png');
      return res.send(result);
    }
    
    res.set('Content-Type', 'application/xml');
    return res.send(result);
  }

  @Get('wfs')
  async proxyWFS(@Query() query: any, @Res() res: Response) {
    const result = await this.wmsWfsService.proxyWFSRequest(query);
    res.set('Content-Type', 'application/xml');
    return res.send(result);
  }
}
