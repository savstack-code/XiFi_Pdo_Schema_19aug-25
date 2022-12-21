"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const joiErrors_1 = require("../../../utils/joiErrors");
exports.updateUserPolicyRequestSchema = joi_1.default.object().keys({
    pdoaId: joi_1.default.string()
        .regex(/^(\{{0,1}([0-9a-fA-F]){8}-([0-9a-fA-F]){4}-([0-9a-fA-F]){4}-([0-9a-fA-F]){4}-([0-9a-fA-F]){12}\}{0,1})$/)
        .required()
        .label("Pdoa Id")
        .error((errors) => joiErrors_1.JoiErrors(errors)),
    userName: joi_1.default.string()
        .required()
        .label("User Name")
        .error((errors) => joiErrors_1.JoiErrors(errors)),
    userId: joi_1.default.string()
        .required()
        .label("User Id")
        .error((errors) => joiErrors_1.JoiErrors(errors)),
    planId: joi_1.default.string()
        .optional()
        .label("Plan Id")
        .error((errors) => joiErrors_1.JoiErrors(errors)),
    planType: joi_1.default.string()
        .optional()
        .label("Plan Type")
        .error((errors) => joiErrors_1.JoiErrors(errors)),
    time: joi_1.default.number()
        .optional()
        .label("Time")
        .error((errors) => joiErrors_1.JoiErrors(errors)),
    bandwidth: joi_1.default.string()
        .required()
        .label("Bandwidth")
        .error((errors) => joiErrors_1.JoiErrors(errors)),
    mobileNumber: joi_1.default.string().label("Mobile Number"),
});
//# sourceMappingURL=update.user.policy.request.schema.js.map