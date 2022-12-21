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
const captive_portal_controller_1 = require("./captive.portal.controller");
const schemaValidator_1 = require("../../middleware/schemaValidator");
const auth_schema_1 = require("../../schema/auth.schema");
const captive_portal_service_1 = require("../../services/captive.portal.service");
const auth_schema_2 = require("../../schema/auth.schema");
const activate_internet_schema_1 = require("../../schema/activate.internet.schema");
const routes = [
    {
        path: "/api/v1/CPAuthentication/:pdoaId?",
        tags: ["CPAuthentication"],
        method: "get",
        validationSchema: auth_schema_2.cpAuthSchema,
        handler: [
            ({ query, params }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const result = yield captive_portal_controller_1.cpAuthentication(query.waniapptoken, params.pdoaId);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
    {
        path: "/api/v1/updateuserpolicy",
        tags: ["CPAuthentication"],
        method: "post",
        handler: [
            schemaValidator_1.validateUpdateUserPolicyRequest,
            ({ query, params, body }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const result = yield captive_portal_controller_1.allowUserPolicy(body);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
    {
        path: "/api/v1/stopSession",
        tags: ["CPAuthentication"],
        method: "delete",
        validationSchema: auth_schema_1.stopSessionSchema,
        description: "Call stop request to AAA server",
        handler: [
            ({ body }, res, next) => __awaiter(this, void 0, void 0, function* () {
                try {
                    const result = yield captive_portal_service_1.captivePortalService.stopUserSession(body);
                    // const result = await allowUserPolicy(body);
                    res.status(200).send(result);
                }
                catch (error) {
                    next(error);
                }
            }),
        ],
    },
    {
        path: "/api/v1/activateInternet",
        tags: ["CPAuthentication"],
        method: "post",
        validationSchema: activate_internet_schema_1.activateInternetSchema,
        responses: activate_internet_schema_1.activateInternetResp,
        description: "Call RailTel server to activate user's internet (Only for RailTel)",
        handler: [
            ({ body }, res) => __awaiter(this, void 0, void 0, function* () {
                const result = yield captive_portal_service_1.captivePortalService.activateInternet(body);
                res.status(200).send(result);
            }),
        ],
    },
];
exports.default = routes;
//# sourceMappingURL=routes.js.map