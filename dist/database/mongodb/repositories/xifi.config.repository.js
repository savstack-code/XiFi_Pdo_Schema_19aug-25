"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const xifiConfig_model_1 = require("../models/xifiConfig.model");
class XifiConfigRepository {
    constructor() {
        this.find = () => {
            return xifiConfig_model_1.XifiConfigModel.find({});
        };
    }
}
exports.XifiConfigRepository = XifiConfigRepository;
//# sourceMappingURL=xifi.config.repository.js.map