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
// import { DatabaseProvider } from "../database/database.provider";
const ap_controller_config_repository_1 = require("../database/mongodb/repositories/ap.controller.config.repository");
const winston_logger_1 = __importDefault(require("../config/winston.logger"));
const httpErrors_1 = require("../utils/httpErrors");
const service_response_1 = require("../models/response/service.response");
const railtel_pdoa_data_service_1 = require("./railtel.pdoa.data.service");
const xifi_pdoa_data_service_1 = require("./xifi.pdoa.data.service");
class PdoaDataService {
    constructor() {
        this.apControllerConfigRepository = new ap_controller_config_repository_1.ApControllerConfigRepository();
    }
    createUserInApController(pdoaId, userId, planType, mobileNumber, macAddr) {
        return __awaiter(this, void 0, void 0, function* () {
            let dataUserCreateResponse = {
                success: false,
                userName: "",
                password: "",
                errors: [],
            };
            let data;
            // const connection = await DatabaseProvider.getConnection();
            // let apControllerConfigRepository = await connection.getCustomRepository(
            //   ApControllerConfigRepository
            // );
            let apControllerConfig = yield this.apControllerConfigRepository.findOne(pdoaId);
            if (apControllerConfig) {
                if (apControllerConfig.apSource == "XiFi") {
                    const xifi = new xifi_pdoa_data_service_1.XifiPdoaDataService();
                    data = yield xifi.createUserInApController(apControllerConfig, userId, planType);
                }
                else if (apControllerConfig.apSource == "RailTel") {
                    const railtel = new railtel_pdoa_data_service_1.RailtelPdoaDataService();
                    data = yield railtel.createUserInApController(apControllerConfig, userId, planType, mobileNumber, macAddr);
                }
                if (data) {
                    dataUserCreateResponse.success = true;
                    dataUserCreateResponse.userName = data.userName;
                    dataUserCreateResponse.password = data.password;
                    return dataUserCreateResponse;
                }
                else {
                    dataUserCreateResponse.success = false;
                    dataUserCreateResponse.errors.push("User Not created in AP Controller.");
                    return dataUserCreateResponse;
                }
            }
            let errorMessage = "Unable to find APConroller information id:" + pdoaId;
            winston_logger_1.default.error(errorMessage);
            throw new httpErrors_1.HTTP404Error(errorMessage);
        });
    }
    updateUserPolicyInApController(updateUserPolicyRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            // const connection = await DatabaseProvider.getConnection();
            // let apControllerConfigRepository = await connection.getCustomRepository(
            //   ApControllerConfigRepository
            // );
            let apControllerConfig = yield this.apControllerConfigRepository.findOne(updateUserPolicyRequest.pdoaId);
            let apPlanId = process.env.XIFI_AP_PLAN_ID
                ? process.env.XIFI_AP_PLAN_ID
                : "1864";
            if (updateUserPolicyRequest.planId) {
                let xifiFreePlanExtraTime = parseInt(process.env.XIFI_FREE_PLAN_EXTRA_TIME
                    ? process.env.XIFI_FREE_PLAN_EXTRA_TIME
                    : "0");
                let planExpiryDate;
                let remainingData = "0";
                if (process.env.XIFI_FREE_PLAN != updateUserPolicyRequest.planId) {
                    let xifiFreePlanExpirayTime = new Date().setSeconds(parseInt(updateUserPolicyRequest.time ? updateUserPolicyRequest.time : "0") + xifiFreePlanExtraTime);
                    planExpiryDate = new Date(xifiFreePlanExpirayTime);
                }
                if (apControllerConfig) {
                    let dataUserPolicyModel = {
                        apiBaseUrl: apControllerConfig.apiBaseUrl || "",
                        customerCode: apControllerConfig.customerCode || "",
                        timeLimit: updateUserPolicyRequest.time
                            ? updateUserPolicyRequest.time
                            : "0",
                        bandwidthLimit: remainingData,
                        // read username from pdoaUser Table //
                        userName: updateUserPolicyRequest.userName,
                        apPlanId: apPlanId,
                        expiryDate: planExpiryDate,
                        mobileNumber: updateUserPolicyRequest.mobileNumber,
                    };
                    let dataUserPolicyResponse = yield this.updateUserPolicy(apControllerConfig.updateUserPolicyUrlSegment || "", dataUserPolicyModel, apControllerConfig.apSource || "");
                    if (dataUserPolicyResponse.success) {
                        return dataUserPolicyResponse;
                    }
                }
            }
            if (updateUserPolicyRequest.planType &&
                updateUserPolicyRequest.planType == "XiFiConnect") {
                let expiryDays = process.env.XIFI_CONNECT_EXPIRY
                    ? parseInt(process.env.XIFI_CONNECT_EXPIRY)
                    : 30;
                let xiFiConnectExpirayTime = new Date().setSeconds(expiryDays * 24 * 60 * 60);
                let planExpiryDate = new Date(xiFiConnectExpirayTime);
                if (apControllerConfig) {
                    let dataUserPolicyModel = {
                        apiBaseUrl: apControllerConfig.apiBaseUrl || "",
                        customerCode: apControllerConfig.customerCode || "",
                        timeLimit: updateUserPolicyRequest.time
                            ? updateUserPolicyRequest.time
                            : "0",
                        bandwidthLimit: updateUserPolicyRequest.bandwidth,
                        userName: updateUserPolicyRequest.userName,
                        apPlanId: apPlanId,
                        expiryDate: planExpiryDate,
                        mobileNumber: updateUserPolicyRequest.mobileNumber,
                    };
                    let dataUserPolicyResponse = yield this.updateUserPolicy(apControllerConfig.updateUserPolicyUrlSegment || "", dataUserPolicyModel, apControllerConfig.apSource || "");
                    return dataUserPolicyResponse;
                }
            }
            return serviceResponse;
        });
    }
    updateUserPolicy(updateUserPolicyUrlSegment, dataUserPolicyModel, apsource) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            let updatePolicyResponse;
            if (apsource == "XiFi") {
                const xifi = new xifi_pdoa_data_service_1.XifiPdoaDataService();
                updatePolicyResponse = yield xifi.updateUserPolicy(updateUserPolicyUrlSegment, dataUserPolicyModel);
            }
            else if (apsource == "RailTel") {
                const railtel = new railtel_pdoa_data_service_1.RailtelPdoaDataService();
                updatePolicyResponse = yield railtel.updateUserPolicy(updateUserPolicyUrlSegment, dataUserPolicyModel);
            }
            //logger.info(updatePolicyResponse?.result);
            if (updatePolicyResponse) {
                serviceResponse.success = true;
                serviceResponse.statusCode = "200";
                serviceResponse.result = {
                    userName: dataUserPolicyModel.userName,
                    message: "Successfully updated user policy.",
                };
                return serviceResponse;
            }
            serviceResponse.success = false;
            serviceResponse.statusCode = "400";
            //serviceResponse.errors.push(updatePolicyRespon);
            serviceResponse.errors.push("Error occured while updating user policy.");
            return serviceResponse;
        });
    }
}
exports.PdoaDataService = PdoaDataService;
exports.pdoaDataService = new PdoaDataService();
//# sourceMappingURL=pdoa.data.service.js.map