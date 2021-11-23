import { Request } from "express";
import Joi from "joi";
import { IRequestSchema } from "../middleware/schemaValidator";
export interface ICPAuthReq extends Request {
  query: {
    waniapptoken: string;
  };
  params: { pdoaId?: string };
}

export const cpAuthSchema: IRequestSchema = {
  params: Joi.object({ pdoaId: Joi.string() }),
  query: Joi.object({
    waniapptoken: Joi.string().required(),
  }),
};


export interface IStopSessionReq extends Request {
  body: {
    ApUserName: string;
    pdoaId?: string;
    mobileNumber?: string;
  };
}

export const stopSessionSchema: IRequestSchema = {
  body: Joi.object({
    ApUserName: Joi.string().required(),
    pdoaId: Joi.string().allow(""),
    mobileNumber: Joi.string().allow(""),
  }),
};
