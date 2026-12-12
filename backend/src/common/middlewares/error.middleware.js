import config from "../../config/index.js";
import { MESSAGES } from "../constants/messages.js";

const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || MESSAGES.SERVER_ERROR;
  let errors = err.errors || [];

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = MESSAGES.VALIDATION_ERROR;
    errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  }

  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    message =
      field === "name"
        ? "A product with this name already exists"
        : field === "email"
          ? "Email is already registered"
          : `${field} already exists`;
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }

  const payload = {
    success: false,
    message,
    data: null,
    errors: errors.length ? errors : undefined,
  };

  if (config.nodeEnv !== "production" && statusCode === 500) {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
};

export default errorMiddleware;
