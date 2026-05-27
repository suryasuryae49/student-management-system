import express from "express";
import {
  createStudent,
  deleteStudent,
  getStudent,
  getStudents,
  updateStudent
} from "../controllers/studentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { required } from "../middleware/validateMiddleware.js";

const router = express.Router();
const fields = ["name", "rollNumber", "email", "phone", "gender", "dob", "department", "course", "address"];

router.use(protect);
router.route("/").get(getStudents).post(required(fields), createStudent);
router.route("/:id").get(getStudent).put(required(fields), updateStudent).delete(deleteStudent);

export default router;
