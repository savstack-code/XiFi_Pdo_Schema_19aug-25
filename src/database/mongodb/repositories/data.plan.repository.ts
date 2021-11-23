import { DataPlanModel } from "../models/dataPlan.model";

export class DataPlanRepository {

  findByPlanType(planType: string) {
    return DataPlanModel.findOne({ planType: planType, status: "Active" });
  }
  findByPlanId(planId: number) {
    return DataPlanModel.findOne({ planId: planId, status: "Active" });
  }

}
