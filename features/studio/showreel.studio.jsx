"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { playSound } from "@/lib/sound";

export function StudioShowreel({ containerRef }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    container: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => playSound("hover")}
      onClick={() => playSound("open")}
      className="w-full h-screen rounded-[10px] overflow-hidden relative group cursor-pointer max-lg:h-[60vh]"
    >
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -top-[18%] h-[136%] w-full will-change-transform"
      >
        <video
          src="/videos/video.mp4"
          playsInline
          muted
          autoPlay
          loop
          className="size-full object-cover brightness-75 transition-transform duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-105"
        />
      </motion.div>

      <div className="absolute inset-0 grid grid-cols-12 gap-x-5 items-center pointer-events-none max-lg:flex max-lg:justify-center">
        <div className="col-start-8 col-span-4 flex items-center justify-start gap-3">
          <div data-repel data-dir="left" data-push="125">
            <span className="text-[clamp(22px,3vw,36px)] text-white font-pp uppercase tracking-[2%] leading-none">
              Ver
            </span>
          </div>
          <div data-repel data-dir="right" data-push="60">
            <span className="text-[clamp(22px,3vw,36px)] text-white font-pp uppercase tracking-[2%] leading-none">
              Reel
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
