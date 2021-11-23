import { Request } from "express";
import Joi from "joi";
import { IRequestSchema } from "../../../middleware/schemaValidator";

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
