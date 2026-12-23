"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiSliders, FiX } from "react-icons/fi";
import { playSound } from "@/lib/sound";
import { RevealText } from "@/components/ui/reveal-text";
import { filterGroups, sortOptions } from "@/data/filter-groups.data";

const menuAnim = {
  initial: { clipPath: "inset(0% 100% 0% 0%)" },
  animate: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.65,
      ease: [0.76, 0, 0.24, 1],
    },
  },
  exit: {
    clipPath: "inset(0% 100% 0% 0%)",
    transition: {
      duration: 0.65,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export function WorksSidebarMobile({
  selectedFilter,
  onFilterChange,
  sortBy = "DEFAULT",
  onSortChange,
  totalCount,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroupId, setOpenGroupId] = useState(null);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleSelect = (value) => {
    playSound("click");
    onFilterChange(value);
    setMenuOpen(false);
  };

  const handleSortSelect = (value) => {
    playSound("click");
    onSortChange?.(value);
    setMenuOpen(false);
  };

  const activeLabel =
    selectedFilter === "ALL"
      ? "Filtrar"
      : filterGroups
          .flatMap((g) => g.children || [g])
          .find((item) => item.value === selectedFilter)?.name || "Filtrar";

  return (
    <div className="w-full col-span-full flex items-center justify-between mb-4">
      <button
        type="button"
        onClick={() => {
          playSound("click");
          setMenuOpen(true);
        }}
        className="h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] flex items-center gap-3 text-white cursor-pointer
        transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
      >
        <FiSliders size={18} />
        <span className="relative top-0.5 text-[16px] font-pp uppercase leading-none">
          {activeLabel}
        </span>
      </button>

      <span className="text-[18px] text-white/50 font-pp uppercase leading-none tabular-nums">
        ({String(totalCount).padStart(2, "0")})
      </span>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                variants={menuAnim}
                initial="initial"
                animate="animate"
                exit="exit"
                className="fixed inset-0 h-dvh w-screen z-90 flex flex-col justify-between p-2.5 pt-5 pb-5 overflow-hidden"
              >
                {/* Background fixo */}
                <div
                  className="fixed -top-5 -left-5 w-[calc(100%+2.5rem)] h-screen overflow-hidden -z-10 pointer-events-none
                  max-lg:-top-2.5 max-lg:-left-2.5 max-lg:w-[calc(100%+1.25rem)]"
                >
                  <Image
                    width={4420}
                    height={4080}
                    src="/images/gradient-bg.png"
                    alt="Gradient background"
                    className="object-cover size-full scale-125 brightness-60"
                  />
                </div>

                {/* Topo com título e botão de fechar */}
                <div
                  className="relative z-10 px-2.5
                flex items-center justify-between border-b border-white/15 pb-5 mb-5 shrink-0"
                >
                  <span className="text-[18px] text-white font-pp uppercase leading-none">
                    Filtrar por Indústria
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setMenuOpen(false);
                    }}
                    aria-label="Fechar filtros"
                    className="h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] flex items-center justify-center gap-2.5 text-white 
                    cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-surface-hover"
                  >
                    <FiX size={20} />
                    <span className="relative top-0.5 text-[16px] font-pp uppercase leading-none">
                      Fechar
                    </span>
                  </button>
                </div>

                {/* Lista de filtros + Ordenar por */}
                <nav
                  className="relative z-10 flex flex-col gap-2 flex-1 min-h-0 overflow-y-auto pr-1 
                [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {filterGroups.map((group, i) => {
                    if (!group.children) {
                      const isActive = selectedFilter === group.value;
                      return (
                        <button
                          type="button"
                          key={group.id}
                          onClick={() => handleSelect(group.value)}
                          className={`w-full h-12.5 px-5 rounded-[10px] flex items-center justify-between shrink-0 cursor-pointer transition-all duration-300 ${
                            isActive
                              ? "bg-surface backdrop-blur-md text-white"
                              : "bg-transparent text-white/75 hover:text-white"
                          }`}
                        >
                          <RevealText
                            text={group.name}
                            className="relative top-1.5 text-[18px] font-pp uppercase leading-none"
                            delay={0.04 * i}
                          />
                        </button>
                      );
                    }

                    const isOpen = openGroupId === group.id;
                    const hasActiveChild = group.children.some(
                      (c) => c.value === selectedFilter,
                    );

                    return (
                      <div key={group.id} className="flex flex-col shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            playSound("hover");
                            setOpenGroupId(isOpen ? null : group.id);
                          }}
                          className={`w-full h-12.5 px-5 rounded-[10px] flex items-center justify-between cursor-pointer bg-transparent transition-colors duration-300 ${
                            hasActiveChild || isOpen
                              ? "text-white"
                              : "text-white/75 hover:text-white"
                          }`}
                        >
                          <RevealText
                            text={group.name}
                            className="relative top-1.5 text-[18px] font-pp uppercase leading-none"
                            delay={0.04 * i}
                          />
                          <FiChevronDown
                            size={18}
                            className={`transition-transform duration-300 ${
                              isOpen ? "rotate-180 opacity-100" : "opacity-70"
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.25,
                                ease: [0.33, 1, 0.68, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col gap-1 pl-4 pt-1 pb-2 ml-5 border-l border-white/15">
                                {group.children.map((child) => {
                                  const isActive =
                                    selectedFilter === child.value;
                                  return (
                                    <button
                                      type="button"
                                      key={child.value}
                                      onClick={() => handleSelect(child.value)}
                                      className={`w-full min-h-11 px-5 py-2 rounded-[10px] flex items-center justify-between text-left cursor-pointer transition-all duration-300 ${
                                        isActive
                                          ? "bg-surface backdrop-blur-md text-white"
                                          : "bg-transparent text-white/70 hover:text-white"
                                      }`}
                                    >
                                      <span className="text-[16px] font-pp uppercase leading-tight">
                                        {child.name}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {/* Separador */}
                  <div className="w-full h-px bg-white/15 my-2 shrink-0" />

                  {/* Acordeão: Ordenar por */}
                  <div className="flex flex-col shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        playSound("hover");
                        setIsSortOpen((prev) => !prev);
                      }}
                      className={`w-full h-12.5 px-5 rounded-[10px] flex items-center justify-between cursor-pointer bg-transparent transition-colors duration-300 ${
                        isSortOpen || sortBy !== "DEFAULT"
                          ? "text-white"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      <RevealText
                        text="Ordenar por"
                        className="relative top-1.5 text-[18px] font-pp uppercase leading-none"
                        delay={0.04 * filterGroups.length}
                      />
                      <FiChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          isSortOpen ? "rotate-180 opacity-100" : "opacity-70"
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isSortOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.33, 1, 0.68, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-1 pl-4 pt-1 pb-2 ml-5 border-l border-white/15">
                            {sortOptions.map((option) => {
                              const isActive = sortBy === option.value;
                              return (
                                <button
                                  type="button"
                                  key={option.value}
                                  onClick={() => handleSortSelect(option.value)}
                                  className={`w-full min-h-11 px-5 py-2 rounded-[10px] flex items-center justify-between text-left cursor-pointer transition-all duration-300 ${
                                    isActive
                                      ? "bg-surface backdrop-blur-md text-white"
                                      : "bg-transparent text-white/70 hover:text-white"
                                  }`}
                                >
                                  <span className="text-[16px] font-pp uppercase leading-tight">
                                    {option.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </nav>

                {/* Rodapé só com o contador */}
                <div className="relative z-10 border-t border-white/15 pt-5 mt-4 flex items-center justify-between shrink-0">
                  <span className="text-[18px] text-white/75 font-pp uppercase leading-none tabular-nums">
                    ({String(totalCount).padStart(2, "0")})
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
