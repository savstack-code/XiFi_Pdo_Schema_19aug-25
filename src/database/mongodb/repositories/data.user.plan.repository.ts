import dateFns from "date-fns";

import { DataUserPlanModel } from "../models/dataUserPlan.model";
import { IDataUserPlanRequest } from "../../../schema/user.schema";

export class DataUserPlanRepository {

  createAndSave = async (dataUserPlanModel: IDataUserPlanRequest["body"]) => {
    const dataUserPlan = new DataUserPlanModel();
    dataUserPlan.userId = dataUserPlanModel.userId;
    dataUserPlan.planId = dataUserPlanModel.planId;
    dataUserPlan.planExpiryDate = dataUserPlanModel.planExpiryDate;
    dataUserPlan.status = dataUserPlanModel.status;
    dataUserPlan.bandwidthLimit = dataUserPlanModel.bandwidthLimit;
    dataUserPlan.remainingData = dataUserPlanModel.remainingData;
    dataUserPlan.modifiedBy = "System";
    dataUserPlan.createdBy = "System";
    dataUserPlan.createdOn = new Date();
    return dataUserPlan.save();
  };


  findUserValidActivePlan(planId: number, userId: string) {
    let validityDateString = dateFns.format(
      new Date(),
      "YYYY-MM-DD HH:mm:ss.SSS"
    );
    let whereCondition: any = {};
    whereCondition.userId = userId;
    whereCondition.status = { $ne: "Used" };
    whereCondition.planId = planId;
    whereCondition.planExpiryDate = { $gte: validityDateString };
    return DataUserPlanModel.findOne(whereCondition);
  }



  getUserActivePlans(planId: number, status: string, userId: string) {
    return DataUserPlanModel.find({
      planId: planId,
      status: status,
      userId: userId,
    });
  }

  updateMany = (dataUserPlans: IDataUserPlanRequest[]) => {
    return Promise.all(
      dataUserPlans.map((dp) => {
        const userPlans = new DataUserPlanModel(dp);
        return userPlans.update();
      })
    );
  };

  update = (dataUserPlan: IDataUserPlanRequest["body"]) => {
    const DataUserPlan = new DataUserPlanModel(dataUserPlan);
    return DataUserPlan.save();
  };
}
