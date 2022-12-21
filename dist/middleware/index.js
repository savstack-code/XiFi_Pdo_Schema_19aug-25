"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("./common");
const apiDocs_1 = require("./apiDocs");
const logger_1 = require("./logger");
exports.default = [
    common_1.handleCors,
    common_1.handleBodyRequestParsing,
    common_1.handleCompression,
    apiDocs_1.handleAPIDocs,
    logger_1.handlelogs
];
//# sourceMappingURL=index.js.map