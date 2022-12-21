"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const uuid_1 = require("uuid");
const pdoaConfigSchema = new mongoose_1.Schema({
    id: { type: Number },
    pdoaId: {
        type: String,
        required: true,
        default: uuid_1.v4,
    },
    pdoaPublicKey: {
        type: String,
        required: true,
    },
    pdoaPrivateKey: {
        type: String,
        required: true,
    },
    cpUrl: String,
    keyExp: {
        type: Number,
        required: true,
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
    }
}).index({ pdoaId: 1 }, { unique: true });
exports.PdoaConfigModel = mongoose_1.model("PdoaConfig", pdoaConfigSchema, "PdoaConfig");
exports.default = exports.PdoaConfigModel;
//# sourceMappingURL=pdoaConfig.model.js.map