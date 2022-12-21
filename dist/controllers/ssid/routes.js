"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const ssid_controller_1 = require("./ssid.controller");
const schemaValidator_1 = require("../../middleware/schemaValidator");
const checks_1 = require("../../middleware/checks");
const routes = [
    {
        path: `/api/v${process.env.API_VERSION}/ssid`,
        method: "post",
        tags: ["SSID"],
        handler: [
            schemaValidator_1.validateSsidCreateRequest,
            ({ query, body }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const createRequest = body;
                    const result = yield ssid_controller_1.createSsid(createRequest);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
    {
        path: `/api/v${process.env.API_VERSION}/ssid/:identifier`,
        method: "put",
        tags: ["SSID"],
        handler: [
            checks_1.checkSsidParams,
            schemaValidator_1.validateSsidUpdateRequest,
            ({ query, params, body }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const identifier = params.identifier;
                    const updateRequest = body;
                    const result = yield ssid_controller_1.updateSsid(identifier, updateRequest);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
    {
        path: `/api/v${process.env.API_VERSION}/ssid/:identifier`,
        method: "get",
        tags: ["SSID"],
        handler: [
            checks_1.checkSsidParams,
            ({ query, body, params }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const result = yield ssid_controller_1.getSsidByIdentifier(params.identifier);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
    {
        path: `/api/v${process.env.API_VERSION}/ssid`,
        method: "get",
        tags: ["SSID"],
        handler: [
            schemaValidator_1.validateSsidFilterRequest,
            ({ query, body }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const result = yield ssid_controller_1.getSsids(query);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
    {
        path: `/api/v${process.env.API_VERSION}/ssid/:identifier`,
        method: "delete",
        tags: ["SSID"],
        handler: [
            checks_1.checkSsidParams,
            ({ query, params }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const result = yield ssid_controller_1.deleteSsid(params.identifier);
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