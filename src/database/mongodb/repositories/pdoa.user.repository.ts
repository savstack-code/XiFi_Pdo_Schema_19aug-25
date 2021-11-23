import { PdoaUserModel } from "../models/pdoaUser.model";
import { IPdoaUserCreateRequest } from "../../../schema/pdoa.user.schema";

export class PdoaUserRepository {

  createAndSave = async (request: IPdoaUserCreateRequest["body"]) => {
    const pdoaUser = new PdoaUserModel();
    pdoaUser.pdoaId = request.pdoaId;
    pdoaUser.userName = request.userName;
    pdoaUser.password = request.password;
    pdoaUser.status = "Active";
    pdoaUser.createdBy = "USER000001";
    pdoaUser.createdOn = new Date();
    return pdoaUser.save();
  };


  update = (pdoaUser: IPdoaUserCreateRequest["body"]) => {
    const pdoaUserDoc = new PdoaUserModel(pdoaUser);
    return pdoaUserDoc.save();
  };

  findByUserName = (pdoaId: string, userName: string) => {
    return PdoaUserModel.findOne({pdoaId,userName});
  };
}
