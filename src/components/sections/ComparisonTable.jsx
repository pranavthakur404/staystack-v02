import { cn } from "@/lib/utils";
import { Check, Minus, X } from "lucide-react";

function Cell({ value, isStayStack }) {
  if (value === true || value === "✓") {
    return (
      <div className="flex items-center justify-center">
        <span
          className={cn(
            "w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center",
            isStayStack ? "bg-mint-bg" : "bg-bg-3"
          )}
        >
          <Check
            className={cn("w-3 h-3 sm:w-3.5 sm:h-3.5", isStayStack ? "text-mint-accent" : "text-text-3")}
            strokeWidth={2.5}
          />
        </span>
      </div>
    );
  }
  if (value === "~") {
    return (
      <div className="flex items-center justify-center">
        <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gold-3 flex items-center justify-center">
          <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold" strokeWidth={2.5} />
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center">
      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-pink-3 flex items-center justify-center">
        <X className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink" strokeWidth={2.5} />
      </span>
    </div>
  );
}

export default function ComparisonTable({ rows }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className="w-full text-sm table-fixed sm:table-auto sm:min-w-120">
        <thead>
          <tr className="bg-bg-2 border-b border-border">
            <th className="text-left py-3 px-3 sm:py-4 sm:px-6 font-semibold text-text-2 w-1/2">Capability</th>
            <th className="text-center py-3 px-3 sm:py-4 sm:px-6 font-semibold text-text-3 w-1/4">
              Traditional PMS
            </th>
            <th className="text-center py-3 px-3 sm:py-4 sm:px-6 font-bold text-blue w-1/4 bg-blue-4/30">
              StayStack
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={cn(
                "border-b border-border last:border-0 transition-colors",
                row.highlight
                  ? "bg-gold-3/30"
                  : i % 2 === 0
                  ? "bg-card"
                  : "bg-bg"
              )}
            >
              <td className="py-3 px-3 sm:py-3.5 sm:px-6 font-medium text-text">
                {row.feature}
                {row.highlight && (
                  <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 bg-gold-3 text-gold rounded-full whitespace-nowrap">
                    INDUSTRY-FIRST
                  </span>
                )}
              </td>
              <td className="py-3 px-3 sm:py-3.5 sm:px-6">
                <Cell value={row.traditional} isStayStack={false} />
              </td>
              <td className="py-3 px-3 sm:py-3.5 sm:px-6 bg-blue-4/10">
                <Cell value={row.staystack} isStayStack={true} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-3 sm:px-6 py-4 bg-bg-2 border-t border-border flex flex-wrap gap-3 sm:gap-6 text-xs text-text-3">
        <span className="flex items-center gap-1.5">
          <Check className="w-3 h-3 text-mint-accent" /> Full
        </span>
        <span className="flex items-center gap-1.5">
          <Minus className="w-3 h-3 text-gold" /> Partial
        </span>
        <span className="flex items-center gap-1.5">
          <X className="w-3 h-3 text-pink" /> Not available
        </span>
      </div>
    </div>
  );
}
