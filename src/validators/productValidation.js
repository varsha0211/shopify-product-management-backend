import Joi from "joi";

export const updatePriceValidator = Joi.object({
  productId: Joi.string().required().messages({
    "string.empty": "Product ID is required",
  }),

  title: Joi.string().required().messages({
    "string.empty": "Title is required",
  }),

  oldPrice: Joi.number().required().messages({
    "number.base": "Old price must be number",
    "any.required": "Old price is required",
  }),

  newPrice: Joi.number().positive().required().messages({
    "number.base": "New price must be number",
    "number.positive": "Price must be positive",
    "any.required": "New price is required",
  }),
});
