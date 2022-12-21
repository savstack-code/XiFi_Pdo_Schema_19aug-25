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
const data_accounting_controller_1 = require("./data.accounting.controller");
const winston_logger_1 = __importDefault(require("../../config/winston.logger"));
const routes = [
    {
        path: `/api/v${process.env.API_VERSION}/sessionnotify`,
        method: "post",
        description: "@deprecated",
        handler: [
            ({ query, body }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const saveRequest = body;
                    winston_logger_1.default.log("debug", JSON.stringify(body));
                    const result = yield data_accounting_controller_1.saveDataAccounting(saveRequest);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
];
exports.default = routes;
//# sourceMappingURL=routes.js.map