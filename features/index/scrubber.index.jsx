"use client";

import { useEffect, useRef } from "react";

const TOTAL_TICKS = 48;

export function IndexScrubber({ rotationRef }) {
  const ticksRef = useRef([]);
  const prevRotRef = useRef(null);
  const speedRef = useRef(0);
  const heightsRef = useRef(Array(TOTAL_TICKS).fill(0.22));
  const timeRef = useRef(0);

  useEffect(() => {
    if (!rotationRef) return;
    let rafId;

    const animate = () => {
      timeRef.current += 0.045;
      const currentRot = rotationRef.current ?? 0;

      // Calcula a velocidade instantânea com suavização (lerp)
      if (prevRotRef.current === null) prevRotRef.current = currentRot;
      const delta = currentRot - prevRotRef.current;
      prevRotRef.current = currentRot;

      const rawSpeed = Math.min(Math.abs(delta) * 0.45, 1.4);
      speedRef.current += (rawSpeed - speedRef.current) * 0.12;

      // Normaliza a rotação para 0 → 360
      const rawDeg = -currentRot;
      const normDeg = ((rawDeg % 360) + 360) % 360;
      const progress = normDeg / 360;
      const activeTickPos = progress * TOTAL_TICKS;

      const t = timeRef.current;
      const speed = speedRef.current;

      for (let i = 0; i < TOTAL_TICKS; i++) {
        const el = ticksRef.current[i];
        if (!el) continue;

        // Distância circular
        let dist = Math.abs(i - activeTickPos);
        dist = Math.min(dist, TOTAL_TICKS - dist);

        // Onda principal mais larga e elástica quando gira rápido
        const spread = 10 + speed * 14;
        const primaryWave = Math.exp(-(dist * dist) / spread);

        // Eco / harmônico secundário para dar movimento de áudio
        const harmonic =
          (Math.sin(t * 1.4 + i * 0.42) * 0.5 + 0.5) * (0.08 + speed * 0.28);

        // Micro-pulso contínuo (impede de parecer morto quando parado)
        const idlePulse =
          Math.sin(t * 0.8 - dist * 0.55) * 0.06 +
          Math.cos(t * 1.9 + i * 0.7) * 0.03;

        // Altura alvo combinada
        const target = Math.min(
          1.15,
          Math.max(
            0.16,
            0.18 + primaryWave * (0.62 + speed * 0.32) + harmonic + idlePulse,
          ),
        );

        // Suavização individual (cria rastro fluido na onda)
        const prevH = heightsRef.current[i];
        const lerpFactor = target > prevH ? 0.28 : 0.1; // sobe rápido, desce macio
        const smoothH = prevH + (target - prevH) * lerpFactor;
        heightsRef.current[i] = smoothH;

        const opacity = Math.min(
          1,
          0.18 + primaryWave * 0.72 + speed * 0.15 + smoothH * 0.18,
        );
        const scaleX = 1 + primaryWave * 0.45;

        el.style.transform = `scaleY(${smoothH}) scaleX(${scaleX})`;
        el.style.opacity = String(opacity);
        el.style.boxShadow =
          primaryWave > 0.45
            ? `0 0 ${6 + primaryWave * 8}px rgba(255, 255, 255, ${primaryWave * 0.55})`
            : "none";
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [rotationRef]);

  return (
    <div
      className="pointer-events-none fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-[4px] h-10 
    max-lg:bottom-25"
    >
      {Array.from({ length: TOTAL_TICKS }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            ticksRef.current[i] = el;
          }}
          className="w-[1.5px] h-8 shrink-0 rounded-full bg-white origin-center will-change-[transform,opacity]"
          style={{ transform: "scaleY(0.22)", opacity: 0.2 }}
        />
      ))}
    </div>
  );
}
