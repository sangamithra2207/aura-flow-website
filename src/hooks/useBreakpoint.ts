"use client";

import { useState, useEffect } from "react";
import { BREAKPOINTS } from "../constants/breakpoints";

export function useBreakpoint() {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Set initial value
    setIsMobile(document.documentElement.clientWidth < BREAKPOINTS.MOBILE);

    const observer = new ResizeObserver(() => {
      const width = document.documentElement.clientWidth;
      setIsMobile(width < BREAKPOINTS.MOBILE);
    });

    observer.observe(document.documentElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { isMobile };
}
