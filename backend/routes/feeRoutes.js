import express from "express";
import { createFee, deleteFee, getFees, updateFee } from "../controllers/feeController.js";
import { protect } from "../middleware/authMiddleware.js";
import { required } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/").get(getFees).post(required(["studentId", "studentName", "rollNumber", "amount", "paidAmount", "paymentDate"]), createFee);
router.route("/:id").put(required(["studentId", "studentName", "rollNumber", "amount", "paidAmount", "paymentDate"]), updateFee).delete(deleteFee);

export default router;
