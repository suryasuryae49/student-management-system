import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const dataDir = path.join(__dirname, "..", "data");

const defaults = {
  "students.json": [],
  "teachers.json": [],
  "attendance.json": [],
  "fees.json": [],
  "users.json": [
    {
      id: "admin-1",
      name: "Admin User",
      email: "admin@example.com",
      password: "admin123",
      role: "admin"
    }
  ]
};

export function ensureDataFiles() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  Object.entries(defaults).forEach(([fileName, fallback]) => {
    const filePath = path.join(dataDir, fileName);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
    }
  });
}

export function readJson(fileName) {
  ensureDataFiles();
  const filePath = path.join(dataDir, fileName);
  const raw = fs.readFileSync(filePath, "utf-8");
  return raw ? JSON.parse(raw) : [];
}

export function writeJson(fileName, data) {
  ensureDataFiles();
  const filePath = path.join(dataDir, fileName);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return data;
}

export function findById(fileName, id) {
  return readJson(fileName).find((record) => record.id === id);
}
