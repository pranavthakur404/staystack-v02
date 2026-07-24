import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import FeatureCheck from "@/components/ui/FeatureCheck";
import Badge from "@/components/ui/Badge";

export default function PricingCard({
  tier,
  price,
  period,
  features = [],
  cta,
  href = "/contact",
  highlighted = false,
  badge,
}) {
  return (
    <div
      className={cn(
        "rounded-2xl p-8 flex flex-col gap-6 border transition-all",
        highlighted
          ? "bg-navy text-white border-navy shadow-xl shadow-navy/20"
          : "bg-card border-border hover:border-border-2 hover:shadow-md"
      )}
    >
      {badge && (
        <Badge variant={highlighted ? "gold" : "blue"} size="sm">
          {badge}
        </Badge>
      )}

      <div>
        <p
          className={cn(
            "text-sm font-semibold uppercase tracking-widest mb-2",
            highlighted ? "text-blue-3" : "text-blue"
          )}
        >
          {tier}
        </p>
        <div className="flex items-end gap-1">
          <span
            className={cn(
              "font-display text-4xl font-bold",
              highlighted ? "text-white" : "text-text"
            )}
          >
            {price}
          </span>
          {period && (
            <span className={cn("text-sm mb-1", highlighted ? "text-blue-3" : "text-text-3")}>
              {period}
            </span>
          )}
        </div>
      </div>

      <ul className="flex flex-col gap-2.5">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm">
            <span
              className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold",
                highlighted ? "bg-blue/20 text-blue-3" : "bg-mint-bg text-mint-accent"
              )}
            >
              ✓
            </span>
            <span className={highlighted ? "text-blue-4" : "text-text-2"}>{f}</span>
          </li>
        ))}
      </ul>

      <Button
        href={href}
        variant={highlighted ? "gold" : "outline"}
        className="mt-auto w-full justify-center"
      >
        {cta}
      </Button>
    </div>
  );
}
