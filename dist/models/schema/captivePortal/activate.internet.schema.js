"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
exports.activateInternetSchema = {
    body: joi_1.default.object({
        mobileNumber: joi_1.default.string(),
    }),
};
exports.activateInternetResp = joi_1.default.object({
    "200": joi_1.default.object({
        success: joi_1.default.boolean().required(),
        result: joi_1.default.object({
            pkgno: joi_1.default.number(),
            password: joi_1.default.string(),
            orgno: joi_1.default.number(),
            actno: joi_1.default.number(),
            domno: joi_1.default.number(),
            subsNo: joi_1.default.number(),
            username: joi_1.default.string(),
        }).description("Data returened by RailTel."),
        statusCode: joi_1.default.string().valid("200").required(),
        errors: joi_1.default.array().items(joi_1.default.string()),
    }),
});
//# sourceMappingURL=activate.internet.schema.js.map