"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMousePosition } from "@/hooks/use-mouse-position";

export function ProcessCursorPill({ activeStep, isVisible, hoverTick }) {
  const { x: cursorX, y: cursorY } = useMousePosition();

  return (
    <motion.div
      style={{ x: cursorX, y: cursorY }}
      className="fixed top-0 left-0 z-50 pointer-events-none max-lg:hidden"
    >
      <AnimatePresence>
        {isVisible && activeStep && (
          <motion.div
            key="process-cursor-pill"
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
            {/* Bump disparado pelo hoverTick */}
            <motion.div
              key={hoverTick}
              initial={{ scale: 0.92 }}
              animate={{ scale: [0.92, 1.04, 1] }}
              transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
              className="max-w-100 min-h-30 px-5 py-5 bg-surface backdrop-blur-md rounded-[10px] overflow-hidden"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={activeStep.title}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{
                    duration: 0.25,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="flex flex-col gap-1.5"
                >
                  <span className="text-[18px] text-white font-pp uppercase leading-none">
                    ({activeStep.title})
                  </span>
                  <p className="text-[20px] text-white/75 font-instrument font-normal tracking-[-4%] leading-[105%]">
                    {activeStep.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
