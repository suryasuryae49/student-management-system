import express from "express";
import { createTeacher, deleteTeacher, getTeachers, updateTeacher } from "../controllers/teacherController.js";
import { protect } from "../middleware/authMiddleware.js";
import { required } from "../middleware/validateMiddleware.js";

const router = express.Router();

router.use(protect);
router.route("/").get(getTeachers).post(required(["name", "email", "phone", "department", "subjects"]), createTeacher);
router.route("/:id").put(required(["name", "email", "phone", "department", "subjects"]), updateTeacher).delete(deleteTeacher);

export default router;
