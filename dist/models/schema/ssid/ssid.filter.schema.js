"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const joiErrors_1 = require("../../../utils/joiErrors");
exports.ssidFilterSchema = joi_1.default.object()
    .keys({
    status: joi_1.default.string()
        .optional()
        .label("Status").error(errors => joiErrors_1.JoiErrors(errors)),
    ssid: joi_1.default.string()
        .optional()
        .label("SSID").error(errors => joiErrors_1.JoiErrors(errors)),
    deviceId: joi_1.default.string()
        .optional()
        .label("Device Id").error(errors => joiErrors_1.JoiErrors(errors))
})
    .unknown(false)
    .error(errors => joiErrors_1.JoiErrors(errors));
//# sourceMappingURL=ssid.filter.schema.js.map