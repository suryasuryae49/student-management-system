import { v4 as uuid } from "uuid";
import { readJson, writeJson } from "../utils/fileStore.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

const file = "teachers.json";

export const getTeachers = asyncHandler(async (req, res) => {
  const { search = "" } = req.query;
  const query = search.toLowerCase();
  const teachers = readJson(file).filter((item) =>
    [item.name, item.email, item.department, ...(item.subjects || [])].join(" ").toLowerCase().includes(query)
  );
  res.json(teachers);
});

export const createTeacher = asyncHandler(async (req, res) => {
  const teachers = readJson(file);
  const teacher = {
    id: uuid(),
    ...req.body,
    subjects: Array.isArray(req.body.subjects)
      ? req.body.subjects
      : String(req.body.subjects || "").split(",").map((item) => item.trim()).filter(Boolean),
    createdAt: new Date().toISOString()
  };
  teachers.push(teacher);
  writeJson(file, teachers);
  res.status(201).json(teacher);
});

export const updateTeacher = asyncHandler(async (req, res) => {
  const teachers = readJson(file);
  const index = teachers.findIndex((item) => item.id === req.params.id);
  if (index === -1) throw new ApiError(404, "Teacher not found");

  teachers[index] = {
    ...teachers[index],
    ...req.body,
    subjects: Array.isArray(req.body.subjects)
      ? req.body.subjects
      : String(req.body.subjects || "").split(",").map((item) => item.trim()).filter(Boolean)
  };
  writeJson(file, teachers);
  res.json(teachers[index]);
});

export const deleteTeacher = asyncHandler(async (req, res) => {
  const teachers = readJson(file);
  if (!teachers.some((item) => item.id === req.params.id)) throw new ApiError(404, "Teacher not found");
  writeJson(file, teachers.filter((item) => item.id !== req.params.id));
  res.json({ message: "Teacher deleted" });
});
