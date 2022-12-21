"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const httpErrors_1 = require("../utils/httpErrors");
exports.checkDeleteSsidParams = (req, res, next) => {
    if (!req.params.identifier) {
        throw new httpErrors_1.HTTP400Error("Missing identifier parameter.");
    }
    else {
        next();
    }
};
exports.checkSsidParams = (req, res, next) => {
    if (!req.params.identifier) {
        throw new httpErrors_1.HTTP400Error("Missing identifier parameter.");
    }
    else if (isNaN(req.params.identifier)) {
        throw new httpErrors_1.HTTP400Error("Identifier parameter should be a number.");
    }
    else {
        next();
    }
};
//# sourceMappingURL=checks.js.map