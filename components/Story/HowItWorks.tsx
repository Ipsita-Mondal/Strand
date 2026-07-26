"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  prefersReducedMotion,
  prepareStroke,
  registerGsap,
} from "@/animations/gsap";

/** From Untitled design (1) — front.svg + step crops */
const FLOW = "/assets/how/icon-1.svg"; // front.svg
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

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const underline = underlineRef.current;
      const cards = gsap.utils.toArray<HTMLElement>("[data-how-card]");
      const flow = sectionRef.current?.querySelector(
        "[data-how-flow]"
      ) as HTMLElement | null;

      prepareStroke(underline);

      if (reduced) {
        gsap.set(underline, { strokeDashoffset: 0, stroke: "#FFD85A" });
        gsap.set(cards, { opacity: 1, y: 0 });
        gsap.set(flow, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(cards, { opacity: 0, y: 28 });
      gsap.set(flow, { opacity: 0, y: 20 });
      gsap.set(underline, { stroke: "#FFD85A" });

      const enter = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none none",
        },
      });

      enter
        .to(
          underline,
          { strokeDashoffset: 0, duration: 0.85, ease: "power2.out" },
          0
        )
        .to(
          flow,
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
          0.15
        )
        .to(
          cards,
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.55, ease: "power2.out" },
          0.35
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-paper px-4 py-10 sm:px-6 md:px-10 md:py-14"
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

          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl">
            From brand to answer,{" "}
            <span className="relative inline-block">
              tracked automatically.
              <svg
                className="absolute -bottom-1 left-0 h-3.5 w-full"
                viewBox="0 0 280 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  ref={underlineRef}
                  d="M2 8 C 60 2, 140 11, 200 5 C 240 2, 265 9, 278 6"
                  fill="none"
                  stroke="#FFD85A"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Big flow art — Untitled design (1)/front.svg */}
        <div
          data-how-flow
          className="relative mx-auto mt-4 w-full max-w-5xl md:mt-5"
        >
          <div className="mx-auto flex h-[200px] w-full items-center justify-center overflow-hidden sm:h-[240px] md:h-[280px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FLOW}
              alt="From brand to answer — Strand tracks the path automatically"
              className="how-flow-art h-[220%] w-[220%] max-w-none object-contain object-center sm:h-[240%] sm:w-[240%]"
              loading="lazy"
              draggable={false}
            />
          </div>
        </div>

        {/* Step cards 2×2 — large matching icons */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:mt-5 md:gap-5">
          {STEPS.map((step) => (
            <div
              key={step.n}
              data-how-card
              className="cartoon-card relative flex min-h-[160px] items-start gap-4 p-5 sm:min-h-[180px] sm:p-6"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">
                {step.n}
              </span>
              <div className="min-w-0 flex-1 pr-24 sm:pr-28">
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
              <div className="absolute bottom-2 right-2 flex h-24 w-24 items-center justify-center overflow-visible sm:bottom-3 sm:right-3 sm:h-28 sm:w-28">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.icon}
                  alt=""
                  className="how-ink-icon h-[145%] w-[145%] max-w-none object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        <svg
          className="mx-auto mt-8 h-10 w-full max-w-3xl"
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
