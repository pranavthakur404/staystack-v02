"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-blue text-white hover:bg-blue-2 shadow-sm hover:shadow-md active:scale-[0.98]",
  ghost:
    "bg-transparent border border-border-2 text-text-2 hover:border-border-3 hover:text-text hover:bg-bg-2",
  outline:
    "bg-transparent border border-border-3 text-text hover:bg-card",
  gold:
    "bg-gold text-white hover:bg-gold-2 shadow-sm hover:shadow-md active:scale-[0.98]",
  navy:
    "bg-navy text-white hover:bg-navy-2 shadow-sm hover:shadow-md active:scale-[0.98]",
};

const sizes = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  children,
  className,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 cursor-pointer select-none",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    const handleClick = (e) => {
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
    return (
      <Link href={href} className={classes} onClick={handleClick}>
        {children}
        {icon && <span className="shrink-0">{icon}</span>}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
      {icon && <span className="shrink-0">{icon}</span>}
    </button>
  );
}
