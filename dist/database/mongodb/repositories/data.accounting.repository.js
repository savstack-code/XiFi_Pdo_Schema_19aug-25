"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dataAccounting_model_1 = require("../models/dataAccounting.model");
class DataAccountingRepository {
    constructor() {
        this.createAndSave = (model) => {
            const dataAccounting = new dataAccounting_model_1.DataAccountingModel();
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
            if (model.hasOwnProperty("planId"))
                dataAccounting.planId = model.planId;
            if (model.hasOwnProperty("userPlanId"))
                dataAccounting.userPlanId = model.userPlanId;
            if (model.hasOwnProperty("status"))
                dataAccounting.status = model.status;
            dataAccounting.modifiedOn = new Date();
            // return this.manager.save(dataAccounting);
            return dataAccounting.save();
        };
        this.findOne = (userName) => {
            return dataAccounting_model_1.DataAccountingModel.findOne({ userName });
        };
        this.update = (dataAccounting) => {
            const dataAccountingSave = new dataAccounting_model_1.DataAccountingModel(dataAccounting);
            return dataAccountingSave.save();
        };
        this.findByUserNamePlanIdStatus = (userName, planId) => {
            let whereCondition = {};
            whereCondition.userName = userName;
            whereCondition.status = {
                $in: ["SessionStart", "SessionUpdate", "SessionPending"],
            };
            whereCondition.planId = planId;
            return dataAccounting_model_1.DataAccountingModel.findOne(whereCondition);
        };
    }
}
exports.DataAccountingRepository = DataAccountingRepository;
//# sourceMappingURL=data.accounting.repository.js.map