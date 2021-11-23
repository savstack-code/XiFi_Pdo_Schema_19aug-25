import { Document, model, Schema } from "mongoose";
import { v4 as uuidv4 } from "uuid";

export interface IPdoaConfigDoc extends Document {
  id: number; // is id will unique or require ? Ask about it
  pdoaId: string;
  pdoaPublicKey: string;
  pdoaPrivateKey: string;
  cpUrl?: string;
  keyExp: number;
  createdOn?: Date;
  modifiedOn?: Date;
  createdBy?: string;
  modifiedBy?: string;
}

const pdoaConfigSchema = new Schema({
  id: { type: Number },
  pdoaId: {
    type: String,
    required: true,
    default: uuidv4,
  },
  pdoaPublicKey: {
    type: String,
    required: true,
  },
  pdoaPrivateKey: {
    type: String,
    required: true,
  },
  cpUrl: String,
  keyExp: {
    type: Number,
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

export const PdoaConfigModel = model<IPdoaConfigDoc>(
  "PdoaConfig",
  pdoaConfigSchema,
  "PdoaConfig"
);

export default PdoaConfigModel;
