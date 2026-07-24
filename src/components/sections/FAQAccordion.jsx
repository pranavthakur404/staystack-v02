"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FAQAccordion({ items }) {
  return (
    <Accordion.Root type="single" collapsible className="flex flex-col divide-y divide-border">
      {items.map((item, i) => (
        <Accordion.Item key={i} value={`item-${i}`}>
          <Accordion.Header>
            <Accordion.Trigger
              className={cn(
                "flex w-full items-center justify-between py-5 text-left",
                "text-[15px] font-semibold text-text",
                "hover:text-blue transition-colors group",
                "[&[data-state=open]>svg]:rotate-180"
              )}
            >
              {item.question}
              <ChevronDown className="w-4 h-4 text-text-3 transition-transform duration-200 shrink-0 ml-4" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=open]:animate-[accordionOpen_0.2s_ease] data-[state=closed]:animate-[accordionClose_0.2s_ease]">
            <p className="pb-5 text-[15px] text-text-3 leading-relaxed">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
