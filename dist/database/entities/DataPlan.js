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
let DataPlan = class DataPlan {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], DataPlan.prototype, "identifier", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "planName", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "description", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "planId", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "planType", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "bandwidthLimit", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "timeLimit", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "renewalTime", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "status", void 0);
__decorate([
    typeorm_1.Column({ type: 'datetime' }),
    __metadata("design:type", Date)
], DataPlan.prototype, "expiryDate", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], DataPlan.prototype, "tokenQuantity", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], DataPlan.prototype, "tokenValue", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], DataPlan.prototype, "maximumAdsPerDay", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], DataPlan.prototype, "validity", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", String)
], DataPlan.prototype, "uot", void 0);
__decorate([
    typeorm_1.Column({ type: "decimal", precision: 18, scale: 6, nullable: true }),
    __metadata("design:type", Number)
], DataPlan.prototype, "priceInRupees", void 0);
__decorate([
    typeorm_1.Column(),
    __metadata("design:type", Number)
], DataPlan.prototype, "xiKasuTokens", void 0);
__decorate([
    typeorm_1.CreateDateColumn({ type: 'datetime' }),
    __metadata("design:type", Date)
], DataPlan.prototype, "createdOn", void 0);
__decorate([
    typeorm_1.Column({ type: 'datetime' }),
    __metadata("design:type", Date)
], DataPlan.prototype, "modifiedOn", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], DataPlan.prototype, "createdBy", void 0);
__decorate([
    typeorm_1.Column({ nullable: true }),
    __metadata("design:type", String)
], DataPlan.prototype, "modifiedBy", void 0);
DataPlan = __decorate([
    typeorm_1.Entity("DataPlan")
], DataPlan);
exports.default = DataPlan;
//# sourceMappingURL=DataPlan.js.map