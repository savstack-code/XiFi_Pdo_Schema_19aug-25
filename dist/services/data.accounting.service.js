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
const data_accounting_repository_1 = require("../database/mongodb/repositories/data.accounting.repository");
const user_repository_1 = require("../database/mongodb/repositories/user.repository");
const lodash_1 = __importDefault(require("lodash"));
class DataAccountingService {
    constructor() {
        this.dataAccountingRepository = new data_accounting_repository_1.DataAccountingRepository();
        this.userRepository = new user_repository_1.UserRepository();
    }
    saveDataAccounting(dataAccountingRequest) {
        return __awaiter(this, void 0, void 0, function* () {
            let serviceResponse = new service_response_1.ServiceResponse();
            // const connection = await DatabaseProvider.getConnection();
            // let userRepository = await connection.getCustomRepository(UserRepository);
            let dataUsers = yield this.userRepository.findByApUsers();
            if (dataUsers) {
                // let dataAccouningRepository = await connection.getCustomRepository(DataAccountingRepository);
                let accountingStartData = lodash_1.default.map(dataAccountingRequest.accounting_start, (item) => {
                    item.source = "accounting_start";
                    return item;
                });
                let accountingUpdateData = lodash_1.default.map(dataAccountingRequest.accounting_update, (item) => {
                    item.source = "accounting_update";
                    return item;
                });
                let accountingStopData = lodash_1.default.map(dataAccountingRequest.accounting_stop, (item) => {
                    item.source = "accounting_stop";
                    return item;
                });
                let totalData = lodash_1.default.concat(accountingStartData, accountingUpdateData, accountingStopData);
                let groupedData = lodash_1.default.groupBy(totalData, 'username');
                lodash_1.default.forEach(groupedData, (items, key) => __awaiter(this, void 0, void 0, function* () {
                    let filteredUsers = lodash_1.default.filter(dataUsers, x => x.apUserName == key);
                    if (filteredUsers && filteredUsers.length > 0) {
                        let dataAccountingStart = lodash_1.default(items)
                            .filter(x => x.source == 'accounting_start')
                            .orderBy(['session_time'], ['desc'])
                            .value();
                        let dataAccountingUpdate = lodash_1.default(items)
                            .filter(x => x.source == 'accounting_update')
                            .orderBy(['session_time'], ['desc'])
                            .value();
                        let dataAccountingStop = lodash_1.default(items)
                            .filter(x => x.source == 'accounting_stop')
                            .orderBy(['session_time'], ['desc'])
                            .value();
                        let latestRecord = {};
                        if (dataAccountingStart && dataAccountingStart.length > 0) {
                            latestRecord = lodash_1.default.assign(latestRecord, dataAccountingStart[0]);
                        }
                        if (dataAccountingUpdate && dataAccountingUpdate.length > 0) {
                            latestRecord = lodash_1.default.assign(latestRecord, dataAccountingUpdate[0]);
                        }
                        if (dataAccountingStop && dataAccountingStop.length > 0) {
                            latestRecord = lodash_1.default.assign(latestRecord, dataAccountingStop[0]);
                        }
                        if (Object.keys(latestRecord).length > 0) {
                            let dataUsed = 0;
                            if (latestRecord.hasOwnProperty("download")) {
                                dataUsed = parseFloat(latestRecord.download);
                            }
                            if (latestRecord.hasOwnProperty("upload")) {
                                dataUsed = dataUsed + parseFloat(latestRecord.upload);
                            }
                            let dataAccountingModel = {
                                userName: latestRecord.hasOwnProperty("username") ? latestRecord.username : null,
                                startTime: latestRecord.hasOwnProperty("start_time") ? latestRecord.start_time : null,
                                sessionTime: latestRecord.hasOwnProperty("session_time") ? latestRecord.session_time : null,
                                dataUsed: dataUsed,
                                calledStation: latestRecord.hasOwnProperty("called_station") ? latestRecord.called_station : null,
                                callingStation: latestRecord.hasOwnProperty("calling_station") ? latestRecord.calling_station : null,
                                locationId: latestRecord.hasOwnProperty("location_id") ? latestRecord.location_id : null,
                                stopTime: latestRecord.hasOwnProperty("stop_time") ? latestRecord.stop_time : null,
                                terminateCause: latestRecord.hasOwnProperty("terminate_cause") ? latestRecord.terminate_cause : null,
                                planId: filteredUsers[0].currentPlanId,
                                status: null
                            };
                            let dataAccountingRecord = yield this.dataAccountingRepository.findOne(key);
                            if (dataAccountingRecord) {
                                dataAccountingRecord.startTime = dataAccountingModel.startTime;
                                dataAccountingRecord.sessionTime = dataAccountingModel.sessionTime;
                                dataAccountingRecord.dataUsed = dataAccountingModel.dataUsed;
                                dataAccountingRecord.calledStation = dataAccountingModel.calledStation;
                                dataAccountingRecord.callingStation = dataAccountingModel.callingStation;
                                dataAccountingRecord.locationId = dataAccountingModel.locationId;
                                dataAccountingRecord.stopTime = dataAccountingModel.stopTime;
                                dataAccountingRecord.terminateCause = dataAccountingModel.terminateCause;
                                dataAccountingRecord.modifiedOn = new Date();
                                let updatedRecord = yield this.dataAccountingRepository.update(dataAccountingRecord);
                            }
                            else {
                                let createdRecord = yield this.dataAccountingRepository.createAndSave(dataAccountingModel);
                            }
                        }
                    }
                }));
            }
            serviceResponse.success = true;
            serviceResponse.statusCode = "200";
            serviceResponse.result = {
                message: "Data Saved successfully"
            };
            return serviceResponse;
        });
    }
}
exports.DataAccountingService = DataAccountingService;
exports.dataAccountingService = new DataAccountingService();
//# sourceMappingURL=data.accounting.service.js.map