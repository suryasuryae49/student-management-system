import { readJson } from "../utils/fileStore.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboard = asyncHandler(async (req, res) => {
  const students = readJson("students.json");
  const teachers = readJson("teachers.json");
  const attendance = readJson("attendance.json");
  const fees = readJson("fees.json");

  const present = attendance.filter((item) => item.status === "Present").length;
  const absent = attendance.filter((item) => item.status === "Absent").length;
  const paid = fees.filter((item) => item.status === "Paid").length;
  const pending = fees.filter((item) => item.status === "Pending").length;
  const collected = fees.reduce((sum, item) => sum + Number(item.paidAmount || 0), 0);
  const due = fees.reduce((sum, item) => sum + Math.max(Number(item.amount || 0) - Number(item.paidAmount || 0), 0), 0);

  res.json({
    totals: {
      students: students.length,
      teachers: teachers.length,
      attendanceRecords: attendance.length,
      payments: fees.length
    },
    attendance: { present, absent },
    fees: { paid, pending, collected, due },
    recentStudents: students.slice(-5).reverse(),
    recentPayments: fees.slice(-5).reverse()
  });
});
