"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const generateSchema = new mongoose_1.Schema({
    collectionType: {
        type: String,
        required: true,
    },
    key: {
        type: Number,
        default: 0,
    },
});
exports.GenerateModel = mongoose_1.model("generate", generateSchema, "generate");
exports.default = exports.GenerateModel;
//# sourceMappingURL=generate.model.js.map