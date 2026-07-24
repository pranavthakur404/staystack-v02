import { cn } from "@/lib/utils";

export default function FloatCard({ delay = 0, className, children }) {
  const style = { animationDelay: `${delay}s` };

  return (
    <div
      className={cn("animate-float card-glass rounded-2xl shadow-lg", className)}
      style={style}
    >
      {children}
    </div>
  );
}
