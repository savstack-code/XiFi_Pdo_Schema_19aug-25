import { Document, model, Schema } from "mongoose";

export interface IApControllerConfigDoc extends Document {
  id: number;
  pdoaId: string;
  locationId?: string;
  customerCode?: string;
  apiBaseUrl?: string;
  createUserUrlSegment?: string;
  updateUserPolicyUrlSegment?: string;
  apSource?: string;
  createdOn?: Date;
  modifiedOn?: Date;
  createdBy?: string;
  modifiedBy?: string;
}

const apControllerConfigSchema = new Schema({
  id: {
    type: Number,
    required: true,
  },
  pdoaId: {
    type: String,
    required: true,
  },
  locationId: {
    type: String,
  },
  customerCode: {
    type: String,
  },
  apiBaseUrl: {
    type: String,
  },
  createUserUrlSegment: {
    type: String,
  },
  updateUserPolicyUrlSegment: {
    type: String,
  },
  apSource: {
    type: String,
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
  },
}).index({ id: 1 }, { unique: true });

export const ApControllerConfigModel = model<IApControllerConfigDoc>(
  "ApControllerConfig",
  apControllerConfigSchema,
  "ApControllerConfig"
);

export default ApControllerConfigModel;
