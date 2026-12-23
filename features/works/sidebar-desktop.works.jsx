"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import { playSound } from "@/lib/sound";
import { RevealText } from "@/components/ui/reveal-text";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { filterGroups, sortOptions } from "@/data/filter-groups.data";

export function WorksSidebarDesktop({
  selectedFilter,
  onFilterChange,
  sortBy = "DEFAULT",
  onSortChange,
  totalCount,
}) {
  const { mouseX, mouseY } = useMousePosition();

  // --- ESTADO: FILTROS DE INDÚSTRIA ---
  const [activeValue, setActiveValue] = useState(selectedFilter);
  const [openGroupId, setOpenGroupId] = useState(() => {
    const match = filterGroups.find((g) =>
      g.children?.some((c) => c.value === selectedFilter),
    );
    return match ? match.id : null;
  });
  const [hoveredFilterEl, setHoveredFilterEl] = useState(null);
  const [filterPill, setFilterPill] = useState({
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });
  const filterItemRefs = useRef({});
  const filterListRef = useRef(null);

  // --- ESTADO: ORDENAR POR (Totalmente independente) ---
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [hoveredSortEl, setHoveredSortEl] = useState(null);
  const [sortPill, setSortPill] = useState({
    top: 0,
    left: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });
  const sortItemRefs = useRef({});
  const sortListRef = useRef(null);

  // Magnetismo separado para cada pílula
  const fMagX = useMotionValue(0);
  const fMagY = useMotionValue(0);
  const smoothFMagX = useSpring(fMagX, {
    stiffness: 320,
    damping: 28,
    mass: 0.5,
  });
  const smoothFMagY = useSpring(fMagY, {
    stiffness: 320,
    damping: 28,
    mass: 0.5,
  });

  const sMagX = useMotionValue(0);
  const sMagY = useMotionValue(0);
  const smoothSMagX = useSpring(sMagX, {
    stiffness: 320,
    damping: 28,
    mass: 0.5,
  });
  const smoothSMagY = useSpring(sMagY, {
    stiffness: 320,
    damping: 28,
    mass: 0.5,
  });

  useEffect(() => {
    setActiveValue(selectedFilter);
    const match = filterGroups.find((g) =>
      g.children?.some((c) => c.value === selectedFilter),
    );
    setOpenGroupId(match ? match.id : null);
  }, [selectedFilter]);

  const movePill = (setter, el) => {
    if (!el) return;
    setter({
      top: el.offsetTop,
      left: el.offsetLeft,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1,
    });
  };

  // Atualiza pílula de Filtros
  useEffect(() => {
    const updateFilterPill = () => {
      const targetEl = hoveredFilterEl || filterItemRefs.current[activeValue];
      if (targetEl) {
        movePill(setFilterPill, targetEl);
      } else {
        setFilterPill((prev) => ({ ...prev, opacity: 0 }));
      }
    };
    const raf = requestAnimationFrame(updateFilterPill);
    const observer = new ResizeObserver(updateFilterPill);
    if (filterListRef.current) observer.observe(filterListRef.current);
    window.addEventListener("resize", updateFilterPill);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", updateFilterPill);
    };
  }, [activeValue, openGroupId, hoveredFilterEl]);

  // Atualiza pílula de Ordenação
  useEffect(() => {
    const updateSortPill = () => {
      const targetEl =
        hoveredSortEl || (isSortOpen ? sortItemRefs.current[sortBy] : null);
      if (targetEl) {
        movePill(setSortPill, targetEl);
      } else {
        setSortPill((prev) => ({ ...prev, opacity: 0 }));
      }
    };
    const raf = requestAnimationFrame(updateSortPill);
    const observer = new ResizeObserver(updateSortPill);
    if (sortListRef.current) observer.observe(sortListRef.current);
    window.addEventListener("resize", updateSortPill);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", updateSortPill);
    };
  }, [sortBy, isSortOpen, hoveredSortEl]);

  // Magnetismo acompanhando o mouse
  useEffect(() => {
    const updateMagnet = () => {
      if (hoveredFilterEl) {
        const rect = hoveredFilterEl.getBoundingClientRect();
        fMagX.set((mouseX.get() - (rect.left + rect.width / 2)) * 0.08);
        fMagY.set((mouseY.get() - (rect.top + rect.height / 2)) * 0.15);
      } else {
        fMagX.set(0);
        fMagY.set(0);
      }

      if (hoveredSortEl) {
        const rect = hoveredSortEl.getBoundingClientRect();
        sMagX.set((mouseX.get() - (rect.left + rect.width / 2)) * 0.08);
        sMagY.set((mouseY.get() - (rect.top + rect.height / 2)) * 0.15);
      } else {
        sMagX.set(0);
        sMagY.set(0);
      }
    };

    const unsubX = mouseX.on("change", updateMagnet);
    const unsubY = mouseY.on("change", updateMagnet);
    return () => {
      unsubX();
      unsubY();
    };
  }, [
    hoveredFilterEl,
    hoveredSortEl,
    mouseX,
    mouseY,
    fMagX,
    fMagY,
    sMagX,
    sMagY,
  ]);

  const handleGroupClick = (group) => {
    playSound("hover");
    if (openGroupId === group.id) {
      setOpenGroupId(null);
      setActiveValue("ALL");
      onFilterChange("ALL");
    } else {
      const firstValue = group.children[0].value;
      setOpenGroupId(group.id);
      setActiveValue(firstValue);
      onFilterChange(firstValue);
      setHoveredFilterEl(null);
    }
  };

  return (
    <div
      className="fixed left-5 max-w-115 w-full top-40 self-start z-20 h-fit pr-5 col-span-3 flex flex-col items-start
      max-ds:max-w-[290px] max-ds:max-h-[calc(100vh-11rem)] max-ds:overflow-y-auto max-ds:pr-3 max-ds:[scrollbar-width:none] max-ds:[&::-webkit-scrollbar]:hidden"
    >
      {/* Topo */}
      <div className="w-full flex items-center justify-between mb-5">
        <RevealText
          text="Filtrar por Indústria"
          animate="animate"
          className="relative text-[18px] text-white font-pp uppercase leading-none"
        />
        <span className="text-[18px] text-white/50 font-pp uppercase leading-none tabular-nums">
          ({String(totalCount).padStart(2, "0")})
        </span>
      </div>

      {/* LISTA 1: FILTROS DE INDÚSTRIA */}
      <div
        ref={filterListRef}
        onMouseLeave={() => {
          setHoveredFilterEl(null);
          fMagX.set(0);
          fMagY.set(0);
        }}
        className="relative w-full flex flex-col items-start"
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          style={{ translateX: smoothFMagX, translateY: smoothFMagY }}
          animate={{
            x: filterPill.left,
            y: filterPill.top,
            width: filterPill.width,
            height: filterPill.height,
            opacity: filterPill.opacity,
          }}
          transition={{
            x: { type: "spring", stiffness: 450, damping: 38 },
            y: { type: "spring", stiffness: 450, damping: 38 },
            width: { type: "spring", stiffness: 450, damping: 38 },
            height: { type: "spring", stiffness: 450, damping: 38 },
            opacity: { duration: 0.2 },
          }}
          className="absolute left-0 top-0 bg-surface backdrop-blur-md rounded-[10px] pointer-events-none z-0"
        />

        {filterGroups.map((group, i) => {
          if (!group.children) {
            const isActive = activeValue === group.value;
            return (
              <button
                type="button"
                key={group.id}
                ref={(el) => (filterItemRefs.current[group.value] = el)}
                onMouseEnter={(e) => {
                  playSound("hover");
                  setHoveredFilterEl(e.currentTarget);
                }}
                onClick={() => {
                  setOpenGroupId(null);
                  setActiveValue(group.value);
                  onFilterChange(group.value);
                }}
                className={`relative z-10 w-full min-h-12.5 flex items-center justify-start mb-1 px-5 py-2.5 rounded-[10px] cursor-pointer select-none transition-colors duration-300 text-left max-ds:px-4 ${
                  isActive ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                <RevealText
                  text={group.name}
                  animate="animate"
                  className="relative top-1 text-[18px] font-pp uppercase leading-tight"
                  delay={0.03 * i}
                />
              </button>
            );
          }

          const isOpen = openGroupId === group.id;
          const hasActiveChild = group.children.some(
            (child) => child.value === activeValue,
          );

          return (
            <div key={group.id} className="w-full">
              <button
                type="button"
                onClick={() => handleGroupClick(group)}
                onMouseEnter={(e) => {
                  playSound("hover");
                  setHoveredFilterEl(e.currentTarget);
                }}
                aria-expanded={isOpen}
                className={`relative z-10 w-full min-h-12.5 flex items-center justify-between mb-1 px-5 py-2.5 rounded-[10px] cursor-pointer select-none transition-colors duration-300 text-left max-ds:px-4 ${
                  hasActiveChild || isOpen
                    ? "text-white"
                    : "text-white/75 hover:text-white"
                }`}
              >
                <RevealText
                  text={group.name}
                  animate="animate"
                  className="relative top-1 text-[18px] font-pp uppercase leading-tight"
                  delay={0.03 * i}
                />
                <FiChevronDown
                  size={22}
                  className={`shrink-0 transition-transform duration-300 opacity-70 ${
                    isOpen ? "rotate-180 opacity-100" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden w-full"
                  >
                    <div className="flex flex-col items-start pl-4 pb-2 border-l border-white/10 ml-5">
                      {group.children.map((child) => {
                        const isActive = activeValue === child.value;
                        return (
                          <button
                            type="button"
                            key={child.value}
                            ref={(el) =>
                              (filterItemRefs.current[child.value] = el)
                            }
                            onMouseEnter={(e) => {
                              playSound("hover");
                              setHoveredFilterEl(e.currentTarget);
                            }}
                            onClick={() => {
                              setActiveValue(child.value);
                              onFilterChange(child.value);
                            }}
                            className={`relative z-10 w-full min-h-10 flex items-center justify-start mb-0.5 px-5 h-12.5 rounded-[10px] cursor-pointer select-none transition-colors duration-500 text-left ${
                              isActive
                                ? "text-white"
                                : "text-white/75 hover:text-white"
                            }`}
                          >
                            <span className="text-[18px] font-pp uppercase leading-tight tracking-wide">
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
      </div>

      {/* Separador */}
      <div className="w-full h-px bg-white/15 my-5" />

      {/* LISTA 2: ORDENAR POR (Layout e pílula próprios) */}
      <div
        ref={sortListRef}
        onMouseLeave={() => {
          setHoveredSortEl(null);
          sMagX.set(0);
          sMagY.set(0);
        }}
        className="relative w-full flex flex-col items-start"
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          style={{ translateX: smoothSMagX, translateY: smoothSMagY }}
          animate={{
            x: sortPill.left,
            y: sortPill.top,
            width: sortPill.width,
            height: sortPill.height,
            opacity: sortPill.opacity,
          }}
          transition={{
            x: { type: "spring", stiffness: 450, damping: 38 },
            y: { type: "spring", stiffness: 450, damping: 38 },
            width: { type: "spring", stiffness: 450, damping: 38 },
            height: { type: "spring", stiffness: 450, damping: 38 },
            opacity: { duration: 0.2 },
          }}
          className="absolute left-0 top-0 bg-surface backdrop-blur-md rounded-[10px] pointer-events-none z-0"
        />

        <button
          type="button"
          onClick={() => {
            playSound("hover");
            setIsSortOpen((prev) => !prev);
          }}
          onMouseEnter={(e) => {
            playSound("hover");
            setHoveredSortEl(e.currentTarget);
          }}
          aria-expanded={isSortOpen}
          className={`relative z-10 w-full min-h-12.5 flex items-center justify-between mb-1 px-5 py-2.5 rounded-[10px] cursor-pointer select-none transition-colors duration-300 text-left max-ds:px-4 ${
            isSortOpen || sortBy !== "DEFAULT"
              ? "text-white"
              : "text-white/75 hover:text-white"
          }`}
        >
          <RevealText
            text="Ordenar por"
            animate="animate"
            className="relative top-1 text-[18px] font-pp uppercase leading-tight"
          />
          <FiChevronDown
            size={22}
            className={`shrink-0 transition-transform duration-300 opacity-70 ${
              isSortOpen ? "rotate-180 opacity-100" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {isSortOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden w-full"
            >
              <div className="flex flex-col items-start pl-4 pb-2 border-l border-white/10 ml-5">
                {sortOptions.map((option) => {
                  const isActive = sortBy === option.value;
                  return (
                    <button
                      type="button"
                      key={option.value}
                      ref={(el) => (sortItemRefs.current[option.value] = el)}
                      onMouseEnter={(e) => {
                        playSound("hover");
                        setHoveredSortEl(e.currentTarget);
                      }}
                      onClick={() => {
                        playSound("click");
                        onSortChange?.(option.value);
                      }}
                      className={`relative z-10 w-full min-h-10 flex items-center justify-start mb-0.5 px-5 h-12.5 rounded-[10px] cursor-pointer select-none transition-colors duration-500 text-left ${
                        isActive
                          ? "text-white"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      <span className="text-[18px] font-pp uppercase leading-tight tracking-wide">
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
    </div>
  );
}
