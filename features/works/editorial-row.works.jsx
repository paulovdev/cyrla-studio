"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { playSound } from "@/lib/sound";
import Image from "next/image";

export function WorksEditorialRow({ row, onSelect, onHoverStart, onHoverEnd }) {
  const { type, items } = row;
  const isInteractivePair = items.length === 2;
  const initialPercent =
    type === "pair-even" ? 50 : type === "pair-right" ? 100 : 0;

  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const rafId = useRef(null);
  const xPercent = useRef(initialPercent);
  const currentXPercent = useRef(initialPercent);
  const speed = 0.14;

  const animate = () => {
    const delta = xPercent.current - currentXPercent.current;
    currentXPercent.current += delta * speed;

    const firstWidth = 66.66 - currentXPercent.current * 0.3333;
    const secondWidth = 33.33 + currentXPercent.current * 0.3333;

    if (firstRef.current && secondRef.current) {
      firstRef.current.style.width = `${firstWidth}%`;
      secondRef.current.style.width = `${secondWidth}%`;
    }

    if (Math.abs(delta) < 0.05) {
      window.cancelAnimationFrame(rafId.current);
      rafId.current = null;
    } else {
      rafId.current = window.requestAnimationFrame(animate);
    }
  };

  useEffect(() => {
    return () => {
      if (rafId.current) window.cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!isInteractivePair || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const raw = ((e.clientX - rect.left) / rect.width) * 100;
    xPercent.current = Math.max(0, Math.min(100, raw));

    if (!rafId.current) {
      rafId.current = window.requestAnimationFrame(animate);
    }
  };

  const handleMouseLeave = () => {
    if (!isInteractivePair || window.innerWidth < 1024) return;
    xPercent.current = initialPercent;

    if (!rafId.current) {
      rafId.current = window.requestAnimationFrame(animate);
    }
  };

  const getInitialWidth = (idx) => {
    if (items.length === 1) return "100%";
    if (type === "pair-even") return "50%";
    if (type === "pair-right") return idx === 0 ? "33.33%" : "66.66%";
    return idx === 0 ? "66.66%" : "33.33%";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.33, 1, 0.68, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex w-full gap-x-2.5 gap-y-5 max-lg:grid max-lg:grid-cols-2 max-md:grid-cols-1"
    >
      {items.map((work, idx) => (
        <div
          key={work.id}
          ref={isInteractivePair ? (idx === 0 ? firstRef : secondRef) : null}
          style={{ width: getInitialWidth(idx) }}
          onMouseEnter={() => {
            playSound("hover");
            onHoverStart(work);
          }}
          onMouseLeave={onHoverEnd}
          onClick={() => {
            playSound("open");
            onHoverEnd();
            onSelect(work);
          }}
          className={`relative min-w-0 flex flex-col gap-2 group cursor-pointer max-lg:w-full! ${
            items.length === 1 ? "max-lg:col-span-2 max-md:col-span-1" : ""
          }`}
        >
          {/* Altura fixa: expande na horizontal sem empurrar as linhas de baixo */}
          <div className="mb-2.5 w-full h-[60vh] rounded-[10px] overflow-hidden bg-surface backdrop-blur-md relative max-lg:h-125">
            <Image
              src={work.image}
              alt={work.title}
              draggable={false}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 1100px"
              placeholder="blur"
              className="absolute inset-0 size-full object-cover brightness-100
              transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:brightness-90"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[18px] text-white font-pp uppercase leading-none">
              ({work.title})
            </span>
            <span className="text-[18px] text-white/50 font-pp uppercase leading-none">
              {work.number}
            </span>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
