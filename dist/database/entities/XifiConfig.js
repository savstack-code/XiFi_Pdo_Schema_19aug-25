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
const typeorm_1 = require("typeorm");
let XifiConfig = class XifiConfig {
};
__decorate([
    typeorm_1.PrimaryColumn(),
    __metadata("design:type", Number)
], XifiConfig.prototype, "id", void 0);
__decorate([
    typeorm_1.Column({ type: 'uuid' }),
    __metadata("design:type", String)
], XifiConfig.prototype, "xifiPdoaId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], XifiConfig.prototype, "xifiPdoaPublicKey", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], XifiConfig.prototype, "xifiPdoaPrivateKey", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], XifiConfig.prototype, "keyExp", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], XifiConfig.prototype, "cpUrl", void 0);
__decorate([
    typeorm_1.CreateDateColumn({ type: 'date' }),
    __metadata("design:type", Date)
], XifiConfig.prototype, "createdOn", void 0);
__decorate([
    typeorm_1.Column({ type: 'date' }),
    __metadata("design:type", Date)
], XifiConfig.prototype, "modifiedOn", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], XifiConfig.prototype, "createdBy", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], XifiConfig.prototype, "modifiedBy", void 0);
XifiConfig = __decorate([
    typeorm_1.Entity("XifiConfig")
], XifiConfig);
exports.default = XifiConfig;
//# sourceMappingURL=XifiConfig.js.map