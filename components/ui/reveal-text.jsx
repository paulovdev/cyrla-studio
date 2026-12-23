"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { ClipText } from "@/components/ui/clip-text";

export function RevealText({
  text,
  className,
  className2,
  indent = 0,
  delay,
  exit,
  once = true,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: once, amount: 0.2 });

  return (
    <div ref={ref} className={className2}>
      <ClipText
        text={text}
        animate={isInView ? "animate" : "initial"}
        exit={exit}
        className={className}
        indent={indent}
        delay={delay}
      />
    </div>
  );
}
