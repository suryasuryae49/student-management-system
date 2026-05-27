import express from "express";
import { deleteAttendance, getAttendance, markAttendance } from "../controllers/attendanceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { required } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/").get(getAttendance).post(required(["studentId", "studentName", "rollNumber", "date", "status"]), markAttendance);
router.delete("/:id", deleteAttendance);

export default router;
