"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const ssid_service_1 = require("../../services/ssid.service");
exports.createSsid = (request) => __awaiter(this, void 0, void 0, function* () {
    const result = yield ssid_service_1.ssidService.createSsid(request);
    return result;
});
exports.updateSsid = (identifier, request) => __awaiter(this, void 0, void 0, function* () {
    const result = yield ssid_service_1.ssidService.updateSsid(identifier, request);
    return result;
});
exports.deleteSsid = (identifier) => __awaiter(this, void 0, void 0, function* () {
    const result = yield ssid_service_1.ssidService.deleteSsid(identifier);
    return result;
});
exports.getSsidByIdentifier = (identifier) => __awaiter(this, void 0, void 0, function* () {
    const result = yield ssid_service_1.ssidService.getSsidByIdentifier(identifier);
    return result;
});
exports.getSsids = (query) => __awaiter(this, void 0, void 0, function* () {
    const result = yield ssid_service_1.ssidService.getSsids(query);
    return result;
});
//# sourceMappingURL=ssid.controller.js.map