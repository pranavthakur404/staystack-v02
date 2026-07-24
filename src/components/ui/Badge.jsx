import { cn } from "@/lib/utils";

const variants = {
  blue:   "bg-blue-4 text-navy border border-blue-3/40",
  gold:   "bg-gold-3 text-gold border border-gold-2/40",
  green:  "bg-mint-bg text-mint-accent border border-mint/40",
  pink:   "bg-pink-3 text-pink border border-pink-2/40",
  purple: "bg-bg-3 text-navy-2 border border-border-2",
  muted:  "bg-bg-2 text-text-3 border border-border",
  navy:   "bg-navy text-white border border-navy",
};

const sizes = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-3 py-1 text-xs",
};

export default function Badge({
  variant = "blue",
  size = "md",
  dot = false,
  children,
  className,
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-semibold rounded-full tracking-wide",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "blue" && "bg-blue",
            variant === "gold" && "bg-gold",
            variant === "green" && "bg-mint-accent",
            variant === "pink" && "bg-pink",
            variant === "navy" && "bg-white",
            (variant === "muted" || variant === "purple") && "bg-text-3"
          )}
        />
      )}
      {children}
    </span>
  );
}
