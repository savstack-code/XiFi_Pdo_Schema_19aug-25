// import { DatabaseProvider } from "../database/database.provider";
import { ApControllerConfigRepository } from "../database/mongodb/repositories/ap.controller.config.repository";
import logger from "../config/winston.logger";
import { HTTP404Error } from "../utils/httpErrors";
import DataUserCreateResponse from "../models/response/data.user.create.respose";
import UpdateUserPolicyRequest from "../models/request/update.user.policy.request";
import { ServiceResponse } from "../models/response/service.response";
import _ from "lodash";
import {IDataUserPolicyRequest} from "../schema/user.schema";
import { RailtelPdoaDataService } from "./railtel.pdoa.data.service";
import { XifiPdoaDataService } from "./xifi.pdoa.data.service";

export class PdoaDataService {
  apControllerConfigRepository : ApControllerConfigRepository;
  constructor(){
    this.apControllerConfigRepository = new ApControllerConfigRepository();
  }
  public async createUserInApController(
    pdoaId: string,
    userId: string,
    planType: string,
    mobileNumber?: string,
    macAddr?: string
  ): Promise<DataUserCreateResponse> {
    let dataUserCreateResponse: DataUserCreateResponse = {
      success: false,
      userName: "",
      password: "",
      errors: [],
    };
    let data;
    // const connection = await DatabaseProvider.getConnection();

    // let apControllerConfigRepository = await connection.getCustomRepository(
    //   ApControllerConfigRepository
    // );
    let apControllerConfig = await this.apControllerConfigRepository.findOne(pdoaId);
    if (apControllerConfig) {
      if (apControllerConfig.apSource == "XiFi") {
        const xifi = new XifiPdoaDataService();
        data = await xifi.createUserInApController(
          apControllerConfig,
          userId,
          planType
        );
      } else if (apControllerConfig.apSource == "RailTel") {
        const railtel = new RailtelPdoaDataService();
        data = await railtel.createUserInApController(
          apControllerConfig,
          userId,
          planType,
          mobileNumber,
          macAddr
        );
      }
      if (data) {
        dataUserCreateResponse.success = true;
        dataUserCreateResponse.userName = data.userName;
        dataUserCreateResponse.password = data.password;
        return dataUserCreateResponse;
      } else {
        dataUserCreateResponse.success = false;
        dataUserCreateResponse.errors.push(
          "User Not created in AP Controller."
        );
        return dataUserCreateResponse;
      }
    }
    let errorMessage = "Unable to find APConroller information id:" + pdoaId;
    logger.error(errorMessage);
    throw new HTTP404Error(errorMessage);
  }

  public async updateUserPolicyInApController(
    updateUserPolicyRequest: UpdateUserPolicyRequest
  ): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    // const connection = await DatabaseProvider.getConnection();
    // let apControllerConfigRepository = await connection.getCustomRepository(
    //   ApControllerConfigRepository
    // );
    let apControllerConfig = await this.apControllerConfigRepository.findOne(
      updateUserPolicyRequest.pdoaId
    );
    let apPlanId = process.env.XIFI_AP_PLAN_ID
      ? process.env.XIFI_AP_PLAN_ID
      : "1864";
    if (updateUserPolicyRequest.planId) {
      let xifiFreePlanExtraTime = parseInt(
        process.env.XIFI_FREE_PLAN_EXTRA_TIME
          ? process.env.XIFI_FREE_PLAN_EXTRA_TIME
          : "0"
      );
      let planExpiryDate: any;
      let remainingData = "0";
      if (process.env.XIFI_FREE_PLAN != updateUserPolicyRequest.planId) {
        let xifiFreePlanExpirayTime = new Date().setSeconds(
          parseInt(
            updateUserPolicyRequest.time ? updateUserPolicyRequest.time : "0"
          ) + xifiFreePlanExtraTime
        );
        planExpiryDate = new Date(xifiFreePlanExpirayTime);
      }
      if (apControllerConfig) {
        let dataUserPolicyModel: IDataUserPolicyRequest["body"] = {
          apiBaseUrl: apControllerConfig.apiBaseUrl || "",
          customerCode: apControllerConfig.customerCode || "",
          timeLimit: updateUserPolicyRequest.time
            ? updateUserPolicyRequest.time
            : "0",
          bandwidthLimit: remainingData,
          // read username from pdoaUser Table //
          userName: updateUserPolicyRequest.userName,
          apPlanId: apPlanId,
          expiryDate: planExpiryDate,
          mobileNumber: updateUserPolicyRequest.mobileNumber,
        };
        let dataUserPolicyResponse = await this.updateUserPolicy(
          apControllerConfig.updateUserPolicyUrlSegment || "",
          dataUserPolicyModel,
          apControllerConfig.apSource || ""
        );
        if (dataUserPolicyResponse.success) {
          return dataUserPolicyResponse;
        }
      }
    }
    if (
      updateUserPolicyRequest.planType &&
      updateUserPolicyRequest.planType == "XiFiConnect"
    ) {
      let expiryDays = process.env.XIFI_CONNECT_EXPIRY
        ? parseInt(process.env.XIFI_CONNECT_EXPIRY)
        : 30;
      let xiFiConnectExpirayTime = new Date().setSeconds(
        expiryDays * 24 * 60 * 60
      );
      let planExpiryDate = new Date(xiFiConnectExpirayTime);
      if (apControllerConfig) {
        let dataUserPolicyModel: IDataUserPolicyRequest["body"] = {
          apiBaseUrl: apControllerConfig.apiBaseUrl || "",
          customerCode: apControllerConfig.customerCode || "",
          timeLimit: updateUserPolicyRequest.time
            ? updateUserPolicyRequest.time
            : "0",
          bandwidthLimit: updateUserPolicyRequest.bandwidth,
          userName: updateUserPolicyRequest.userName,
          apPlanId: apPlanId,
          expiryDate: planExpiryDate,
          mobileNumber: updateUserPolicyRequest.mobileNumber,
        };
        let dataUserPolicyResponse = await this.updateUserPolicy(
          apControllerConfig.updateUserPolicyUrlSegment || "",
          dataUserPolicyModel,
          apControllerConfig.apSource || ""
        );
        return dataUserPolicyResponse;
      }
    }
    return serviceResponse;
  }

  private async updateUserPolicy(
    updateUserPolicyUrlSegment: string,
    dataUserPolicyModel: IDataUserPolicyRequest["body"],
    apsource: string
  ): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    let updatePolicyResponse;
    if (apsource == "XiFi") {
      const xifi = new XifiPdoaDataService();
      updatePolicyResponse = await xifi.updateUserPolicy(
        updateUserPolicyUrlSegment,
        dataUserPolicyModel
      );
    } else if (apsource == "RailTel") {
      const railtel = new RailtelPdoaDataService();
      updatePolicyResponse = await railtel.updateUserPolicy(
        updateUserPolicyUrlSegment,
        dataUserPolicyModel
      );
    }
    //logger.info(updatePolicyResponse?.result);
    if (updatePolicyResponse) {
      serviceResponse.success = true;
      serviceResponse.statusCode = "200";
      serviceResponse.result = {
        userName: dataUserPolicyModel.userName,
        message: "Successfully updated user policy.",
      };
      return serviceResponse;
    }
    serviceResponse.success = false;
    serviceResponse.statusCode = "400";
    //serviceResponse.errors.push(updatePolicyRespon);
    serviceResponse.errors.push("Error occured while updating user policy.");
    return serviceResponse;
  }
}

export const pdoaDataService = new PdoaDataService();
