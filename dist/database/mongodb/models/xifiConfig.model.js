"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const uuid_1 = require("uuid");
const xifiConfigSchema = new mongoose_1.Schema({
    id: {
        type: Number,
        required: true,
    },
    xifiPdoaId: {
        type: String,
        required: true,
        default: uuid_1.v4
    },
    xifiPdoaPublicKey: {
        type: String,
        required: true,
    },
    xifiPdoaPrivateKey: {
        type: String,
        required: true,
    },
    keyExp: {
        type: String,
    },
    cpUrl: {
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
exports.XifiConfigModel = mongoose_1.model("XifiConfig", xifiConfigSchema, "XifiConfig");
exports.default = exports.XifiConfigModel;
//# sourceMappingURL=xifiConfig.model.js.map