import jwt from "jsonwebtoken";
import config from "../../config/index.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { MESSAGES } from "../constants/messages.js";
import User from "../../modules/users/schemas/user.schema.js";

export const authenticate = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new ApiError(401, MESSAGES.UNAUTHORIZED);
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      throw new ApiError(401, MESSAGES.UNAUTHORIZED);
    }

    req.user = user;
    next();
  } catch {
    throw new ApiError(401, MESSAGES.UNAUTHORIZED);
  }
});
