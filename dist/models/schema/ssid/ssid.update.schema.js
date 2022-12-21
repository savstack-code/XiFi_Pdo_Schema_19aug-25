"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const joiErrors_1 = require("../../../utils/joiErrors");
exports.ssidUpdateSchema = joi_1.default.object()
    .keys({
    locationName: joi_1.default.string()
        .allow("")
        .optional()
        .label("Location Name"),
    state: joi_1.default.string()
        .allow("")
        .optional()
        .label("State"),
    type: joi_1.default.string()
        .allow("")
        .optional()
        .label("Type"),
    latitude: joi_1.default.string()
        .allow("")
        .optional()
        .label("Latitude"),
    langitude: joi_1.default.string()
        .allow("")
        .optional()
        .label("langitude"),
    address: joi_1.default.string()
        .allow("")
        .optional()
        .label("Address"),
    deviceId: joi_1.default.string()
        .allow("")
        .optional()
        .label("Device Id"),
    ssid: joi_1.default.string()
        .allow("")
        .optional()
        .label("SSID"),
    status: joi_1.default.string()
        .allow("")
        .optional()
        .label("Status"),
    openBetween: joi_1.default.string()
        .allow("")
        .optional()
        .label("Open Between"),
    avgSpeed: joi_1.default.number()
        .allow(0)
        .integer()
        .label("Avg Speed"),
    freeBand: joi_1.default.number()
        .allow(0)
        .integer()
        .label("Free Band"),
    paymentModes: joi_1.default.string()
        .allow("")
        .optional()
        .label("Payment Modes"),
    description: joi_1.default.string()
        .allow("")
        .optional()
        .label("Description"),
    loginScheme: joi_1.default.string()
        .allow("")
        .optional()
        .label("Login Scheme")
})
    .unknown(false)
    .error(errors => joiErrors_1.JoiErrors(errors));
//# sourceMappingURL=ssid.update.schema.js.map