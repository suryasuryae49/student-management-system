import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { readJson } from "../utils/fileStore.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || "dev-secret", {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
  });

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const users = readJson("users.json");
  const user = users.find((item) => item.email.toLowerCase() === String(email).toLowerCase());

  const validPassword = user && (await bcrypt.compare(password, user.password).catch(() => false));
  const validDevPassword = user && user.password === password;

  if (!user || (!validPassword && !validDevPassword)) {
    throw new ApiError(401, "Invalid email or password");
  }

  res.json({
    token: signToken(user),
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

export const me = asyncHandler(async (req, res) => {
  res.json(req.user);
});
