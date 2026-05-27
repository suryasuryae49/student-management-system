import { useEffect, useState } from "react";
import { Download, Plus, ReceiptText, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";
import { exportReceipt, exportTablePdf } from "../utils/pdf";

export default function Fees() {
  const today = new Date().toISOString().slice(0, 10);
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState("");
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ studentId: "", amount: 0, paidAmount: 0, method: "UPI", paymentDate: today });

  const load = () => {
    api.get(`/fees?status=${status}`).then(({ data }) => setFees(data));
    api.get("/students?limit=200").then(({ data }) => setStudents(data.data));
  };
  useEffect(() => { load(); }, [status]);

  const save = async (event) => {
    event.preventDefault();
    const student = students.find((s) => s.id === form.studentId);
    await api.post("/fees", { ...form, studentName: student.name, rollNumber: student.rollNumber });
    toast.success("Payment record saved");
    setModal(false);
    load();
  };

  const remove = async (id) => {
    await api.delete(`/fees/${id}`);
    toast.success("Fee record deleted");
    load();
  };

  return (
    <>
      <PageHeader title="Fees" description="Payment records, pending status, and receipts." action={<button className="btn-primary" onClick={() => setModal(true)}><Plus size={16} /> Add Payment</button>} />
      <div className="panel mb-4 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <select className="field sm:max-w-xs" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All Status</option><option>Paid</option><option>Pending</option></select>
        <button className="btn-ghost" onClick={() => exportTablePdf("Fee Report", ["Student", "Roll", "Amount", "Paid", "Status"], fees.map((f) => [f.studentName, f.rollNumber, f.amount, f.paidAmount, f.status]), "fees.pdf")}><Download size={16} /> Export PDF</button>
      </div>
      {fees.length ? <div className="panel overflow-x-auto"><table className="w-full min-w-[850px]"><thead className="bg-slate-50 dark:bg-zinc-900"><tr>{["Receipt", "Student", "Amount", "Paid", "Status", "Date", "Actions"].map((h) => <th className="table-th" key={h}>{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-zinc-800">{fees.map((f) => <tr key={f.id}><td className="table-td font-semibold">{f.receiptNumber}</td><td className="table-td">{f.studentName}</td><td className="table-td">₹{Number(f.amount).toLocaleString()}</td><td className="table-td">₹{Number(f.paidAmount).toLocaleString()}</td><td className="table-td"><span className={`rounded-md px-2 py-1 text-xs font-bold ${f.status === "Paid" ? "bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-200" : "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-200"}`}>{f.status}</span></td><td className="table-td">{f.paymentDate}</td><td className="table-td"><div className="flex gap-2"><button className="btn-ghost size-9 p-0" onClick={() => exportReceipt(f)}><ReceiptText size={15} /></button><button className="btn-ghost size-9 p-0" onClick={() => remove(f.id)}><Trash2 size={15} /></button></div></td></tr>)}</tbody></table></div> : <EmptyState />}
      <Modal title="Add Payment" open={modal} onClose={() => setModal(false)}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Student<select className="field mt-1" value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required><option value="">Select student</option>{students.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>)}</select></label>
          <label className="text-sm font-semibold">Method<input className="field mt-1" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} /></label>
          <label className="text-sm font-semibold">Total Amount<input className="field mt-1" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required /></label>
          <label className="text-sm font-semibold">Paid Amount<input className="field mt-1" type="number" value={form.paidAmount} onChange={(e) => setForm({ ...form, paidAmount: e.target.value })} required /></label>
          <label className="text-sm font-semibold sm:col-span-2">Payment Date<input className="field mt-1" type="date" value={form.paymentDate} onChange={(e) => setForm({ ...form, paymentDate: e.target.value })} required /></label>
          <button className="btn-primary sm:col-span-2">Save Payment</button>
        </form>
      </Modal>
    </>
  );
}
