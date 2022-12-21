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
const request_promise_1 = __importDefault(require("request-promise"));
const pdoa_user_repository_1 = require("../database/mongodb/repositories/pdoa.user.repository");
const winston_logger_1 = __importDefault(require("../config/winston.logger"));
const generate_password_1 = __importDefault(require("generate-password"));
const service_response_1 = require("../models/response/service.response");
class RailtelPdoaDataService {
    constructor() {
        this.pdoaUserRepository = new pdoa_user_repository_1.PdoaUserRepository();
    }
    createUserInApController(apControllerConfig, userId, planType, mobileNumber, macAddr) {
        return __awaiter(this, void 0, void 0, function* () {
            let dataUserCreateResponse = {
                success: false,
                userName: "",
                password: "",
                errors: [],
            };
            if (!mobileNumber) {
                winston_logger_1.default.error("Mobile number is required for RailTel");
                dataUserCreateResponse.errors.push("Mobile number is required");
                return dataUserCreateResponse;
            }
            if (!process.env.AAA_RAILTEL_REG_URL) {
                winston_logger_1.default.error("AAA_RAILTEL_REG_URL not found in env ");
                dataUserCreateResponse.errors.push("Invalid configuration for RailTel");
                return dataUserCreateResponse;
            }
            let xifiUserName = `${userId}@xifi`;
            // const connection = await DatabaseProvider.getConnection();
            // let pdoaUserRepository = await connection.getCustomRepository(
            //   PdoaUserRepository
            // );
            let pdoaUser = yield this.pdoaUserRepository.findByUserName(apControllerConfig.pdoaId, xifiUserName);
            if (!pdoaUser) {
                let userPassword = generate_password_1.default.generate({
                    length: 8,
                    numbers: true,
                });
                const reqOption = {
                    method: "POST",
                    headers: {
                        username: process.env.AAA_RAILTEL_username,
                        password: process.env.AAA_RAILTEL_password,
                    },
                    url: process.env.AAA_RAILTEL_REG_URL,
                    body: {
                        name: xifiUserName,
                        mobileno: mobileNumber.slice(-10),
                        macAddr: macAddr || "12:12:12:23:23:10",
                        password: userPassword,
                        pinCode: "",
                        idProofType: "",
                        idProofNum: "",
                        userIp: "localhost",
                        validateOTP: "",
                        accountType: "3",
                        createledger: true,
                        nasPortId: process.env.AAA_RAILTEL_nasPortId,
                        customerId: process.env.AAA_RAILTEL_customerId,
                    },
                    json: true,
                };
                // {headers: headers, url: url, form: form, method: 'POST'}
                winston_logger_1.default.info(`Got MAC Address from APP server: ${macAddr}`);
                winston_logger_1.default.info(`Sending request to RailTel server: ${reqOption.url}`);
                const apControllerCretaeUserResponse = yield request_promise_1.default(reqOption);
                winston_logger_1.default.info(`Got response from RailTel server: ${JSON.stringify(apControllerCretaeUserResponse)}`);
                if (apControllerCretaeUserResponse &&
                    apControllerCretaeUserResponse.success) {
                    let pdoaUserRequest = {
                        pdoaId: apControllerConfig.pdoaId,
                        userName: xifiUserName,
                        password: userPassword,
                    };
                    pdoaUser = yield this.pdoaUserRepository.createAndSave(pdoaUserRequest);
                    dataUserCreateResponse.success = true;
                    dataUserCreateResponse.userName = xifiUserName;
                    dataUserCreateResponse.password = userPassword;
                    return dataUserCreateResponse;
                }
                dataUserCreateResponse.success = false;
                dataUserCreateResponse.errors.push("User Not created in AP Controller.");
                return dataUserCreateResponse;
            }
            dataUserCreateResponse.success = true;
            dataUserCreateResponse.userName = pdoaUser.userName;
            dataUserCreateResponse.password = pdoaUser.password;
            return dataUserCreateResponse;
        });
    }
    updateUserPolicy(updateUserPolicyUrlSegment, dataUserPolicyModel) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            winston_logger_1.default.info(`Calling rechargeFOC for RailTel`);
            if (!process.env.AAA_RAILTEL_RECHARGE_URL) {
                winston_logger_1.default.error("AAA_RAILTEL_RECHARGE_URL not found in env ");
                serviceResponse.errors.push("Invalid configuration for RailTel");
                return serviceResponse;
            }
            const reqOption = {
                method: "POST",
                headers: {
                    username: process.env.AAA_RAILTEL_username,
                    password: process.env.AAA_RAILTEL_password,
                },
                url: process.env.AAA_RAILTEL_RECHARGE_URL,
                body: {
                    mobileno: dataUserPolicyModel.mobileNumber.slice(-10),
                    userIp: "localhost",
                },
                json: true,
            };
            winston_logger_1.default.info(`Sending request to RailTel server: ${reqOption.url}`);
            try {
                const rechargeResp = yield request_promise_1.default(reqOption);
                if (rechargeResp && rechargeResp.success) {
                    winston_logger_1.default.debug(`Recharge success from RailTel`);
                }
            }
            catch (err) {
                winston_logger_1.default.error(`Unable to send HTTP request to RailTel Server: ${reqOption.url}. Error: ${err.message}`);
            }
            serviceResponse.success = true;
            serviceResponse.statusCode = "200";
            serviceResponse.result = {
                userName: dataUserPolicyModel.userName,
                message: "Successfully updated user policy.",
            };
            return serviceResponse;
            // var userPolicyRequestOptions = {
            //   method: "GET",
            //   uri: `${dataUserPolicyModel.apiBaseUrl}/${updateUserPolicyUrlSegment}?user-id=${dataUserPolicyModel.userName}&hotspot-id&max-time=${dataUserPolicyModel.timeLimit}&max-vol=${dataUserPolicyModel.bandwidthLimit}&max-speed=100M`,
            // };
            // const policyresponse = await request(userPolicyRequestOptions);
            // if (policyresponse == "") {
            //   serviceResponse.success = true;
            //   serviceResponse.statusCode = "200";
            //   serviceResponse.result = {
            //     userName: dataUserPolicyModel.userName,
            //     message: "Successfully updated user policy.",
            //   };
            //   return serviceResponse;
            // }
            // serviceResponse.success = false;
            // serviceResponse.statusCode = "400";
            // //serviceResponse.errors.push(apControllerUpdateUserPolicyResponse.ret_message);
            // serviceResponse.errors.push("Error occured while updating user policy.");
            // return serviceResponse;
        });
    }
    activateInternet(dataBody) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            winston_logger_1.default.info(`Calling internetActivationCommFlow for RailTel`);
            if (!process.env.AAA_RAILTEL_ACTIVATION_URL) {
                winston_logger_1.default.error("AAA_RAILTEL_ACTIVATION_URL not found in env ");
                serviceResponse.errors.push("Invalid configuration for RailTel");
                return serviceResponse;
            }
            const reqOption = {
                method: "POST",
                headers: {
                    username: process.env.AAA_RAILTEL_username,
                    password: process.env.AAA_RAILTEL_password,
                },
                url: process.env.AAA_RAILTEL_ACTIVATION_URL,
                body: {
                    mobileno: dataBody.mobileNumber.slice(-10),
                    userIp: "localhost",
                },
                json: true,
            };
            winston_logger_1.default.info(`Sending request to RailTel server: ${reqOption.url}, body: ${JSON.stringify(reqOption.body)}`);
            try {
                const rechargeResp = yield request_promise_1.default(reqOption);
                // example response
                //   {
                //     "msg": "successfully fetched the internet activation data",
                //     "success": true,
                //     "statusCode": null,
                //     "data": "{\"pkgno\":2,\"password\":\"Testing123\",\"orgno\":203116,\"actno\":202910,\"domno\":5,\"subsNo\":220733,\"username\":\"9899220124\"}",
                //     "status": null
                // }
                if (rechargeResp && rechargeResp.success) {
                    winston_logger_1.default.debug(`Activation success from RailTel`);
                    return serviceResponse.setSuccess(JSON.parse(rechargeResp.data));
                }
                winston_logger_1.default.error(`Activation failed: ${JSON.stringify(rechargeResp)}`);
                return serviceResponse.setError(`Activation failed. ${rechargeResp.msg}`);
            }
            catch (err) {
                winston_logger_1.default.error(`Unable to send HTTP request to RailTel Server: ${reqOption.url}. Error: ${err.message}`);
                serviceResponse.setError(err.message);
            }
            return serviceResponse;
        });
    }
}
exports.RailtelPdoaDataService = RailtelPdoaDataService;
//# sourceMappingURL=railtel.pdoa.data.service.js.map