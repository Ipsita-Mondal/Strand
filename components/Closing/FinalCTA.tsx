"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  prefersReducedMotion,
  prepareStroke,
  registerGsap,
} from "@/animations/gsap";
import { LOGO } from "@/lib/assets";
import StrandKeeper from "@/components/Hero/StrandKeeper";

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<SVGPathElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const wrap = wrapRef.current;
      prepareStroke(wrap);

      if (reduced) {
        gsap.set(wrap, { strokeDashoffset: 0 });
        return;
      }

      const draw = () =>
        gsap.to(wrap, {
          strokeDashoffset: 0,
          duration: 0.85,
          ease: "power2.inOut",
        });

      const undraw = () => {
        const len = wrap?.getTotalLength() ?? 0;
        gsap.to(wrap, {
          strokeDashoffset: len,
          duration: 0.5,
          ease: "power2.in",
        });
      };

      const btn = btnRef.current;
      if (!btn) return;

      btn.addEventListener("mouseenter", draw);
      btn.addEventListener("mouseleave", undraw);
      btn.addEventListener("focus", draw);
      btn.addEventListener("blur", undraw);

      gsap.to(wrap, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });

      return () => {
        btn.removeEventListener("mouseenter", draw);
        btn.removeEventListener("mouseleave", undraw);
        btn.removeEventListener("focus", draw);
        btn.removeEventListener("blur", undraw);
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative px-4 pb-16 pt-24 sm:px-6 md:px-10"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="mb-8 w-56 sm:w-64 md:mb-10 md:w-80">
          <StrandKeeper pose="yay" className="w-full" />
        </div>

        <h2 className="font-display text-3xl font-bold leading-tight text-ink md:text-5xl">
          Your brand already exists.
          <br />
          Make AI discover it.
        </h2>

        <div className="relative mt-12 inline-flex">
          <svg
            className="pointer-events-none absolute -inset-4 h-[calc(100%+32px)] w-[calc(100%+32px)]"
            viewBox="0 0 280 90"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={wrapRef}
              d="M24 28 C 40 8, 90 4, 140 10 C 200 18, 250 8, 262 28 C 274 48, 260 72, 220 78 C 160 88, 80 86, 40 74 C 16 64, 10 44, 24 28 Z"
              fill="none"
              stroke="#111111"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="48" cy="16" r="3" fill="#6C8CFF" />
            <circle cx="230" cy="70" r="2.5" fill="#9BC995" />
          </svg>

          <a
            ref={btnRef}
            href="mailto:hello@strand.ai?subject=Find%20my%20strand"
            className="font-hand relative z-10 rounded-full border-2 border-ink bg-accent-yellow px-10 py-4 text-xl text-ink transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            Find my strand
          </a>
        </div>
      </div>

      <footer className="mx-auto mt-28 flex max-w-4xl flex-col items-center gap-6 border-t border-ink/10 pt-10">
        <a href="#top" className="relative block h-16 w-40 overflow-hidden" aria-label="Strand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO}
            alt="Strand"
            className="absolute left-1/2 top-1/2 h-[340%] w-auto max-w-none -translate-x-1/2 -translate-y-[48%] object-contain"
          />
        </a>
        <div
          className="flex flex-wrap justify-center gap-6 text-sm text-ink/60"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          <a href="#collect" className="hover:text-ink">
            Story
          </a>
          <a href="#ai" className="hover:text-ink">
            How AI sees
          </a>
          <a href="#how-it-works" className="hover:text-ink">
            How it works
          </a>
          <a href="mailto:hello@strand.ai" className="hover:text-ink">
            hello@strand.ai
          </a>
        </div>
        <p className="font-hand text-sm text-ink/40">
          Every brand has a strand.
        </p>
      </footer>
    </section>
  );
}
