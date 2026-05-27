import { useEffect, useMemo, useState } from "react";
import { Download, Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";
import { exportTablePdf } from "../utils/pdf";

const blank = { name: "", rollNumber: "", email: "", phone: "", gender: "Male", dob: "", department: "", course: "", attendance: 0, address: "" };

export default function Students() {
  const [students, setStudents] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ search: "", department: "", course: "", page: 1 });
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);

  const query = useMemo(() => new URLSearchParams({ ...filters, limit: 8 }).toString(), [filters]);

  const load = () => api.get(`/students?${query}`).then(({ data }) => {
    setStudents(data.data);
    setMeta({ page: data.page, pages: data.pages, total: data.total });
  });

  useEffect(() => { load(); }, [query]);

  const submit = async (event) => {
    event.preventDefault();
    try {
      if (editing) await api.put(`/students/${editing}`, form);
      else await api.post("/students", form);
      toast.success(editing ? "Student updated" : "Student added");
      setModal(false);
      setEditing(null);
      setForm(blank);
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Save failed");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this student?")) return;
    await api.delete(`/students/${id}`);
    toast.success("Student deleted");
    load();
  };

  const openEdit = (student) => {
    setEditing(student.id);
    setForm(student);
    setModal(true);
  };

  return (
    <>
      <PageHeader
        title="Students"
        description={`${meta.total} records with search, filters, pagination, and PDF export.`}
        action={<button className="btn-primary" onClick={() => { setForm(blank); setEditing(null); setModal(true); }}><Plus size={16} /> Add Student</button>}
      />
      <div className="panel mb-4 grid gap-3 p-4 md:grid-cols-4">
        <label className="relative md:col-span-2">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          <input className="field pl-9" placeholder="Search name, roll, email..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })} />
        </label>
        <input className="field" placeholder="Department" value={filters.department} onChange={(e) => setFilters({ ...filters, department: e.target.value, page: 1 })} />
        <input className="field" placeholder="Course" value={filters.course} onChange={(e) => setFilters({ ...filters, course: e.target.value, page: 1 })} />
      </div>
      <div className="panel overflow-hidden">
        {students.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-slate-50 dark:bg-zinc-900"><tr>{["Name", "Roll", "Department", "Course", "Attendance", "Phone", "Actions"].map((h) => <th className="table-th" key={h}>{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100 dark:divide-zinc-800">
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="table-td font-semibold">{s.name}</td><td className="table-td">{s.rollNumber}</td><td className="table-td">{s.department}</td><td className="table-td">{s.course}</td><td className="table-td">{s.attendance}%</td><td className="table-td">{s.phone}</td>
                    <td className="table-td"><div className="flex gap-2"><Link className="btn-ghost size-9 p-0" to={`/students/${s.id}`}><Eye size={15} /></Link><button className="btn-ghost size-9 p-0" onClick={() => openEdit(s)}><Pencil size={15} /></button><button className="btn-ghost size-9 p-0" onClick={() => remove(s.id)}><Trash2 size={15} /></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <EmptyState />}
        <div className="flex flex-col gap-3 border-t border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
          <button className="btn-ghost" onClick={() => exportTablePdf("Students", ["Name", "Roll", "Department", "Course", "Attendance"], students.map((s) => [s.name, s.rollNumber, s.department, s.course, `${s.attendance}%`]), "students.pdf")}><Download size={16} /> Export PDF</button>
          <div className="flex items-center gap-2"><button className="btn-ghost" disabled={meta.page <= 1} onClick={() => setFilters({ ...filters, page: meta.page - 1 })}>Prev</button><span className="text-sm font-semibold">Page {meta.page} / {meta.pages}</span><button className="btn-ghost" disabled={meta.page >= meta.pages} onClick={() => setFilters({ ...filters, page: meta.page + 1 })}>Next</button></div>
        </div>
      </div>
      <Modal title={editing ? "Edit Student" : "Add Student"} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          {Object.keys(blank).map((key) => (
            <label className={`text-sm font-semibold ${key === "address" ? "sm:col-span-2" : ""}`} key={key}>{key}
              <input className="field mt-1" type={key === "dob" ? "date" : key === "attendance" ? "number" : "text"} value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required={key !== "attendance"} />
            </label>
          ))}
          <button className="btn-primary sm:col-span-2">Save Student</button>
        </form>
      </Modal>
    </>
  );
}
