"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Chair } from "./chair";

gsap.registerPlugin(CustomEase);

if (typeof window !== "undefined") {
  CustomEase.create("hop", "0.76, 0, 0.24, 1");
}

export function PreLoader({ active = true, onExpand }) {
  const scopeRef = useRef(null);
  const bgRef = useRef(null);
  const textRef = useRef(null);
  const iconWrapperRef = useRef(null);
  const iconInnerRef = useRef(null);
  const timelineRef = useRef(null);

  const onExpandRef = useRef(onExpand);
  onExpandRef.current = onExpand;

  useEffect(() => {
    if (!active) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.body.style.cursor = "wait";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const texts = textRef.current?.querySelectorAll("p");

    // --- ESTADOS INICIAIS FORÇADOS IMEDIATAMENTE ---
    gsap.set(bgRef.current, { y: "0%" });
    gsap.set(textRef.current, { y: 30, opacity: 0 });

    gsap.set(iconInnerRef.current, { rotate: 0, y: "0%", x: 0, scale: 0 });
    if (texts && texts[0]) {
      gsap.set(texts[0], { opacity: 0 });
    }

    const tl = gsap.timeline({
      defaults: { ease: "hop", duration: 0.65 },
      onComplete: async () => {
        if (onExpandRef.current) {
          await Promise.resolve(onExpandRef.current());
        }

        document.body.style.cursor = "auto";
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";

        gsap.to(iconWrapperRef.current, {
          top: "20px",
          y: "0%",
          scale: 0,
          duration: 1,
          ease: "hop",
        });
      },
    });

    // --- Sequência da Animação ---

    // Passo 1: Entra o ícone e o primeiro texto
    tl.to(iconInnerRef.current, { opacity: 1, scale: 1 }, 0)
      .to(textRef.current, { y: 0, opacity: 1 }, 0)
      .to(texts[0], { opacity: 1 }, 0);

    // Passo 2: Vai para "BRANDING & IDENTITY"
    tl.to(iconInnerRef.current, { rotate: 45 }, "+=0.25").to(
      textRef.current,
      { y: -30 },
      "<",
    );

    // Passo 3: Vai para "DIGITAL DESIGN"
    tl.to(iconInnerRef.current, { rotate: 90 }, "+=0.25").to(
      textRef.current,
      { y: -60 },
      "<",
    );

    // Passo 4: Saída da Cortina
    tl.to(iconInnerRef.current, { y: "-100svh" }, "+=0.4")
      .to(textRef.current, { y: -90, opacity: 0 }, "<")
      .to(bgRef.current, { y: "-100%", duration: 1 }, "<+=0.1");

    timelineRef.current = tl;

    return () => {
      tl.kill();
      window.dispatchEvent(new Event("preloader-done"));
      document.body.style.cursor = "auto";
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={scopeRef}
      className="pointer-events-none fixed inset-0 z-10000 h-svh w-full select-none"
    >
      {/* Cortina Fundo Azul */}
      <div
        ref={bgRef}
        className="loader-bg pointer-events-auto absolute inset-0 bg-black will-change-transform"
      />

      {/* Caixa de Texto Centralizada na base */}
      <div className="absolute inset-x-0 bottom-16 flex items-center justify-center">
        <div className="h-7.5 overflow-hidden">
          <div
            ref={textRef}
            className="flex flex-col items-center will-change-transform"
          >
            <p
              className="vexa flex h-7.5 items-center justify-center text-[18px] font-pp uppercase text-white"
              style={{ opacity: 0 }}
            >
              CYRLA — ESTÚDIO®
            </p>
            <p className="flex h-7.5 items-center justify-center text-[18px] font-pp uppercase text-white">
              BRANDING &amp; IDENTIDADE
            </p>
            <p className="flex h-7.5 items-center justify-center text-[18px] font-pp uppercase text-white">
              DESIGN DIGITAL
            </p>
          </div>
        </div>
      </div>

      {/* Ícone Centralizado */}
      <div
        ref={iconWrapperRef}
        className="fixed left-1/2 top-1/2 z-[999] -translate-x-1/2 -translate-y-1/2 overflow-hidden pointer-events-none will-change-transform"
      >
        <div
          ref={iconInnerRef}
          className="flex items-center justify-center text-[82px] text-p will-change-transform opacity-0 scale-0"
        >
          <Chair />
        </div>
      </div>
    </div>
  );
}
