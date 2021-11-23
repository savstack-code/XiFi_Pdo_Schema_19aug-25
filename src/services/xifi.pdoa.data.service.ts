import request from "request-promise";
// import { DatabaseProvider } from "../database/database.provider";
import { PdoaUserRepository } from "../database/mongodb/repositories/pdoa.user.repository";
import logger from "../config/winston.logger";
import generatePassword from "generate-password";
import { JSDOM } from "jsdom";
import DataUserCreateResponse from "../models/response/data.user.create.respose";
import { ServiceResponse } from "../models/response/service.response";
import _ from "lodash";
import {IDataUserPolicyRequest} from "../schema/user.schema";
import PdoaUserCreateRequest from "../models/request/pdoa.user.create.request";
import {IApControllerConfigDoc} from "../database/mongodb/models/apControllerConfig.model";

export class XifiPdoaDataService {
  pdoaUserRepository : PdoaUserRepository;
  constructor(){
    this.pdoaUserRepository = new PdoaUserRepository();
  }
  public async createUserInApController(
    apControllerConfig: IApControllerConfigDoc,
    userId: string,
    planType: string
  ): Promise<DataUserCreateResponse> {
    let dataUserCreateResponse: DataUserCreateResponse = {
      success: false,
      userName: "",
      password: "",
      errors: [],
    };
    let xifiUserName = `${userId}@xifi`;
    // const connection = await DatabaseProvider.getConnection();
    // let pdoaUserRepository = await connection.getCustomRepository(
    //   PdoaUserRepository
    // );
    let pdoaUser = await this.pdoaUserRepository.findByUserName(
      apControllerConfig.pdoaId,
      xifiUserName
    );
    if (!pdoaUser) {
      let userPassword = generatePassword.generate({
        length: 8,
        numbers: true,
      });
      let apPlanId = process.env.XIFI_AP_PLAN_ID;
      let apCreateUserRequestUri = `${apControllerConfig.apiBaseUrl}/${apControllerConfig.createUserUrlSegment}?req_customercode=${apControllerConfig.customerCode}&req_action=create&req_locationid=${apControllerConfig.locationId}&req_username=${userId}&req_password=${userPassword}&req_repassword=${userPassword}&req_firstname=${userId}&req_lastname=${userId}&req_planid=${apPlanId}`;
      const apControllerCretaeUserResponse = await request(
        apCreateUserRequestUri
      );
      let responseDocument = new JSDOM(apControllerCretaeUserResponse);
      let returnCode = (<HTMLInputElement>(
        responseDocument.window.document.getElementsByName("ret_code")[0]
      )).value;
      let returnMessage = (<HTMLInputElement>(
        responseDocument.window.document.getElementsByName("ret_message")[0]
      )).value;
      if (returnCode == "0") {
        let pdoaUserRequest: PdoaUserCreateRequest = {
          pdoaId: apControllerConfig.pdoaId,
          userName: xifiUserName,
          password: userPassword,
        };

        pdoaUser = await this.pdoaUserRepository.createAndSave(pdoaUserRequest);
        dataUserCreateResponse.success = true;
        dataUserCreateResponse.userName = xifiUserName;
        dataUserCreateResponse.password = userPassword;
        return dataUserCreateResponse;
      } else {
        dataUserCreateResponse.success = false;
        dataUserCreateResponse.errors.push(returnMessage);
        return dataUserCreateResponse;
      }
    }

    dataUserCreateResponse.success = true;
    dataUserCreateResponse.userName = pdoaUser.userName;
    dataUserCreateResponse.password = pdoaUser.password;
    return dataUserCreateResponse;
  }

  public async updateUserPolicy(
    updateUserPolicyUrlSegment: string,
    dataUserPolicyModel: IDataUserPolicyRequest["body"]
  ): Promise<ServiceResponse> {
    let serviceResponse = new ServiceResponse();
    var userPolicyRequestOptions = {
      method: "POST",
      uri: `${dataUserPolicyModel.apiBaseUrl}/${updateUserPolicyUrlSegment}`,
      body: {
        req_customercode: dataUserPolicyModel.customerCode,
        req_action: "UPDATE",
        req_timelimit: dataUserPolicyModel.timeLimit,
        req_bandwidthlimit: dataUserPolicyModel.bandwidthLimit,
        req_username: dataUserPolicyModel.userName,
        req_userstatus: "active",
        req_planid: dataUserPolicyModel.apPlanId,
        req_expirydate: dataUserPolicyModel.expiryDate,
      },
      json: true, // Automatically stringifies the body to JSON
    };

    logger.info(userPolicyRequestOptions);
    const apControllerUpdateUserPolicyResponse = await request(
      userPolicyRequestOptions
    );
    if (apControllerUpdateUserPolicyResponse.ret_code == "0") {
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
    serviceResponse.errors.push(
      apControllerUpdateUserPolicyResponse.ret_message
    );
    serviceResponse.errors.push("Error occured while updating user policy.");
    return serviceResponse;
  }
}
