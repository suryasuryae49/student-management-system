import { v4 as uuid } from "uuid";
import { readJson, writeJson } from "../utils/fileStore.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

const file = "fees.json";

export const getFees = asyncHandler(async (req, res) => {
  const { status = "", search = "" } = req.query;
  const query = search.toLowerCase();
  let fees = readJson(file);

  if (status) fees = fees.filter((item) => item.status === status);
  if (query) fees = fees.filter((item) => [item.studentName, item.rollNumber, item.receiptNumber].join(" ").toLowerCase().includes(query));

  res.json(fees);
});

export const createFee = asyncHandler(async (req, res) => {
  const fees = readJson(file);
  const amount = Number(req.body.amount || 0);
  const paidAmount = Number(req.body.paidAmount || 0);
  const fee = {
    id: uuid(),
    ...req.body,
    amount,
    paidAmount,
    status: paidAmount >= amount ? "Paid" : "Pending",
    receiptNumber: req.body.receiptNumber || `REC-${Date.now()}`
  };
  fees.push(fee);
  writeJson(file, fees);
  res.status(201).json(fee);
});

export const updateFee = asyncHandler(async (req, res) => {
  const fees = readJson(file);
  const index = fees.findIndex((item) => item.id === req.params.id);
  if (index === -1) throw new ApiError(404, "Fee record not found");

  const next = { ...fees[index], ...req.body };
  next.amount = Number(next.amount || 0);
  next.paidAmount = Number(next.paidAmount || 0);
  next.status = next.paidAmount >= next.amount ? "Paid" : "Pending";
  fees[index] = next;
  writeJson(file, fees);
  res.json(next);
});

export const deleteFee = asyncHandler(async (req, res) => {
  const fees = readJson(file);
  if (!fees.some((item) => item.id === req.params.id)) throw new ApiError(404, "Fee record not found");
  writeJson(file, fees.filter((item) => item.id !== req.params.id));
  res.json({ message: "Fee record deleted" });
});
