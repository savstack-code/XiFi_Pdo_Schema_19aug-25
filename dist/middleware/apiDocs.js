"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const joi_1 = __importDefault(require("joi"));
const joitoswagger_1 = require("./joitoswagger");
exports.defaultResponseSchema = joi_1.default.object({
    "200": joi_1.default.object({
        success: joi_1.default.boolean().required(),
        result: joi_1.default.object({}),
        statusCode: joi_1.default.string().valid("200").required(),
        errors: joi_1.default.array().items(joi_1.default.string()),
    }),
});
const defaultRespJoi = {};
const j2sResp = joitoswagger_1.parseToSwagger(exports.defaultResponseSchema);
if (j2sResp !== false) {
    for (const [name, jschema] of Object.entries(j2sResp.swagger.properties)) {
        defaultRespJoi[name] = {
            description: "Response structure",
            schema: jschema,
        };
    }
}
const apiURL = process.env.NODE_ENV === "production"
    ? `xifi-janwani.com:${process.env.SSL_PORT}`
    : `localhost:${process.env.PORT}`;
const swaggerObj = {
    basePath: "/",
    info: {
        title: "XIFI API Documentation",
        version: "1.0.0",
        description: "",
    },
    schemes: ["https", "http"],
    produces: ["application/json"],
    consumes: ["application/json", "multipart/form-data"],
    definitions: {},
    swagger: "2.0",
    externalDocs: {
        url: apiURL,
    },
    // securityDefinitions: {
    //   Bearer: {
    //     type: "apiKey",
    //     name: "Authorization",
    //     in: "header",
    //     description:
    //       "Authorization Tokens to be sent to the server in the format 'Bearer ${token}'",
    //   },
    // },
    // security: [
    //   {
    //     Bearer: [],
    //   },
    // ],
    paths: {},
};
function convertToSwagger({ path, tags, method, responses, validationSchema, description, summary, jwtAuth, }) {
    const { params, query, body, files } = validationSchema || {
        params: undefined,
        query: undefined,
        body: undefined,
        files: undefined,
    };
    const parameters = [];
    const reqMehtod = method || "get";
    if (jwtAuth) {
        parameters.push({
            type: "string",
            description: "JWT token",
            name: "Authorization",
            in: "header",
        });
    }
    if (params) {
        const sResp1 = joitoswagger_1.parseToSwagger(params);
        // logger.log("sresp1 in params", sResp1)
        if (sResp1 && sResp1.swagger) {
            // logger.log("params properties: ", sResp1.swagger.properties)
            const requiredParams = sResp1.swagger.required || [];
            const prop = sResp1.swagger.properties;
            for (const [name, schema] of Object.entries(prop)) {
                parameters.push({
                    name,
                    in: "path",
                    type: "string",
                    schema,
                    required: requiredParams.includes(name),
                });
            }
        }
    }
    if (query) {
        const sResp1 = joitoswagger_1.parseToSwagger(query);
        // logger.log("query: ", sResp1)
        if (sResp1 && sResp1.swagger) {
            // logger.log("params properties: ", sResp1.swagger.properties)
            const requiredParams = sResp1.swagger.required || [];
            const prop = sResp1.swagger.properties;
            for (const [name, schema] of Object.entries(prop)) {
                parameters.push({
                    name,
                    in: "query",
                    type: "string",
                    schema,
                    required: requiredParams.includes(name),
                });
            }
        }
    }
    if (body) {
        const sResp1 = joitoswagger_1.parseToSwagger(body);
        parameters.push({
            name: "body",
            in: "body",
            schema: sResp1 && sResp1.swagger,
        });
    }
    if (files) {
        const sRespFile = joitoswagger_1.parseToSwagger(files);
        if (sRespFile && sRespFile.swagger && sRespFile.swagger.properties) {
            for (const [fldname] of Object.entries(sRespFile.swagger.properties)) {
                parameters.push({
                    name: fldname,
                    in: "formData",
                    description: "File to upload",
                    required: sRespFile.swagger.required &&
                        sRespFile.swagger.required.indexOf(fldname),
                    type: "file",
                    format: "binary",
                });
            }
        }
    }
    if (typeof swaggerObj.paths[path] === "undefined") {
        swaggerObj.paths[path] = {};
    }
    swaggerObj.paths[path][reqMehtod] = {
        tags: tags || ["Others"],
        parameters,
        description,
        summary,
    };
    if (typeof responses !== "undefined") {
        const j2sResp = joitoswagger_1.parseToSwagger(responses);
        if (j2sResp !== false) {
            const responses1 = {};
            for (const [name, jschema] of Object.entries(j2sResp.swagger.properties)) {
                responses1[name] = {
                    description: "Response structure",
                    schema: jschema,
                };
            }
            swaggerObj.paths[path][reqMehtod].responses = responses1;
        }
    }
    else {
        swaggerObj.paths[path][reqMehtod].responses = defaultRespJoi;
    }
}
exports.convertToSwagger = convertToSwagger;
exports.handleAPIDocs = (router) => {
    // swaggerObj.host = `${process.env.HOST}:${process.env.PORT}`;
    router.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerObj));
};
//# sourceMappingURL=apiDocs.js.map