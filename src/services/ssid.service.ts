import SsidCreateRequest from "../models/request/ssid.create.request";
import SsidUpdateRequest from "../models/request/ssid.update.request";
import { ServiceResponse } from "../models/response/service.response";
import { DatabaseProvider } from "../database/database.provider";
import { SsidRepository } from "../database/mongodb/repositories/ssid.repository";
import { XifiConfigRepository } from "../database/mongodb/repositories/xifi.config.repository";
import logger from "../config/winston.logger";
import { SsidStatus } from "../enums/ssid.status.enum";
import { ISsidCreateRequest, ISsidUpdateRequest } from "../schema/ssid.schema";
export class SsidService {
  ssidRepository:SsidRepository;
  xifiConfigRepository : XifiConfigRepository;
  constructor(){
    this.ssidRepository = new SsidRepository();
    this.xifiConfigRepository = new XifiConfigRepository();
  }

  public async getSsidByIdentifier(identifier: string): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    // const connection = await DatabaseProvider.getConnection();
    // const ssidRepository = connection.getCustomRepository(SsidRepository);
    let ssid = await this.ssidRepository.findOne(identifier);
    if (ssid) {
      serviceResponse.statusCode = "200";
      serviceResponse.success = true;
      serviceResponse.result = ssid;
      return serviceResponse;
    }
    serviceResponse.statusCode = "404";
    serviceResponse.errors.push("Ssid not found.");
    return serviceResponse;
  }

  public async getSsids(query: object): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    // const connection = await DatabaseProvider.getConnection();
    // const ssidRepository = connection.getCustomRepository(SsidRepository);
    let ssids = await this.ssidRepository.find();
    if (ssids) {
      serviceResponse.statusCode = "200";
      serviceResponse.success = true;
      serviceResponse.result = ssids;
      return serviceResponse;
    }
    serviceResponse.statusCode = "404";
    serviceResponse.errors.push("No Ssids are found.");
    return serviceResponse;
  }

  public async createSsid(requestModel: ISsidCreateRequest["body"]): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    // const connection = await DatabaseProvider.getConnection();
    // const ssidRepository = connection.getCustomRepository(SsidRepository);
    let ssid = await this.ssidRepository.findByDeviceId(requestModel.deviceId);
    if (!ssid) {
      // const xifiConfigRepository = connection.getCustomRepository(
      //   XifiConfigRepository
      // );
      let xifiConfig = await this.xifiConfigRepository.find();
      if (xifiConfig && xifiConfig!==null && xifiConfig.length > 0) {
        let pdoaId = xifiConfig[0].xifiPdoaId;
        let cpUrl = xifiConfig[0].cpUrl;
        requestModel.providerID = pdoaId;
        requestModel.cpUrl = cpUrl || "";
        requestModel.status = SsidStatus.Active;
        let entity = await this.ssidRepository.findByDeviceId(requestModel.deviceId);
        if (!entity) {
          let ssid = await this.ssidRepository.createAndSave(requestModel);
          if (ssid) {
            serviceResponse.statusCode = "200";
            serviceResponse.success = true;
            serviceResponse.result = {
              identifier: ssid._id,
              message: "Ssid details created successfully."
            };
            return serviceResponse;
          }
        } else {
          serviceResponse.errors.push("SSID already existed.");
        }
      }
    } else {
      serviceResponse.errors.push("SSID already existed.");
    }
    return serviceResponse;
  }

  public async deleteSsid(identifier: string): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    // const connection = await DatabaseProvider.getConnection();
    // const ssidRepository = connection.getCustomRepository(SsidRepository);
    let ssid = await this.ssidRepository.findByIdentifier(identifier);
    if (ssid) {
      let response = await this.ssidRepository.remove(ssid._id);
      serviceResponse.success = true;
      serviceResponse.statusCode = "200";
      serviceResponse.result = {
        identifier: identifier,
        message: "Ssid deleted successfully."
      };
      return serviceResponse;
    }
    const errorMessage = `Ssid not found to delete.`;
    this.setError(serviceResponse, errorMessage, "404");
    return serviceResponse;
  }

  public async updateSsid(
    identifier: string,
    ssidUpdateRequest: ISsidUpdateRequest["body"]
  ): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    let ssid = await this.ssidRepository.findByIdentifier(identifier);
    if (!ssid) {
      const errorMessage = `Ssid not found.`;
      return serviceResponse.setError(errorMessage, "404");
    }
    if (ssidUpdateRequest.hasOwnProperty("ssid")) {
      let entity = await this.ssidRepository.findBySsidNameNotEqualToIdentifier(
        identifier,
        ssidUpdateRequest.ssid
      );
      if (entity) {
        const errorMessage = `Ssid already existed with this ssid name.`;
        this.setError(serviceResponse, errorMessage, "400");
        return serviceResponse;
      }
      ssid.sSID = ssidUpdateRequest.ssid;
    }
    if (ssidUpdateRequest.hasOwnProperty("deviceId")) {
      let entity = await this.ssidRepository.findByDeviceIdNotEqualToIdentifier(
        identifier,
        ssidUpdateRequest.deviceId
      );
      if (entity) {
        const errorMessage = `Ssid already existed with this device id.`;
        this.setError(serviceResponse, errorMessage, "400");
        return serviceResponse;
      }
      ssid.deviceID = ssidUpdateRequest.deviceId;
    }
    if (ssidUpdateRequest.hasOwnProperty("locationName"))
      ssid.locationName = ssidUpdateRequest.locationName;
    if (ssidUpdateRequest.hasOwnProperty("providerID"))
      ssid.providerID = ssidUpdateRequest.providerID;
    if (ssidUpdateRequest.hasOwnProperty("state"))
      ssid.state = ssidUpdateRequest.state;
    if (ssidUpdateRequest.hasOwnProperty("type"))
      ssid.locationType = ssidUpdateRequest.type;
    if (ssidUpdateRequest.hasOwnProperty("cpUrl"))
      ssid.cPURL = ssidUpdateRequest.cpUrl;
    if (ssidUpdateRequest.hasOwnProperty("latitude"))
      ssid.latitude = ssidUpdateRequest.latitude;
    if (ssidUpdateRequest.hasOwnProperty("langitude"))
      ssid.langitude = ssidUpdateRequest.langitude;
    if (ssidUpdateRequest.hasOwnProperty("address"))
      ssid.address = ssidUpdateRequest.address;
    if (ssidUpdateRequest.hasOwnProperty("status"))
      ssid.status = ssidUpdateRequest.status;
    if (ssidUpdateRequest.hasOwnProperty("openBetween"))
      ssid.openBetween = ssidUpdateRequest.openBetween;
    if (ssidUpdateRequest.hasOwnProperty("avgSpeed"))
      ssid.avgSpeed = ssidUpdateRequest.avgSpeed;
    if (ssidUpdateRequest.hasOwnProperty("freeBand"))
      ssid.freeBand = ssidUpdateRequest.freeBand;
    if (ssidUpdateRequest.hasOwnProperty("paymentModes"))
      ssid.paymentModes = ssidUpdateRequest.paymentModes;
    if (ssidUpdateRequest.hasOwnProperty("description"))
      ssid.description = ssidUpdateRequest.description;
    if (ssidUpdateRequest.hasOwnProperty("loginScheme"))
      ssid.loginScheme = ssidUpdateRequest.loginScheme;
    ssid.modifiedOn = new Date();
    ssid.modifiedBy = "ADMIN";
    const response = await ssid.save();
    return serviceResponse.setSuccess({
      identifier: response._id,
      message: "Ssid updated successfully.",
    });
  }

  private setError = (
    serviceResponse: ServiceResponse,
    errorMessage: string,
    statusCode: string
  ) => {
    serviceResponse.statusCode = statusCode;
    serviceResponse.errors.push(errorMessage);
    logger.error(errorMessage);
  };
}

export const ssidService = new SsidService();
