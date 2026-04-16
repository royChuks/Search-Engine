const Joi = require("joi");

const searchSchema = Joi.object({
  query: Joi.string().trim().min(2).max(200).required(),
  category: Joi.string().valid("all", "books", "articles", "products").default("all"),
  sortBy: Joi.string().valid("relevance", "date", "price", "rating").default("relevance"),
  sortOrder: Joi.string().valid("asc", "desc").default("desc"),
  dateFrom: Joi.date().iso().optional(),
  dateTo: Joi.date().iso().optional(),
  location: Joi.string().trim().max(100).optional().allow(""),
  minPrice: Joi.number().min(0).optional(),
  maxPrice: Joi.number().min(0).optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
});

function validateSearchQuery(req, res, next) {
  const { value, error } = searchSchema.validate(req.query, {
    abortEarly: false,
    convert: true,
    stripUnknown: true,
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid request query parameters.",
      errors: error.details.map((detail) => detail.message),
    });
  }

  if (value.dateFrom && value.dateTo && value.dateFrom > value.dateTo) {
    return res.status(400).json({
      success: false,
      message: "dateFrom cannot be later than dateTo.",
    });
  }

  if (value.minPrice !== undefined && value.maxPrice !== undefined && value.minPrice > value.maxPrice) {
    return res.status(400).json({
      success: false,
      message: "minPrice cannot be greater than maxPrice.",
    });
  }

  req.query = value;
  return next();
}

module.exports = { validateSearchQuery };
