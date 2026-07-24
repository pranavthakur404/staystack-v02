import { cn } from "@/lib/utils";

export default function Card({
  hover = false,
  glow = false,
  className,
  children,
  ...props
}) {
  return (
    <div
      className={cn(
        "bg-card rounded-2xl border-glow",
        hover && [
          "cursor-pointer transition-all duration-300",
          "hover:bg-card-hover hover:border-glow-hover hover:-translate-y-1",
          "group",
        ],
        glow && "hover:shadow-blue/10 hover:shadow-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/* ── Shadcn-style named exports (used by dashboard) ─────── */
export function ShadcnCard({ className, ...props }) {
  return <div className={cn("rounded-xl border border-slate-200 bg-white shadow-sm", className)} {...props} />;
}
export { ShadcnCard as Card };

export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />;
}

export function CardTitle({ className, ...props }) {
  return <div className={cn("font-semibold leading-none tracking-tight text-slate-900", className)} {...props} />;
}

export function CardDescription({ className, ...props }) {
  return <div className={cn("text-sm text-slate-500", className)} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}
