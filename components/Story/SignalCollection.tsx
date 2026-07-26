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

/** Horizontal walking path — clear dashed strand */
const STRAND_D =
  "M 40 280 C 180 240, 320 300, 460 260 C 600 220, 740 300, 900 250 C 960 235, 1020 245, 1080 240";

const NODES = [
  { src: SIGNALS.star, label: "Mentions", x: 28, y: 42 },
  { src: SIGNALS.message, label: "Reviews", x: 48, y: 52 },
  { src: SIGNALS.website, label: "Website", x: 68, y: 40 },
  { src: SIGNALS.folder, label: "Articles", x: 86, y: 48 },
];

export default function SignalCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const keeperWrapRef = useRef<HTMLDivElement>(null);
  const keeperImgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const path = pathRef.current;
      const attaches = gsap.utils.toArray<HTMLElement>("[data-attach]");

      prepareStroke(path);

      if (reduced) {
        gsap.set(path, { strokeDashoffset: 0 });
        gsap.set(attaches, { opacity: 1, scale: 1 });
        return;
      }

      gsap.set(attaches, { opacity: 0, scale: 0.55, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 0.7,
          onUpdate: (self) => {
            if (!keeperImgRef.current) return;
            const next =
              self.progress > 0.45 ? KEEPER.walking : KEEPER.pulling;
            if (keeperImgRef.current.getAttribute("src") !== next) {
              keeperImgRef.current.src = next;
            }
          },
        },
      });

      tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);

      attaches.forEach((el, i) => {
        tl.to(
          el,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.2,
            ease: "back.out(1.6)",
          },
          0.18 + i * 0.16
        );
      });

      if (path && keeperWrapRef.current) {
        tl.to(
          keeperWrapRef.current,
          {
            motionPath: {
              path,
              align: path,
              alignOrigin: [0.35, 0.9],
              autoRotate: false,
            },
            ease: "none",
            duration: 1,
          },
          0
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="collect"
      ref={sectionRef}
      className="relative z-10 min-h-[100svh] overflow-hidden bg-paper px-4 pt-20 pb-16 sm:px-6 md:px-10 md:pt-24"
    >
      <div className="relative z-20 mx-auto mb-8 max-w-3xl text-center">
        <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">
          Follow the strand
        </h2>
        <p className="font-hand mt-3 text-lg text-ink/75 md:text-xl">
          AI does not see brands directly. It sees connected signals.
        </p>
      </div>

      <div className="relative mx-auto h-[62vh] min-h-[420px] w-full max-w-6xl">
        <svg
          viewBox="0 0 1100 420"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            id="collect-strand"
            d={STRAND_D}
            fill="none"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="280" cy="255" r="5" fill="#FFD85A" />
          <circle cx="480" cy="265" r="5" fill="#6C8CFF" />
          <circle cx="700" cy="245" r="5" fill="#9BC995" />
          <circle cx="900" cy="250" r="5" fill="#FFD85A" />
        </svg>

        <div
          ref={keeperWrapRef}
          className="absolute left-[0%] top-[20%] z-20 w-[42%] max-w-[340px] md:max-w-[400px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={keeperImgRef}
            src={KEEPER.pulling}
            alt="The Strand Keeper following the strand"
            className="h-auto w-full select-none object-contain"
            draggable={false}
            loading="lazy"
          />
        </div>

        {NODES.map((item) => (
          <div
            key={item.label}
            data-attach
            className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={item.label}
              className="h-auto w-20 object-contain sm:w-24 md:w-28"
              loading="lazy"
              decoding="async"
            />
            <span className="font-hand mt-1 text-sm text-ink md:text-base">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
