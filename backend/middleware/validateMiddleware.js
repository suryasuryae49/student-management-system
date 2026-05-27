import { ApiError } from "../utils/apiError.js";

export const required = (fields) => (req, res, next) => {
  const missing = fields.filter((field) => {
    const value = req.body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });

  if (missing.length) {
    return next(new ApiError(400, `Missing required fields: ${missing.join(", ")}`));
  }

  next();
};
