import categoriesService from "./categories.service.js";
import asyncHandler from "../../common/utils/asyncHandler.js";
import ApiResponse from "../../common/utils/ApiResponse.js";
import { MESSAGES } from "../../common/constants/messages.js";

const categoriesController = {
  list: asyncHandler(async (req, res) => {
    const categories = await categoriesService.findAll();
    res
      .status(200)
      .json(new ApiResponse(200, categories, MESSAGES.CATEGORIES_FETCHED));
  }),
};

export default categoriesController;
