"use client";

import { RevealText } from "@/components/ui/reveal-text";

const services = [
  "Estratégia de Marca",
  "Identidade Visual",
  "Direção de Arte",
  "Design Gráfico",
  "Design Digital",
  "Web Design",
  "Desenvolvimento Web",
  "UI/UX Design",
  "Motion Design",
  "Direção Criativa",
  "Design de Embalagens",
  "Comunicação Visual",
  "Experiências Digitais",
  "Criação de Conteúdo",
  "Design 3D",
  "Design Editorial",
];

export function StudioServices() {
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
          text="(DISCIPLINAS)"
          className="text-[18px] text-white font-pp uppercase leading-none"
        />
      </div>

      <div className="col-start-8 col-span-4 flex flex-col gap-1.5">
        <div className="w-full max-w-100 flex flex-col gap-1.5 max-lg:grid max-lg:grid-cols-2">
          {services.map((service, i) => (
            <div key={service} data-repel data-dir="right" data-push="125">
              <RevealText
                text={service}
                className="text-[20px] text-white font-instrument font-normal tracking-[-4%] leading-[90%]"
                delay={0.02 * i}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
