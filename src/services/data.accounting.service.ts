import DataAccountingSaveRequest from "../models/request/data.accounting.save.request";
import { ServiceResponse } from "../models/response/service.response";
import { DataAccountingRepository } from "../database/mongodb/repositories/data.accounting.repository";
import { UserRepository } from "../database/mongodb/repositories/user.repository";
import _ from 'lodash';
import DataAccountingModel from "../models/data.accounting.model";

export class DataAccountingService {
  dataAccountingRepository : DataAccountingRepository;
  userRepository : UserRepository;
  constructor(){
    this.dataAccountingRepository = new DataAccountingRepository();
    this.userRepository = new UserRepository();
  }

  public async saveDataAccounting(dataAccountingRequest: DataAccountingSaveRequest): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    // const connection = await DatabaseProvider.getConnection();
    // let userRepository = await connection.getCustomRepository(UserRepository);
    let dataUsers = await this.userRepository.findByApUsers();
    if (dataUsers) {
      // let dataAccouningRepository = await connection.getCustomRepository(DataAccountingRepository);

      let accountingStartData = _.map(dataAccountingRequest.accounting_start, (item: any) => {
        item.source = "accounting_start";
        return item;
      });
      let accountingUpdateData = _.map(dataAccountingRequest.accounting_update, (item: any) => {
        item.source = "accounting_update";
        return item;
      });
      let accountingStopData = _.map(dataAccountingRequest.accounting_stop, (item: any) => {
        item.source = "accounting_stop";
        return item;
      });

      let totalData = _.concat(accountingStartData, accountingUpdateData, accountingStopData);
      let groupedData = _.groupBy(totalData, 'username');

      _.forEach(groupedData, async (items, key) => {
        let filteredUsers = _.filter(dataUsers, x => x.apUserName == key);
        if (filteredUsers && filteredUsers.length > 0) {

          let dataAccountingStart = _(items)
            .filter(x => x.source == 'accounting_start')
            .orderBy(['session_time'], ['desc'])
            .value();

          let dataAccountingUpdate = _(items)
            .filter(x => x.source == 'accounting_update')
            .orderBy(['session_time'], ['desc'])
            .value();

          let dataAccountingStop = _(items)
            .filter(x => x.source == 'accounting_stop')
            .orderBy(['session_time'], ['desc'])
            .value();

          let latestRecord: any = {};
          if (dataAccountingStart && dataAccountingStart.length > 0) {
            latestRecord = _.assign(latestRecord, dataAccountingStart[0])
          }
          if (dataAccountingUpdate && dataAccountingUpdate.length > 0) {
            latestRecord = _.assign(latestRecord, dataAccountingUpdate[0])
          }
          if (dataAccountingStop && dataAccountingStop.length > 0) {
            latestRecord = _.assign(latestRecord, dataAccountingStop[0])
          }

          if (Object.keys(latestRecord).length > 0) {
            let dataUsed: any = 0;
            if (latestRecord.hasOwnProperty("download")) {
              dataUsed = parseFloat(latestRecord.download);
            }
            if (latestRecord.hasOwnProperty("upload")) {
              dataUsed = dataUsed + parseFloat(latestRecord.upload);
            }
            let dataAccountingModel: DataAccountingModel = {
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
            let dataAccountingRecord = await this.dataAccountingRepository.findOne(key);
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
              let updatedRecord = await this.dataAccountingRepository.update(dataAccountingRecord);
            }
            else {
              let createdRecord = await this.dataAccountingRepository.createAndSave(dataAccountingModel);
            }
          }
        }
      });
    }

    serviceResponse.success = true;
    serviceResponse.statusCode = "200";
    serviceResponse.result = {
      message: "Data Saved successfully"
    }
    return serviceResponse;
  }
}

export const dataAccountingService = new DataAccountingService();
