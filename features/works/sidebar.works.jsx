"use client";

import { useState, useEffect } from "react";
import { WorksSidebarDesktop } from "./sidebar-desktop.works";
import { WorksSidebarMobile } from "./sidebar-mobile.work";

export function WorksSidebar(props) {
  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 991px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (isMobile === null) return null;

  return isMobile ? (
    <WorksSidebarMobile {...props} />
  ) : (
    <WorksSidebarDesktop {...props} />
  );
}
