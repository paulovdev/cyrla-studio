"use client";

import { playSound } from "@/lib/sound";
import { RevealText } from "@/components/ui/reveal-text";

const studioStats = [
  { label: "Anos de Prática", value: "08+" },
  { label: "Projetos Entregues", value: "120+" },
  { label: "Reconhecimento Global", value: "34" },
  { label: "Disciplinas Principais", value: "16" },
];

export function StudioNumbers() {
  return (
    <div className="w-full border-t border-white/15 pt-10 grid grid-cols-12 gap-5 items-start max-lg:flex max-lg:flex-col">
      <div className="col-span-3 max-lg:col-span-12">
        <RevealText
          text="(NÚMEROS)"
          className="text-[18px] text-white font-pp uppercase leading-none"
        />
      </div>

      <div className="col-start-4 col-span-full w-full grid grid-cols-4 max-ds:grid-cols-2 max-sm:grid-cols-1 gap-2.5">
        {studioStats.map((stat) => (
          <div
            key={stat.label}
            onMouseEnter={() => playSound("hover")}
            className="p-5 h-125 bg-surface/25 backdrop-blur-md rounded-[10px] flex flex-col justify-between gap-5
            "
          >
            <span className="text-[18px] text-white font-pp uppercase leading-none">
              {stat.label}
            </span>
            <span className="text-[clamp(42px,6vw,72px)] text-white font-instrument uppercase tracking-[-5%] leading-none">
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
