"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const dataPlanSchema = new mongoose_1.Schema({
    identifier: {
        type: Number,
        required: true,
        unique: true,
    },
    planName: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    planId: {
        type: Number,
        required: true,
    },
    planType: {
        type: String,
        required: true,
    },
    bandwidthLimit: {
        type: Number,
    },
    timeLimit: {
        type: Number,
    },
    renewalTime: {
        type: Number,
    },
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        required: true,
    },
    expiryDate: {
        type: Date,
    },
    macAddr: {
        type: Number,
    },
    tokenQuantity: {
        type: Number,
    },
    tokenValue: {
        type: Number,
    },
    maximumAdsPerDay: {
        type: Number,
    },
    validity: {
        type: Number,
    },
    uot: {
        type: String,
    },
    priceInRupees: {
        type: Number,
    },
    xiKasuTokens: {
        type: Number,
        required: true,
    },
    createdOn: {
        type: Date,
        default: Date.now,
    },
    modifiedOn: {
        type: Date,
        default: Date.now,
    },
    createdBy: {
        type: String,
        default: "System",
    },
    modifiedBy: {
        type: String,
    },
});
exports.DataPlanModel = mongoose_1.model("DataPlan", dataPlanSchema, "DataPlan");
exports.default = exports.DataPlanModel;
//# sourceMappingURL=dataPlan.model.js.map