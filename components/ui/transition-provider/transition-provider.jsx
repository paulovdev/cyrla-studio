"use client";

import { useEffect, useRef } from "react";
import { TransitionRouter } from "next-transition-router";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

import { markPreloaderSeen, releasePreloaderVisit } from "@/lib/preloader";
import { Chair } from "../chair";

gsap.registerPlugin(CustomEase);

if (typeof window !== "undefined") {
  CustomEase.create("hop", "0.76, 0, 0.24, 1");
}

const PAGE_LABELS = {
  "/": "Início",
  "/works": "Trabalhos",
  "/studio": "estúdio",
  "/contact": "contato",
};

export default function TransitionProvider({ children }) {
  const overlayBgRef = useRef(null);
  const contentRef = useRef(null);
  const iconRef = useRef(null);
  const timelineRef = useRef(null);
  const lenisRef = useRef(null);

  const lenis = useLenis();
  const pathname = usePathname();

  lenisRef.current = lenis;

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  const preventScroll = (e) => {
    e.preventDefault();
  };

  const lockScrollEvents = () => {
    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
  };

  const unlockScrollEvents = () => {
    window.removeEventListener("wheel", preventScroll);
    window.removeEventListener("touchmove", preventScroll);
  };

  const routeName = PAGE_LABELS[pathname] ?? "Home";

  return (
    <TransitionRouter
      auto
      leave={(next, _from, to) => {
        markPreloaderSeen();
        releasePreloaderVisit();

        const overlayBg = overlayBgRef.current;
        const content = contentRef.current;
        const icon = iconRef.current;

        if (!overlayBg || !content || !icon) {
          next();
          return;
        }

        timelineRef.current?.kill();

        // Congela o Lenis e bloqueia o mouse
        if (lenisRef.current) {
          lenisRef.current.stop();
        }
        lockScrollEvents();

        document.body.style.cursor = "wait";
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        const pElement = content.querySelector("p");
        if (pElement) pElement.textContent = PAGE_LABELS[to] ?? "Home";
        const isApproach = to === "/approach";

        gsap.set(overlayBg, {
          y: "100%",
          backgroundColor: isApproach ? "#25282d" : "#101010",
        });
        gsap.set(content, { y: 30, opacity: 0 });
        gsap.set(icon, { y: "0%", rotate: 0, scale: 0, opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "hop" },
          onComplete: () => {
            window.dispatchEvent(new Event("transition-cover"));
            next();
          },
        });

        tl.to(overlayBg, { y: "0%", duration: 1 })
          .to(icon, { scale: 1, opacity: 1, rotate: 90, duration: 1 }, "<")
          .to(content, { y: 0, opacity: 1, duration: 0.65 }, "-=0.4");

        timelineRef.current = tl;
      }}
      enter={(next) => {
        const overlayBg = overlayBgRef.current;
        const content = contentRef.current;
        const icon = iconRef.current;

        // Mantém travado enquanto a página nova carrega por baixo da cortina
        if (lenisRef.current) {
          lenisRef.current.stop();
        }
        window.scrollTo(0, 0);

        const finish = () => {
          window.scrollTo(0, 0);

          document.body.style.cursor = "auto";
          document.body.style.overflow = "";
          document.documentElement.style.overflow = "";

          // Só reativa o Lenis e destrava o mouse quando a cortina sumir inteira
          if (lenisRef.current) {
            lenisRef.current.start();
          }
          unlockScrollEvents();

          next();
        };

        if (!overlayBg || !content || !icon) {
          finish();
          return;
        }

        const playOut = () => {
          // Garante que o Lenis continue parado durante a subida da cortina
          if (lenisRef.current) {
            lenisRef.current.stop();
          }

          const tl = gsap.timeline({
            defaults: { ease: "hop" },
            onComplete: finish,
          });

          tl.to(icon, { y: "-100svh", rotate: 180, duration: 1 }, 0)
            .to(content, { y: -60, opacity: 0, duration: 0.65 }, 0)
            .to(overlayBg, { y: "-100%", duration: 1 }, 0.1);

          timelineRef.current = tl;
        };

        const cover = timelineRef.current;
        if (cover?.isActive()) cover.eventCallback("onComplete", playOut);
        else playOut();

        return () => {
          timelineRef.current?.kill();
          unlockScrollEvents();
        };
      }}
    >
      <div className="relative w-full">
        {/* Camada das Cortinas de Transição */}
        <div className="pointer-events-none fixed inset-0 z-990 h-svh w-full select-none overflow-hidden">
          <div
            ref={overlayBgRef}
            className="pointer-events-auto absolute inset-0 bg-[#101010] will-change-transform translate-y-full"
          />

          {/* Label da página embaixo */}
          <div className="absolute inset-x-0 bottom-16 flex items-center justify-center z-995">
            <div className="h-7.5 overflow-hidden">
              <div
                ref={contentRef}
                className="flex flex-col items-center will-change-transform opacity-0 translate-y-[30px]"
              >
                <p className="flex h-7.5 items-center justify-center text-[18px] font-pp uppercase text-white">
                  {routeName}
                </p>
              </div>
            </div>
          </div>

          {/* Ícone central */}
          <div className="fixed left-1/2 top-1/2 z-999 -translate-x-1/2 -translate-y-1/2 overflow-hidden pointer-events-none will-change-transform">
            <div
              ref={iconRef}
              className="flex items-center justify-center text-[82px] text-white font-instrument leading-none will-change-transform opacity-0 scale-0"
            >
              <Chair />
            </div>
          </div>
        </div>

        {children}
      </div>
    </TransitionRouter>
  );
}
