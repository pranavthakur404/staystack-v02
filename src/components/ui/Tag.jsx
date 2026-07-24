import { cn } from "@/lib/utils";

export default function Tag({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md",
        "text-[10px] font-semibold tracking-wide",
        "bg-blue-4/60 text-navy border border-border-2",
        className
      )}
    >
      {children}
    </span>
  );
}
