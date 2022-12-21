"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const express_1 = __importDefault(require("express"));
const fs_1 = __importDefault(require("fs"));
const https_1 = __importDefault(require("https"));
const utils_1 = require("./utils");
const controllers_1 = __importDefault(require("./controllers"));
const middleware_1 = __importDefault(require("./middleware"));
const errorHandlers_1 = __importDefault(require("./middleware/errorHandlers"));
const dotenv_1 = __importDefault(require("dotenv"));
const winston_logger_1 = __importDefault(require("./config/winston.logger"));
const mongo_provider_1 = require("./mongo.provider");
const schemaValidator_1 = require("./middleware/schemaValidator");
const apiDocs_1 = require("./middleware/apiDocs");
dotenv_1.default.config();
process.on("uncaughtException", (e) => {
    console.log(e);
    process.exit(1);
});
process.on("unhandledRejection", (err) => {
    if (err.message === "Topology was destroyed") {
        winston_logger_1.default.warn(`Mongodb Error: Topology was destroyed. Trying to Reconnect`);
        mongo_provider_1.reconnectMongodb();
    }
    if (err.code === 4601) {
        winston_logger_1.default.warn(`Mongodb reconnect Error: Trying to Reconnect`);
        mongo_provider_1.reconnectMongodb();
    }
    console.log(err);
    process.exit(1);
});
controllers_1.default.forEach((r) => {
    if (r.validationSchema && Array.isArray(r.handler)) {
        r.handler.unshift(schemaValidator_1.validateRequest(r.validationSchema));
    }
    apiDocs_1.convertToSwagger(r);
});
const app = express_1.default();
utils_1.applyMiddleware(middleware_1.default, app);
utils_1.applyRoutes(controllers_1.default, app);
utils_1.applyMiddleware(errorHandlers_1.default, app);
const { PORT = 3000 } = process.env;
const server = http_1.default.createServer(app);
server.listen(PORT, () => console.log(`Server is running http://localhost:${PORT}...`));
if (process.env.SSL_KEY && process.env.SSL_CERT && process.env.SSL_PORT) {
    try {
        const key = fs_1.default.readFileSync(process.env.SSL_KEY, "utf8");
        const cert = fs_1.default.readFileSync(process.env.SSL_CERT, "utf8");
        var credentials = { key, cert };
        var httpsServer = https_1.default.createServer(credentials, app);
        httpsServer.listen(process.env.SSL_PORT, () => {
            console.log(`HTTPS is running on port:${process.env.SSL_PORT}`);
        });
    }
    catch (err) {
        winston_logger_1.default.error("Unable to setup HTTPS:", err);
    }
}
//# sourceMappingURL=service.js.map