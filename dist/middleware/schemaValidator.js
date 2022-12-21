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
const joi_1 = __importDefault(require("joi"));
const lodash_1 = __importDefault(require("lodash"));
const ssid_schema_1 = require("../schema/ssid.schema");
const service_response_1 = require("../models/response/service.response");
const httpErrors_1 = require("../utils/httpErrors");
const user_schema_1 = require("../schema/user.schema");
const joiErrors_1 = require("../utils/joiErrors");
// Joi validation options
const _validationOptions = {
    abortEarly: false,
    allowUnknown: false,
    stripUnknown: false,
};
const getValidationErrors = (errors) => {
    const serviceResponse = new service_response_1.ServiceResponse();
    lodash_1.default.forEach(errors, (item, key) => {
        serviceResponse.errors.push(item.message);
    });
    return serviceResponse;
};
const validateWithPromise = (object, schema, stripUnknown = true) => __awaiter(this, void 0, void 0, function* () {
    return new Promise((resolve, reject) => {
        try {
            const jRes = schema
                .error((errors) => joiErrors_1.JoiErrors(errors))
                .validate(object, _validationOptions);
            if (jRes.error) {
                return reject(jRes.error);
            }
            resolve(jRes.value);
        }
        catch (err) {
            reject(err);
        }
    });
});
exports.validateRequest = (joiSchema) => (req, res, next) => __awaiter(this, void 0, void 0, function* () {
    const promises = [];
    const keysValidated = [];
    if (joiSchema.body) {
        keysValidated.push("body");
        promises.push(validateWithPromise(req.body, joiSchema.body));
    }
    if (joiSchema.params) {
        keysValidated.push("params");
        promises.push(validateWithPromise(req.params, joiSchema.params));
    }
    if (joiSchema.query) {
        keysValidated.push("query");
        promises.push(validateWithPromise(req.query, joiSchema.query));
    }
    if (joiSchema.files) {
        keysValidated.push("files");
        promises.push(validateWithPromise(req.files, joiSchema.files, false));
    }
    try {
        const data = yield Promise.all(promises);
        keysValidated.forEach((key, index) => {
            req[key] = data[index];
        });
        next();
    }
    catch (error) {
        const resultObject = getValidationErrors(error.details);
        res.status(200).send(resultObject);
        // logger.log(
        //   "JoiError:",
        //   error.message,
        //   "Fields:",
        //   keysValidated.map((f) => ({ [f]: req[f] }))
        // );
        // const details = error.details ? formatMessage(error.details) : [];
        // res.status(400).json({
        //   status: 0,
        //   message: `Invalid input: ${details.map((d) => d.message).join(", ")}.`,
        //   details,
        // });
    }
});
const validateWithJoy = (req, res, next, schema, fromBody = true) => {
    let data = fromBody ? req.body : req.query;
    const result = joi_1.default.validate(data, schema, _validationOptions);
    let serviceResponse = new service_response_1.ServiceResponse();
    if (result.error) {
        let resultObject = getValidationErrors(result.error.details);
        res.status(200).send(resultObject);
    }
    else {
        next();
    }
};
exports.validateSsidCreateRequest = (req, res, next) => {
    validateWithJoy(req, res, next, ssid_schema_1.ssidCreateSchema);
};
exports.validateSsidUpdateRequest = (req, res, next) => {
    if (Object.keys(req.body).length > 0) {
        validateWithJoy(req, res, next, ssid_schema_1.ssidUpdateSchema);
    }
    else {
        throw new httpErrors_1.HTTP400Error("Invalid data to update.");
    }
};
exports.validateSsidFilterRequest = (req, res, next) => {
    validateWithJoy(req, res, next, ssid_schema_1.ssidFilterSchema, false);
};
exports.validateUpdateUserPolicyRequest = (req, res, next) => {
    validateWithJoy(req, res, next, user_schema_1.updateUserPolicyRequestSchema);
};
//# sourceMappingURL=schemaValidator.js.map