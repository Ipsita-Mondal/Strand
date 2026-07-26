"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  prefersReducedMotion,
  prepareStroke,
  registerGsap,
  ScrollTrigger,
} from "@/animations/gsap";
import { KEEPER, SIGNALS } from "@/lib/assets";

const KEEPER_SRC = KEEPER.pulling;

/** Continuous strand keeper → signals → AI (viewBox 1100×400) */
const STRAND_D =
  "M 170 275 C 260 220, 340 300, 420 255 C 500 210, 580 295, 660 250 C 740 205, 820 285, 900 235 C 950 210, 990 225, 1030 220";

const VB_W = 1100;
const VB_H = 400;

/** Spaced along the curve — icon above bead, label below (no overlap) */
const NODES = [
  { src: SIGNALS.star, label: "Reviews", x: 355, y: 270, icon: 56 },
  { src: SIGNALS.folder, label: "Articles", x: 535, y: 248, icon: 64 },
  { src: SIGNALS.website, label: "Website", x: 715, y: 258, icon: 62 },
  { src: SIGNALS.message, label: "Conversations", x: 895, y: 236, icon: 52 },
];

const FEATURES = [
  {
    src: SIGNALS.search,
    title: "Discover",
    copy: "See how AI finds and talks about your brand.",
  },
  {
    src: SIGNALS.status,
    title: "Track",
    copy: "Monitor visibility across AI models in real time.",
  },
  {
    src: SIGNALS.data,
    title: "Improve",
    copy: "Get actionable insights to increase visibility.",
  },
  {
    src: SIGNALS.stars,
    title: "Stay Ahead",
    copy: "Beat competitors and own your category narrative.",
  },
  {
    src: SIGNALS.spot,
    title: "Grow",
    copy: "More visibility. More trust. More customers.",
  },
];

