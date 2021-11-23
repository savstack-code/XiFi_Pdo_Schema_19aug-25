import { Document, model, Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IXifiConfigDoc extends Document {
  id: number;
  xifiPdoaId: string;
  xifiPdoaPublicKey: string;
  xifiPdoaPrivateKey: string;
  keyExp?: string;
  cpUrl?: string;
  createdOn?: Date;
  modifiedOn?: Date;
  createdBy?: string;
  modifiedBy?: string;
}

const xifiConfigSchema = new Schema({
  id: {
    type: Number,
    required: true,
  },
  xifiPdoaId: {
    type: String,
    required: true,
    default: uuidv4
  },
  xifiPdoaPublicKey: {
    type: String,
    required: true,
  },
  xifiPdoaPrivateKey: {
    type: String,
    required: true,
  },
  keyExp: {
    type: String,
  },
  cpUrl: {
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

export const XifiConfigModel = model<IXifiConfigDoc>(
  "XifiConfig",
  xifiConfigSchema,
  "XifiConfig"
);

export default XifiConfigModel;
