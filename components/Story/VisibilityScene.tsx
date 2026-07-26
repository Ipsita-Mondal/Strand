"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  prefersReducedMotion,
  registerGsap,
} from "@/animations/gsap";
import { SIGNALS } from "@/lib/assets";
import StrandKeeper from "@/components/Hero/StrandKeeper";

const UNDERSTANDINGS = [
  { label: "Brand identity", color: "#6C8CFF" },
  { label: "Products", color: "#FFD85A" },
  { label: "Trust", color: "#9BC995" },
  { label: "Authority", color: "#C4A484" },
];

export default function VisibilityScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const items = gsap.utils.toArray<HTMLElement>("[data-understanding]");

      if (reduced) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(items, { opacity: 0, y: 30, scale: 0.9 });

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          end: "top 20%",
          scrub: 0.8,
        },
      }).to(items, {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.12,
        ease: "power2.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="visibility"
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-24 sm:px-6 md:px-10"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-bold text-ink md:text-5xl">
          From scattered to understood
        </h2>
        <p className="font-hand mt-3 text-lg text-ink/75 md:text-xl">
          Before: noise. After: a brand AI can recognize.
        </p>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-4xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div className="mx-auto w-[70%] max-w-[300px] md:w-full md:max-w-[340px]">
          <StrandKeeper pose="thinking" className="w-full" />
        </div>

        <div className="relative flex flex-col gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SIGNALS.dots}
            alt=""
            className="pointer-events-none absolute -right-4 -top-8 w-24 opacity-40 md:w-32"
            loading="lazy"
          />
          {UNDERSTANDINGS.map((item) => (
            <div
              key={item.label}
              data-understanding
              className="flex items-center gap-4"
            >
              <span
                className="inline-block h-4 w-4 rounded-full border border-ink"
                style={{ background: item.color }}
              />
              <span className="font-kalam text-2xl text-ink md:text-3xl">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
