"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const defect_entity_1 = require("../entities/defect.entity");
const road_segment_entity_1 = require("../entities/road-segment.entity");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const archiver = __importStar(require("archiver"));
let ExportService = class ExportService {
    constructor(defectRepository, roadSegmentRepository) {
        this.defectRepository = defectRepository;
        this.roadSegmentRepository = roadSegmentRepository;
    }
    async exportGeoJSON(filters) {
        const query = this.defectRepository.createQueryBuilder('defect');
        if (filters.bbox) {
            const [minLng, minLat, maxLng, maxLat] = filters.bbox.split(',').map(Number);
            query.andWhere(`ST_Within(defect.coordinates, ST_MakeEnvelope(:minLng, :minLat, :maxLng, :maxLat, 4326))`, { minLng, minLat, maxLng, maxLat });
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
        const geojson = {
            type: 'FeatureCollection',
            features: defects.map(defect => ({
                type: 'Feature',
                geometry: {
                    type: 'Point',
                    coordinates: [
                        defect.coordinates.coordinates[0],
                        defect.coordinates.coordinates[1],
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
    async exportShapefile(filters) {
        const geojson = await this.exportGeoJSON(filters);
        const tempDir = path.join(process.cwd(), 'temp', `export-${Date.now()}`);
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }
        const geojsonPath = path.join(tempDir, 'defects.geojson');
        fs.writeFileSync(geojsonPath, JSON.stringify(geojson));
        const output = fs.createWriteStream(path.join(tempDir, 'export.zip'));
        const archive = archiver('zip', { zlib: { level: 9 } });
        return new Promise((resolve, reject) => {
            output.on('close', () => {
                const buffer = fs.readFileSync(path.join(tempDir, 'export.zip'));
                fs.rmSync(tempDir, { recursive: true, force: true });
                resolve(buffer);
            });
            archive.on('error', err => {
                reject(err);
            });
            archive.pipe(output);
            archive.file(geojsonPath, { name: 'defects.geojson' });
            const prjContent = 'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563]],PRIMEM["Greenwich",0],UNIT["degree",0.0174532925199433]]';
            archive.append(prjContent, { name: 'defects.prj' });
            archive.finalize();
        });
    }
    async exportMBTiles(zoomMin, zoomMax) {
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
    async exportCustom(exportDto) {
        const filters = {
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
};
exports.ExportService = ExportService;
exports.ExportService = ExportService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(defect_entity_1.Defect)),
    __param(1, (0, typeorm_1.InjectRepository)(road_segment_entity_1.RoadSegment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ExportService);
//# sourceMappingURL=export.service.js.map