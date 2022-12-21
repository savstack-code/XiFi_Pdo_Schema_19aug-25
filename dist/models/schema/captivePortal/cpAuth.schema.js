"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
exports.cpAuthSchema = {
    params: joi_1.default.object({ pdoaId: joi_1.default.string() }),
    query: joi_1.default.object({
        waniapptoken: joi_1.default.string().required(),
    }),
};
//# sourceMappingURL=cpAuth.schema.js.map