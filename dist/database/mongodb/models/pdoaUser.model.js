"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const uuid_1 = require("uuid");
const pdoaUserSchema = new mongoose_1.Schema({
    id: { type: Number },
    pdoaId: {
        type: String,
        required: true,
        default: uuid_1.v4,
    },
    userName: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    emailId: {
        type: String,
    },
    validFrom: {
        type: Date,
    },
    validTo: {
        type: Date,
    },
    passwordExpiryDate: {
        type: Date,
    },
    status: {
        type: String,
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
});
exports.PdoaUserModel = mongoose_1.model("PdoaUser", pdoaUserSchema, "PdoaUser");
exports.default = exports.PdoaUserModel;
//# sourceMappingURL=pdoaUser.model.js.map