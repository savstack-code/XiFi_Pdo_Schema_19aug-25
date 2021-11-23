import { AppProviderModel } from "../models/appProvider.model";

export class AppProviderRepository {
  findOne(appProviderId: string) {
    return AppProviderModel.findOne({ appProviderId });
  }
}
