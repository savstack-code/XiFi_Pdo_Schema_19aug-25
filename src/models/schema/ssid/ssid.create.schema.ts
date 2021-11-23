import Joi from "joi";
import { JoiErrors } from "../../../utils/joiErrors";

export const ssidCreateSchema = Joi.object()
  .keys({
    locationName: Joi.string()
      .required()
      .label("Location Name")
      .error(errors => JoiErrors(errors)),
    state: Joi.string()
      .required()
      .label("State")
      .error(errors => JoiErrors(errors)),
    type: Joi.string()
      .required()
      .label("Type")
      .error(errors => JoiErrors(errors)),
    latitude: Joi.string()
      .required()
      .label("Latitude")
      .error(errors => JoiErrors(errors)),
    langitude: Joi.string()
      .required()
      .label("langitude")
      .error(errors => JoiErrors(errors)),
    address: Joi.string()
      .required()
      .label("Address")
      .error(errors => JoiErrors(errors)),
    deviceId: Joi.string()
      .required()
      .label("Device Id")
      .error(errors => JoiErrors(errors)),
    status: Joi.string()
      .required()
      .label("Status")
      .error(errors => JoiErrors(errors)),
    ssid: Joi.string()
      .required()
      .label("SSID")
      .error(errors => JoiErrors(errors)),
    openBetween: Joi.string()
      .required()
      .label("Open Between")
      .error(errors => JoiErrors(errors)),
    avgSpeed: Joi.number()
      .required()
      .allow(0)
      .integer()
      .label("Avg Speed")
      .error(errors => JoiErrors(errors)),
    freeBand: Joi.number()
      .required()
      .allow(0)
      .integer()
      .label("Free Band")
      .error(errors => JoiErrors(errors)),
    paymentModes: Joi.string()
      .allow("")
      .optional()
      .label("Payment Modes")
      .error(errors => JoiErrors(errors)),
    description: Joi.string()
      .allow("")
      .optional()
      .label("Description")
      .error(errors => JoiErrors(errors)),
    loginScheme: Joi.string()
      .allow("")
      .optional()
      .label("Login Scheme")
      .error(errors => JoiErrors(errors))
  })
  .unknown(false)
  .error(errors => JoiErrors(errors));
