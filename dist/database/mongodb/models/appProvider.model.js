"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const uuid_1 = require("uuid");
const appProviderSchema = new mongoose_1.Schema({
    id: {
        type: Number,
        required: true,
    },
    appProviderId: {
        type: String,
        required: true,
        default: uuid_1.v4
    },
    authUrl: {
        type: String,
    },
    email: {
        type: String,
    },
    phone: {
        type: String,
    },
    name: {
        type: String,
    },
    rating: {
        type: Number,
    },
    keyCertificate: {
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
    .index({ id: 1 }, { unique: true })
    .index({ appProviderId: 1 }, { unique: true });
exports.AppProviderModel = mongoose_1.model("AppProvider", appProviderSchema, "AppProvider");
exports.default = exports.AppProviderModel;
//# sourceMappingURL=appProvider.model.js.map