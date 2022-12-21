"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const ssidSchema = new mongoose_1.Schema({
    providerID: { type: String, required: true },
    locationName: { type: String, required: true },
    state: { type: String, required: true },
    locationType: { type: String, required: true },
    cPURL: { type: String, required: true },
    latitude: { type: String, required: true },
    langitude: { type: String, required: true },
    address: { type: String, required: true },
    location: {
        type: { type: String, enum: ["Point"], default: "Point" },
        coordinates: { type: [Number], required: true },
    },
    deviceID: { type: String, required: true },
    status: { type: String, enum: ["Active", "InActive"], required: true },
    sSID: { type: String, required: true },
    openBetween: { type: String, required: true },
    avgSpeed: { type: Number, required: true },
    freeBand: { type: Number, required: true, default: 0 },
    paymentModes: { type: String, required: true },
    createdOn: { type: Date, default: Date.now },
    modifiedOn: Date,
    createdBy: { type: String, default: "ADMIN" },
    modifiedBy: String,
    loginScheme: String,
    description: String,
})
    .index({ status: 1 })
    .index({ providerID: 1 })
    .index({ deviceID: 1 }, { unique: true })
    .index({ location: "2dsphere" });
exports.SSIDModel = mongoose_1.model("ssids", ssidSchema, "ssids");
exports.default = exports.SSIDModel;
//# sourceMappingURL=ssid.model.js.map