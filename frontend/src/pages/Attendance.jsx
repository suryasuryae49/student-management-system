import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";
import { exportTablePdf } from "../utils/pdf";

export default function Attendance() {
  const today = new Date().toISOString().slice(0, 10);
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState({ date: today, status: "" });
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ studentId: "", date: today, status: "Present", remarks: "" });

  const load = () => {
    api.get(`/attendance?date=${filters.date}&status=${filters.status}`).then(({ data }) => setRecords(data));
    api.get("/students?limit=200").then(({ data }) => setStudents(data.data));
  };
  useEffect(() => { load(); }, [filters]);

  const save = async (event) => {
    event.preventDefault();
    const student = students.find((s) => s.id === form.studentId);
    await api.post("/attendance", { ...form, studentName: student.name, rollNumber: student.rollNumber });
    toast.success("Attendance marked");
    setModal(false);
    load();
  };

  const remove = async (id) => {
    await api.delete(`/attendance/${id}`);
    toast.success("Record deleted");
    load();
  };

  return (
    <>
      <PageHeader title="Attendance" description="Daily attendance list and reports." action={<button className="btn-primary" onClick={() => setModal(true)}><Plus size={16} /> Mark Attendance</button>} />
      <div className="panel mb-4 grid gap-3 p-4 sm:grid-cols-3">
        <input className="field" type="date" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
        <select className="field" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}><option value="">All Status</option><option>Present</option><option>Absent</option></select>
        <button className="btn-ghost" onClick={() => exportTablePdf("Attendance Report", ["Student", "Roll", "Date", "Status"], records.map((r) => [r.studentName, r.rollNumber, r.date, r.status]), "attendance.pdf")}>Export PDF</button>
      </div>
      {records.length ? <div className="panel overflow-x-auto"><table className="w-full min-w-[700px]"><thead className="bg-slate-50 dark:bg-zinc-900"><tr>{["Student", "Roll", "Date", "Status", "Remarks", "Action"].map((h) => <th className="table-th" key={h}>{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-zinc-800">{records.map((r) => <tr key={r.id}><td className="table-td font-semibold">{r.studentName}</td><td className="table-td">{r.rollNumber}</td><td className="table-td">{r.date}</td><td className="table-td">{r.status}</td><td className="table-td">{r.remarks || "-"}</td><td className="table-td"><button className="btn-ghost size-9 p-0" onClick={() => remove(r.id)}><Trash2 size={15} /></button></td></tr>)}</tbody></table></div> : <EmptyState />}
      <Modal title="Mark Attendance" open={modal} onClose={() => setModal(false)}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Student<select className="field mt-1" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required><option value="">Select student</option>{students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>)}</select></label>
          <label className="text-sm font-semibold">Date<input className="field mt-1" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required /></label>
          <label className="text-sm font-semibold">Status<select className="field mt-1" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Present</option><option>Absent</option></select></label>
          <label className="text-sm font-semibold">Remarks<input className="field mt-1" value={form.remarks} onChange={(e) => setForm({ ...form, remarks: e.target.value })} /></label>
          <button className="btn-primary sm:col-span-2">Save Attendance</button>
        </form>
      </Modal>
    </>
  );
}
