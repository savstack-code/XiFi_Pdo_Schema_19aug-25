import { Document, model, Schema } from "mongoose";

export interface IDataAccountingDoc extends Document {
  identifier: number;
  userName: string;
  startTime?: string;
  sessionTime?: string;
  dataUsed?: string;
  calledStation?: string;
  callingStation?: number;
  locationId?: string;
  stopTime?: string;
  terminateCause?: Date;
  planId?: Date;
  userPlanId?: string;
  status?: string;
  createdOn?: Date;
  modifiedOn?: Date;
  createdBy?: string;
  modifiedBy?: string;
}

const dataAccountingSchema = new Schema({
  identifier: {
    type: Number,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  startTime: {
    type: String,
  },
  sessionTime: {
    type: String,
  },
  dataUsed: {
    type: String,
  },
  calledStation: {
    type: String,
  },
  callingStation: {
    type: Number,
  },
  locationId: {
    type: String,
  },
  stopTime: {
    type: String,
  },
  terminateCause: {
    type: String,
  },
  planId: {
    type: String,
  },
  userPlanId: {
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
.index({ identifier: 1 }, { unique: true });

export const DataAccountingModel = model<IDataAccountingDoc>(
  "DataAccounting",
  dataAccountingSchema,
  "DataAccounting"
);

export default DataAccountingModel;
