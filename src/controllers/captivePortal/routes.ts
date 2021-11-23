import { Request, Response, NextFunction } from "express";
import { cpAuthentication, allowUserPolicy } from "./captive.portal.controller";
import {
  IRouteInfo,
  validateUpdateUserPolicyRequest,
} from "../../middleware/schemaValidator";
import {
  IStopSessionReq,
  stopSessionSchema,
} from "../../schema/auth.schema";
import { captivePortalService } from "../../services/captive.portal.service";
import {
  cpAuthSchema,
  ICPAuthReq,
} from "../../schema/auth.schema";
import {
  activateInternetResp,
  activateInternetSchema,
  IActivateInternetReq,
} from "../../schema/activate.internet.schema";

const routes: IRouteInfo[] = [
  {
    path: "/api/v1/CPAuthentication/:pdoaId?",
    tags: ["CPAuthentication"],
    method: "get",
    validationSchema: cpAuthSchema,
    handler: [
      async (
        { query, params }: ICPAuthReq,
        res: Response,
        next: NextFunction
      ) => {
        try {
          const result = await cpAuthentication(
            query.waniapptoken,
            params.pdoaId
          );
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
  {
    path: "/api/v1/updateuserpolicy",
    tags: ["CPAuthentication"],
    method: "post",
    handler: [
      validateUpdateUserPolicyRequest,
      async (
        { query, params, body }: Request,
        res: Response,
        next: NextFunction
      ) => {
        try {
          const result = await allowUserPolicy(body);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
  {
    path: "/api/v1/stopSession",
    tags: ["CPAuthentication"],
    method: "delete",
    validationSchema: stopSessionSchema,
    description: "Call stop request to AAA server",
    handler: [
      async ({ body }: IStopSessionReq, res: Response, next: NextFunction) => {
        try {
          const result = await captivePortalService.stopUserSession(body);
          // const result = await allowUserPolicy(body);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
  {
    path: "/api/v1/activateInternet",
    tags: ["CPAuthentication"],
    method: "post",
    validationSchema: activateInternetSchema,
    responses: activateInternetResp,
    description:
      "Call RailTel server to activate user's internet (Only for RailTel)",
    handler: [
      async ({ body }: IActivateInternetReq, res: Response) => {
        const result = await captivePortalService.activateInternet(body);
        res.status(200).send(result);
      },
    ],
  },
];

export default routes;
