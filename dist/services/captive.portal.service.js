"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const crypto = __importStar(require("crypto"));
const request_promise_1 = __importDefault(require("request-promise"));
const url_1 = __importDefault(require("url"));
// import { DatabaseProvider } from "../database/database.provider";
const pdoa_config_repository_1 = require("../database/mongodb/repositories/pdoa.config.repository");
const ap_controller_config_repository_1 = require("../database/mongodb/repositories/ap.controller.config.repository");
const app_provider_repository_1 = require("../database/mongodb/repositories/app.provider.repository");
const dotenv_1 = __importDefault(require("dotenv"));
const winston_logger_1 = __importDefault(require("../config/winston.logger"));
const httpErrors_1 = require("../utils/httpErrors");
const pdoa_data_service_1 = require("./pdoa.data.service");
const service_response_1 = require("../models/response/service.response");
const railtel_pdoa_data_service_1 = require("./railtel.pdoa.data.service");
dotenv_1.default.config();
let PDOA_ID = null, PDOA_PRIVATE_KEY = null, PDOA_PUBLIC_KEY = null;
var PDOA_SUCCESS_REDIRECT_PAGE = process.env.XIFI_LAUNCH_URL;
class CaptivePortalService {
    constructor() {
        this.railTelPdoaService = new railtel_pdoa_data_service_1.RailtelPdoaDataService();
        this.pdoaConfigRepository = new pdoa_config_repository_1.PdoaConfigRepository();
        this.apControllerConfigRepository = new ap_controller_config_repository_1.ApControllerConfigRepository();
        this.appProviderRepository = new app_provider_repository_1.AppProviderRepository();
    }
    cpAuthentication(waniapptoken, pdoaId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                let serviceResponse = new service_response_1.ServiceResponse();
                console.log("START");
                winston_logger_1.default.info("handleCPURL, waniapptoken:" + waniapptoken);
                waniapptoken = waniapptoken.split(" ").join("+");
                // get app provider id
                let appProviderId = waniapptoken.substring(0, waniapptoken.indexOf("|"));
                let requestPacket = waniapptoken.substring(waniapptoken.indexOf("|") + 1);
                console.log("pmwani/providerId", appProviderId, requestPacket);
                if (appProviderId == null ||
                    requestPacket == null ||
                    appProviderId == "" ||
                    requestPacket == "") {
                    throw new httpErrors_1.HTTP400Error("Invalid waniapptoken.");
                }
                // const connection = await DatabaseProvider.getConnection();
                // const pdoaConfigRepository = connection.getCustomRepository(
                //   PdoaConfigRepository
                // );
                pdoaId = pdoaId != undefined ? pdoaId : process.env.DEFAULT_PDOA_ID;
                if (!pdoaId) {
                    const errorMessage = "PDOA id required";
                    winston_logger_1.default.error(errorMessage);
                    throw new httpErrors_1.HTTP404Error(errorMessage);
                }
                let pdoaConfig = yield this.pdoaConfigRepository.findOne(pdoaId);
                console.log("pdoConfig", pdoaConfig);
                let keyExp = null;
                if (pdoaConfig) {
                    PDOA_ID = pdoaConfig.pdoaId;
                    PDOA_PRIVATE_KEY = pdoaConfig.pdoaPrivateKey;
                    PDOA_PUBLIC_KEY = pdoaConfig.pdoaPublicKey;
                    keyExp = pdoaConfig.keyExp;
                }
                else {
                    throw new httpErrors_1.HTTP404Error("Invalid PdoaId.");
                }
                // const appProviderRepository = connection.getCustomRepository(
                //   AppProviderRepository
                // );
                let appProvider = yield this.appProviderRepository.findOne(appProviderId);
                console.log("appProvider", appProvider);
                let authUrl = null;
                if (appProvider) {
                    authUrl = appProvider.authUrl;
                }
                if (authUrl == null) {
                    let errorMessage = "Unable to find app provider information in WANI registry with id:" +
                        appProviderId;
                    winston_logger_1.default.error(errorMessage);
                    throw new httpErrors_1.HTTP404Error(errorMessage);
                }
                console.log("buffer start", requestPacket);
                var bufferFrom64 = Buffer.from(requestPacket, "base64");
                console.log("buffer end", bufferFrom64);
                var waniPdoaToken = "";
                if (process.env.RSA_CHUNKS && process.env.RSA_CHUNKS == "true") {
                    console.log("in if RSA CHUNK");
                    let encryptedWaniAppToken = this.chunksPrivateEncrypt(waniapptoken, PDOA_PRIVATE_KEY, crypto.constants.RSA_PKCS1_PADDING);
                    let base64EncryptedWaniAppToken = encryptedWaniAppToken.toString("base64");
                    waniPdoaToken =
                        PDOA_ID + "|" + keyExp + "|" + base64EncryptedWaniAppToken;
                    console.log("if waniPdoaToken", waniPdoaToken);
                }
                else {
                    console.log("else if RSA CHUNK");
                    let encryptedWaniAppToken = this.privateEncrypt(bufferFrom64, PDOA_PRIVATE_KEY, crypto.constants.RSA_NO_PADDING);
                    let base64EncryptedWaniAppToken = encryptedWaniAppToken.toString("base64");
                    waniPdoaToken =
                        PDOA_ID + "|" + keyExp + "|" + base64EncryptedWaniAppToken;
                    console.log("else waniPdoaToken", waniPdoaToken);
                }
                var authURLWithWaniApptoken = authUrl + "?wanipdoatoken=" + waniPdoaToken;
                console.log("authURL : ", authURLWithWaniApptoken);
                winston_logger_1.default.info("About to send request to auth server with url:" +
                    authURLWithWaniApptoken);
                const response = yield request_promise_1.default(authURLWithWaniApptoken);
                let appProviderResponseObject = JSON.parse(response);
                if (appProviderResponseObject.success &&
                    appProviderResponseObject.result) {
                    winston_logger_1.default.info(`got AUTH response from APP server: ${JSON.stringify(appProviderResponseObject.result)}`);
                    let userId = appProviderResponseObject.result.userId;
                    let createResponse = yield pdoa_data_service_1.pdoaDataService.createUserInApController(pdoaId, userId, "XiFiFree", appProviderResponseObject.result.mobileNumber, appProviderResponseObject.result.macAddr);
                    console.log(" create", createResponse);
                    if (createResponse.success) {
                        serviceResponse.success = true;
                        serviceResponse.statusCode = "200";
                        serviceResponse.result.userId = createResponse.userName;
                        serviceResponse.result.password = createResponse.password;
                        serviceResponse.result.paymentUrl =
                            appProviderResponseObject.result.paymentUrl;
                        serviceResponse.result.launchingUrl =
                            appProviderResponseObject.result.launchingUrl;
                    }
                    else {
                        winston_logger_1.default.error(createResponse.errors.join(","));
                        throw new httpErrors_1.HTTP400Error(createResponse.errors[0]);
                    }
                }
                else {
                    winston_logger_1.default.error(appProviderResponseObject.errors.join(","));
                    throw new httpErrors_1.HTTP400Error(appProviderResponseObject.errors[0]);
                }
                console.log(188, serviceResponse);
                return serviceResponse;
            }
            catch (error) {
                winston_logger_1.default.error(error.message);
                console.log(" error ", error.message);
                throw new httpErrors_1.HTTP400Error("Invalid waniapptoken.");
            }
        });
    }
    privateEncrypt(data, privateKey, padding) {
        let buffer = Buffer.from(data);
        //let keyOptions = { key: privateKey, padding: crypto.constants.RSA_PKCS1_PADDING };//crypto.constants.RSA_NO_PADDING
        let keyOptions = { key: privateKey, padding: padding };
        let encryptedBufer = crypto.privateEncrypt(keyOptions, buffer);
        return encryptedBufer;
    }
    privateDecrypt(data, privateKey, padding) {
        let buffer = Buffer.from(data);
        let keyOptions = { key: privateKey, padding: padding };
        let decryptedBufer = crypto.privateDecrypt(keyOptions, buffer);
        return decryptedBufer;
    }
    chunksPrivateEncrypt(data, privateKey, padding) {
        let byteLength = process.env.RSA_BYTE_LENGTH
            ? process.env.RSA_BYTE_LENGTH
            : 256;
        let size = parseInt(byteLength);
        let chunks = data.match(new RegExp(`.{1,${size}}`, "g"));
        let arrayBuffer = [];
        let keyOptions = { key: privateKey, padding: padding };
        for (let i = 0; i < chunks.length; i++) {
            let chunkBuffer = Buffer.from(chunks[i], "utf8");
            let encryptedBufer = crypto.privateEncrypt(keyOptions, chunkBuffer);
            arrayBuffer[i] = encryptedBufer;
        }
        return Buffer.concat(arrayBuffer);
    }
    stopUserSession(reqBody) {
        return __awaiter(this, void 0, void 0, function* () {
            const serviceResponse = new service_response_1.ServiceResponse();
            // const connection = await DatabaseProvider.getConnection();
            // const apControllerConfigRepository = connection.getCustomRepository(
            //   ApControllerConfigRepository
            // );
            const apControllerConfig = yield this.apControllerConfigRepository.find();
            if (apControllerConfig.length < 0 || apControllerConfig[0].apiBaseUrl === undefined) {
                serviceResponse.errors.push("No ApControllerConfig found!");
                return serviceResponse;
            }
            const rPath = url_1.default.parse(apControllerConfig[0].apiBaseUrl);
            //http://xifi.wifi-soft.com/wifilan/rest-api/close_sessions.php
            const uri = `${rPath.protocol}//${rPath.host}/wifilan/rest-api/close_sessions.php`;
            winston_logger_1.default.info(`Calling AAA on : ${uri}`);
            const userPolicyRequestOptions = {
                method: "POST",
                uri,
                body: {
                    CustomerCode: apControllerConfig[0].customerCode,
                    UserName: reqBody.ApUserName,
                },
                json: true,
            };
            const aaaResp = yield request_promise_1.default(userPolicyRequestOptions);
            winston_logger_1.default.info(`got response from AAA server: ${JSON.stringify(aaaResp)}`);
            try {
                const aaaRespOb = typeof aaaResp === "string" ? JSON.parse(aaaResp) : aaaResp;
                if (aaaRespOb.ret_code === 1) {
                    serviceResponse.success = true;
                    serviceResponse.statusCode = "200";
                }
            }
            catch (err) {
                winston_logger_1.default.info(`Got error from AAA server but returning success from PDOA ${err.message}`);
                // serviceResponse.errors.push("Unable to parse AAA server resp");
            }
            serviceResponse.success = true;
            serviceResponse.statusCode = "200";
            return serviceResponse;
        });
    }
    activateInternet(reqBody) {
        return this.railTelPdoaService.activateInternet(reqBody);
    }
}
exports.CaptivePortalService = CaptivePortalService;
exports.captivePortalService = new CaptivePortalService();
//# sourceMappingURL=captive.portal.service.js.map