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
exports.ExportController = void 0;
const common_1 = require("@nestjs/common");
const export_service_1 = require("./export.service");
const export_dto_1 = require("./dto/export.dto");
let ExportController = class ExportController {
    constructor(exportService) {
        this.exportService = exportService;
    }
    async exportMap(filterDto, format, res) {
        if (format === 'geojson') {
            const geojson = await this.exportService.exportGeoJSON(filterDto);
            res.set({
                'Content-Type': 'application/json',
                'Content-Disposition': `attachment; filename="roadsense-export-${Date.now()}.geojson"`,
            });
            return geojson;
        }
        else if (format === 'shapefile') {
            const buffer = await this.exportService.exportShapefile(filterDto);
            res.set({
                'Content-Type': 'application/zip',
                'Content-Disposition': `attachment; filename="roadsense-export-${Date.now()}.zip"`,
            });
            return new common_1.StreamableFile(buffer);
        }
        throw new Error('Invalid export format. Use geojson or shapefile');
    }
    async exportMBTiles(zoomMin, zoomMax, res) {
        const buffer = await this.exportService.exportMBTiles(zoomMin || 8, zoomMax || 18);
        res.set({
            'Content-Type': 'application/vnd.mapbox-vector-tile',
            'Content-Disposition': `attachment; filename="roadsense-tiles-${Date.now()}.mbtiles"`,
        });
        return new common_1.StreamableFile(buffer);
    }
    async exportCustom(exportDto, res) {
        const result = await this.exportService.exportCustom(exportDto);
        res.set({
            'Content-Type': 'application/json',
            'Content-Disposition': `attachment; filename="roadsense-custom-${Date.now()}.json"`,
        });
        return result;
    }
};
exports.ExportController = ExportController;
__decorate([
    (0, common_1.Get)('map'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)('format')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [export_dto_1.ExportFilterDto, String, Object]),
    __metadata("design:returntype", Promise)
], ExportController.prototype, "exportMap", null);
__decorate([
    (0, common_1.Get)('mbtiles'),
    __param(0, (0, common_1.Query)('zoom_min')),
    __param(1, (0, common_1.Query)('zoom_max')),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", Promise)
], ExportController.prototype, "exportMBTiles", null);
__decorate([
    (0, common_1.Get)('custom'),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [export_dto_1.ExportFormatDto, Object]),
    __metadata("design:returntype", Promise)
], ExportController.prototype, "exportCustom", null);
exports.ExportController = ExportController = __decorate([
    (0, common_1.Controller)('export'),
    __metadata("design:paramtypes", [export_service_1.ExportService])
], ExportController);
//# sourceMappingURL=export.controller.js.map