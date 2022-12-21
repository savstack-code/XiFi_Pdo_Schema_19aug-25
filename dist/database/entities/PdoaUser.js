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
let PdoaUser = class PdoaUser {
};
__decorate([
    typeorm_1.PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], PdoaUser.prototype, "id", void 0);
__decorate([
    typeorm_1.Column({ name: 'PdoaId', type: 'uuid' }),
    __metadata("design:type", String)
], PdoaUser.prototype, "pdoaId", void 0);
__decorate([
    typeorm_1.Column({ name: 'UserName' }),
    __metadata("design:type", String)
], PdoaUser.prototype, "userName", void 0);
__decorate([
    typeorm_1.Column({ name: 'Password' }),
    __metadata("design:type", String)
], PdoaUser.prototype, "password", void 0);
__decorate([
    typeorm_1.Column({ name: 'EmailId', nullable: true }),
    __metadata("design:type", String)
], PdoaUser.prototype, "emailId", void 0);
__decorate([
    typeorm_1.Column({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], PdoaUser.prototype, "validFrom", void 0);
__decorate([
    typeorm_1.Column({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], PdoaUser.prototype, "validTo", void 0);
__decorate([
    typeorm_1.Column({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], PdoaUser.prototype, "passwordExpiryDate", void 0);
__decorate([
    typeorm_1.Column({ name: 'Status', nullable: true }),
    __metadata("design:type", String)
], PdoaUser.prototype, "status", void 0);
__decorate([
    typeorm_1.Column({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], PdoaUser.prototype, "createdOn", void 0);
__decorate([
    typeorm_1.Column({ type: 'datetime', nullable: true }),
    __metadata("design:type", Date)
], PdoaUser.prototype, "modifiedOn", void 0);
__decorate([
    typeorm_1.Column({ name: 'CreatedBy', nullable: true }),
    __metadata("design:type", String)
], PdoaUser.prototype, "createdBy", void 0);
__decorate([
    typeorm_1.Column({ name: 'ModifiedBy', nullable: true }),
    __metadata("design:type", String)
], PdoaUser.prototype, "modifiedBy", void 0);
PdoaUser = __decorate([
    typeorm_1.Entity("PdoaUser")
], PdoaUser);
exports.default = PdoaUser;
//# sourceMappingURL=PdoaUser.js.map