import ApiError from "../utils/ApiError.js";
import { MESSAGES } from "../constants/messages.js";

const validate =
  (schema, source = "body") =>
  (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
      convert: true,
    });

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join("."),
        message: detail.message.replace(/"/g, ""),
      }));
      return next(new ApiError(400, MESSAGES.VALIDATION_ERROR, errors));
    }

    req[source] = value;
    return next();
  };

export default validate;
