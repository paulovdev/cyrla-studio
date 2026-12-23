"use client";

import { playSound } from "@/lib/sound";
import { RevealText } from "@/components/ui/reveal-text";

const phoneRegions = [
  {
    region: "(Brasil & América do Sul)",
    display: "+55 21 0000 0000",
    href: "tel:+552100000000",
  },
  {
    region: "(América do Norte)",
    display: "+1 213 559 1519",
    href: "tel:+12135591519",
  },
  {
    region: "(Europa, Oriente Médio & Ásia)",
    display: "+44 20 3980 8024",
    href: "tel:+442039808024",
  },
];

export function ContactInquiries() {
  return (
    <div
      className="mb-10 w-full border-t border-white/15 pt-10 grid grid-cols-12 gap-y-8 gap-x-5 items-start
      max-lg:flex max-lg:flex-col"
    >
      <div className="col-span-3 max-lg:hidden" />

      {/* Coluna Esquerda: Contato Geral */}
      <div className="col-start-4 col-span-4 flex flex-col">
        <RevealText
          text="(Contato Geral)"
          className="text-[18px] text-white font-pp leading-none uppercase"
        />
        <a
          href="mailto:info@yourstudio.com"
          onMouseEnter={() => playSound("hover")}
          onClick={() => playSound("click")}
          className="mt-1.5 mb-10 text-[20px] text-white/75 font-instrument font-normal leading-[100%] w-fit"
        >
          info@yourstudio.com
        </a>

        {phoneRegions.map((item) => (
          <div key={item.region} className="flex flex-col mb-10">
            <span className="mb-3 text-[18px] text-white font-pp leading-none uppercase">
              {item.region}
            </span>
            <a
              href={item.href}
              onMouseEnter={() => playSound("hover")}
              onClick={() => playSound("click")}
              className="text-[20px] text-white/75 font-instrument font-normal leading-[100%] w-fit"
            >
              {item.display}
            </a>
          </div>
        ))}
      </div>

      {/* Coluna Direita: Novos Negócios */}
      <div className="col-start-8 col-span-4 flex flex-col">
        <RevealText
          text="(Novos Negócios)"
          className="mb-5 text-[18px] text-white font-pp leading-none uppercase"
        />

        <a
          href="mailto:Client@wearekaleida.com"
          onMouseEnter={() => playSound("hover")}
          onClick={() => playSound("click")}
          className="mt-1.5 text-[20px] text-white/75 font-instrument font-normal leading-[100%] w-fit"
        >
          Client@wearekaleida.com
        </a>
      </div>
    </div>
  );
}
