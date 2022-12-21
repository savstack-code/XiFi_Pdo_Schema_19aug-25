"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apControllerConfig_model_1 = require("../models/apControllerConfig.model");
class ApControllerConfigRepository {
    constructor() {
        this.find = () => {
            return apControllerConfig_model_1.ApControllerConfigModel.find({});
        };
        this.findOne = (pdoaId) => {
            return apControllerConfig_model_1.ApControllerConfigModel.findOne({ pdoaId: pdoaId });
        };
    }
}
exports.ApControllerConfigRepository = ApControllerConfigRepository;
//# sourceMappingURL=ap.controller.config.repository.js.map