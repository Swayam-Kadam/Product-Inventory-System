import Joi from "joi";

export const queryProductDto = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(10),
  search: Joi.string().trim().allow("").default(""),
  categories: Joi.alternatives()
    .try(
      Joi.array().items(Joi.string().hex().length(24)),
      Joi.string().allow("")
    )
    .default(""),
});
