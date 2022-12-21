"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const AppProvider_1 = __importDefault(require("./entities/AppProvider"));
const PdoaConfig_1 = __importDefault(require("./entities/PdoaConfig"));
const ApControllerConfig_1 = __importDefault(require("./entities/ApControllerConfig"));
const dotenv_1 = __importDefault(require("dotenv"));
const PdoaUser_1 = __importDefault(require("./entities/PdoaUser"));
dotenv_1.default.config();
class DatabaseProvider {
    static getConnection() {
        return __awaiter(this, void 0, void 0, function* () {
            if (DatabaseProvider.connection) {
                return DatabaseProvider.connection;
            }
            let connectionOpts = {
                type: 'mssql',
                host: process.env.DB_HOST || 'localhost',
                port: Number(process.env.DB_PORT) || 1433,
                username: process.env.DB_USERNAME || 'sa',
                password: process.env.DB_PASSWORD || 'ags@1',
                database: process.env.DB_NAME || 'testnode',
                entities: [
                    AppProvider_1.default,
                    PdoaConfig_1.default,
                    ApControllerConfig_1.default,
                    PdoaUser_1.default
                ],
                extra: {
                    trustedConnection: true
                },
                synchronize: false,
            };
            DatabaseProvider.connection = yield typeorm_1.createConnection(connectionOpts);
            return DatabaseProvider.connection;
        });
    }
}
exports.DatabaseProvider = DatabaseProvider;
//# sourceMappingURL=database.provider.js.map