import { captivePortalService } from "../../services/captive.portal.service";
//import { pdoaDataService } from "../../services/pdoa.data.service";
import { pdoaDataService } from "../../services/pdoa.data.service";
import {IUpdateUserPolicyRequest} from "../../schema/user.schema";

export const cpAuthentication = async (
  waniapptoken: string,
  pdoaId?: string
) => {
  const result = await captivePortalService.cpAuthentication(
    waniapptoken,
    pdoaId
  );
  return result;
};

export const allowUserPolicy = async (request: IUpdateUserPolicyRequest["body"]) => {
  const result = await pdoaDataService.updateUserPolicyInApController(request);
  return result;
};
