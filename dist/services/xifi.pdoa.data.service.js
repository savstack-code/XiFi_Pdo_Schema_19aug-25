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
// import { DatabaseProvider } from "../database/database.provider";
const pdoa_user_repository_1 = require("../database/mongodb/repositories/pdoa.user.repository");
const winston_logger_1 = __importDefault(require("../config/winston.logger"));
const generate_password_1 = __importDefault(require("generate-password"));
const service_response_1 = require("../models/response/service.response");
const axios = require('axios');
class XifiPdoaDataService {
    constructor() {
        this.pdoaUserRepository = new pdoa_user_repository_1.PdoaUserRepository();
    }
    createUserInApController(apControllerConfig, userId, planType) {
        return __awaiter(this, void 0, void 0, function* () {
            let dataUserCreateResponse = {
                success: false,
                userName: "",
                password: "",
                errors: [],
            };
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
                let apPlanId = process.env.XIFI_AP_PLAN_ID;
                // let apCreateUserRequestUri = `${apControllerConfig.apiBaseUrl}/${apControllerConfig.createUserUrlSegment}?req_customercode=${apControllerConfig.customerCode}&req_action=create&req_locationid=${apControllerConfig.locationId}&req_username=${userId}&req_password=${userPassword}&req_repassword=${userPassword}&req_firstname=${userId}&req_lastname=${userId}&req_planid=${apPlanId}`;
                // const apControllerCretaeUserResponse = await request(
                //   apCreateUserRequestUri
                // );
                const aaamodel = {
                    "username": userId,
                    "password1": userPassword,
                    "password2": userPassword,
                    "phone_number": "+911234567982",
                    "first_name": userId,
                    "last_name": userId,
                    "location": apControllerConfig.locationId,
                    "birth_date": "2022-07-05",
                    "method": ""
                };
                console.log(aaamodel, 61);
                let AAAURL = `${apControllerConfig.apiBaseUrl}/v${process.env.API_VERSION}/${apControllerConfig.createUserUrlSegment}`;
                console.log(AAAURL, 63);
                const apControllerCretaeUserResponse = yield axios({
                    method: 'post',
                    url: AAAURL,
                    data: aaamodel
                });
                console.log(apControllerCretaeUserResponse, 69);
                // let responseDocument = new JSDOM(apControllerCretaeUserResponse);
                // let returnCode = (<HTMLInputElement>(
                //   responseDocument.window.document.getElementsByName("ret_code")[0]
                // )).value;
                // let returnMessage = (<HTMLInputElement>(
                //   responseDocument.window.document.getElementsByName("ret_message")[0]
                // )).value;
                // console.log(returnCode, returnMessage, 77);
                console.log("testing");
                console.log(apControllerCretaeUserResponse.data, 78);
                if (apControllerCretaeUserResponse.data && apControllerCretaeUserResponse.data.key && apControllerCretaeUserResponse.data.radius_user_token) {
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
                else {
                    dataUserCreateResponse.success = false;
                    // dataUserCreateResponse.errors.push(returnMessage);
                    dataUserCreateResponse.errors.push("something went wrong");
                    return dataUserCreateResponse;
                }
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
            var userPolicyRequestOptions = {
                method: "POST",
                uri: `${dataUserPolicyModel.apiBaseUrl}/${updateUserPolicyUrlSegment}`,
                body: {
                    req_customercode: dataUserPolicyModel.customerCode,
                    req_action: "UPDATE",
                    req_timelimit: dataUserPolicyModel.timeLimit,
                    req_bandwidthlimit: dataUserPolicyModel.bandwidthLimit,
                    req_username: dataUserPolicyModel.userName,
                    req_userstatus: "active",
                    req_planid: dataUserPolicyModel.apPlanId,
                    req_expirydate: dataUserPolicyModel.expiryDate,
                },
                json: true,
            };
            winston_logger_1.default.info(userPolicyRequestOptions);
            const apControllerUpdateUserPolicyResponse = yield request_promise_1.default(userPolicyRequestOptions);
            if (apControllerUpdateUserPolicyResponse.ret_code == "0") {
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
            serviceResponse.errors.push(apControllerUpdateUserPolicyResponse.ret_message);
            serviceResponse.errors.push("Error occured while updating user policy.");
            return serviceResponse;
        });
    }
}
exports.XifiPdoaDataService = XifiPdoaDataService;
//# sourceMappingURL=xifi.pdoa.data.service.js.map