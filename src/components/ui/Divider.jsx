import { cn } from "@/lib/utils";

export default function Divider({ className }) {
  return (
    <hr
      className={cn(
        "border-0 h-px",
        "bg-gradient-to-r from-transparent via-border-2 to-transparent",
        className
      )}
    />
  );
}
