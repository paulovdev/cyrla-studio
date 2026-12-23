"use client";

import { useState, useCallback, useMemo } from "react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { playSound } from "@/lib/sound";
import { Nav } from "@/components/layout/nav";
import { WorkModal } from "@/components/modals/work.modal";
import { worksData } from "@/data/works.data";
import { WorksSidebar } from "@/features/works/sidebar.works";
import { WorksGrid } from "@/features/works/grid.works";
import { WorksCursorPill } from "@/features/works/cursor-pill.works";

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

export default function Works() {
  const lenis = useLenis();

  const [selectedFilter, setSelectedFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("DEFAULT");
  const [selectedCard, setSelectedCard] = useState(null);
  const [hoveredWork, setHoveredWork] = useState(null);
  const [mediaTick, setMediaTick] = useState(0);

  const bumpMedia = useCallback(() => {
    setMediaTick((t) => t + 1);
  }, []);

  const filteredWorks = useMemo(() => {
    const list =
      selectedFilter === "ALL"
        ? [...worksData]
        : worksData.filter((work) => work.category === selectedFilter);

    switch (sortBy) {
      case "YEAR_DESC":
        return list.sort((a, b) => Number(b.year) - Number(a.year));
      case "YEAR_ASC":
        return list.sort((a, b) => Number(a.year) - Number(b.year));
      case "ALPHA_ASC":
        return list.sort((a, b) => a.title.localeCompare(b.title));
      case "ALPHA_DESC":
        return list.sort((a, b) => b.title.localeCompare(a.title));
      default:
        return list.sort((a, b) => a.id - b.id);
    }
  }, [selectedFilter, sortBy]);

  const handleFilterChange = (value) => {
    playSound("click");
    setSelectedFilter(value);
    setHoveredWork(null);
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.65 });
    }
  };

  return (
    <div className="overflow-x-clip">
      {/* Background fixed */}
      <div className="fixed inset-0 w-screen h-screen -z-10 pointer-events-none">
        <Image
          width={4420}
          height={4080}
          src="/images/gradient-bg.png"
          alt="Gradient background"
          className="absolute object-cover size-full scale-125 brightness-60"
        />
      </div>

      {/* Nav e Sidebar fixed + deslizando no X */}
      <motion.div
        className="fixed inset-0 z-50 pointer-events-none will-change-transform"
        variants={pageShiftAnim}
        initial="closed"
        animate={selectedCard ? "open" : "closed"}
      >
        <div className="pointer-events-auto">
          <Nav />
        </div>

        {/* Desktop */}
        <div className="pointer-events-auto max-lg:hidden">
          <WorksSidebar
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalCount={filteredWorks.length}
          />
        </div>
      </motion.div>

      {/* Wrapper que puxa o conteúdo (Main) */}
      <motion.div
        className="relative w-full will-change-transform"
        variants={pageShiftAnim}
        initial="closed"
        animate={selectedCard ? "open" : "closed"}
      >
        <main className="relative w-full">
          <section
            className="p-5 pt-40 pb-20 relative min-h-screen w-full grid grid-cols-12 items-start
            max-lg:px-2.5 max-lg:gap-y-5"
          >
            {/* Mobile */}
            <div className="hidden max-lg:block col-span-full w-full">
              <WorksSidebar
                selectedFilter={selectedFilter}
                onFilterChange={handleFilterChange}
                totalCount={filteredWorks.length}
              />
            </div>

            <WorksGrid
              works={filteredWorks}
              isAll={selectedFilter === "ALL"}
              onSelect={setSelectedCard}
              onHoverStart={(work) => {
                setHoveredWork(work);
                bumpMedia();
              }}
              onHoverEnd={() => setHoveredWork(null)}
            />
          </section>
        </main>
      </motion.div>

      <WorksCursorPill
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
