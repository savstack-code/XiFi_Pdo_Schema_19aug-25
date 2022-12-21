"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const apControllerConfigSchema = new mongoose_1.Schema({
    id: {
        type: Number,
        required: true,
    },
    pdoaId: {
        type: String,
        required: true,
    },
    locationId: {
        type: String,
    },
    customerCode: {
        type: String,
    },
    apiBaseUrl: {
        type: String,
    },
    createUserUrlSegment: {
        type: String,
    },
    updateUserPolicyUrlSegment: {
        type: String,
    },
    apSource: {
        type: String,
    },
    createdOn: {
        type: Date,
    },
    modifiedOn: {
        type: Date,
    },
    createdBy: {
        type: String,
    },
    modifiedBy: {
        type: String,
    },
}).index({ id: 1 }, { unique: true });
exports.ApControllerConfigModel = mongoose_1.model("ApControllerConfig", apControllerConfigSchema, "ApControllerConfig");
exports.default = exports.ApControllerConfigModel;
//# sourceMappingURL=apControllerConfig.model.js.map