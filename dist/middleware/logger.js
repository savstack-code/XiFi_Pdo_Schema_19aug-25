"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const morgan_1 = __importDefault(require("morgan"));
const winston_logger_1 = __importDefault(require("../config/winston.logger"));
class LoggerStream {
    write(message) {
        winston_logger_1.default.info(message.substring(0, message.lastIndexOf('\n')));
    }
}
exports.handlelogs = (router) => router.use(morgan_1.default("combined", { stream: new LoggerStream() }));
//# sourceMappingURL=logger.js.map