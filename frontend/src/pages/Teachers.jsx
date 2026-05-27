import { useEffect, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";

const blank = { name: "", email: "", phone: "", department: "", subjects: "", experience: "", profile: "" };

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);

  const load = () => api.get(`/teachers?search=${encodeURIComponent(search)}`).then(({ data }) => setTeachers(data));
  useEffect(() => { load(); }, [search]);

  const save = async (event) => {
    event.preventDefault();
    const payload = { ...form, subjects: String(form.subjects).split(",").map((s) => s.trim()).filter(Boolean) };
    if (editing) await api.put(`/teachers/${editing}`, payload);
    else await api.post("/teachers", payload);
    toast.success(editing ? "Teacher updated" : "Teacher added");
    setModal(false); setEditing(null); setForm(blank); load();
  };

  const edit = (teacher) => {
    setEditing(teacher.id);
    setForm({ ...teacher, subjects: (teacher.subjects || []).join(", ") });
    setModal(true);
  };

  const remove = async (id) => {
    if (!confirm("Delete this teacher?")) return;
    await api.delete(`/teachers/${id}`);
    toast.success("Teacher deleted");
    load();
  };

  return (
    <>
      <PageHeader title="Teachers" description="Profiles with subject assignments." action={<button className="btn-primary" onClick={() => { setForm(blank); setEditing(null); setModal(true); }}><Plus size={16} /> Add Teacher</button>} />
      <label className="panel mb-4 flex items-center gap-2 p-4"><Search size={16} className="text-slate-400" /><input className="w-full bg-transparent text-sm outline-none" placeholder="Search teachers..." value={search} onChange={(e) => setSearch(e.target.value)} /></label>
      {teachers.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{teachers.map((teacher) => (
        <article className="panel p-5" key={teacher.id}>
          <div className="flex items-start justify-between gap-3">
            <div><h2 className="font-bold">{teacher.name}</h2><p className="text-sm text-slate-500">{teacher.department}</p></div>
            <div className="flex gap-2"><button className="btn-ghost size-9 p-0" onClick={() => edit(teacher)}><Pencil size={15} /></button><button className="btn-ghost size-9 p-0" onClick={() => remove(teacher.id)}><Trash2 size={15} /></button></div>
          </div>
          <p className="mt-3 text-sm">{teacher.profile}</p>
          <div className="mt-4 flex flex-wrap gap-2">{(teacher.subjects || []).map((s) => <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-200" key={s}>{s}</span>)}</div>
          <p className="mt-4 text-xs text-slate-500">{teacher.email} | {teacher.phone}</p>
        </article>
      ))}</div> : <EmptyState />}
      <Modal title={editing ? "Edit Teacher" : "Add Teacher"} open={modal} onClose={() => setModal(false)}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          {Object.keys(blank).map((key) => <label className={`text-sm font-semibold ${["subjects", "profile"].includes(key) ? "sm:col-span-2" : ""}`} key={key}>{key}<input className="field mt-1" value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required={!["experience", "profile"].includes(key)} /></label>)}
          <button className="btn-primary sm:col-span-2">Save Teacher</button>
        </form>
      </Modal>
    </>
  );
}
