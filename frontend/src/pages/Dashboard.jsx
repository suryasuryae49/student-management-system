import { useEffect, useState } from "react";
import { BookOpenCheck, IndianRupee, ReceiptText, Users } from "lucide-react";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/dashboard").then(({ data }) => setData(data));
  }, []);

  if (!data) return <div className="text-sm font-semibold">Loading dashboard...</div>;

  return (
    <>
      <PageHeader title="Dashboard" description="Live summary from JSON file storage." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Students" value={data.totals.students} icon={Users} />
        <StatCard title="Teachers" value={data.totals.teachers} tone="mint" icon={BookOpenCheck} />
        <StatCard title="Fees Collected" value={`₹${data.fees.collected.toLocaleString()}`} tone="coral" icon={IndianRupee} />
        <StatCard title="Pending Fees" value={`₹${data.fees.due.toLocaleString()}`} tone="zinc" icon={ReceiptText} />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="panel p-5">
          <h2 className="mb-4 font-bold">Attendance Summary</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md bg-teal-50 p-4 text-teal-800 dark:bg-teal-950/50 dark:text-teal-200">
              <p className="text-sm">Present</p>
              <p className="text-2xl font-bold">{data.attendance.present}</p>
            </div>
            <div className="rounded-md bg-orange-50 p-4 text-orange-800 dark:bg-orange-950/50 dark:text-orange-200">
              <p className="text-sm">Absent</p>
              <p className="text-2xl font-bold">{data.attendance.absent}</p>
            </div>
          </div>
        </div>
        <div className="panel p-5">
          <h2 className="mb-4 font-bold">Fee Status</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md bg-blue-50 p-4 text-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
              <p className="text-sm">Paid Records</p>
              <p className="text-2xl font-bold">{data.fees.paid}</p>
            </div>
            <div className="rounded-md bg-zinc-100 p-4 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
              <p className="text-sm">Pending Records</p>
              <p className="text-2xl font-bold">{data.fees.pending}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
