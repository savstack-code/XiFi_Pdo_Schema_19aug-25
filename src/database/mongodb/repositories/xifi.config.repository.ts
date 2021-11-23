import { XifiConfigModel } from "../models/xifiConfig.model";

export class XifiConfigRepository {
    find = () => {
        return XifiConfigModel.find({});
      };
}
