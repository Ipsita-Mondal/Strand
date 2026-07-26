"use client";

import ColorPlay from "@/components/Hero/ColorPlay";

export default function HeroScene() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-8 pt-24 sm:px-6 md:px-10 md:pb-10 md:pt-28"
    >
      <ColorPlay />
    </section>
  );
}
