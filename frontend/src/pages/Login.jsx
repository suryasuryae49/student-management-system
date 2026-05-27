import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { GraduationCap, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "admin@example.com", password: "admin123" });
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 px-4 dark:bg-zinc-950">
      <form onSubmit={submit} className="panel w-full max-w-md p-6">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-md bg-brand text-white"><GraduationCap /></span>
          <div>
            <h1 className="text-xl font-bold">EduManage Login</h1>
            <p className="text-sm text-slate-500">Admin access only</p>
          </div>
        </div>
        <label className="mb-4 block text-sm font-semibold">
          Email
          <input className="field mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="mb-5 block text-sm font-semibold">
          Password
          <input className="field mt-1" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button className="btn-primary w-full" disabled={loading}><LogIn size={16} /> {loading ? "Signing in..." : "Login"}</button>
      </form>
    </div>
  );
}
