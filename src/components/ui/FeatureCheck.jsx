import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { icon: "w-4 h-4 shrink-0", check: "w-2.5 h-2.5", text: "text-sm text-text-2" },
  md: { icon: "w-5 h-5 shrink-0", check: "w-3 h-3",   text: "text-[15px] text-text-2" },
};

export default function FeatureCheck({ children, size = "md", className }) {
  const s = sizes[size];
  return (
    <li className={cn("flex items-start gap-3", className)}>
      <span
        className={cn(
          "rounded-full bg-mint-bg flex items-center justify-center mt-0.5 shrink-0",
          s.icon
        )}
      >
        <Check className={cn("text-mint-accent", s.check)} strokeWidth={2.5} />
      </span>
      <span className={s.text}>{children}</span>
    </li>
  );
}
