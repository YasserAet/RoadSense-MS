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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SegmentDefect = void 0;
const typeorm_1 = require("typeorm");
const road_segment_entity_1 = require("./road-segment.entity");
let SegmentDefect = class SegmentDefect {
};
exports.SegmentDefect = SegmentDefect;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], SegmentDefect.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], SegmentDefect.prototype, "segmentId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => road_segment_entity_1.RoadSegment),
    (0, typeorm_1.JoinColumn)({ name: 'segmentId' }),
    __metadata("design:type", road_segment_entity_1.RoadSegment)
], SegmentDefect.prototype, "segment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], SegmentDefect.prototype, "totalDefects", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], SegmentDefect.prototype, "criticalCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], SegmentDefect.prototype, "highCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], SegmentDefect.prototype, "mediumCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], SegmentDefect.prototype, "lowCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'float', default: 0 }),
    __metadata("design:type", Number)
], SegmentDefect.prototype, "averageSeverity", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], SegmentDefect.prototype, "lastUpdated", void 0);
exports.SegmentDefect = SegmentDefect = __decorate([
    (0, typeorm_1.Entity)('segment_defects')
], SegmentDefect);
//# sourceMappingURL=segment-defect.entity.js.map