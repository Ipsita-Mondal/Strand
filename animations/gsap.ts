"use client";

import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
  registered = true;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function prepareStroke(path: SVGPathElement | null) {
  if (!path) return 0;
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
  return length;
}

export function drawStroke(
  path: SVGPathElement | null,
  vars: gsap.TweenVars = {}
) {
  if (!path) return null;
  const length = prepareStroke(path);
  return gsap.to(path, {
    strokeDashoffset: 0,
    duration: 1.8,
    ease: "power2.inOut",
    ...vars,
  });
}

export function floatLoop(
  targets: gsap.TweenTarget,
  amount = 8,
  duration = 2.4
) {
  return gsap.to(targets, {
    y: `+=${amount}`,
    duration,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
    stagger: {
      each: 0.25,
      from: "random",
    },
  });
}

export { gsap, ScrollTrigger };
