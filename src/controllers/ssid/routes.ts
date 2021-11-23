import { Request, Response, NextFunction } from "express";
import {
  createSsid,
  updateSsid,
  deleteSsid,
  getSsids,
  getSsidByIdentifier,
} from "./ssid.controller";
import {ISsidUpdateRequest, ISsidCreateRequest} from "../../schema/ssid.schema";
import {
  validateSsidCreateRequest,
  validateSsidUpdateRequest,
  validateSsidFilterRequest,
  IRouteInfo,
} from "../../middleware/schemaValidator";
import {
  checkSsidParams,
} from "../../middleware/checks";

const routes: IRouteInfo[] = [
  {
    path: `/api/v${process.env.API_VERSION}/ssid`,
    method: "post",
    tags: ["SSID"],
    handler: [
      validateSsidCreateRequest,
      async ({ query, body }: Request, res: Response, next: NextFunction) => {
        try {
          const createRequest: ISsidCreateRequest["body"] = body;
          const result = await createSsid(createRequest);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
  {
    path: `/api/v${process.env.API_VERSION}/ssid/:identifier`,
    method: "put",
    tags: ["SSID"],
    handler: [
      checkSsidParams,
      validateSsidUpdateRequest,
      async (
        { query, params, body }: Request,
        res: Response,
        next: NextFunction
      ) => {
        try {
          const identifier = <string>params.identifier;
          const updateRequest: ISsidUpdateRequest["body"] = body;
          const result = await updateSsid(identifier, updateRequest);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
  {
    path: `/api/v${process.env.API_VERSION}/ssid/:identifier`,
    method: "get",
    tags: ["SSID"],
    handler: [
      checkSsidParams,
      async (
        { query, body, params }: Request,
        res: Response,
        next: NextFunction
      ) => {
        try {
          const result = await getSsidByIdentifier(<string>params.identifier);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
  {
    path: `/api/v${process.env.API_VERSION}/ssid`,
    method: "get",
    tags: ["SSID"],
    handler: [
      validateSsidFilterRequest,
      async ({ query, body }: Request, res: Response, next: NextFunction) => {
        try {
          const result = await getSsids(query);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
  {
    path: `/api/v${process.env.API_VERSION}/ssid/:identifier`,
    method: "delete",
    tags: ["SSID"],
    handler: [
      checkSsidParams,
      async ({ query, params }: Request, res: Response, next: NextFunction) => {
        try {
          const result = await deleteSsid(<string>params.identifier);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
];

export default routes;
