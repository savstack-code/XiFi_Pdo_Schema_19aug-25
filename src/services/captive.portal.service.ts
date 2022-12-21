import * as crypto from "crypto";
import request from "request-promise";
import url from "url";
import _ from "lodash";
// import { DatabaseProvider } from "../database/database.provider";
import { PdoaConfigRepository } from "../database/mongodb/repositories/pdoa.config.repository";
import { ApControllerConfigRepository } from "../database/mongodb/repositories/ap.controller.config.repository";
import { AppProviderRepository } from "../database/mongodb/repositories/app.provider.repository";
import dotenv from "dotenv";
import logger from "../config/winston.logger";
import { HTTP404Error, HTTP400Error } from "../utils/httpErrors";
import { pdoaDataService } from "./pdoa.data.service";
import { ServiceResponse } from "../models/response/service.response";
import { IStopSessionReq } from "../schema/auth.schema";
import { IActivateInternetReq } from "../schema/activate.internet.schema";
import { RailtelPdoaDataService } from "./railtel.pdoa.data.service";

dotenv.config();
let PDOA_ID: any = null,
  PDOA_PRIVATE_KEY: any = null,
  PDOA_PUBLIC_KEY: any = null;

var PDOA_SUCCESS_REDIRECT_PAGE = process.env.XIFI_LAUNCH_URL;

export class CaptivePortalService {
  railTelPdoaService: RailtelPdoaDataService;
  pdoaConfigRepository: PdoaConfigRepository;
  apControllerConfigRepository: ApControllerConfigRepository;
  appProviderRepository: AppProviderRepository;
  constructor() {
    this.railTelPdoaService = new RailtelPdoaDataService();
    this.pdoaConfigRepository = new PdoaConfigRepository();
    this.apControllerConfigRepository = new ApControllerConfigRepository();
    this.appProviderRepository = new AppProviderRepository();
  }
  public async cpAuthentication(waniapptoken: string, pdoaId?: string) {
    try {
      let serviceResponse = new ServiceResponse();
      console.log("START")
      logger.info("handleCPURL, waniapptoken:" + waniapptoken);
      waniapptoken = waniapptoken.split(" ").join("+");
      // get app provider id
      let appProviderId = waniapptoken.substring(0, waniapptoken.indexOf("|"));
      let requestPacket = waniapptoken.substring(waniapptoken.indexOf("|") + 1);
      console.log("pmwani/providerId", appProviderId, requestPacket)

      if (
        appProviderId == null ||
        requestPacket == null ||
        appProviderId == "" ||
        requestPacket == ""
      ) {
        throw new HTTP400Error("Invalid waniapptoken.");
      }

      // const connection = await DatabaseProvider.getConnection();
      // const pdoaConfigRepository = connection.getCustomRepository(
      //   PdoaConfigRepository
      // );
      pdoaId = pdoaId != undefined ? pdoaId : process.env.DEFAULT_PDOA_ID;
      if (!pdoaId) {
        const errorMessage = "PDOA id required";
        logger.error(errorMessage);
        throw new HTTP404Error(errorMessage);
      }
      let pdoaConfig = await this.pdoaConfigRepository.findOne(pdoaId);
      console.log("pdoConfig", pdoaConfig)

      let keyExp = null;
      if (pdoaConfig) {
        PDOA_ID = pdoaConfig.pdoaId;
        PDOA_PRIVATE_KEY = pdoaConfig.pdoaPrivateKey;
        PDOA_PUBLIC_KEY = pdoaConfig.pdoaPublicKey;
        keyExp = pdoaConfig.keyExp;
      } else {
        throw new HTTP404Error("Invalid PdoaId.");
      }

      // const appProviderRepository = connection.getCustomRepository(
      //   AppProviderRepository
      // );
      let appProvider = await this.appProviderRepository.findOne(appProviderId);
      console.log("appProvider", appProvider)

      let authUrl = null;

      if (appProvider) {
        authUrl = appProvider.authUrl;
      }

      if (authUrl == null) {
        let errorMessage =
          "Unable to find app provider information in WANI registry with id:" +
          appProviderId;
        logger.error(errorMessage);
        throw new HTTP404Error(errorMessage);
      }
      console.log("buffer start", requestPacket)
      var bufferFrom64 = Buffer.from(requestPacket, "base64");
      console.log("buffer end", bufferFrom64)
      var waniPdoaToken = "";

      if (process.env.RSA_CHUNKS && process.env.RSA_CHUNKS == "true") {
        console.log("in if RSA CHUNK")
        let encryptedWaniAppToken = this.chunksPrivateEncrypt(
          waniapptoken,
          PDOA_PRIVATE_KEY,
          crypto.constants.RSA_PKCS1_PADDING
        );
        let base64EncryptedWaniAppToken = encryptedWaniAppToken.toString(
          "base64"
        );
        waniPdoaToken =
          PDOA_ID + "|" + keyExp + "|" + base64EncryptedWaniAppToken;
        console.log("if waniPdoaToken", waniPdoaToken)

      } else {
        console.log("else if RSA CHUNK")

        let encryptedWaniAppToken = this.privateEncrypt(
          bufferFrom64,
          PDOA_PRIVATE_KEY,
          crypto.constants.RSA_NO_PADDING
        );
        let base64EncryptedWaniAppToken = encryptedWaniAppToken.toString(
          "base64"
        );
        waniPdoaToken =
          PDOA_ID + "|" + keyExp + "|" + base64EncryptedWaniAppToken;
        console.log("else waniPdoaToken", waniPdoaToken)

      }

      var authURLWithWaniApptoken = authUrl + "?wanipdoatoken=" + waniPdoaToken;
      console.log("authURL : ", authURLWithWaniApptoken)
      logger.info(
        "About to send request to auth server with url:" +
        authURLWithWaniApptoken
      );
      const response = await request(authURLWithWaniApptoken);
      let appProviderResponseObject: {
        success: boolean;
        errors: string[];
        result?: {
          paymentUrl: string;
          launchingUrl: string;
          userId: string;
          mobileNumber: string;
          macAddr?: string;
          devices: string[];
        };
      } = JSON.parse(response);
      if (
        appProviderResponseObject.success &&
        appProviderResponseObject.result
      ) {
        logger.info(
          `got AUTH response from APP server: ${JSON.stringify(
            appProviderResponseObject.result
          )}`
        );
        let userId = appProviderResponseObject.result.userId;
        let createResponse = await pdoaDataService.createUserInApController(
          pdoaId,
          userId,
          "XiFiFree",
          appProviderResponseObject.result.mobileNumber,
          appProviderResponseObject.result.macAddr
        );
        console.log(" create", createResponse);
        if (createResponse.success) {
          serviceResponse.success = true;
          serviceResponse.statusCode = "200";
          serviceResponse.result.userId = createResponse.userName;
          serviceResponse.result.password = createResponse.password;
          serviceResponse.result.paymentUrl =
            appProviderResponseObject.result.paymentUrl;
          serviceResponse.result.launchingUrl =
            appProviderResponseObject.result.launchingUrl;
        } else {
          logger.error(createResponse.errors.join(","));
          throw new HTTP400Error(createResponse.errors[0]);
        }
      } else {
        logger.error(appProviderResponseObject.errors.join(","));
        throw new HTTP400Error(appProviderResponseObject.errors[0]);
      }
      console.log(188, serviceResponse)
      return serviceResponse;
    } catch (error) {
      logger.error(error.message);
      console.log(" error ", error.message);
      throw new HTTP400Error("Invalid waniapptoken.");
    }
  }

