import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class WmsWfsService {
  private geoserverUrl: string;
  private workspace: string;

  constructor(private configService: ConfigService) {
    this.geoserverUrl = this.configService.get('GEOSERVER_URL');
    this.workspace = this.configService.get('GEOSERVER_WORKSPACE');
  }

  async proxyWMSRequest(params: any): Promise<any> {
    const url = `${this.geoserverUrl}/${this.workspace}/wms`;
    
    try {
      const response = await axios.get(url, {
        params,
        responseType: params.request === 'GetMap' ? 'arraybuffer' : 'text',
      });
      return response.data;
    } catch (error) {
      throw new Error(`WMS request failed: ${error.message}`);
    }
  }

  async proxyWFSRequest(params: any): Promise<any> {
    const url = `${this.geoserverUrl}/${this.workspace}/wfs`;
    
    try {
      const response = await axios.get(url, {
        params,
        responseType: 'text',
      });
      return response.data;
    } catch (error) {
      throw new Error(`WFS request failed: ${error.message}`);
    }
  }
}
