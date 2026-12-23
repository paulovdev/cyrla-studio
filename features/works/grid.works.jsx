"use client";

import { AnimatePresence, motion } from "framer-motion";
import { WorksEditorialRow } from "./editorial-row.works";

// Agrupa sempre em pares alternando: 66/33 -> 33/66 -> 50/50
function buildEditorialRows(items, isAll) {
  const pattern = isAll
    ? ["pair-left", "pair-right", "pair-even"]
    : ["pair-left", "pair-right"];

  const rows = [];
  for (let i = 0; i < items.length; i += 2) {
    const slice = items.slice(i, i + 2);
    rows.push({
      type:
        slice.length === 1
          ? "single-fallback"
          : pattern[(i / 2) % pattern.length],
      items: slice,
    });
  }
  return rows;
}

export function WorksGrid({
  works,
  isAll,
  onSelect,
  onHoverStart,
  onHoverEnd,
}) {
  const editorialRows = buildEditorialRows(works, isAll);

  return (
    <motion.div
      layout
      className="col-start-4 col-span-full flex flex-col gap-y-5
      w-full content-start max-lg:col-start-1 max-lg:col-span-full"
    >
      <AnimatePresence mode="popLayout">
        {editorialRows.length > 0 ? (
          editorialRows.map((row) => (
            <motion.div
              key={`${row.type}-${row.items.map((w) => w.id).join("-")}`}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{
                layout: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
                opacity: { duration: 0.35, ease: "easeOut" },
                scale: { duration: 0.35, ease: "easeOut" },
                y: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
              }}
              className="w-full"
            >
              <WorksEditorialRow
                row={row}
                onSelect={onSelect}
                onHoverStart={onHoverStart}
                onHoverEnd={onHoverEnd}
              />
            </motion.div>
          ))
        ) : (
          <motion.div
            key="empty-state"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-96 rounded-[10px] bg-surface backdrop-blur-md flex items-center justify-center"
          >
            <span className="text-[18px] text-white/75 font-pp uppercase leading-none">
              Nenhum trabalho encontrado
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
