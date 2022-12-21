"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const appProvider_model_1 = require("../models/appProvider.model");
class AppProviderRepository {
    findOne(appProviderId) {
        return appProvider_model_1.AppProviderModel.findOne({ appProviderId });
    }
}
exports.AppProviderRepository = AppProviderRepository;
//# sourceMappingURL=app.provider.repository.js.map