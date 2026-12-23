"use client";

import Link from "next/link";
import { playSound } from "@/lib/sound";
import { FiLayers } from "react-icons/fi";

export function IndexAllWorksCta() {
  return (
    <div className="fixed bottom-5 right-5 z-40 max-lg:bottom-2.5 max-lg:right-2.5 max-lg:left-2.5">
      <Link
        href="/works"
        onMouseEnter={() => playSound("hover")}
        onClick={() => playSound("click")}
        className="h-12.5 px-5 bg-surface rounded-[10px] flex items-center justify-center gap-2.5 text-white 
        cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
      >
        <FiLayers size={18} />
        <span className="relative top-0.5 text-[16px] font-pp uppercase leading-none">
          Todos os Trabalhos
        </span>
      </Link>
    </div>
  );
}
