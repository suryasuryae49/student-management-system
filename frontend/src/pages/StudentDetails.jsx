import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import PageHeader from "../components/PageHeader";

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    api.get(`/students/${id}`).then(({ data }) => setStudent(data));
  }, [id]);

  if (!student) return <div className="text-sm font-semibold">Loading student...</div>;

  return (
    <>
      <PageHeader title={student.name} description={`Roll Number: ${student.rollNumber}`} action={<Link className="btn-ghost" to="/students">Back</Link>} />
      <div className="panel grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(student).filter(([key]) => !["id", "createdAt"].includes(key)).map(([key, value]) => (
          <div key={key} className="rounded-md bg-slate-50 p-4 dark:bg-zinc-800">
            <p className="text-xs font-bold uppercase text-slate-500">{key}</p>
            <p className="mt-1 text-sm font-semibold">{String(value)}</p>
          </div>
        ))}
      </div>
    </>
  );
}
