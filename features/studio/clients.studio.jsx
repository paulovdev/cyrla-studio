"use client";

import { useEffect, useRef, useState } from "react";
import {
  SiApple,
  SiNike,
  SiAdidas,
  SiSpotify,
  SiLinear,
  SiVercel,
  SiFigma,
  SiStripe,
  SiAirbnb,
  SiNotion,
  SiFramer,
  SiTesla,
  SiSony,
  SiNetflix,
} from "react-icons/si";
import { motion } from "framer-motion";
import { RevealText } from "@/components/ui/reveal-text";

const clients = [
  { name: "Apple", Icon: SiApple },
  { name: "Nike", Icon: SiNike },
  { name: "Adidas", Icon: SiAdidas },
  { name: "Spotify", Icon: SiSpotify },
  { name: "Linear", Icon: SiLinear },
  { name: "Vercel", Icon: SiVercel },
  { name: "Figma", Icon: SiFigma },
  { name: "Stripe", Icon: SiStripe },
  { name: "Airbnb", Icon: SiAirbnb },
  { name: "Notion", Icon: SiNotion },
  { name: "Framer", Icon: SiFramer },
  { name: "Tesla", Icon: SiTesla },
  { name: "Sony", Icon: SiSony },
  { name: "Netflix", Icon: SiNetflix },
];

export function StudioClients() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);
  const lastIndexRef = useRef(0);

  const ActiveIcon = clients[activeIndex].Icon;

  useEffect(() => {
    const handleScroll = () => {
      const centerY = window.innerHeight / 2;
      let closestIdx = 0;
      let minDistance = Infinity;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenterY = rect.top + rect.height / 2;
        const distance = Math.abs(elCenterY - centerY);

        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      if (closestIdx !== lastIndexRef.current) {
        lastIndexRef.current = closestIdx;
        setActiveIndex(closestIdx);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="w-full border-t border-white/15 pt-10 
      grid grid-cols-12 gap-y-5 gap-x-5 items-start 
      max-lg:flex max-lg:flex-col"
    >
      <div className="col-span-3 max-lg:col-span-12">
        <RevealText
          text="(NOSSOS CLIENTES)"
          className="text-[18px] text-white font-pp uppercase leading-none"
        />
      </div>

      <div className="col-start-4 col-span-4 flex flex-col gap-2 sticky top-1/2 max-lg:hidden">
        <div className="flex items-start justify-start text-white pt-4">
          <div className="animate-spin-3d">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.76, 0, 0.24, 1] }}
            >
              <ActiveIcon size={125} />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="col-start-8 col-span-4 flex flex-col gap-1.5 max-lg:w-full">
        <div className="w-full max-w-100 flex flex-col gap-2 max-lg:grid max-lg:grid-cols-2">
          {clients.map((client, i) => {
            const isActive = activeIndex === i;
            return (
              <div
                key={client.name}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-repel
                data-dir="right"
                data-push="125"
                className="relative select-none w-fit h-8 px-5 rounded-[10px] flex items-center justify-center"
              >
                {isActive && (
                  <motion.div
                    layoutId="active-client-pill"
                    aria-hidden="true"
                    transition={{
                      type: "spring",
                      stiffness: 450,
                      damping: 38,
                    }}
                    className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12.5 bg-surface backdrop-blur-md rounded-[10px] pointer-events-none z-0"
                  />
                )}

                <RevealText
                  text={client.name}
                  className={`relative z-10 top-1 text-[18px] font-pp uppercase leading-none
                    transition-colors duration-300 ${
                      isActive ? "text-white" : "text-white/75"
                    }`}
                  delay={0.02 * i}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
