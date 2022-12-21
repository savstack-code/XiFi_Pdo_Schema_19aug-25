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
const pdoaUser_model_1 = require("../models/pdoaUser.model");
class PdoaUserRepository {
    constructor() {
        this.createAndSave = (request) => __awaiter(this, void 0, void 0, function* () {
            const pdoaUser = new pdoaUser_model_1.PdoaUserModel();
            pdoaUser.pdoaId = request.pdoaId;
            pdoaUser.userName = request.userName;
            pdoaUser.password = request.password;
            pdoaUser.status = "Active";
            pdoaUser.createdBy = "USER000001";
            pdoaUser.createdOn = new Date();
            return pdoaUser.save();
        });
        this.update = (pdoaUser) => {
            const pdoaUserDoc = new pdoaUser_model_1.PdoaUserModel(pdoaUser);
            return pdoaUserDoc.save();
        };
        this.findByUserName = (pdoaId, userName) => {
            return pdoaUser_model_1.PdoaUserModel.findOne({ pdoaId, userName });
        };
    }
}
exports.PdoaUserRepository = PdoaUserRepository;
//# sourceMappingURL=pdoa.user.repository.js.map