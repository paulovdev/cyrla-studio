"use client";

import { motion } from "framer-motion";
import { Chair } from "@/components/ui/chair";

export function StudioChairOverlay({ showChair, chairRef }) {
  return (
    <div className="absolute inset-0 z-30 pointer-events-none grid grid-cols-12 gap-x-5 max-lg:hidden">
      <div className="col-start-8 col-span-4 flex items-start justify-start">
        <div className="sticky top-1/2 -translate-y-1/2 mix-blend-difference">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              showChair ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }
            }
            transition={{
              duration: 0.65,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <div ref={chairRef}>
              <Chair />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
