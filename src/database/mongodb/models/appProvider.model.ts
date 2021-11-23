import { Document, model, Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IAppProviderDoc extends Document {
  id: number;
  appProviderId?: string;
  authUrl?: string;
  email?: string;
  phone?: string;
  name?: string;
  rating?: number;
  keyCertificate?: string;
  status?: string;
  createdOn?: Date;
  modifiedOn?: Date;
  createdBy?: string;
  modifiedBy?: string;
}

const appProviderSchema = new Schema({
  id: {
    type: Number,
    required: true,
  },
  appProviderId: {
    type: String,
    required: true,
    default: uuidv4
  },
  authUrl: {
    type: String,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  name: {
    type: String,
  },
  rating: {
    type: Number,
  },
  keyCertificate: {
    type: String,
  },
  status: {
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
})
.index({ id: 1 }, { unique: true })
.index({ appProviderId: 1 }, { unique: true });

export const AppProviderModel = model<IAppProviderDoc>(
  "AppProvider",
  appProviderSchema,
  "AppProvider"
);

export default AppProviderModel;