export default function SignalCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const featuresPlayed = useRef(false);

  useGSAP(
    () => {
      registerGsap();
      const reduced = prefersReducedMotion();
      const path = pathRef.current;
      // Animate inner content only — never scale the positioned wrapper
      const nodes = gsap.utils.toArray<HTMLElement>("[data-strand-node]");
      const features = gsap.utils.toArray<HTMLElement>(
        "[data-feature]",
        featuresRef.current
      );
      const featureIcons = gsap.utils.toArray<HTMLElement>(
        "[data-feature-icon]",
        featuresRef.current
      );

      prepareStroke(path);

      if (reduced) {
        gsap.set(path, { strokeDashoffset: 0 });
        gsap.set(nodes, { opacity: 1 });
        gsap.set(features, { opacity: 1, y: 0 });
        gsap.set("[data-note]", { opacity: 1 });
        return;
      }

      gsap.set(nodes, { opacity: 0 });
      gsap.set(features, { opacity: 0, y: 24 });
      gsap.set("[data-note]", { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: "top 18%",
          end: "+=90%",
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);

      nodes.forEach((el, i) => {
        tl.to(el, { opacity: 1, duration: 0.14, ease: "power1.out" }, 0.2 + i * 0.14);
      });

      tl.to("[data-note]", { opacity: 1, duration: 0.2 }, 0.35);

      const icons = gsap.utils.toArray<HTMLElement>("[data-strand-icon]");
      const float = gsap.to(icons, {
        y: -5,
        duration: 2.2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: 0.2,
        paused: true,
      });

      ScrollTrigger.create({
        trigger: stageRef.current,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => float.play(),
        onEnterBack: () => float.play(),
        onLeave: () => float.pause(),
        onLeaveBack: () => float.pause(),
      });

      ScrollTrigger.create({
        trigger: featuresRef.current,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (featuresPlayed.current) return;
          featuresPlayed.current = true;
          gsap.to(features, {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.55,
            ease: "power2.out",
          });
          gsap.fromTo(
            featureIcons,
            { scale: 0.75, rotate: -8 },
            {
              scale: 1,
              rotate: 0,
              stagger: 0.1,
              duration: 0.65,
              ease: "back.out(1.6)",
            }
          );
        },
      });

      features.forEach((card) => {
        const icon = card.querySelector("[data-feature-icon]");
        const enter = () => {
          gsap.to(card, {
            y: -6,
            rotation: gsap.utils.random(-1.2, 1.2),
            duration: 0.35,
            ease: "back.out(1.6)",
            overwrite: "auto",
          });
          if (icon) {
            gsap.to(icon, {
              scale: 1.12,
              rotation: gsap.utils.random(-8, 8),
              duration: 0.4,
              ease: "back.out(2)",
              overwrite: "auto",
            });
          }
        };
        const leave = () => {
          gsap.to(card, {
            y: 0,
            rotation: 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
          if (icon) {
            gsap.to(icon, {
              scale: 1,
              rotation: 0,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto",
            });
          }
        };
        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        card.addEventListener("focusin", enter);
        card.addEventListener("focusout", leave);
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="collect"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-paper px-4 pt-16 pb-16 sm:px-6 md:px-10 md:pt-20 md:pb-20"
    >
      <div className="relative z-20 mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-[2.75rem]">
          AI doesn&apos;t see brands directly.
          <br />
          It sees connected signals.
        </h2>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-green opacity-55" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-green" />
            </span>
            Live
          </span>
          <p
            className="text-sm text-ink/55"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            Tracking ChatGPT · Claude · Gemini · Perplexity
          </p>
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative mx-auto mt-8 h-[min(58vh,500px)] min-h-[360px] w-full max-w-6xl md:mt-10"
      >
        {/* Stretch SVG to stage so % positions match the path exactly */}
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d={STRAND_D}
            fill="none"
            stroke="#111111"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          {NODES.map((n, i) =>
            i % 2 === 0 ? (
              <circle key={n.label} cx={n.x} cy={n.y} r="5" fill="#111" />
            ) : (
              <circle
                key={n.label}
                cx={n.x}
                cy={n.y}
                r="4.5"
                fill="#FAF8F2"
                stroke="#111"
                strokeWidth="1.6"
              />
            )
          )}
        </svg>

        {/* Keeper — story start */}
        <div className="absolute bottom-[-2%] left-[-1%] z-20 w-[33%] max-w-[300px] md:max-w-[340px]">
          <div
            data-note
            className="font-caveat absolute -top-1 left-[52%] z-30 w-[7.5rem] text-base leading-tight text-ink sm:w-[8.5rem] sm:text-lg"
          >
            We track what matters
            <svg
              className="ml-1 mt-0.5 h-10 w-12 -rotate-6"
              viewBox="0 0 48 40"
              aria-hidden="true"
            >
              <path
                d="M28 4 C 18 14, 12 22, 10 34"
                fill="none"
                stroke="#111"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M4 28 L10 34 L16 27"
                fill="none"
                stroke="#111"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={KEEPER_SRC}
            alt="The Strand Keeper"
            className="h-auto w-full select-none object-contain"
            draggable={false}
            loading="eager"
          />
        </div>

        {/* Signal stops — fixed spaced positions on the strand */}
        {NODES.map((n) => (
          <div
            key={n.label}
            className="absolute z-10 -translate-x-1/2"
            style={{
              left: `${(n.x / VB_W) * 100}%`,
              top: `${(n.y / VB_H) * 100}%`,
            }}
          >
            <div data-strand-node className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-strand-icon
                src={n.src}
                alt={n.label}
                width={n.icon}
                height={n.icon}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 object-contain"
                style={{ width: n.icon, height: n.icon }}
                loading="eager"
              />
              <span
                className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap text-xs text-ink/75 sm:text-sm"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                {n.label}
              </span>
            </div>
          </div>
        ))}

        {/* AI — story end */}
        <div className="absolute bottom-[-2%] right-[-1%] z-20 w-[37%] max-w-[320px] md:max-w-[360px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SIGNALS.aiAlt}
            alt="AI"
            className="h-auto w-full select-none object-contain"
            draggable={false}
            loading="eager"
          />
        </div>
      </div>

      <div
        ref={featuresRef}
        className="relative z-20 mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 md:mt-16 md:grid-cols-5 md:gap-3"
      >
        {FEATURES.map((f) => (
          <button
            key={f.title}
            type="button"
            data-feature
            className="feature-card cartoon-card flex cursor-pointer flex-col items-center px-4 py-5 text-center outline-none transition-[box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-ink/30 sm:px-5 sm:py-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              data-feature-icon
              src={f.src}
              alt=""
              className="h-auto w-24 object-contain sm:w-28 md:w-32"
              loading="lazy"
            />
            <h3 className="font-display mt-4 text-lg font-bold text-ink">
              {f.title}
            </h3>
            <p
              className="mt-1.5 text-sm leading-snug text-ink/65"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              {f.copy}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
