"use client";

import "lenis/dist/lenis.css";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

import { shouldShowPreloader } from "@/lib/preloader";
import TransitionProvider from "@/components/ui/transition-provider/transition-provider";

const MOBILE_BREAKPOINT = 1000;

const LENIS_SHARED = {
  orientation: "vertical",
  infinite: false,
  smoothWheel: true,
  wheelMultiplier: 1,
  syncTouch: true,
  autoRaf: true,
  duration: 1.2, // suavização bem perceptível (sem misturar com lerp)
};

const LENIS_MOBILE = {
  ...LENIS_SHARED,
  touchMultiplier: 1.5,
};

const LENIS_DESKTOP = {
  ...LENIS_SHARED,
  touchMultiplier: 2,
};

function LenisGate() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis) return;

    const unlock = () => lenis.start();

    if (pathname !== "/" || !shouldShowPreloader()) {
      lenis.start();
    } else {
      lenis.stop();
    }

    window.addEventListener("preloader-done", unlock);
    return () => window.removeEventListener("preloader-done", unlock);
  }, [lenis, pathname]);

  return null;
}

export default function ClientLayout({ children }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () =>
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const lenisOptions = isMobile ? LENIS_MOBILE : LENIS_DESKTOP;

  return (
    <ReactLenis root options={lenisOptions}>
      <LenisGate />
      <TransitionProvider>{children}</TransitionProvider>
    </ReactLenis>
  );
}
