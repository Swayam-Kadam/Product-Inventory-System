import authService from "./auth.service.js";
import asyncHandler from "../../common/utils/asyncHandler.js";
import ApiResponse from "../../common/utils/ApiResponse.js";
import { MESSAGES } from "../../common/constants/messages.js";

const authController = {
  register: asyncHandler(async (req, res) => {
    const data = await authService.register(req.body);
    res.status(201).json(new ApiResponse(201, data, MESSAGES.REGISTER_SUCCESS));
  }),

  login: asyncHandler(async (req, res) => {
    const data = await authService.login(req.body);
    res.status(200).json(new ApiResponse(200, data, MESSAGES.LOGIN_SUCCESS));
  }),

  me: asyncHandler(async (req, res) => {
    const data = await authService.me(req.user._id);
    res.status(200).json(new ApiResponse(200, data, MESSAGES.PROFILE_FETCHED));
  }),
};

export default authController;
