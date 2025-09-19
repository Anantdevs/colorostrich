// src/middlewares/validateBody.js
export const validateBody = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });
  if (error)
    return res
      .status(400)
      .json({ message: "Validation error", details: error.details });
  req.validatedBody = value;
  next();
};
