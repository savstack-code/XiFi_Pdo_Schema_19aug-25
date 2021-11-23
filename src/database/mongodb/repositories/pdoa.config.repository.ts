import { PdoaConfigModel } from "../models/pdoaConfig.model";

export class PdoaConfigRepository {

    findOne(pdoaId: string) {
    return PdoaConfigModel.findOne({ pdoaId: pdoaId });
  }

}
