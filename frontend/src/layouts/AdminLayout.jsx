import { NavLink, Outlet } from "react-router-dom";
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, Menu, Moon, ReceiptText, Sun, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/students", label: "Students", icon: GraduationCap },
  { to: "/teachers", label: "Teachers", icon: Users },
  { to: "/attendance", label: "Attendance", icon: BookOpen },
  { to: "/fees", label: "Fees", icon: ReceiptText }
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("sms_theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("sms_theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen lg:flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white transition lg:static lg:translate-x-0 dark:border-zinc-800 dark:bg-zinc-950 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-md bg-brand text-white"><GraduationCap size={22} /></span>
            <div>
              <p className="text-sm font-bold">EduManage</p>
              <p className="text-xs text-slate-500">Admin Console</p>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => setOpen(false)}><X size={20} /></button>
        </div>
        <nav className="space-y-1 p-4">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold ${isActive ? "bg-blue-50 text-brand dark:bg-blue-950/50" : "text-slate-600 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-900"}`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {open && <button className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setOpen(false)} />}
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
          <div className="flex items-center gap-3">
            <button className="btn-ghost size-10 p-0 lg:hidden" onClick={() => setOpen(true)}><Menu size={18} /></button>
            <div>
              <p className="text-sm font-bold">Student Management System</p>
              <p className="text-xs text-slate-500">Signed in as {user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost size-10 p-0" onClick={() => setDark((value) => !value)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button className="btn-ghost" onClick={logout}><LogOut size={16} /> Logout</button>
          </div>
        </header>
        <section className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
