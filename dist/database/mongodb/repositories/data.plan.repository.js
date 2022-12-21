"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dataPlan_model_1 = require("../models/dataPlan.model");
class DataPlanRepository {
    findByPlanType(planType) {
        return dataPlan_model_1.DataPlanModel.findOne({ planType: planType, status: "Active" });
    }
    findByPlanId(planId) {
        return dataPlan_model_1.DataPlanModel.findOne({ planId: planId, status: "Active" });
    }
}
exports.DataPlanRepository = DataPlanRepository;
//# sourceMappingURL=data.plan.repository.js.map