"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pdoaConfig_model_1 = require("../models/pdoaConfig.model");
class PdoaConfigRepository {
    findOne(pdoaId) {
        return pdoaConfig_model_1.PdoaConfigModel.findOne({ pdoaId: pdoaId });
    }
}
exports.PdoaConfigRepository = PdoaConfigRepository;
//# sourceMappingURL=pdoa.config.repository.js.map