"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { playSound } from "@/lib/sound";
import { Chair3D } from "@/components/ui/chair";
import Image from "next/image";

export function IndexStage({
  works,
  showAnim,
  selectedCard,
  rotationRef: externalRotationRef,
  onSelect,
  onHoverStart,
  onHoverEnd,
}) {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);

  const isDragging = useRef(false);
  const dragDistance = useRef(0);
  const lastX = useRef(0);
  const velocity = useRef(0);
  const internalRotationRef = useRef(0);
  const rotationRef = externalRotationRef ?? internalRotationRef;
  const targetTilt = useRef(-8);
  const tiltRef = useRef(-8);
  const isHoveredRef = useRef(false);
  const selectedCardRef = useRef(null);
  const timeRef = useRef(0);

  const [isCompact, setIsCompact] = useState(false);

  const total = works.length;
  const angleStep = total > 0 ? 360 / total : 0;

  // Raio menor abaixo de 992px para os cards ficarem mais juntinhos
  const radius = isCompact
    ? Math.max(220, total * 42)
    : Math.max(380, total * 68);

  useEffect(() => {
    const checkWidth = () => {
      setIsCompact(window.innerWidth <= 992);
    };
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    selectedCardRef.current = selectedCard;
  }, [selectedCard]);

  // Listeners globais para drag + tilt vertical
  useEffect(() => {
    const handleMove = (e) => {
      const normalizedY = e.clientY / window.innerHeight - 0.5;
      targetTilt.current = -normalizedY * 22;

      if (!isDragging.current) return;
      const delta = e.clientX - lastX.current;
      lastX.current = e.clientX;
      dragDistance.current += Math.abs(delta);

      velocity.current = delta * 0.35;
      rotationRef.current += velocity.current;
    };

    const handleUp = () => {
      isDragging.current = false;
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [rotationRef]);

  // Loop 60fps direto no DOM
  useEffect(() => {
    if (!total) return;
    let rafId;

    const animate = () => {
      timeRef.current += 0.02;

      const floatY = Math.sin(timeRef.current) * 10;
      tiltRef.current += (targetTilt.current - tiltRef.current) * 0.06;

      if (!isDragging.current && !selectedCardRef.current) {
        if (Math.abs(velocity.current) > 0.01) {
          rotationRef.current += velocity.current;
          velocity.current *= 0.94;
        } else if (!isHoveredRef.current) {
          rotationRef.current -= 0.16;
        }
      }

      if (stageRef.current) {
        stageRef.current.style.transform = `translateY(${floatY}px) rotateX(${tiltRef.current}deg) rotateY(${rotationRef.current}deg)`;
      }

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const angle = i * angleStep;
        const rad = ((angle + rotationRef.current) * Math.PI) / 180;
        const depth = Math.cos(rad);
        el.style.opacity = String(0.32 + ((depth + 1) / 2) * 0.68);
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [total, angleStep, rotationRef]);

  const handlePointerDown = (e) => {
    if (selectedCardRef.current) return;
    isDragging.current = true;
    dragDistance.current = 0;
    lastX.current = e.clientX;
    velocity.current = 0;
    onHoverEnd();
  };

  const handleWheel = (e) => {
    if (selectedCardRef.current) return;
    velocity.current += -(e.deltaY + e.deltaX) * 0.015;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onWheel={handleWheel}
      className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={
          showAnim ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }
        }
        transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
      >
        <div
          ref={stageRef}
          className="relative w-75 h-100 max-[992px]:w-50 max-[992px]:h-75 will-change-transform"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {/* Um único Chair centralizado dentro do palco 3D */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Chair3D />
          </div>

          {works.map((work, i) => {
            const angle = i * angleStep;
            const yOffset = (i % 2 === 0 ? -1 : 1) * (isCompact ? 24 : 40);
            return (
              <div
                key={work.id ?? i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                onMouseEnter={() => {
                  isHoveredRef.current = true;
                  onHoverStart(work);
                  playSound("hover");
                }}
                onMouseLeave={() => {
                  isHoveredRef.current = false;
                  onHoverEnd();
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragDistance.current < 8) {
                    playSound("open");
                    onSelect(work);
                    onHoverEnd();
                  }
                }}
                className="absolute inset-0 rounded-[10px] overflow-hidden bg-surface cursor-pointer group"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px) translateY(${yOffset}px)`,
                  backfaceVisibility: "visible",
                }}
              >
                <Image
                  src={work.image}
                  alt={work.title}
                  draggable={false}
                  fill
                  sizes="(max-width: 992px) 100vw, 1100px"
                  placeholder="blur"
                  className="size-full object-cover brightness-90 
                  transition-transform duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] 
                  group-hover:scale-105 group-hover:brightness-95"
                />
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
