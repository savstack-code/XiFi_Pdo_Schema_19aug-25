"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../models/user.model");
const generate_model_1 = require("../models/generate.model");
class UserRepository {
    constructor() {
        this.update = (user) => {
            const userModel = new user_model_1.UserModel(user);
            return userModel.save();
        };
        this.findByMobileNumber = (mobileNumber) => {
            return user_model_1.UserModel.findOne({ mobileNumber: mobileNumber });
        };
        this.findByUserId = (userID) => {
            return user_model_1.UserModel.findOne({ userID });
        };
        this.findByApUserName = (apUserName) => {
            return user_model_1.UserModel.findOne({ apUserName: apUserName });
        };
        this.findByApUsers = () => {
            return user_model_1.UserModel.findOne({ apUserName: { $exists: true, $ne: 'null' } });
        };
        this.generateKey = (collectionType, userPrefix) => __awaiter(this, void 0, void 0, function* () {
            let incrementValue = yield generate_model_1.GenerateModel.findOneAndUpdate({ collectionType: collectionType }, { $inc: { key: 1 } }, { new: true });
            if (incrementValue === null) {
                let updateData = {
                    collectionType,
                    key: 1,
                };
                incrementValue = yield new generate_model_1.GenerateModel(updateData).save();
            }
            return `${userPrefix}_${collectionType === "user"
                ? String(incrementValue.key).padStart(8, "0")
                : incrementValue.key}`;
        });
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=user.repository.js.map