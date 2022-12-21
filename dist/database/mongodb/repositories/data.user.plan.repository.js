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
const date_fns_1 = __importDefault(require("date-fns"));
const dataUserPlan_model_1 = require("../models/dataUserPlan.model");
class DataUserPlanRepository {
    constructor() {
        this.createAndSave = (dataUserPlanModel) => __awaiter(this, void 0, void 0, function* () {
            const dataUserPlan = new dataUserPlan_model_1.DataUserPlanModel();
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
        });
        this.updateMany = (dataUserPlans) => {
            return Promise.all(dataUserPlans.map((dp) => {
                const userPlans = new dataUserPlan_model_1.DataUserPlanModel(dp);
                return userPlans.update();
            }));
        };
        this.update = (dataUserPlan) => {
            const DataUserPlan = new dataUserPlan_model_1.DataUserPlanModel(dataUserPlan);
            return DataUserPlan.save();
        };
    }
    findUserValidActivePlan(planId, userId) {
        let validityDateString = date_fns_1.default.format(new Date(), "YYYY-MM-DD HH:mm:ss.SSS");
        let whereCondition = {};
        whereCondition.userId = userId;
        whereCondition.status = { $ne: "Used" };
        whereCondition.planId = planId;
        whereCondition.planExpiryDate = { $gte: validityDateString };
        return dataUserPlan_model_1.DataUserPlanModel.findOne(whereCondition);
    }
    getUserActivePlans(planId, status, userId) {
        return dataUserPlan_model_1.DataUserPlanModel.find({
            planId: planId,
            status: status,
            userId: userId,
        });
    }
}
exports.DataUserPlanRepository = DataUserPlanRepository;
//# sourceMappingURL=data.user.plan.repository.js.map