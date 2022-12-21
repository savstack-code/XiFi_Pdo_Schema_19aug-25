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
let SSID = class SSID {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], SSID.prototype, "identifier", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "providerId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "locationName", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "state", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "type", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "cpUrl", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "latitude", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "langitude", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "address", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "deviceId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "status", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "ssid", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "openBetween", void 0);
__decorate([
    typeorm_1.Column({ nullable: true, type: "float" }),
    __metadata("design:type", Number)
], SSID.prototype, "avgSpeed", void 0);
__decorate([
    typeorm_1.Column({ nullable: true, type: "float" }),
    __metadata("design:type", Number)
], SSID.prototype, "freeBand", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "paymentModes", void 0);
__decorate([
    typeorm_1.Column({ type: "datetime", nullable: true }),
    __metadata("design:type", Date)
], SSID.prototype, "createdOn", void 0);
__decorate([
    typeorm_1.Column({ type: "datetime", nullable: true }),
    __metadata("design:type", Date)
], SSID.prototype, "modifiedOn", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], SSID.prototype, "createdBy", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], SSID.prototype, "modifiedBy", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], SSID.prototype, "description", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], SSID.prototype, "loginScheme", void 0);
SSID = __decorate([
    typeorm_1.Entity("SSID")
], SSID);
exports.default = SSID;
//# sourceMappingURL=SSID.js.map