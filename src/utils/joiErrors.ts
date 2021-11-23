import { ValidationErrorItem } from "joi";

export const JoiErrors = (errors: ValidationErrorItem[]) => {
    errors.forEach((err) => {
            let context: any = err.context;
            switch (err.type) {
              case "any.required":
                err.message = `${context.label} is required.`;
                break;
              case "any.empty":
                err.message = `${context.label} should not be empty.`;
                break;
              case "string.email":
                err.message = `${context.label} must be a valid email.`;
                break;
              case "string.length":
                err.message = `${context.label} must be a ${context.limit}-digit Number.`;
                break;
              case "string.min":
                err.message = `${context.label} must be a ${context.limit}-digit Number.`;
                break;
              case "string.max":
                err.message = `${context.label} must be a ${context.limit}-digit Number.`;
                break;
              case "number.base":
                err.message = `${context.label} must be a Number.`;
                break;
              case "number.min":
                err.message = `${context.label} must be a ${context.limit.toString().length}-digit Number.`;
                break;
              case "number.max":
                err.message = `${context.label} must be a ${context.limit.toString().length}-digit Number.`;
                break;
              case "object.allowUnknown":
                err.message = 'Unallowed params or properties are found.';
              default:
                break;
            }
    }); 
    return errors;  
}