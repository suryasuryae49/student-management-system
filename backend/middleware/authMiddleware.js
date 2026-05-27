import jwt from "jsonwebtoken";
import { readJson } from "../utils/fileStore.js";
import { ApiError } from "../utils/apiError.js";

export function protect(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;

  if (!token) return next(new ApiError(401, "Authentication token required"));

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
    const users = readJson("users.json");
    const user = users.find((item) => item.id === decoded.id);
    if (!user) return next(new ApiError(401, "User no longer exists"));

    req.user = { id: user.id, name: user.name, email: user.email, role: user.role };
    next();
  } catch (error) {
    next(new ApiError(401, "Invalid or expired token"));
  }
}