  private privateEncrypt(data: any, privateKey: string, padding: any) {
    let buffer = Buffer.from(data);
    //let keyOptions = { key: privateKey, padding: crypto.constants.RSA_PKCS1_PADDING };//crypto.constants.RSA_NO_PADDING
    let keyOptions = { key: privateKey, padding: padding };
    let encryptedBufer = crypto.privateEncrypt(keyOptions, buffer);
    return encryptedBufer;
  }

  private privateDecrypt(data: any, privateKey: string, padding: any) {
    let buffer = Buffer.from(data);
    let keyOptions = { key: privateKey, padding: padding };
    let decryptedBufer = crypto.privateDecrypt(keyOptions, buffer);
    return decryptedBufer;
  }

  private chunksPrivateEncrypt(data: string, privateKey: string, padding: any) {
    let byteLength: any = process.env.RSA_BYTE_LENGTH
      ? process.env.RSA_BYTE_LENGTH
      : 256;
    let size = parseInt(byteLength);
    let chunks: any = data.match(new RegExp(`.{1,${size}}`, "g"));
    let arrayBuffer: Array<Buffer> = [];
    let keyOptions = { key: privateKey, padding: padding };
    for (let i = 0; i < chunks.length; i++) {
      let chunkBuffer = Buffer.from(chunks[i], "utf8");
      let encryptedBufer = crypto.privateEncrypt(keyOptions, chunkBuffer);
      arrayBuffer[i] = encryptedBufer;
    }
    return Buffer.concat(arrayBuffer);
  }

  public async stopUserSession(reqBody: IStopSessionReq["body"]) {
    const serviceResponse = new ServiceResponse();
    // const connection = await DatabaseProvider.getConnection();

    // const apControllerConfigRepository = connection.getCustomRepository(
    //   ApControllerConfigRepository
    // );
    const apControllerConfig = await this.apControllerConfigRepository.find();
    if (apControllerConfig.length < 0 || apControllerConfig[0].apiBaseUrl === undefined) {
      serviceResponse.errors.push("No ApControllerConfig found!");
      return serviceResponse;
    }
    const rPath = url.parse(apControllerConfig[0].apiBaseUrl);
    //http://xifi.wifi-soft.com/wifilan/rest-api/close_sessions.php
    const uri = `${rPath.protocol}//${rPath.host}/wifilan/rest-api/close_sessions.php`;
    logger.info(`Calling AAA on : ${uri}`);
    const userPolicyRequestOptions = {
      method: "POST",
      uri,
      body: {
        CustomerCode: apControllerConfig[0].customerCode,
        UserName: reqBody.ApUserName,
      },
      json: true, // Automatically stringifies the body to JSON
    };
    const aaaResp = await request(userPolicyRequestOptions);
    logger.info(`got response from AAA server: ${JSON.stringify(aaaResp)}`);
    try {
      const aaaRespOb: { ret_code: number; message: string } =
        typeof aaaResp === "string" ? JSON.parse(aaaResp) : aaaResp;
      if (aaaRespOb.ret_code === 1) {
        serviceResponse.success = true;
        serviceResponse.statusCode = "200";
      }
    } catch (err) {
      logger.info(
        `Got error from AAA server but returning success from PDOA ${err.message}`
      );
      // serviceResponse.errors.push("Unable to parse AAA server resp");
    }
    serviceResponse.success = true;
    serviceResponse.statusCode = "200";
    return serviceResponse;
  }

  public activateInternet(reqBody: IActivateInternetReq["body"]) {
    return this.railTelPdoaService.activateInternet(reqBody);
  }
}

export const captivePortalService = new CaptivePortalService();
