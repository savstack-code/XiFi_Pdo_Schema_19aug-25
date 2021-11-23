import { Document, model, Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IPdoaUserDoc extends Document {
  id: number; // is id will unique or require ? Ask about it
  pdoaId: string;
  userName: string;
  password: string;
  emailId: string;
  validFrom: Date;
  validTo: Date;
  passwordExpiryDate: Date;
  status: string;
  createdOn?: Date;
  modifiedOn?: Date;
  createdBy?: string;
  modifiedBy?: string;
  
}

const pdoaUserSchema = new Schema({
  id: { type: Number },
  pdoaId: {
    type: String,
    required: true,
    default: uuidv4,
  },
  userName: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  emailId: {
    type: String,
    required: true,
  },
  validFrom: {
    type: Date,
    required: true,
  },
  validTo: {
    type: Date,
    required: true,
  },
  passwordExpiryDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  createdOn: {
    type: Date,
  },
  modifiedOn: {
    type: Date,
  },
  createdBy: {
    type: String,
  },
  modifiedBy: {
    type: String,
  }
}).index({ pdoaId: 1 }, { unique: true });

export const PdoaUserModel = model<IPdoaUserDoc>(
  "PdoaUser",
  pdoaUserSchema,
  "PdoaUser"
);

export default PdoaUserModel;
