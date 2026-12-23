"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

const defaultSpring = { stiffness: 320, damping: 28, mass: 0.5 };

export function useMousePosition(springConfig = defaultSpring) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY]);

  return { x, y, mouseX, mouseY };
}
