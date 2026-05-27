import { v4 as uuid } from "uuid";
import { readJson, writeJson } from "../utils/fileStore.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

const file = "students.json";

export const getStudents = asyncHandler(async (req, res) => {
  const { search = "", department = "", course = "", page = 1, limit = 8 } = req.query;
  let students = readJson(file);
  const query = search.toLowerCase();

  if (query) {
    students = students.filter((item) =>
      [item.name, item.rollNumber, item.email, item.phone, item.department, item.course]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }

  if (department) students = students.filter((item) => item.department === department);
  if (course) students = students.filter((item) => item.course === course);

  const total = students.length;
  const start = (Number(page) - 1) * Number(limit);
  const paginated = students.slice(start, start + Number(limit));

  res.json({ data: paginated, total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 });
});

export const getStudent = asyncHandler(async (req, res) => {
  const student = readJson(file).find((item) => item.id === req.params.id);
  if (!student) throw new ApiError(404, "Student not found");
  res.json(student);
});

export const createStudent = asyncHandler(async (req, res) => {
  const students = readJson(file);
  if (students.some((item) => item.rollNumber === req.body.rollNumber)) {
    throw new ApiError(409, "Roll number already exists");
  }

  const student = {
    id: uuid(),
    ...req.body,
    attendance: Number(req.body.attendance || 0),
    createdAt: new Date().toISOString()
  };

  students.push(student);
  writeJson(file, students);
  res.status(201).json(student);
});

export const updateStudent = asyncHandler(async (req, res) => {
  const students = readJson(file);
  const index = students.findIndex((item) => item.id === req.params.id);
  if (index === -1) throw new ApiError(404, "Student not found");

  const duplicate = students.find((item) => item.rollNumber === req.body.rollNumber && item.id !== req.params.id);
  if (duplicate) throw new ApiError(409, "Roll number already exists");

  students[index] = { ...students[index], ...req.body, attendance: Number(req.body.attendance || 0) };
  writeJson(file, students);
  res.json(students[index]);
});

export const deleteStudent = asyncHandler(async (req, res) => {
  const students = readJson(file);
  const exists = students.some((item) => item.id === req.params.id);
  if (!exists) throw new ApiError(404, "Student not found");

  writeJson(file, students.filter((item) => item.id !== req.params.id));
  res.json({ message: "Student deleted" });
});
