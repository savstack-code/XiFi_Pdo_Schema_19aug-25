import { Request } from "express";
import Joi from "joi";
import { IRequestSchema } from "../../../middleware/schemaValidator";

export interface IActivateInternetReq extends Request {
  body: {
    mobileNumber: string;
  };
}

export const activateInternetSchema: IRequestSchema = {
  body: Joi.object({
    mobileNumber: Joi.string(),
  }),
};

export const activateInternetResp = Joi.object({
  "200": Joi.object({
    success: Joi.boolean().required(),
    result: Joi.object({
      pkgno: Joi.number(),
      password: Joi.string(),
      orgno: Joi.number(),
      actno: Joi.number(),
      domno: Joi.number(),
      subsNo: Joi.number(),
      username: Joi.string(),
    }).description("Data returened by RailTel."),
    statusCode: Joi.string().valid("200").required(),
    errors: Joi.array().items(Joi.string()),
  }),
});
