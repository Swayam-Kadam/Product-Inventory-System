import Joi from "joi";

export const createProductDto = Joi.object({
  name: Joi.string().trim().min(2).max(120).required().messages({
    "string.empty": "Product name is required",
    "any.required": "Product name is required",
    "string.min": "Product name must be at least 2 characters",
  }),
  description: Joi.string().trim().min(5).max(2000).required().messages({
    "string.empty": "Description is required",
    "any.required": "Description is required",
    "string.min": "Description must be at least 5 characters",
  }),
  quantity: Joi.number().integer().min(0).required().messages({
    "number.base": "Quantity must be a number",
    "number.min": "Quantity cannot be negative",
    "any.required": "Quantity is required",
  }),
  categories: Joi.array()
    .items(Joi.string().hex().length(24))
    .min(1)
    .required()
    .messages({
      "array.min": "Select at least one category",
      "any.required": "Categories are required",
    }),
});
