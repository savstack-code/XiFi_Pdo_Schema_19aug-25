"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const joiErrors_1 = require("../utils/joiErrors");
exports.ssidCreateSchema = joi_1.default.object()
    .keys({
    locationName: joi_1.default.string()
        .required()
        .label("Location Name")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    state: joi_1.default.string()
        .required()
        .label("State")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    type: joi_1.default.string()
        .required()
        .label("Type")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    latitude: joi_1.default.string()
        .required()
        .label("Latitude")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    langitude: joi_1.default.string()
        .required()
        .label("langitude")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    address: joi_1.default.string()
        .required()
        .label("Address")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    deviceId: joi_1.default.string()
        .required()
        .label("Device Id")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    status: joi_1.default.string()
        .required()
        .label("Status")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    ssid: joi_1.default.string()
        .required()
        .label("SSID")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    openBetween: joi_1.default.string()
        .required()
        .label("Open Between")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    avgSpeed: joi_1.default.number()
        .required()
        .allow(0)
        .integer()
        .label("Avg Speed")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    freeBand: joi_1.default.number()
        .required()
        .allow(0)
        .integer()
        .label("Free Band")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    paymentModes: joi_1.default.string()
        .allow("")
        .optional()
        .label("Payment Modes")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    description: joi_1.default.string()
        .allow("")
        .optional()
        .label("Description")
        .error(errors => joiErrors_1.JoiErrors(errors)),
    loginScheme: joi_1.default.string()
        .allow("")
        .optional()
        .label("Login Scheme")
        .error(errors => joiErrors_1.JoiErrors(errors))
})
    .unknown(false)
    .error(errors => joiErrors_1.JoiErrors(errors));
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
//# sourceMappingURL=ssid.schema.js.map