"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const dataUserPlanSchema = new mongoose_1.Schema({
    // id: {
    //   type: Number,
    //   required: true,
    // },
    userId: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
    },
    planId: {
        type: Number,
        required: true,
    },
    bandwidthLimit: {
        type: Number,
        required: true,
    },
    remainingData: {
        type: Number,
        required: true,
    },
    planExpiryDate: {
        type: Date,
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
    },
    modifiedBy: {
        type: String,
    },
}).index({ id: 1 }, { unique: true });
exports.DataUserPlanModel = mongoose_1.model("DataUserPlan", dataUserPlanSchema, "DataUserPlan");
exports.default = exports.DataUserPlanModel;
//# sourceMappingURL=dataUserPlan.model.js.map