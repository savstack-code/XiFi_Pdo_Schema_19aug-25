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
const service_response_1 = require("../models/response/service.response");
const ssid_repository_1 = require("../database/mongodb/repositories/ssid.repository");
const xifi_config_repository_1 = require("../database/mongodb/repositories/xifi.config.repository");
const winston_logger_1 = __importDefault(require("../config/winston.logger"));
const ssid_status_enum_1 = require("../enums/ssid.status.enum");
class SsidService {
    constructor() {
        this.setError = (serviceResponse, errorMessage, statusCode) => {
            serviceResponse.statusCode = statusCode;
            serviceResponse.errors.push(errorMessage);
            winston_logger_1.default.error(errorMessage);
        };
        this.ssidRepository = new ssid_repository_1.SsidRepository();
        this.xifiConfigRepository = new xifi_config_repository_1.XifiConfigRepository();
    }
    getSsidByIdentifier(identifier) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            // const connection = await DatabaseProvider.getConnection();
            // const ssidRepository = connection.getCustomRepository(SsidRepository);
            let ssid = yield this.ssidRepository.findOne(identifier);
            if (ssid) {
                serviceResponse.statusCode = "200";
                serviceResponse.success = true;
                serviceResponse.result = ssid;
                return serviceResponse;
            }
            serviceResponse.statusCode = "404";
            serviceResponse.errors.push("Ssid not found.");
            return serviceResponse;
        });
    }
    getSsids(query) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            // const connection = await DatabaseProvider.getConnection();
            // const ssidRepository = connection.getCustomRepository(SsidRepository);
            let ssids = yield this.ssidRepository.find();
            if (ssids) {
                serviceResponse.statusCode = "200";
                serviceResponse.success = true;
                serviceResponse.result = ssids;
                return serviceResponse;
            }
            serviceResponse.statusCode = "404";
            serviceResponse.errors.push("No Ssids are found.");
            return serviceResponse;
        });
    }
    createSsid(requestModel) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            // const connection = await DatabaseProvider.getConnection();
            // const ssidRepository = connection.getCustomRepository(SsidRepository);
            let ssid = yield this.ssidRepository.findByDeviceId(requestModel.deviceId);
            if (!ssid) {
                // const xifiConfigRepository = connection.getCustomRepository(
                //   XifiConfigRepository
                // );
                let xifiConfig = yield this.xifiConfigRepository.find();
                if (xifiConfig && xifiConfig !== null && xifiConfig.length > 0) {
                    let pdoaId = xifiConfig[0].xifiPdoaId;
                    let cpUrl = xifiConfig[0].cpUrl;
                    requestModel.providerID = pdoaId;
                    requestModel.cpUrl = cpUrl || "";
                    requestModel.status = ssid_status_enum_1.SsidStatus.Active;
                    let entity = yield this.ssidRepository.findByDeviceId(requestModel.deviceId);
                    if (!entity) {
                        let ssid = yield this.ssidRepository.createAndSave(requestModel);
                        if (ssid) {
                            serviceResponse.statusCode = "200";
                            serviceResponse.success = true;
                            serviceResponse.result = {
                                identifier: ssid._id,
                                message: "Ssid details created successfully."
                            };
                            return serviceResponse;
                        }
                    }
                    else {
                        serviceResponse.errors.push("SSID already existed.");
                    }
                }
            }
            else {
                serviceResponse.errors.push("SSID already existed.");
            }
            return serviceResponse;
        });
    }
    deleteSsid(identifier) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            // const connection = await DatabaseProvider.getConnection();
            // const ssidRepository = connection.getCustomRepository(SsidRepository);
            let ssid = yield this.ssidRepository.findByIdentifier(identifier);
            if (ssid) {
                let response = yield this.ssidRepository.remove(ssid._id);
                serviceResponse.success = true;
                serviceResponse.statusCode = "200";
                serviceResponse.result = {
                    identifier: identifier,
                    message: "Ssid deleted successfully."
                };
                return serviceResponse;
            }
            const errorMessage = `Ssid not found to delete.`;
            this.setError(serviceResponse, errorMessage, "404");
            return serviceResponse;
        });
    }
    updateSsid(identifier, ssidUpdateRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            let ssid = yield this.ssidRepository.findByIdentifier(identifier);
            if (!ssid) {
                const errorMessage = `Ssid not found.`;
                return serviceResponse.setError(errorMessage, "404");
            }
            if (ssidUpdateRequest.hasOwnProperty("ssid")) {
                let entity = yield this.ssidRepository.findBySsidNameNotEqualToIdentifier(identifier, ssidUpdateRequest.ssid);
                if (entity) {
                    const errorMessage = `Ssid already existed with this ssid name.`;
                    this.setError(serviceResponse, errorMessage, "400");
                    return serviceResponse;
                }
                ssid.sSID = ssidUpdateRequest.ssid;
            }
            if (ssidUpdateRequest.hasOwnProperty("deviceId")) {
                let entity = yield this.ssidRepository.findByDeviceIdNotEqualToIdentifier(identifier, ssidUpdateRequest.deviceId);
                if (entity) {
                    const errorMessage = `Ssid already existed with this device id.`;
                    this.setError(serviceResponse, errorMessage, "400");
                    return serviceResponse;
                }
                ssid.deviceID = ssidUpdateRequest.deviceId;
            }
            if (ssidUpdateRequest.hasOwnProperty("locationName"))
                ssid.locationName = ssidUpdateRequest.locationName;
            if (ssidUpdateRequest.hasOwnProperty("providerID"))
                ssid.providerID = ssidUpdateRequest.providerID;
            if (ssidUpdateRequest.hasOwnProperty("state"))
                ssid.state = ssidUpdateRequest.state;
            if (ssidUpdateRequest.hasOwnProperty("type"))
                ssid.locationType = ssidUpdateRequest.type;
            if (ssidUpdateRequest.hasOwnProperty("cpUrl"))
                ssid.cPURL = ssidUpdateRequest.cpUrl;
            if (ssidUpdateRequest.hasOwnProperty("latitude"))
                ssid.latitude = ssidUpdateRequest.latitude;
            if (ssidUpdateRequest.hasOwnProperty("langitude"))
                ssid.langitude = ssidUpdateRequest.langitude;
            if (ssidUpdateRequest.hasOwnProperty("address"))
                ssid.address = ssidUpdateRequest.address;
            if (ssidUpdateRequest.hasOwnProperty("status"))
                ssid.status = ssidUpdateRequest.status;
            if (ssidUpdateRequest.hasOwnProperty("openBetween"))
                ssid.openBetween = ssidUpdateRequest.openBetween;
            if (ssidUpdateRequest.hasOwnProperty("avgSpeed"))
                ssid.avgSpeed = ssidUpdateRequest.avgSpeed;
            if (ssidUpdateRequest.hasOwnProperty("freeBand"))
                ssid.freeBand = ssidUpdateRequest.freeBand;
            if (ssidUpdateRequest.hasOwnProperty("paymentModes"))
                ssid.paymentModes = ssidUpdateRequest.paymentModes;
            if (ssidUpdateRequest.hasOwnProperty("description"))
                ssid.description = ssidUpdateRequest.description;
            if (ssidUpdateRequest.hasOwnProperty("loginScheme"))
                ssid.loginScheme = ssidUpdateRequest.loginScheme;
            ssid.modifiedOn = new Date();
            ssid.modifiedBy = "ADMIN";
            const response = yield ssid.save();
            return serviceResponse.setSuccess({
                identifier: response._id,
                message: "Ssid updated successfully.",
            });
        });
    }
}
exports.SsidService = SsidService;
exports.ssidService = new SsidService();
//# sourceMappingURL=ssid.service.js.map