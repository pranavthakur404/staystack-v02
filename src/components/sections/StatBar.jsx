import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

export default function StatBar({ stats, className }) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 md:grid-cols-4 divide-x divide-border border-y border-border bg-bg-2",
        className
      )}
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-center gap-1 py-10 px-4 text-center"
        >
          <span className="font-display text-display-md font-semibold text-gradient-blue">
            {stat.animated ? (
              <AnimatedCounter end={stat.number} suffix={stat.suffix} />
            ) : (
              <>
                {stat.number}
                {stat.suffix}
              </>
            )}
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-text-3 mt-1">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
