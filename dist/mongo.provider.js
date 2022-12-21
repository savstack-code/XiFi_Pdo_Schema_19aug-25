"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const winston_logger_1 = __importDefault(require("./config/winston.logger"));
const dbURL = process.env.MONGODB_URL || "mongodb://localhost:27017/mydb";
const dbName = process.env.MONGODB_DATABASE_NAME || "mydb";
mongoose_1.default.set("useCreateIndex", true);
mongoose_1.default.set("useFindAndModify", false);
mongoose_1.default.set("useCreateIndex", true);
mongoose_1.default.set("useUnifiedTopology", true);
function reconnectMongodb() {
    if (process.env.NODE_ENV !== "test") {
        winston_logger_1.default.debug(`Connecting mongodb...`);
        mongoose_1.default
            .connect(dbURL, { useNewUrlParser: true, dbName })
            .then(() => {
            winston_logger_1.default.debug(`Mongodb connected`);
        })
            .catch((err) => {
            winston_logger_1.default.error(`Error on connecting mongodb ${err.message}`);
        });
    }
}
exports.reconnectMongodb = reconnectMongodb;
reconnectMongodb();
//# sourceMappingURL=mongo.provider.js.map