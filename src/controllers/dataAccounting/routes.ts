import { Request, Response, NextFunction } from "express";
import { saveDataAccounting } from "./data.accounting.controller";
import DataAccountingSaveRequest from "../../models/request/data.accounting.save.request";
import logger from "../../config/winston.logger";
import { IRouteInfo } from "../../middleware/schemaValidator";

const routes: IRouteInfo[] = [
  {
    path: `/api/v${process.env.API_VERSION}/sessionnotify`,
    method: "post",
    description: "@deprecated",
    handler: [
      async ({ query, body }: Request, res: Response, next: NextFunction) => {
        try {
          const saveRequest: DataAccountingSaveRequest = body;
          logger.log("debug", JSON.stringify(body));
          const result = await saveDataAccounting(saveRequest);
          res.status(200).send(result);
        } catch (error) {
          next(error);
        }
      },
    ],
  },
];

export default routes;
