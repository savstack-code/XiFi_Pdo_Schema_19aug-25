import Joi from "joi";
import { Request } from "express";
import { IRequestSchema } from "../middleware/schemaValidator";

export  interface IPdoaUserCreateRequest  extends Request {
    body:{
        pdoaId: string;
        userName:string;
        password:string;
    }
}