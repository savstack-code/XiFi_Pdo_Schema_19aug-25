"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
exports.stopSessionSchema = {
    body: joi_1.default.object({
        ApUserName: joi_1.default.string().required(),
        pdoaId: joi_1.default.string().allow(""),
        mobileNumber: joi_1.default.string().allow(""),
    }),
};
//# sourceMappingURL=stopUserSession.schema.js.map