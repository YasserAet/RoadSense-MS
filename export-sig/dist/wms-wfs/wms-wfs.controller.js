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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WmsWfsController = void 0;
const common_1 = require("@nestjs/common");
const wms_wfs_service_1 = require("./wms-wfs.service");
let WmsWfsController = class WmsWfsController {
    constructor(wmsWfsService) {
        this.wmsWfsService = wmsWfsService;
    }
    async proxyWMS(query, res) {
        const result = await this.wmsWfsService.proxyWMSRequest(query);
        if (query.request === 'GetMap') {
            res.set('Content-Type', 'image/png');
            return res.send(result);
        }
        res.set('Content-Type', 'application/xml');
        return res.send(result);
    }
    async proxyWFS(query, res) {
        const result = await this.wmsWfsService.proxyWFSRequest(query);
        res.set('Content-Type', 'application/xml');
        return res.send(result);
    }
};
exports.WmsWfsController = WmsWfsController;
__decorate([
    (0, common_1.Get)('wms'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], WmsWfsController.prototype, "proxyWMS", null);
__decorate([
    (0, common_1.Get)('wfs'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], WmsWfsController.prototype, "proxyWFS", null);
exports.WmsWfsController = WmsWfsController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [wms_wfs_service_1.WmsWfsService])
], WmsWfsController);
//# sourceMappingURL=wms-wfs.controller.js.map