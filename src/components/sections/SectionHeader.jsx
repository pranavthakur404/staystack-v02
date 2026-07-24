import { cn } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
  maxWidth = "max-w-2xl",
  size = "md",
  bold = false,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {label && <SectionLabel>{label}</SectionLabel>}

      <h2
        className={cn(
          "font-display text-text leading-tight",
          size === "lg"
            ? "text-display-lg font-bold tracking-tight"
            : bold
              ? "text-display-md font-bold tracking-tight"
              : "text-display-md font-semibold",
          maxWidth
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-text-3 leading-relaxed text-base md:text-[17px]",
            maxWidth
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
