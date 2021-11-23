import Joi from "joi";
import { JoiErrors } from "../../../utils/joiErrors";

export const ssidUpdateSchema = Joi.object()
  .keys({
    locationName: Joi.string()
      .allow("")
      .optional()
      .label("Location Name"),
    state: Joi.string()
      .allow("")
      .optional()
      .label("State"),
    type: Joi.string()
      .allow("")
      .optional()
      .label("Type"),
    latitude: Joi.string()
      .allow("")
      .optional()
      .label("Latitude"),
    langitude: Joi.string()
      .allow("")
      .optional()
      .label("langitude"),
    address: Joi.string()
      .allow("")
      .optional()
      .label("Address"),
    deviceId: Joi.string()
      .allow("")
      .optional()
      .label("Device Id"),
    ssid: Joi.string()
      .allow("")
      .optional()
      .label("SSID"),
    status: Joi.string()
      .allow("")
      .optional()
      .label("Status"),
    openBetween: Joi.string()
      .allow("")
      .optional()
      .label("Open Between"),
    avgSpeed: Joi.number()
      .allow(0)
      .integer()
      .label("Avg Speed"),
    freeBand: Joi.number()
      .allow(0)
      .integer()
      .label("Free Band"),
    paymentModes: Joi.string()
      .allow("")
      .optional()
      .label("Payment Modes"),
    description: Joi.string()
      .allow("")
      .optional()
      .label("Description"),
    loginScheme: Joi.string()
      .allow("")
      .optional()
      .label("Login Scheme")
  })
  .unknown(false)
  .error(errors => JoiErrors(errors));
