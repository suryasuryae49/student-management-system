import { v4 as uuid } from "uuid";
import { readJson, writeJson } from "../utils/fileStore.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

const file = "attendance.json";

export const getAttendance = asyncHandler(async (req, res) => {
  const { date = "", status = "", search = "" } = req.query;
  const query = search.toLowerCase();
  let records = readJson(file);

  if (date) records = records.filter((item) => item.date === date);
  if (status) records = records.filter((item) => item.status === status);
  if (query) {
    records = records.filter((item) => [item.studentName, item.rollNumber].join(" ").toLowerCase().includes(query));
  }

  res.json(records);
});

export const markAttendance = asyncHandler(async (req, res) => {
  const records = readJson(file);
  const existingIndex = records.findIndex(
    (item) => item.studentId === req.body.studentId && item.date === req.body.date
  );
  const payload = {
    id: existingIndex >= 0 ? records[existingIndex].id : uuid(),
    studentId: req.body.studentId,
    studentName: req.body.studentName,
    rollNumber: req.body.rollNumber,
    date: req.body.date,
    status: req.body.status,
    remarks: req.body.remarks || ""
  };

  if (existingIndex >= 0) records[existingIndex] = payload;
  else records.push(payload);

  writeJson(file, records);
  res.status(existingIndex >= 0 ? 200 : 201).json(payload);
});

export const deleteAttendance = asyncHandler(async (req, res) => {
  const records = readJson(file);
  if (!records.some((item) => item.id === req.params.id)) throw new ApiError(404, "Attendance record not found");
  writeJson(file, records.filter((item) => item.id !== req.params.id));
  res.json({ message: "Attendance record deleted" });
});
