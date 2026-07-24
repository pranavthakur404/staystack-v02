"use client";

import { useState } from "react";

const LOGOS = [
  { src: "https://cdn.staystack.encrobytes.com/client-website/1761545129647.webp", alt: "Client Property" },
  { src: "https://cdn.staystack.encrobytes.com/client-website/1758882824461.png", alt: "Client Property" },
  { src: "/bluo-logo.png", alt: "Bluo" },
  { src: "https://staystack-bucket.blr1.digitaloceanspaces.com/brand/1762934055009_0.jpg", alt: "Client Property" },
  { src: "https://staystack-bucket.blr1.digitaloceanspaces.com/brand/1762242871722_0.png", alt: "Client Property" },
  { src: "https://staystack-bucket.blr1.digitaloceanspaces.com/brand/1758523304246_0.jpg", alt: "Client Property" },
  { src: "https://staystack-bucket.blr1.digitaloceanspaces.com/brand/1759057212484_0.jpg", alt: "Client Property" },
];

const duped = [...LOGOS, ...LOGOS];

export default function LogoMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="bg-white border-b border-border pt-10 pb-10 md:pt-14 md:pb-12 overflow-x-clip">
      {/* Header */}
      <div className="px-4 sm:px-6 mb-8 md:mb-10">
        {/* Mobile: just centered text */}
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-blue sm:hidden">
          Trusted by 1,000+ properties across India
        </p>

        {/* sm+: text with side lines */}
        <div className="hidden sm:flex items-center gap-5 max-w-4xl mx-auto">
          <div className="h-px flex-1 bg-border" />
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue whitespace-nowrap shrink-0">
            Trusted by 1,000+ properties across India
          </p>
          <div className="h-px flex-1 bg-border" />
        </div>
      </div>

      {/* Marquee */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Fade masks */}
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 z-10"
          style={{ background: "linear-gradient(to right, white, transparent)" }}
        />
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 z-10"
          style={{ background: "linear-gradient(to left, white, transparent)" }}
        />

        <div
          className="flex gap-8 sm:gap-12 md:gap-14 animate-marquee w-max"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {duped.map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-24 h-12 sm:w-32 sm:h-14 md:w-35 md:h-16 flex items-center justify-center"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="max-h-9 sm:max-h-11 md:max-h-13 w-auto h-auto object-contain transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
