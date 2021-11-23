import Joi from "joi";
import { Request } from "express";
import { IRequestSchema } from "../middleware/schemaValidator";


export interface IAccountingStartRequest extends Request {
    body: {
        username: string;
        start_time: string;
        session_time: string;
        download: string;
        upload: string;
        called_station: string;
        calling_station: string;
        location_id: string;
    }
}
  
export interface IAccountingUpdateRequest extends Request {
    body: {
        username: string;
        start_time: string;
        session_time: string;
        download: string;
        upload: string;
        called_station: string;
        calling_station: string;
        location_id: string;
    }
  }
  
export interface IAccountingStopRequest extends Request {
    body: {
        username: string;
        start_time: string;
        session_time: string;
        download: string;
        upload: string;
        called_station: string;
        calling_station: string;
        location_id: string;
        stop_time: string;
        terminate_cause: string;
    }
}



export interface IDataAccountingRequest extends Request {
    body :{
        userName: string;
        startTime?: any;
        sessionTime?: any;
        dataUsed?: any;
        calledStation?: any;
        callingStation?: any;
        locationId?: any;
        stopTime?: any;
        terminateCause?: any;
        planId?: any;
        userPlanId?: any;
        status?: any;
    }
}