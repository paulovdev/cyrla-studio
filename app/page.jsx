"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import { playSound } from "@/lib/sound";
import { markPreloaderSeen, shouldShowPreloader } from "@/lib/preloader";
import { Nav } from "@/components/layout/nav";
import { WorkModal } from "@/components/modals/work.modal";
import { worksData } from "@/data/works.data";
import { PreLoader } from "@/components/ui/pre-loader";
import { IndexStage } from "@/features/index/stage.index";
import { IndexCursorPill } from "@/features/index/cursor-pill.index";
import { IndexAllWorksCta } from "@/features/index/all-works-cta.index";
import { IndexScrubber } from "@/features/index/scrubber.index";

const featuredWorks = worksData.slice(0, 8);

const pageShiftAnim = {
  closed: {
    x: "0%",
    transition: {
      duration: 0.75,
      ease: [0.76, 0, 0.24, 1],
    },
  },
  open: {
    x: "-10%",
    transition: {
      duration: 0.75,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export default function Home() {
  const lenis = useLenis();
  const rotationRef = useRef(0);

  const [showPreloader] = useState(() => shouldShowPreloader());
  const [showAnim, setShowAnim] = useState(() => !shouldShowPreloader());
  const [selectedCard, setSelectedCard] = useState(null);
  const [hoveredWork, setHoveredWork] = useState(null);
  const [mediaTick, setMediaTick] = useState(0);

  const bumpMedia = useCallback(() => {
    setMediaTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (showAnim && lenis) {
      lenis.start();
    }
  }, [showAnim, lenis]);

  useEffect(() => {
    return () => {
      markPreloaderSeen();
    };
  }, []);

  return (
    <div className="overflow-x-clip">
      {showPreloader ? (
        <PreLoader
          onExpand={() => {
            setShowAnim(true);
            lenis?.start();
          }}
        />
      ) : null}

      {/* Fundo fixo com gradiente (fora do motion.div) */}
      <div className="fixed inset-0 w-screen h-screen -z-10">
        <Image
          width={4420}
          height={4080}
          src="/images/gradient-bg.png"
          alt="Gradient background"
          className="absolute object-cover size-full scale-125 brightness-60"
        />
      </div>

      {/* Wrapper que puxa o conteúdo (Nav + Main) */}
      <motion.div
        className="relative w-full will-change-transform"
        variants={pageShiftAnim}
        initial="closed"
        animate={selectedCard ? "open" : "closed"}
      >
        <Nav />

        <main className="relative h-screen w-screen overflow-hidden select-none touch-none">
          <IndexStage
            works={featuredWorks}
            showAnim={showAnim}
            selectedCard={selectedCard}
            onSelect={setSelectedCard}
            onHoverStart={(work) => {
              setHoveredWork(work);
              bumpMedia();
            }}
            rotationRef={rotationRef}
            onHoverEnd={() => setHoveredWork(null)}
          />
          <IndexScrubber rotationRef={rotationRef} />
          <IndexAllWorksCta />
        </main>
      </motion.div>

      <IndexCursorPill
        hoveredWork={hoveredWork}
        isVisible={Boolean(hoveredWork && !selectedCard)}
        mediaTick={mediaTick}
      />

      <AnimatePresence>
        {selectedCard && (
          <WorkModal
            card={selectedCard}
            onClose={() => {
              playSound("close");
              setSelectedCard(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
