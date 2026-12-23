"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { Nav } from "@/components/layout/nav";
import { StudioHero } from "@/features/studio/hero.studio";
import { StudioPhilosophy } from "@/features/studio/philosophy.studio";
import { StudioChairOverlay } from "@/features/studio/chair-overlay.studio";
import { StudioShowreel } from "@/features/studio/showreel.studio";
import { StudioServices } from "@/features/studio/services.studio";
import { StudioProcess } from "@/features/studio/process.studio";
import { StudioAwards } from "@/features/studio/awards.studio";
import { StudioClients } from "@/features/studio/clients.studio";
import { StudioNumbers } from "@/features/studio/numbers.studio";
import { StudioTeam } from "@/features/studio/team.studio";
import { StudioCTA } from "@/features/studio/cta.studio";

export default function Studio() {
  const [showChair, setShowChair] = useState(false);

  const chairRef = useRef(null);
  const mainRef = useRef(null);
  const chairAreaRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!chairAreaRef.current) return;
      const rect = chairAreaRef.current.getBoundingClientRect();
      setShowChair(rect.top < window.innerHeight * 0.7);
    };

    const raf = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    let rafId;
    let currentRot = 0;

    const updateRepel = () => {
      rafId = requestAnimationFrame(updateRepel);

      if (!chairRef.current || !mainRef.current) return;

      const targetRot = window.scrollY * 0.25;
      currentRot += (targetRot - currentRot) * 0.08;

      chairRef.current.style.transform = `perspective(1000px) rotateY(${currentRot}deg)`;

      const chairRect = chairRef.current.getBoundingClientRect();
      const chairCenterY = chairRect.top + chairRect.height / 2;

      const elements = mainRef.current.querySelectorAll("[data-repel]");
      const radius = 240;

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenterY = rect.top + rect.height / 2;

        const dy = elCenterY - chairCenterY;
        const absDy = Math.abs(dy);

        if (absDy < radius) {
          const t = 1 - absDy / radius;
          const eased = Math.sin((t * Math.PI) / 2);

          const maxPush = Number(el.getAttribute("data-push")) || 110;
          const dirAttr = el.getAttribute("data-dir");
          const dir = dirAttr === "left" ? -1 : 1;

          const pushX = eased * maxPush * dir;
          el.style.transform = `translate3d(${pushX}px, 0, 0)`;
        } else {
          el.style.transform = "translate3d(0, 0, 0)";
        }
      });
    };

    rafId = requestAnimationFrame(updateRepel);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      <style>{`
        @keyframes spin3d {
          0% {
            transform: perspective(900px) rotateY(0deg);
          }
          100% {
            transform: perspective(900px) rotateY(360deg);
          }
        }
        .animate-spin-3d {
          animation: spin3d 5s linear infinite;
          transform-style: preserve-3d;
        }
        [data-repel] {
          will-change: transform;
          transition: transform 0.14s cubic-bezier(0.33,1,0.68,1);
        }
      `}</style>

      <Nav />

      <main ref={mainRef} className="relative overflow-x-clip">
        <div className="fixed inset-0 w-screen h-screen -z-10">
          <Image
            width={4420}
            height={4080}
            src="/images/gradient-bg.png"
            alt="Gradient background"
            className="absolute object-cover size-full scale-125 brightness-60"
          />
        </div>

        <section className="p-5 pt-40 pb-40 relative min-h-screen w-full flex flex-col gap-15 max-lg:px-2.5">
          <StudioHero />
          <StudioPhilosophy />

          <div ref={chairAreaRef} className="relative flex flex-col gap-15">
            <StudioChairOverlay showChair={showChair} chairRef={chairRef} />
            <StudioShowreel />
            <StudioServices />
            <StudioProcess />
            <StudioAwards />
            <StudioClients />
            <div className="mb-75"></div>
          </div>
          <StudioNumbers />
          <StudioTeam />
          <StudioCTA />
        </section>
      </main>
    </>
  );
}
