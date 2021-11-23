
import { UserModel } from "../models/user.model";
import { IUserCreateRequest } from "../../../schema/user.schema";
import { GenerateModel } from "../models/generate.model";

export class UserRepository {

  update = (user: IUserCreateRequest["body"]) => {
    const userModel = new UserModel(user);
    return userModel.save();
  };

  findByMobileNumber = (mobileNumber: string) => {
    return UserModel.findOne({ mobileNumber: mobileNumber });
  };

  findByUserId = (userID: string) => {
    return UserModel.findOne({ userID });
  };

  findByApUserName = (apUserName: string) => {
    return UserModel.findOne({ apUserName: apUserName });
  };

  findByApUsers = () => {
    return UserModel.findOne({ apUserName: {$exists: true, $ne: 'null'} });
  };


  generateKey = async (collectionType: "user", userPrefix: string) => {

    let incrementValue = await GenerateModel.findOneAndUpdate(
      { collectionType: collectionType },
      { $inc: { key: 1 } },
      { new: true }
    );

    if (incrementValue === null) {
      let updateData = {
        collectionType,
        key: 1,
      };

      incrementValue = await new GenerateModel(updateData).save();
    }

    return `${userPrefix}_${
      collectionType === "user"
        ? String(incrementValue.key).padStart(8, "0")
        : incrementValue.key
    }`;
  };
}
