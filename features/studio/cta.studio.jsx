"use client";
import { RevealText } from "@/components/ui/reveal-text";
import showreelCover from "@/public/images/showreel.jpg";
import Image from "next/image";
import Link from "next/link";

export function StudioCTA() {
  return (
    <div className="relative w-full h-screen rounded-[10px] overflow-hidden flex items-center justify-center">
      <Image
        src={showreelCover}
        alt="Espaço de trabalho do estúdio"
        fill
        sizes="(max-width: 1024px) 100vw, 1100px"
        placeholder="blur"
        className="absolute inset-0 size-full object-cover brightness-50"
      />
      <div className="relative z-10 flex flex-col items-center text-center gap-6 px-5">
        <RevealText
          text="Ideias que ficam → marcas que marcam"
          className="text-[clamp(32px,5.5vw,82px)] text-white font-pp uppercase leading-[100%] tracking-[-4%] "
          className2="max-w-200"
        />
        <Link
          href="/contact"
          className="px-5 h-12.5 rounded-[10px] backdrop-blur-md flex items-center justify-center
           bg-surface text-white font-pp uppercase text-[18px] 
           transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
        >
          Vamos trabalhar juntos
        </Link>
      </div>
    </div>
  );
}
