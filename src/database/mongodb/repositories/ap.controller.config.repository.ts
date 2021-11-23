import { ApControllerConfigModel } from "../models/apControllerConfig.model";

export class ApControllerConfigRepository {

    find = () => {
        return ApControllerConfigModel.find({})
    };

    findOne = (pdoaId: string) => {
        return ApControllerConfigModel.findOne({ pdoaId: pdoaId })
    };
}
