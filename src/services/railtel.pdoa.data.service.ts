import request from "request-promise";
// import { DatabaseProvider } from "../database/database.provider";
import ApControllerConfigModel from "../database/mongodb/models/apControllerConfig.model";
import { PdoaUserRepository } from "../database/mongodb/repositories/pdoa.user.repository";
import logger from "../config/winston.logger";
import generatePassword from "generate-password";
import DataUserCreateResponse from "../models/response/data.user.create.respose";
import { ServiceResponse } from "../models/response/service.response";
import _ from "lodash";
import {IDataUserPolicyRequest} from "../schema/user.schema";
import {IPdoaUserCreateRequest} from "../schema/pdoa.user.schema";
import {IApControllerConfigDoc} from "../database/mongodb/models/apControllerConfig.model";
import { IActivateInternetReq } from "../schema/activate.internet.schema";

export class RailtelPdoaDataService {
  pdoaUserRepository : PdoaUserRepository;
  constructor(){
    this.pdoaUserRepository = new PdoaUserRepository();
  }

  public async createUserInApController(
    apControllerConfig: IApControllerConfigDoc,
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
    if (!mobileNumber) {
      logger.error("Mobile number is required for RailTel");
      dataUserCreateResponse.errors.push("Mobile number is required");
      return dataUserCreateResponse;
    }
    if (!process.env.AAA_RAILTEL_REG_URL) {
      logger.error("AAA_RAILTEL_REG_URL not found in env ");
      dataUserCreateResponse.errors.push("Invalid configuration for RailTel");
      return dataUserCreateResponse;
    }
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
      const reqOption = {
        method: "POST",
        headers: {
          username: process.env.AAA_RAILTEL_username,
          password: process.env.AAA_RAILTEL_password,
        },
        url: process.env.AAA_RAILTEL_REG_URL,
        body: {
          name: xifiUserName,
          mobileno: mobileNumber.slice(-10),
          macAddr: macAddr || "12:12:12:23:23:10",
          password: userPassword,
          pinCode: "",
          idProofType: "",
          idProofNum: "",
          userIp: "localhost",
          validateOTP: "",
          accountType: "3",
          createledger: true,
          nasPortId: process.env.AAA_RAILTEL_nasPortId,
          customerId: process.env.AAA_RAILTEL_customerId,
        },
        json: true, // Automatically stringifies the body to JSON
      };

      // {headers: headers, url: url, form: form, method: 'POST'}
      logger.info(`Got MAC Address from APP server: ${macAddr}`);
      logger.info(`Sending request to RailTel server: ${reqOption.url}`);
      const apControllerCretaeUserResponse = await request(reqOption);
      logger.info(
        `Got response from RailTel server: ${JSON.stringify(
          apControllerCretaeUserResponse
        )}`
      );
      if (
        apControllerCretaeUserResponse &&
        apControllerCretaeUserResponse.success
      ) {
        let pdoaUserRequest: IPdoaUserCreateRequest["body"] = {
          pdoaId: apControllerConfig.pdoaId,
          userName: xifiUserName,
          password: userPassword,
        };

        pdoaUser = await this.pdoaUserRepository.createAndSave(pdoaUserRequest);
        dataUserCreateResponse.success = true;
        dataUserCreateResponse.userName = xifiUserName;
        dataUserCreateResponse.password = userPassword;
        return dataUserCreateResponse;
      }
      dataUserCreateResponse.success = false;
      dataUserCreateResponse.errors.push("User Not created in AP Controller.");
      return dataUserCreateResponse;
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

    logger.info(`Calling rechargeFOC for RailTel`);

    if (!process.env.AAA_RAILTEL_RECHARGE_URL) {
      logger.error("AAA_RAILTEL_RECHARGE_URL not found in env ");
      serviceResponse.errors.push("Invalid configuration for RailTel");
      return serviceResponse;
    }

    const reqOption = {
      method: "POST",
      headers: {
        username: process.env.AAA_RAILTEL_username,
        password: process.env.AAA_RAILTEL_password,
      },
      url: process.env.AAA_RAILTEL_RECHARGE_URL,
      body: {
        mobileno: dataUserPolicyModel.mobileNumber.slice(-10),
        userIp: "localhost",
      },
      json: true, // Automatically stringifies the body to JSON
    };
    logger.info(`Sending request to RailTel server: ${reqOption.url}`);
    try {
      const rechargeResp = await request(reqOption);
      if (rechargeResp && rechargeResp.success) {
        logger.debug(`Recharge success from RailTel`);
      }
    } catch (err ) {
      logger.error(
        `Unable to send HTTP request to RailTel Server: ${reqOption.url}. Error: ${err.message}`
      );
    }

    serviceResponse.success = true;
    serviceResponse.statusCode = "200";
    serviceResponse.result = {
      userName: dataUserPolicyModel.userName,
      message: "Successfully updated user policy.",
    };

    return serviceResponse;

    // var userPolicyRequestOptions = {
    //   method: "GET",
    //   uri: `${dataUserPolicyModel.apiBaseUrl}/${updateUserPolicyUrlSegment}?user-id=${dataUserPolicyModel.userName}&hotspot-id&max-time=${dataUserPolicyModel.timeLimit}&max-vol=${dataUserPolicyModel.bandwidthLimit}&max-speed=100M`,
    // };
    // const policyresponse = await request(userPolicyRequestOptions);
    // if (policyresponse == "") {
    //   serviceResponse.success = true;
    //   serviceResponse.statusCode = "200";
    //   serviceResponse.result = {
    //     userName: dataUserPolicyModel.userName,
    //     message: "Successfully updated user policy.",
    //   };
    //   return serviceResponse;
    // }
    // serviceResponse.success = false;
    // serviceResponse.statusCode = "400";
    // //serviceResponse.errors.push(apControllerUpdateUserPolicyResponse.ret_message);
    // serviceResponse.errors.push("Error occured while updating user policy.");
    // return serviceResponse;
  }
  async activateInternet(dataBody: IActivateInternetReq["body"]) {
    let serviceResponse = new ServiceResponse();

    logger.info(`Calling internetActivationCommFlow for RailTel`);

    if (!process.env.AAA_RAILTEL_ACTIVATION_URL) {
      logger.error("AAA_RAILTEL_ACTIVATION_URL not found in env ");
      serviceResponse.errors.push("Invalid configuration for RailTel");
      return serviceResponse;
    }

    const reqOption = {
      method: "POST",
      headers: {
        username: process.env.AAA_RAILTEL_username,
        password: process.env.AAA_RAILTEL_password,
      },
      url: process.env.AAA_RAILTEL_ACTIVATION_URL,
      body: {
        mobileno: dataBody.mobileNumber.slice(-10),
        userIp: "localhost",
      },
      json: true, // Automatically stringifies the body to JSON
    };
    logger.info(
      `Sending request to RailTel server: ${
        reqOption.url
      }, body: ${JSON.stringify(reqOption.body)}`
    );
    try {
      const rechargeResp = await request(reqOption);
      // example response
      //   {
      //     "msg": "successfully fetched the internet activation data",
      //     "success": true,
      //     "statusCode": null,
      //     "data": "{\"pkgno\":2,\"password\":\"Testing123\",\"orgno\":203116,\"actno\":202910,\"domno\":5,\"subsNo\":220733,\"username\":\"9899220124\"}",
      //     "status": null
      // }
      if (rechargeResp && rechargeResp.success) {
        logger.debug(`Activation success from RailTel`);
        return serviceResponse.setSuccess(JSON.parse(rechargeResp.data));
      }
      logger.error(`Activation failed: ${JSON.stringify(rechargeResp)}`);
      return serviceResponse.setError(`Activation failed. ${rechargeResp.msg}`);
    } catch (err) {
      logger.error(
        `Unable to send HTTP request to RailTel Server: ${reqOption.url}. Error: ${err.message}`
      );
      serviceResponse.setError(err.message);
    }
    return serviceResponse;
  }
}
