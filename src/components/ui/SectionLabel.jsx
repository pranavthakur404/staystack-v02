import { cn } from "@/lib/utils";

export default function SectionLabel({ children, className }) {
  return (
    <p
      className={cn(
        "text-[11px] font-bold uppercase tracking-[0.16em] text-blue",
        className
      )}
    >
      {children}
    </p>
  );
}
