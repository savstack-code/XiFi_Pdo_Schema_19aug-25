//import ISsidCreateRequest from "../../../models/schema/ssid/ssid.create.schema";
import SSIDModel from "../models/ssid.model";
import { ISsidCreateRequest } from "../../../schema/ssid.schema";

export class SsidRepository {
  async find() {
    return SSIDModel.aggregate([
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
  }

  async createAndSave(request: ISsidCreateRequest["body"]) {
    const ssid = new SSIDModel();
    if (request.hasOwnProperty("providerID"))
      ssid.providerID = request.providerID;
    if (request.hasOwnProperty("locationName"))
      ssid.locationName = request.locationName;
    if (request.hasOwnProperty("state")) ssid.state = request.state;
    if (request.hasOwnProperty("type")) ssid.locationType = request.type;
    if (request.hasOwnProperty("cpUrl")) ssid.cPURL = request.cpUrl;
    if (request.hasOwnProperty("latitude")) ssid.latitude = request.latitude;
    if (request.hasOwnProperty("langitude")) ssid.langitude = request.langitude;
    if (request.hasOwnProperty("address")) ssid.address = request.address;
    if (request.hasOwnProperty("deviceId")) ssid.deviceID = request.deviceId;
    if (request.hasOwnProperty("status")) ssid.status = request.status;
    if (request.hasOwnProperty("ssid")) ssid.sSID = request.ssid;
    if (request.hasOwnProperty("openBetween"))
      ssid.openBetween = request.openBetween;
    if (request.hasOwnProperty("avgSpeed")) ssid.avgSpeed = request.avgSpeed;
    if (request.hasOwnProperty("freeBand")) ssid.freeBand = request.freeBand;
    if (request.hasOwnProperty("paymentModes"))
      ssid.paymentModes = request.paymentModes;
    if (request.hasOwnProperty("description"))
      ssid.description = request.description;
    if (request.hasOwnProperty("loginScheme"))
      ssid.loginScheme = request.loginScheme;
    ssid.createdOn = new Date();
    ssid.createdBy = "ADMIN";
    return ssid.save();
  }

  async update(ssid: ISsidCreateRequest["body"]) {
    const ssidData = new SSIDModel(ssid);
    return ssidData.save();
  }


  async findOne(identifier: string) {
    return SSIDModel.findOne({ _id: identifier }).select([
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
  }

  async findByDeviceId(deviceID: string) {
    return SSIDModel.findOne({ deviceID });
  }

  async findByIdentifier(identifier: string) {
    return SSIDModel.findOne({ _id: identifier });
  }

  async findByDeviceIdNotEqualToIdentifier(
    identifier: string,
    deviceID: string
  ) {
    return SSIDModel.findOne({
      _id: { $ne: identifier },
      deviceID,
      status: "Active",
    });
  }

  async findBySsidNameNotEqualToIdentifier(identifier: string, sSID: string) {
    return SSIDModel.findOne({
      _id: { $ne: identifier },
      sSID,
      status: "Active",
    });
  }

  async remove(id: string) {
    return SSIDModel.deleteOne({_id : id})
  }

}
