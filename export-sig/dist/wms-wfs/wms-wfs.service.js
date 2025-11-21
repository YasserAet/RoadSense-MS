"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WmsWfsService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
let WmsWfsService = class WmsWfsService {
    constructor(configService) {
        this.configService = configService;
        this.geoserverUrl = this.configService.get('GEOSERVER_URL');
        this.workspace = this.configService.get('GEOSERVER_WORKSPACE');
    }
    async proxyWMSRequest(params) {
        const url = `${this.geoserverUrl}/${this.workspace}/wms`;
        try {
            const response = await axios_1.default.get(url, {
                params,
                responseType: params.request === 'GetMap' ? 'arraybuffer' : 'text',
            });
            return response.data;
        }
        catch (error) {
            throw new Error(`WMS request failed: ${error.message}`);
        }
    }
    async proxyWFSRequest(params) {
        const url = `${this.geoserverUrl}/${this.workspace}/wfs`;
        try {
            const response = await axios_1.default.get(url, {
                params,
                responseType: 'text',
            });
            return response.data;
        }
        catch (error) {
            throw new Error(`WFS request failed: ${error.message}`);
        }
    }
};
exports.WmsWfsService = WmsWfsService;
exports.WmsWfsService = WmsWfsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], WmsWfsService);
//# sourceMappingURL=wms-wfs.service.js.map