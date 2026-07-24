import Card from "@/components/ui/Card";
import { Quote } from "lucide-react";

export default function TestimonialCard({ quote, name, role, company, avatar }) {
  const initials = avatar || name?.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <Card className="p-6 flex flex-col gap-5 h-full">
      <Quote className="w-6 h-6 text-blue-3 shrink-0" />

      <p className="text-text-2 leading-relaxed text-[15px] flex-1 italic">
        "{quote}"
      </p>

      <div className="flex items-center gap-3 pt-2 border-t border-border">
        <div className="w-9 h-9 rounded-full bg-blue-4 flex items-center justify-center shrink-0">
          <span className="text-xs font-bold text-navy">{initials}</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-text">{name}</p>
          <p className="text-xs text-text-3">
            {role}
            {company && ` · ${company}`}
          </p>
        </div>
      </div>
    </Card>
  );
}
