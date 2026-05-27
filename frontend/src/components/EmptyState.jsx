export default function EmptyState({ title = "No records found" }) {
  return <div className="panel grid min-h-48 place-items-center text-sm font-semibold text-slate-500">{title}</div>;
}
