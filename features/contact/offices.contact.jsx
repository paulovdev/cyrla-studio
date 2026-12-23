"use client";

import { useEffect, useState } from "react";
import { RevealText } from "@/components/ui/reveal-text";

const offices = [
  "Rio de Janeiro, Brasil",
  "Nova York, EUA",
  "Londres, Reino Unido",
  "Paris, França",
  "Tóquio, Japão",
  "Los Angeles, EUA",
];

function AnalogClock({ timeZone }) {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) {
    return (
      <div className="size-32 rounded-full border border-white/15 shrink-0" />
    );
  }

  const displayDate = timeZone
    ? new Date(time.toLocaleString("en-US", { timeZone }))
    : time;

  const seconds = displayDate.getSeconds();
  const minutes = displayDate.getMinutes();
  const hours = displayDate.getHours() % 12;

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  return (
    <div className="relative size-32 rounded-full border border-white/15 shrink-0">
      {/* Ponteiro das horas */}
      <div
        className="absolute bottom-1/2 left-1/2 w-[2.5px] h-7 -translate-x-1/2 origin-bottom rounded-full bg-white"
        style={{ transform: `translateX(-50%) rotate(${hourDeg}deg)` }}
      />
      {/* Ponteiro dos minutos */}
      <div
        className="absolute bottom-1/2 left-1/2 w-[1.5px] h-10 -translate-x-1/2 origin-bottom rounded-full bg-white"
        style={{ transform: `translateX(-50%) rotate(${minuteDeg}deg)` }}
      />
      {/* Ponteiro dos segundos */}
      <div
        className="absolute bottom-1/2 left-1/2 w-[1px] h-12 -translate-x-1/2 origin-bottom bg-white/75"
        style={{ transform: `translateX(-50%) rotate(${secondDeg}deg)` }}
      />
      {/* Ponto central */}
      <div className="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
    </div>
  );
}

export function ContactOffices() {
  return (
    <div
      className="mb-12 w-full border-t border-white/15 pt-10 grid grid-cols-12 gap-y-10 gap-x-5 items-start
      max-lg:flex max-lg:flex-col"
    >
      <div className="col-span-3 max-lg:hidden">
        <span className="text-[28px] text-white/80 font-instrument leading-none">
          +
        </span>
      </div>

      {/* Relógio 1: Escritório Principal */}
      <div className="col-start-4 col-span-4 flex flex-col gap-6">
        <AnalogClock timeZone="America/Sao_Paulo" />

        <div className="mt-5 flex flex-col">
          <RevealText
            text="(Rio de Janeiro)"
            className=" text-[18px] text-white font-pp leading-none uppercase"
          />
          <p className="mt-2 text-[20px] text-white/75 font-instrument font-normal leading-[100%] max-w-125">
            Escritório Principal, Rio de Janeiro, Brasil
          </p>
        </div>
      </div>

      {/* Relógio 2: Horário Local */}
      <div className="col-start-8 col-span-4 flex flex-col gap-5">
        <AnalogClock />

        <div className="mt-5 flex flex-col">
          <RevealText
            text="(Horário Local)"
            className="text-[18px] text-white font-pp leading-none uppercase"
          />
          <p className="mt-2 text-[20px] text-white/75 font-instrument font-normal leading-[100%] max-w-125">
            Seu horário, para estarmos sempre em sincronia
          </p>
        </div>
      </div>

      {/* Lista de Escritórios (alinhada logo abaixo no mesmo grid) */}
      <div className="col-start-4 col-span-4 flex flex-col gap-2 pt-2">
        <RevealText
          text="(Escritórios)"
          className="text-[18px] text-white font-pp leading-none uppercase"
        />
        <div className="flex flex-col gap-1 max-lg:grid max-lg:grid-cols-2">
          {offices.map((office, i) => (
            <RevealText
              key={office}
              text={office}
              className="text-[20px] text-white/75 font-instrument font-normal leading-[100%] max-w-125"
              delay={0.02 * i}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
