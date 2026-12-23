"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMousePosition } from "@/hooks/use-mouse-position";

export function WorksCursorPill({ isVisible, mediaTick }) {
  const { x: cursorX, y: cursorY } = useMousePosition();

  return (
    <motion.div
      style={{ x: cursorX, y: cursorY }}
      className="fixed top-0 left-0 z-50 pointer-events-none max-lg:hidden"
    >
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="cursor-pill"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{
              scale: {
                type: "spring",
                stiffness: 520,
                damping: 22,
                mass: 0.6,
              },
              opacity: { duration: 0.18, ease: "easeOut" },
            }}
            className="translate-x-4 translate-y-4"
          >
            <motion.div
              key={mediaTick}
              initial={{ scale: 0.92 }}
              animate={{ scale: [0.92, 1.06, 1] }}
              transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
              className="h-12.5 px-5 bg-surface backdrop-blur-md rounded-[10px] 
              flex items-center whitespace-nowrap overflow-hidden"
            >
              <span className="text-[18px] text-white font-pp uppercase leading-none">
                (Ver Trabalho)
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
