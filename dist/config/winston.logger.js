"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_root_path_1 = __importDefault(require("app-root-path"));
const winston_1 = require("winston");
var options = {
    file: {
        level: 'info',
        filename: `${app_root_path_1.default}/log/app.log`,
        handleExceptions: true,
        json: true,
        maxsize: 5242880,
        maxFiles: 5,
        colorize: false,
        timestamp: true
    },
    fileDebug: {
        level: 'debug',
        levelOnly: true,
        filename: `${app_root_path_1.default}/log/app-debug.log`,
        handleExceptions: true,
        json: true,
        maxsize: 5242880,
        maxFiles: 5,
        colorize: false,
        timestamp: true
    },
    console: {
        level: 'debug',
        handleExceptions: true,
        json: false,
        colorize: true,
    },
};
const logger = winston_1.createLogger({
    format: winston_1.format.combine(winston_1.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss A'
    }), winston_1.format.json()),
    transports: [
        new winston_1.transports.File(options.file),
        new winston_1.transports.File(options.fileDebug),
        new winston_1.transports.Console(options.console)
    ],
    exitOnError: false,
});
exports.default = logger;
//# sourceMappingURL=winston.logger.js.map