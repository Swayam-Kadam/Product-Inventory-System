import productsService from "./products.service.js";
import asyncHandler from "../../common/utils/asyncHandler.js";
import ApiResponse from "../../common/utils/ApiResponse.js";
import { MESSAGES } from "../../common/constants/messages.js";

const productsController = {
  create: asyncHandler(async (req, res) => {
    const data = await productsService.create(req.body, req.user._id);
    res.status(201).json(new ApiResponse(201, data, MESSAGES.PRODUCT_CREATED));
  }),

  list: asyncHandler(async (req, res) => {
    const data = await productsService.list(req.query);
    res.status(200).json(new ApiResponse(200, data, MESSAGES.PRODUCTS_FETCHED));
  }),

  remove: asyncHandler(async (req, res) => {
    const data = await productsService.remove(req.params.id);
    res.status(200).json(new ApiResponse(200, data, MESSAGES.PRODUCT_DELETED));
  }),
};

export default productsController;
