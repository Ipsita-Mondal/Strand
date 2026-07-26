"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  prefersReducedMotion,
  prepareStroke,
  registerGsap,
} from "@/animations/gsap";
import { KEEPER, SIGNALS } from "@/lib/assets";

/** Cropped icons from Untitled design (1) — white-on-black artboards */
const HOW = {
  tag: "/assets/how/icon-2.svg",
  search: "/assets/how/icon-3.svg",
  chart: "/assets/how/icon-4.svg",
  target: "/assets/how/icon-5.svg",
} as const;

const STEPS = [
  {
    n: "01",
    title: "Connect your brand",
    copy: "Tell us your brand name, competitors, and category. Takes 60 seconds.",
    icon: HOW.tag,
  },
  {
    n: "02",
    title: "We track AI prompts",
    copy: "We run hundreds of realistic customer queries across ChatGPT, Claude, Gemini, and Perplexity daily.",
    icon: HOW.search,
  },
  {
    n: "03",
    title: "Get your visibility report",
    copy: "See your mention rate, ranking vs. competitors, sentiment, and which sources AI is citing.",
    icon: HOW.chart,
  },
  {
    n: "04",
    title: "Take action",
    copy: "We surface the exact gaps pulling your score down, and give you a clear list of what to fix first.",
    icon: HOW.target,
  },
];

const FLOW_ICONS = [HOW.tag, HOW.search, HOW.chart, HOW.target];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const path = pathRef.current;
      const cards = gsap.utils.toArray<HTMLElement>("[data-how-card]");
      const beads = gsap.utils.toArray<HTMLElement>("[data-how-bead]");

      prepareStroke(path);

      if (reduced) {
        gsap.set(path, { strokeDashoffset: 0 });
        gsap.set(cards, { opacity: 1, y: 0 });
        gsap.set(beads, { opacity: 1, scale: 1 });
        return;
      }

      gsap.set(cards, { opacity: 0, y: 28 });
      gsap.set(beads, { opacity: 0, scale: 0.6 });

      const enter = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });

      enter
        .to(path, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0)
        .to(
          beads,
          { opacity: 1, scale: 1, stagger: 0.12, duration: 0.45, ease: "back.out(1.6)" },
          0.25
        )
        .to(
          cards,
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.55, ease: "power2.out" },
          0.45
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-paper px-4 py-20 sm:px-6 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <span className="font-hand relative inline-flex items-center rounded-xl border-2 border-ink px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink">
            <svg
              className="absolute -left-3 -top-3 h-4 w-4"
              viewBox="0 0 12 12"
              aria-hidden="true"
            >
              <path
                d="M2 4 L5 2 M2 8 L6 8"
                fill="none"
                stroke="#111"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            How it works
            <svg
              className="absolute -right-3 -top-2 h-4 w-4"
              viewBox="0 0 12 12"
              aria-hidden="true"
            >
              <path
                d="M10 3 L7 5 M10 8 L6 7"
                fill="none"
                stroke="#111"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <h2 className="font-display mt-5 text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl">
            From brand to answer,{" "}
            <span className="relative inline-block">
              tracked automatically.
              <svg
                className="absolute -bottom-1 left-0 h-3 w-full"
                viewBox="0 0 280 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 C 60 2, 140 11, 200 5 C 240 2, 265 9, 278 6"
                  fill="none"
                  stroke="#111"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Fishing-line workflow */}
        <div className="relative mx-auto mt-12 h-[200px] w-full max-w-5xl sm:h-[220px] md:mt-14 md:h-[240px]">
          <div className="absolute bottom-0 left-0 z-20 w-[22%] max-w-[140px] sm:max-w-[160px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={KEEPER.happy}
              alt="Strand Keeper"
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </div>

          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1000 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d="M 160 130 C 260 70, 340 180, 430 120 C 520 60, 600 175, 690 115 C 770 70, 850 150, 920 110"
              fill="none"
              stroke="#111"
              strokeWidth="2"
              strokeDasharray="5 8"
              strokeLinecap="round"
            />
            <circle cx="280" cy="95" r="3.5" fill="#FAF8F2" stroke="#111" strokeWidth="1.4" />
            <circle cx="500" cy="90" r="3.5" fill="#111" />
            <circle cx="720" cy="100" r="3.5" fill="#FAF8F2" stroke="#111" strokeWidth="1.4" />
          </svg>

          {FLOW_ICONS.map((src, i) => {
            const left = 28 + i * 16;
            return (
              <div
                key={src}
                data-how-bead
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${left}%`, top: i % 2 === 0 ? "32%" : "48%" }}
              >
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-ink bg-paper sm:h-16 sm:w-16">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="how-ink-icon h-[120%] w-[120%] max-w-none object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            );
          })}

          <div className="absolute bottom-2 right-0 z-20 w-[18%] max-w-[120px] sm:max-w-[140px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SIGNALS.ai}
              alt="AI"
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>

        {/* Step cards 2×2 */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-5">
          {STEPS.map((step) => (
            <div
              key={step.n}
              data-how-card
              className="cartoon-card relative flex items-start gap-4 p-5 sm:p-6"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
                {step.n}
              </span>
              <div className="min-w-0 flex-1 pr-16 sm:pr-20">
                <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed text-ink/65 sm:text-base"
                  style={{ fontFamily: "var(--font-geist-sans)" }}
                >
                  {step.copy}
                </p>
              </div>
              <div className="absolute bottom-3 right-3 flex h-16 w-16 items-center justify-center overflow-hidden sm:h-20 sm:w-20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.icon}
                  alt=""
                  className="how-ink-icon h-[130%] w-[130%] max-w-none object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decorative wave */}
        <svg
          className="mx-auto mt-12 h-10 w-full max-w-3xl"
          viewBox="0 0 600 40"
          aria-hidden="true"
        >
          <path
            d="M10 22 C 80 8, 140 32, 220 18 C 300 4, 360 30, 440 16 C 500 6, 560 28, 590 20"
            fill="none"
            stroke="#111"
            strokeWidth="1.6"
            strokeDasharray="3 8"
            strokeLinecap="round"
          />
          <circle cx="120" cy="16" r="3" fill="#FAF8F2" stroke="#111" strokeWidth="1.2" />
          <path
            d="M300 8 L302 14 L308 14 L303 18 L305 24 L300 20 L295 24 L297 18 L292 14 L298 14 Z"
            fill="#FFD85A"
            stroke="#111"
            strokeWidth="0.8"
          />
          <circle cx="480" cy="18" r="3" fill="#111" />
        </svg>
      </div>
    </section>
  );
}
