import { LayoutGrid } from "lucide-react";

const iconMap = {
  grid: LayoutGrid,
};

export default function StatCard({ title, value, icon }) {
  const Icon = iconMap[icon] ?? LayoutGrid;
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
      <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
        <Icon className="h-5 w-5 text-blue-600" />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-900">{(value ?? 0).toLocaleString()}</p>
        <p className="text-[12px] text-slate-400 mt-0.5">{title}</p>
      </div>
    </div>
  );
}
