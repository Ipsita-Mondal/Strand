"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  prefersReducedMotion,
  prepareStroke,
  registerGsap,
} from "@/animations/gsap";
import { SIGNALS } from "@/lib/assets";
import StrandKeeper from "@/components/Hero/StrandKeeper";

export default function DashboardReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const doorLeftRef = useRef<HTMLDivElement>(null);
  const doorRightRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const gaugeRef = useRef<SVGCircleElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const gauge = gaugeRef.current;
      const len = 2 * Math.PI * 42;

      if (gauge) {
        gauge.style.strokeDasharray = `${len}`;
        gauge.style.strokeDashoffset = `${len}`;
      }

      if (reduced) {
        gsap.set([doorLeftRef.current, doorRightRef.current], { opacity: 0 });
        gsap.set(panelRef.current, { opacity: 1, y: 0 });
        if (gauge) gsap.set(gauge, { strokeDashoffset: len * 0.28 });
        return;
      }

      gsap.set(panelRef.current, { opacity: 0, y: 40, scale: 0.96 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 15%",
          scrub: 1,
        },
      });

      tl.to(doorLeftRef.current, { x: "-40%", opacity: 0.3, duration: 1 }, 0)
        .to(doorRightRef.current, { x: "40%", opacity: 0.3, duration: 1 }, 0)
        .to(
          panelRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 0.8 },
          0.35
        );

      if (gauge) {
        gsap.to(gauge, {
          strokeDashoffset: len * 0.28,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 45%",
            end: "top 5%",
            scrub: 1,
          },
        });
      }

      const line = sectionRef.current?.querySelector(
        "[data-transition-line]"
      ) as SVGPathElement | null;
      if (line) {
        prepareStroke(line);
        gsap.to(line, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 45%",
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="dashboard"
      ref={sectionRef}
      className="relative overflow-hidden px-4 py-28 sm:px-6 md:px-10"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-hand text-sm uppercase tracking-[0.2em] text-ink/50">
          The Strand Keeper opens a door
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold text-ink md:text-5xl">
          See how AI talks about your brand
        </h2>
        <svg className="mx-auto mt-4 h-4 w-48" viewBox="0 0 200 16" aria-hidden="true">
          <path
            data-transition-line
            d="M4 10 C 40 2, 80 14, 120 6 C 150 2, 180 12, 196 8"
            fill="none"
            stroke="#111"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto mt-12 max-w-4xl">
        <div className="absolute inset-y-0 left-0 z-20 flex w-1/2 items-center justify-center">
          <div ref={doorLeftRef} className="w-[70%] max-w-[200px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SIGNALS.back}
              alt=""
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>
        <div className="absolute inset-y-0 right-0 z-20 flex w-1/2 items-center justify-center">
          <div ref={doorRightRef} className="w-[70%] max-w-[200px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SIGNALS.front}
              alt=""
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <div className="absolute -left-2 top-0 z-10 w-24 opacity-80 md:w-32">
          <StrandKeeper pose="happy" className="w-full" />
        </div>

        <div
          ref={panelRef}
          className="relative z-10 mx-auto max-w-3xl rounded-[32px] border-2 border-ink bg-paper px-6 py-10 md:px-12 md:py-12"
        >
          <div className="absolute -right-3 -top-3 w-16 md:w-20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SIGNALS.status}
              alt=""
              className="h-auto w-full object-contain"
              loading="lazy"
            />
          </div>

          <div
            className="grid gap-8 md:grid-cols-[1.2fr_0.8fr]"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-ink/45">
                Ask AI
              </p>
              <p className="mt-2 rounded-2xl border border-ink/20 bg-white/40 px-4 py-3 text-sm text-ink md:text-base">
                What are the best HR tools?
              </p>

              <p className="mt-6 text-xs font-medium uppercase tracking-wider text-ink/45">
                ChatGPT
              </p>
              <ol className="mt-2 space-y-2 text-left text-sm text-ink md:text-base">
                <li className="flex gap-3">
                  <span className="font-hand text-lg">1.</span>
                  <span>Rippling</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-hand text-lg">2.</span>
                  <span>BambooHR</span>
                </li>
                <li className="flex gap-3 rounded-xl bg-accent-yellow/40 px-2 py-1">
                  <span className="font-hand text-lg">3.</span>
                  <span className="font-medium">YourBrand</span>
                </li>
              </ol>

              <div className="mt-8">
                <p className="text-xs font-medium uppercase tracking-wider text-ink/45">
                  Citation sources
                </p>
                <ul className="font-hand mt-2 space-y-1 text-base text-ink/80">
                  <li>company.com/docs</li>
                  <li>g2.com/reviews</li>
                  <li>reddit.com/r/hrtech</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-8">
              <div>
                <p className="mb-2 text-center text-xs font-medium uppercase tracking-wider text-ink/45">
                  Visibility Score
                </p>
                <div className="relative mx-auto h-32 w-32">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#111"
                      strokeWidth="2"
                      opacity="0.15"
                    />
                    <circle
                      ref={gaugeRef}
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#6C8CFF"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display text-3xl font-bold text-ink">
                      72%
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full">
                <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-ink/45">
                  Competitor comparison
                </p>
                <div className="space-y-2">
                  <div>
                    <div className="font-hand mb-1 flex justify-between text-sm">
                      <span>Brand A</span>
                      <span>80</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-sm border border-ink">
                      <div className="h-full w-[80%] bg-accent-blue" />
                    </div>
                  </div>
                  <div>
                    <div className="font-hand mb-1 flex justify-between text-sm">
                      <span>Your Brand</span>
                      <span>20</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-sm border border-ink">
                      <div className="h-full w-[20%] bg-accent-yellow" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
