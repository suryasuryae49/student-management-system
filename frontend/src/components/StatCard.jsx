export default function StatCard({ title, value, tone = "blue", icon: Icon }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
    mint: "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300",
    coral: "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
    zinc: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
  };

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-zinc-400">{title}</p>
          <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
        {Icon && <span className={`grid size-11 place-items-center rounded-md ${tones[tone]}`}><Icon size={22} /></span>}
      </div>
    </div>
  );
}
