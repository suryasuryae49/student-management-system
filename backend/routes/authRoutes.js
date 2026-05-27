import express from "express";
import { login, me } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { required } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.post("/login", required(["email", "password"]), login);
router.get("/me", protect, me);

export default router;
