// src/validators/hireValidator.js
import Joi from "joi";

export const createHireSchema = Joi.object({
  artistId: Joi.string().length(24).required(), // ObjectId length 24 hex
  title: Joi.string().min(3).max(200).required(),
  description: Joi.string().allow("", null),
  size: Joi.string().allow("", null),
  medium: Joi.string().allow("", null),
  numberOfHeads: Joi.number().integer().min(1).max(10).default(1),
  deliveryAddress: Joi.string().allow("", null),
  totalPrice: Joi.number().min(0).default(0),
  currency: Joi.string().max(8).default("INR"),
  attachments: Joi.array()
    .items(
      Joi.object({
        url: Joi.string().uri().required(),
        publicId: Joi.string().optional(),
      })
    )
    .optional(),
});
