"use client";

import { useEffect } from "react";
import { registerGsap, ScrollTrigger } from "@/animations/gsap";

/**
 * Ensures ScrollTrigger refreshes after fonts/layout settle.
 * Wraps the page so pinned scenes measure correctly.
 */
export default function ScrollStrandProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    registerGsap();
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener("load", refresh);
    const id = window.setTimeout(refresh, 400);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(id);
    };
  }, []);

  return <>{children}</>;
}
