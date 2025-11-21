"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WmsWfsModule = void 0;
const common_1 = require("@nestjs/common");
const wms_wfs_controller_1 = require("./wms-wfs.controller");
const wms_wfs_service_1 = require("./wms-wfs.service");
let WmsWfsModule = class WmsWfsModule {
};
exports.WmsWfsModule = WmsWfsModule;
exports.WmsWfsModule = WmsWfsModule = __decorate([
    (0, common_1.Module)({
        controllers: [wms_wfs_controller_1.WmsWfsController],
        providers: [wms_wfs_service_1.WmsWfsService],
    })
], WmsWfsModule);
//# sourceMappingURL=wms-wfs.module.js.map