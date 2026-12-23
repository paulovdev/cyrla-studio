"use client";

import { RevealText } from "@/components/ui/reveal-text";

const awards = [
  { name: "Awwwards", count: "08" },
  { name: "CSS Design Awards", count: "06" },
  { name: "The Webby Awards", count: "02" },
  { name: "FWA (Favourite Website Awards)", count: "05" },
  { name: "Behance Interaction", count: "04" },
  { name: "Red Dot Design Award", count: "02" },
  { name: "iF Design Award", count: "01" },
  { name: "Communication Arts", count: "03" },
  { name: "Type Directors Club", count: "02" },
  { name: "CSS Winner", count: "07" },
  { name: "Mindsparkle", count: "05" },
  { name: "SiteInspire", count: "04" },
  { name: "One Page Love", count: "06" },
  { name: "Adobe Design Awards", count: "01" },
  { name: "D&AD Awards", count: "02" },
  { name: "ADC Annual Awards", count: "01" },
];

export function StudioAwards() {
  return (
    <div
      className="mb-20 w-full border-t border-white/15 pt-10 
      grid grid-cols-12 gap-y-5 gap-x-5 items-start 
      max-lg:flex max-lg:flex-col"
    >
      <div className="col-span-3 max-lg:hidden">
        <span className="text-[32px] text-white font-instrument leading-none">
          +
        </span>
      </div>
      <div className="col-start-4 col-span-4 max-lg:col-start-1">
        <RevealText
          text="(MENÇÕES & PRÊMIOS)"
          className="text-[18px] text-white font-pp uppercase leading-none"
        />
      </div>

      <div className="col-start-8 col-span-4 flex flex-col gap-1.5">
        <div className="w-full max-w-110 flex flex-col gap-1.5 max-lg:grid max-lg:grid-cols-2">
          {awards.map((award, i) => (
            <div
              key={award.name}
              data-repel
              data-dir="right"
              data-push="125"
              className="flex items-baseline justify-between gap-4"
            >
              <RevealText
                text={award.name}
                className="text-[20px] text-white font-instrument font-normal tracking-[-4%] leading-[90%]"
                delay={0.02 * i}
              />
              <span className="text-[20px] text-white font-instrument font-normal tracking-[-4%] leading-[90%] tabular-nums shrink-0">
                ({award.count}x)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
