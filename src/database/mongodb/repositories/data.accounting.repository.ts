import { DataAccountingModel } from "../models/dataAccounting.model";
import { IDataAccountingRequest } from "../../../schema/data.accounting.schema";

export class DataAccountingRepository {


  createAndSave = (model: IDataAccountingRequest["body"]) => {
    const dataAccounting = new DataAccountingModel();
    if (model.hasOwnProperty("userName"))
      dataAccounting.userName = model.userName;
    if (model.hasOwnProperty("startTime"))
      dataAccounting.startTime = model.startTime;
    if (model.hasOwnProperty("sessionTime"))
      dataAccounting.sessionTime = model.sessionTime;
    if (model.hasOwnProperty("dataUsed"))
      dataAccounting.dataUsed = model.dataUsed;
    if (model.hasOwnProperty("calledStation"))
      dataAccounting.calledStation = model.calledStation;
    if (model.hasOwnProperty("callingStation"))
      dataAccounting.callingStation = model.callingStation;
    if (model.hasOwnProperty("locationId"))
      dataAccounting.locationId = model.locationId;
    if (model.hasOwnProperty("stopTime"))
      dataAccounting.stopTime = model.stopTime;
    if (model.hasOwnProperty("terminateCause"))
      dataAccounting.terminateCause = model.terminateCause;
    if (model.hasOwnProperty("planId")) dataAccounting.planId = model.planId;
    if (model.hasOwnProperty("userPlanId"))
      dataAccounting.userPlanId = model.userPlanId;
    if (model.hasOwnProperty("status")) dataAccounting.status = model.status;
    dataAccounting.modifiedOn = new Date();
    // return this.manager.save(dataAccounting);
    return dataAccounting.save();
  };

  findOne = (userName: string) => {
    return DataAccountingModel.findOne({userName});
  };

  update = (dataAccounting: IDataAccountingRequest['body']) => {
    const dataAccountingSave = new DataAccountingModel(dataAccounting);
    return dataAccountingSave.save();
  };

  findByUserNamePlanIdStatus = (userName: string, planId: number) => {
    let whereCondition: any = {};
    whereCondition.userName = userName;
    whereCondition.status = {
      $in: ["SessionStart", "SessionUpdate", "SessionPending"],
    };
    whereCondition.planId = planId;

    return DataAccountingModel.findOne(whereCondition);
  };
}
