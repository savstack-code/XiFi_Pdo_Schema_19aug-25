"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    userID: {
        type: String,
        required: true,
    },
    objectType: {
        type: String,
        required: true,
        default: "USER",
    },
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    password: {
        type: String,
        required: true,
    },
    deviceID: {
        type: String,
    },
    validFrom: {
        type: Date,
        required: true,
    },
    validTo: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        required: true,
    },
    userType: {
        type: String,
    },
    mobileNumber: {
        type: String,
        required: true,
    },
    logonName: {
        type: String,
    },
    emailID: {
        type: String,
        required: true,
    },
    reportingUserID: {
        type: String,
    },
    image: {
        type: String,
    },
    address: {
        type: String,
    },
    pincode: {
        type: Number,
    },
    apUserName: {
        type: String,
    },
    apPassword: {
        type: String,
    },
    currentPlanId: {
        type: String,
    },
    createdOn: {
        type: Date,
        default: Date.now,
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
    gender: {
        type: String,
    },
    emailValidationFlag: {
        type: String,
    },
    passwordExpiryDate: {
        type: Date,
    }
}).index({ userID: 1 }, { unique: true });
exports.UserModel = mongoose_1.model("User", userSchema, "User");
exports.default = exports.UserModel;
//# sourceMappingURL=user.model.js.map