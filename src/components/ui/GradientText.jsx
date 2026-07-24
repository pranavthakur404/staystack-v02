import { cn } from "@/lib/utils";

export default function GradientText({ variant = "blue", children, className }) {
  return (
    <span
      className={cn(
        variant === "blue" && "text-gradient-blue",
        variant === "pink" && "text-gradient-pink",
        variant === "gold" && "text-gradient-gold",
        className
      )}
    >
      {children}
    </span>
  );
}
