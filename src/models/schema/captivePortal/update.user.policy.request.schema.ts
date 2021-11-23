import Joi from "joi";
import { JoiErrors } from "../../../utils/joiErrors";

export const updateUserPolicyRequestSchema = Joi.object().keys({
  pdoaId: Joi.string()
    .regex(
      /^(\{{0,1}([0-9a-fA-F]){8}-([0-9a-fA-F]){4}-([0-9a-fA-F]){4}-([0-9a-fA-F]){4}-([0-9a-fA-F]){12}\}{0,1})$/
    )
    .required()
    .label("Pdoa Id")
    .error((errors) => JoiErrors(errors)),
  userName: Joi.string()
    .required()
    .label("User Name")
    .error((errors) => JoiErrors(errors)),
  userId: Joi.string()
    .required()
    .label("User Id")
    .error((errors) => JoiErrors(errors)),
  planId: Joi.string()
    .optional()
    .label("Plan Id")
    .error((errors) => JoiErrors(errors)),
  planType: Joi.string()
    .optional()
    .label("Plan Type")
    .error((errors) => JoiErrors(errors)),
  time: Joi.number()
    .optional()
    .label("Time")
    .error((errors) => JoiErrors(errors)),
  bandwidth: Joi.string()
    .required()
    .label("Bandwidth")
    .error((errors) => JoiErrors(errors)),
  mobileNumber: Joi.string().label("Mobile Number"),
});
