"use client";

import { useState } from "react";
import { IoHelpCircleOutline } from "react-icons/io5";
import { RevealText } from "@/components/ui/reveal-text";
import { playSound } from "@/lib/sound";
import { ProcessCursorPill } from "./process-cursor-pill";

const processSteps = [
  {
    title: "Diagnóstico & Território",
    desc: "Leitura crítica do mercado, códigos culturais e repertório para definir um ponto de vista próprio.",
  },
  {
    title: "Conceito & Direção",
    desc: "Narrativa visual, atmosfera e linguagem que transformam estratégia em presença memorável.",
  },
  {
    title: "Arquitetura de Identidade",
    desc: "Sistemas tipográficos, grids e sinais gráficos desenhados para durar além das tendências.",
  },
  {
    title: "Experiência & Interface",
    desc: "Jornadas silenciosas, hierarquia rigorosa e navegação orientada pelo essencial.",
  },
  {
    title: "Coreografia de Movimento",
    desc: "Ritmo, físicas e micro-gestos que dão peso, cadência e respiração à tela.",
  },
  {
    title: "Estudos Interativos",
    desc: "Protótipos vivos para testar sensação, escala e timing antes da construção final.",
  },
  {
    title: "Engenharia Criativa",
    desc: "Código autoral, fiel à prancheta, otimizado para fluidez absoluta em qualquer dispositivo.",
  },
  {
    title: "Curadoria de Performance",
    desc: "Refino frame a frame, tempo de resposta e consistência óptica em alta resolução.",
  },
  {
    title: "Publicação & Arquivo",
    desc: "Lançamento controlado, documentação técnica e organização de cada ativo entregue.",
  },
  {
    title: "Direção Contínua",
    desc: "Acompanhamento de marca, novas edições digitais e evolução constante do ecossistema.",
  },
];

export function StudioProcess() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoverTick, setHoverTick] = useState(0);

  const activeStep = activeIndex !== null ? processSteps[activeIndex] : null;

  return (
    <>
      <div
        className="mb-20 w-full border-t border-white/15 pt-10 
        grid grid-cols-12 gap-y-5 gap-x-5 items-start 
        max-lg:flex max-lg:flex-col"
      >
        <div className="col-span-3 max-lg:hidden" />

        <div className="col-start-4 col-span-4 max-lg:col-start-1">
          <RevealText
            text="(COMO TRABALHAMOS)"
            className="text-[18px] text-white font-pp uppercase leading-none"
          />
        </div>

        <div className="col-start-8 col-span-4 flex flex-col gap-1.5">
          <div
            onMouseLeave={() => setActiveIndex(null)}
            className="w-full max-w-100 flex flex-col gap-1.5 max-lg:grid max-lg:grid-cols-2"
          >
            {processSteps.map((step, i) => {
              const isActive = activeIndex === i;
              return (
                <div
                  key={step.title}
                  data-repel
                  data-dir="right"
                  data-push="125"
                  onMouseEnter={() => {
                    setActiveIndex(i);
                    setHoverTick((t) => t + 1);
                    playSound("hover");
                  }}
                  className="inline-flex items-center gap-2 w-fit cursor-default"
                >
                  <RevealText
                    text={step.title}
                    className={`text-[20px] font-instrument font-normal tracking-[-4%] leading-[90%] transition-colors duration-300 ${
                      isActive ? "text-white/75" : "text-white"
                    }`}
                    delay={0.02 * i}
                  />

                  <IoHelpCircleOutline
                    className={`relative -top-1 size-5 shrink-0 transition-colors duration-300 ${
                      isActive ? "text-white/75" : "text-white"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ProcessCursorPill
        activeStep={activeStep}
        isVisible={Boolean(activeStep)}
        hoverTick={hoverTick}
      />
    </>
  );
}
