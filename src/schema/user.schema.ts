import {Request} from "express";
import Joi from "joi";
import { JoiErrors } from "../utils/joiErrors";

export interface IUpdateUserPolicyRequest extends Request {
    body:{
        pdoaId: string;
        userName: string;
        userId: string;
        planId?: string;
        planType?: string;
        time?: string;
        bandwidth: string;
        mobileNumber: string;
    }
  }
  
  export interface IDataUserPlanRequest extends Request {
    body:{
        id: number;
        userId: string;
        planId: number;
        status: string;
        planExpiryDate: Date;
        remainingData: number;
        bandwidthLimit: number;
    }
  }

  export interface IUserCreateRequest extends Request {
    body:{
      firstName: string;
      lastName?: string;
      password: string;
      deviceID?: string;
      validFrom: Date;
      validTo: Date;
      userType?: string;
      mobileNumber: string;
      logonName?: string;
      emailID: string;
      reportingUserID?: string;
      image?: string;
      address?: string;
      pincode?: number;
      apUserName?: string;
      apPassword?: string;
      currentPlanId?: string;
      gender?: string;
      emailValidationFlag?: string;
      passwordExpiryDate?: Date;
    }
  }



  export const updateUserPolicyRequestSchema = Joi.object().keys({
    pdoaId: Joi.string()
      .regex(
        /^(\{{0,1}([0-9a-fA-F]){8}-([0-9a-fA-F]){4}-([0-9a-fA-F]){4}-([0-9a-fA-F]){4}-([0-9a-fA-F]){12}\}{0,1})$/
      )
      .required()
      .label("Pdoa Id")
      .error((errors) => JoiErrors(errors)),
    userName: Joi.string()
      .required()
      .label("User Name")
      .error((errors) => JoiErrors(errors)),
    userId: Joi.string()
      .required()
      .label("User Id")
      .error((errors) => JoiErrors(errors)),
    planId: Joi.string()
      .optional()
      .label("Plan Id")
      .error((errors) => JoiErrors(errors)),
    planType: Joi.string()
      .optional()
      .label("Plan Type")
      .error((errors) => JoiErrors(errors)),
    time: Joi.number()
      .optional()
      .label("Time")
      .error((errors) => JoiErrors(errors)),
    bandwidth: Joi.string()
      .required()
      .label("Bandwidth")
      .error((errors) => JoiErrors(errors)),
    mobileNumber: Joi.string().label("Mobile Number"),
  });
  

  export interface IDataUserPolicyRequest extends Request {
    body:{
      apiBaseUrl: string;
      customerCode: string;
      timeLimit: string;
      bandwidthLimit: string;
      userName: string;
      apPlanId: string;
      expiryDate: Date;
      mobileNumber: string;
    }
  }
  