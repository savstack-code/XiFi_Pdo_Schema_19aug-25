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
//import ISsidCreateRequest from "../../../models/schema/ssid/ssid.create.schema";
const ssid_model_1 = __importDefault(require("../models/ssid.model"));
class SsidRepository {
    find() {
        return __awaiter(this, void 0, void 0, function* () {
            return ssid_model_1.default.aggregate([
                {
                    $match: { status: "Active" },
                },
                {
                    $addFields: {
                        identifier: "$_id",
                        type: "$locationType",
                    },
                },
            ]);
        });
    }
    createAndSave(request) {
        return __awaiter(this, void 0, void 0, function* () {
            const ssid = new ssid_model_1.default();
            if (request.hasOwnProperty("providerID"))
                ssid.providerID = request.providerID;
            if (request.hasOwnProperty("locationName"))
                ssid.locationName = request.locationName;
            if (request.hasOwnProperty("state"))
                ssid.state = request.state;
            if (request.hasOwnProperty("type"))
                ssid.locationType = request.type;
            if (request.hasOwnProperty("cpUrl"))
                ssid.cPURL = request.cpUrl;
            if (request.hasOwnProperty("latitude"))
                ssid.latitude = request.latitude;
            if (request.hasOwnProperty("langitude"))
                ssid.langitude = request.langitude;
            if (request.hasOwnProperty("address"))
                ssid.address = request.address;
            if (request.hasOwnProperty("deviceId"))
                ssid.deviceID = request.deviceId;
            if (request.hasOwnProperty("status"))
                ssid.status = request.status;
            if (request.hasOwnProperty("ssid"))
                ssid.sSID = request.ssid;
            if (request.hasOwnProperty("openBetween"))
                ssid.openBetween = request.openBetween;
            if (request.hasOwnProperty("avgSpeed"))
                ssid.avgSpeed = request.avgSpeed;
            if (request.hasOwnProperty("freeBand"))
                ssid.freeBand = request.freeBand;
            if (request.hasOwnProperty("paymentModes"))
                ssid.paymentModes = request.paymentModes;
            if (request.hasOwnProperty("description"))
                ssid.description = request.description;
            if (request.hasOwnProperty("loginScheme"))
                ssid.loginScheme = request.loginScheme;
            ssid.createdOn = new Date();
            ssid.createdBy = "ADMIN";
            return ssid.save();
        });
    }
    update(ssid) {
        return __awaiter(this, void 0, void 0, function* () {
            const ssidData = new ssid_model_1.default(ssid);
            return ssidData.save();
        });
    }
    findOne(identifier) {
        return __awaiter(this, void 0, void 0, function* () {
            return ssid_model_1.default.findOne({ _id: identifier }).select([
                "identifier",
                "providerID",
                "locationName",
                "state",
                "type",
                "cPURL",
                "latitude",
                "langitude",
                "address",
                "deviceID",
                "status",
                "sSID",
                "openBetween",
                "avgSpeed",
                "freeBand",
                "paymentModes",
                "description",
                "loginScheme",
            ]);
        });
    }
    findByDeviceId(deviceID) {
        return __awaiter(this, void 0, void 0, function* () {
            return ssid_model_1.default.findOne({ deviceID });
        });
    }
    findByIdentifier(identifier) {
        return __awaiter(this, void 0, void 0, function* () {
            return ssid_model_1.default.findOne({ _id: identifier });
        });
    }
    findByDeviceIdNotEqualToIdentifier(identifier, deviceID) {
        return __awaiter(this, void 0, void 0, function* () {
            return ssid_model_1.default.findOne({
                _id: { $ne: identifier },
                deviceID,
                status: "Active",
            });
        });
    }
    findBySsidNameNotEqualToIdentifier(identifier, sSID) {
        return __awaiter(this, void 0, void 0, function* () {
            return ssid_model_1.default.findOne({
                _id: { $ne: identifier },
                sSID,
                status: "Active",
            });
        });
    }
    remove(id) {
        return __awaiter(this, void 0, void 0, function* () {
            return ssid_model_1.default.deleteOne({ _id: id });
        });
    }
}
exports.SsidRepository = SsidRepository;
//# sourceMappingURL=ssid.repository.js.map