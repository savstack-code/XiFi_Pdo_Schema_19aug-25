"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const dataAccountingSchema = new mongoose_1.Schema({
    identifier: {
        type: Number,
        required: true,
    },
    userName: {
        type: String,
        required: true,
    },
    startTime: {
        type: String,
    },
    sessionTime: {
        type: String,
    },
    dataUsed: {
        type: String,
    },
    calledStation: {
        type: String,
    },
    callingStation: {
        type: Number,
    },
    locationId: {
        type: String,
    },
    stopTime: {
        type: String,
    },
    terminateCause: {
        type: String,
    },
    planId: {
        type: String,
    },
    userPlanId: {
        type: String,
    },
    status: {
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
})
    .index({ identifier: 1 }, { unique: true });
exports.DataAccountingModel = mongoose_1.model("DataAccounting", dataAccountingSchema, "DataAccounting");
exports.default = exports.DataAccountingModel;
//# sourceMappingURL=dataAccounting.model.js.map