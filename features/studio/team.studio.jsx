"use client";

import Image from "next/image";
import { playSound } from "@/lib/sound";
import { RevealText } from "@/components/ui/reveal-text";

import team1 from "@/public/images/team/team-1.jpeg";
import team2 from "@/public/images/team/team-2.jpeg";
import team3 from "@/public/images/team/team-3.jpeg";
import team4 from "@/public/images/team/team-4.jpeg";

const teamMembers = [
  {
    index: "01",
    name: "Lucas Andrade",
    role: "Fundador & Diretor Criativo",
    location: "Rio de Janeiro",
    focus: "Estratégia / Sistemas",
    image: team1,
  },
  {
    index: "02",
    name: "Elena Rostova",
    role: "Head de Design Systems",
    location: "Londres",
    focus: "Arquitetura de UI",
    image: team2,
  },
  {
    index: "03",
    name: "Kenji Takahashi",
    role: "Desenvolvedor Criativo Líder",
    location: "Tóquio",
    focus: "WebGL / Motion",
    image: team3,
  },
  {
    index: "04",
    name: "Sofia Moreau",
    role: "Diretora de Arte",
    location: "Paris",
    focus: "Marca / Editorial",
    image: team4,
  },
];

export function StudioTeam() {
  return (
    <div
      className="mb-20 w-full border-t border-white/15 pt-10 
      grid grid-cols-12 gap-y-5 gap-x-5 items-start 
      max-lg:flex max-lg:flex-col"
    >
      <div className="col-span-3 max-lg:col-span-12">
        <RevealText
          text="(EQUIPE)"
          className="text-[18px] text-white font-pp uppercase leading-none"
        />
      </div>

      {/* Grid editorial de cards compactos */}
      <div className="col-start-4 col-span-full w-full grid grid-cols-4 max-ds:grid-cols-2 max-sm:grid-cols-1 gap-2.5">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            onMouseEnter={() => playSound("hover")}
            className="relative overflow-hidden group w-full h-125 p-5 rounded-[10px] bg-surface/25 backdrop-blur-md
            flex flex-col justify-between"
          >
            {/* Imagem de fundo do card */}
            <Image
              src={member.image}
              alt={member.name}
              fill
              placeholder="blur"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Gradiente escuro para garantir leitura do texto */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Conteúdo por cima da imagem */}
            <div className="relative z-10 h-full flex items-start justify-end flex-col gap-1.5">
              <span className="text-[18px] text-white font-pp uppercase leading-none">
                {member.name}
              </span>
              <span className="text-[20px] text-white/75 font-instrument tracking-[-4%] leading-[90%]">
                {member.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
