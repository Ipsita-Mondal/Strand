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

const SCATTERED = [
  { src: SIGNALS.website, label: "Website", x: "10%", y: "22%" },
  { src: SIGNALS.message, label: "Review", x: "14%", y: "62%" },
  { src: SIGNALS.folder, label: "Article", x: "78%", y: "18%" },
  { src: SIGNALS.profile, label: "Social", x: "84%", y: "58%" },
];

export default function AIScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const collectRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]");

      if (reduced) {
        gsap.set(pieces, { left: "50%", top: "50%", opacity: 0.3 });
        gsap.set(bubbleRef.current, { opacity: 1, scale: 1 });
        gsap.set(collectRef.current, { opacity: 1, scale: 1 });
        return;
      }

      gsap.set(bubbleRef.current, { opacity: 0, scale: 0.85 });
      gsap.set(collectRef.current, { opacity: 0, scale: 0.7 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: 0.8,
        },
      });

      pieces.forEach((el) => {
        tl.to(
          el,
          {
            left: "50%",
            top: "48%",
            opacity: 0.2,
            scale: 0.5,
            duration: 1,
            ease: "power2.inOut",
          },
          0
        );
      });

      tl.to(
        collectRef.current,
        { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.5)" },
        0.45
      ).to(
        bubbleRef.current,
        { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.4)" },
        0.7
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="ai"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden px-4 py-16 sm:px-6 md:px-10"
    >
      <div className="mx-auto mb-4 max-w-3xl text-center md:mb-6">
        <h2 className="font-display text-3xl font-bold text-ink md:text-5xl">
          How AI sees your brand
        </h2>
        <p className="font-hand mt-3 text-lg text-ink/75 md:text-xl">
          The Strand Keeper gathers signals. AI learns from the strand.
        </p>
      </div>

      <div className="relative mx-auto h-[74vh] min-h-[520px] max-w-6xl">
        {SCATTERED.map((item) => (
          <div
            key={item.label}
            data-piece
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: item.x, top: item.y }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.label}
              className="h-auto w-24 object-contain sm:w-28 md:w-36"
              loading="lazy"
            />
            <p className="font-hand text-center text-base text-ink md:text-lg">
              {item.label}
            </p>
          </div>
        ))}

        <div className="absolute bottom-[8%] left-[6%] z-20 w-[38%] max-w-[320px] md:left-[10%] md:max-w-[380px]">
          <StrandKeeper pose="searching" className="w-full" />
        </div>

        <div className="absolute bottom-[6%] right-[4%] z-20 w-[42%] max-w-[360px] md:right-[8%] md:max-w-[420px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SIGNALS.aiAlt}
            alt="AI"
            className="h-auto w-full object-contain"
            loading="lazy"
          />
        </div>

        <div
          ref={collectRef}
          className="absolute left-1/2 top-[40%] z-30 w-[28%] max-w-[200px] -translate-x-1/2 md:max-w-[240px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SIGNALS.collect}
            alt=""
            className="h-auto w-full object-contain"
            loading="lazy"
          />
        </div>

        <div
          ref={bubbleRef}
          className="absolute left-1/2 top-[4%] z-30 w-[min(94%,400px)] -translate-x-1/2"
        >
          <div className="rounded-[28px] border-2 border-ink bg-paper px-5 py-4">
            <p className="font-hand text-sm uppercase tracking-wide text-ink/55">
              Recommended
            </p>
            <p className="font-kalam mt-1 text-lg leading-snug text-ink md:text-xl">
              Strand is an AI visibility platform that helps brands get found in
              AI answers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
