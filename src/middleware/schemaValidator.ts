import { Request, Response, NextFunction } from "express";
import Joi from "joi";
import _ from "lodash";
import { ssidCreateSchema, ssidUpdateSchema, ssidFilterSchema } from "../schema/ssid.schema";
import { ServiceResponse } from "../models/response/service.response";
import { HTTP400Error } from "../utils/httpErrors";
import { updateUserPolicyRequestSchema } from "../schema/user.schema";
import { IRoute } from "../utils";
import { JoiErrors } from "../utils/joiErrors";

// Joi validation options
const _validationOptions = {
  abortEarly: false, // abort after the last validation error
  allowUnknown: false, // allow unknown keys that will be ignored
  stripUnknown: false, // remove unknown keys from the validated data
};

export interface IRequestSchema {
  body?: Joi.ObjectSchema;
  params?: Joi.ObjectSchema;
  query?: Joi.ObjectSchema;
  // user?: Joi.ObjectSchema
  files?: Joi.ObjectSchema;
}
export interface IResponseSchema extends Joi.AnySchema {
  "200"?: Joi.AnySchema;
  "201"?: Joi.AnySchema;
  "202"?: Joi.AnySchema;
  "400"?: Joi.AnySchema;
  "401"?: Joi.AnySchema;
  "402"?: Joi.AnySchema;
  "404"?: Joi.AnySchema;
}
export interface IRouteInfo extends IRoute {
  tags?: string[];
  validationSchema?: IRequestSchema;
  responses?: IResponseSchema;
  description?: string;
  summary?: string;
  jwtAuth?: boolean;
}

const getValidationErrors = (errors: Joi.ValidationErrorItem[]) => {
  const serviceResponse = new ServiceResponse();
  _.forEach(errors, (item: any, key: any) => {
    serviceResponse.errors.push(item.message);
  });
  return serviceResponse;
};

const validateWithPromise = async (
  object: any,
  schema: Joi.Schema,
  stripUnknown = true
) =>
  new Promise((resolve, reject) => {
    try {
      const jRes = schema
        .error((errors) => JoiErrors(errors))
        .validate(object, _validationOptions);
      if (jRes.error) {
        return reject(jRes.error);
      }
      resolve(jRes.value);
    } catch (err) {
      reject(err);
    }
  });

export const validateRequest = (joiSchema: IRequestSchema) => async (
  req: IRequestSchema,
  res: Response,
  next: NextFunction
) => {
  const promises: Promise<any>[] = [];
  const keysValidated: ("body" | "params" | "query" | "files")[] = [];

  if (joiSchema.body) {
    keysValidated.push("body");
    promises.push(validateWithPromise(req.body, joiSchema.body));
  }

  if (joiSchema.params) {
    keysValidated.push("params");
    promises.push(validateWithPromise(req.params, joiSchema.params));
  }

  if (joiSchema.query) {
    keysValidated.push("query");
    promises.push(validateWithPromise(req.query, joiSchema.query));
  }

  if (joiSchema.files) {
    keysValidated.push("files");
    promises.push(validateWithPromise(req.files, joiSchema.files, false));
  }

  try {
    const data = await Promise.all(promises);
    keysValidated.forEach((key, index) => {
      req[key] = data[index];
    });
    next();
  } catch (error) {
    const resultObject = getValidationErrors(error.details);
    res.status(200).send(resultObject);

    // logger.log(
    //   "JoiError:",
    //   error.message,
    //   "Fields:",
    //   keysValidated.map((f) => ({ [f]: req[f] }))
    // );
    // const details = error.details ? formatMessage(error.details) : [];
    // res.status(400).json({
    //   status: 0,
    //   message: `Invalid input: ${details.map((d) => d.message).join(", ")}.`,
    //   details,
    // });
  }
};

const validateWithJoy = (
  req: Request,
  res: Response,
  next: NextFunction,
  schema: Joi.ObjectSchema,
  fromBody: boolean = true
) => {
  let data = fromBody ? req.body : req.query;
  const result = Joi.validate(data, schema, _validationOptions);
  let serviceResponse = new ServiceResponse();
  if (result.error) {
    let resultObject = getValidationErrors(result.error.details);
    res.status(200).send(resultObject);
  } else {
    next();
  }
};

export const validateSsidCreateRequest = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  validateWithJoy(req, res, next, ssidCreateSchema);
};

export const validateSsidUpdateRequest = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (Object.keys(req.body).length > 0) {
    validateWithJoy(req, res, next, ssidUpdateSchema);
  } else {
    throw new HTTP400Error("Invalid data to update.");
  }
};

export const validateSsidFilterRequest = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  validateWithJoy(req, res, next, ssidFilterSchema, false);
};

export const validateUpdateUserPolicyRequest = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  validateWithJoy(req, res, next, updateUserPolicyRequestSchema);
};
