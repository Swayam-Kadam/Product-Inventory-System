import mongoose from "mongoose";
import Product from "./schemas/product.schema.js";
import categoriesService from "../categories/categories.service.js";
import ApiError from "../../common/utils/ApiError.js";
import { MESSAGES } from "../../common/constants/messages.js";

const parseCategoryIds = (categories) => {
  if (!categories) return [];
  if (Array.isArray(categories)) return categories.filter(Boolean);
  return String(categories)
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
};

const productsService = {
  async create(payload, userId) {
    const nameNormalized = payload.name.trim().toLowerCase();
    const existing = await Product.findOne({ nameNormalized });
    if (existing) {
      throw new ApiError(409, MESSAGES.PRODUCT_NAME_EXISTS);
    }

    const categoryDocs = await categoriesService.findByIds(payload.categories);
    if (categoryDocs.length !== payload.categories.length) {
      throw new ApiError(400, "One or more categories are invalid");
    }

    const product = await Product.create({
      name: payload.name.trim(),
      nameNormalized,
      description: payload.description.trim(),
      quantity: payload.quantity,
      categories: payload.categories,
      createdBy: userId,
    });

    return Product.findById(product._id)
      .populate("categories", "name slug")
      .populate("createdBy", "name email")
      .lean();
  },

  async list(query) {
    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;
    const filter = {};

    if (query.search) {
      filter.name = { $regex: query.search, $options: "i" };
    }

    const categoryIds = parseCategoryIds(query.categories).filter((id) =>
      mongoose.Types.ObjectId.isValid(id)
    );

    if (categoryIds.length) {
      filter.categories = { $in: categoryIds };
    }

    const [items, total] = await Promise.all([
      Product.find(filter)
        .populate("categories", "name slug")
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  },

  async remove(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, "Invalid product id");
    }

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      throw new ApiError(404, MESSAGES.PRODUCT_NOT_FOUND);
    }

    return { id: product._id };
  },
};

export default productsService;
