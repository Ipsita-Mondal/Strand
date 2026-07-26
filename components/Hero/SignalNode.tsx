"use client";

import { forwardRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

type SignalNodeProps = {
  src: string;
  label: string;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
  float?: boolean;
};

const SignalNode = forwardRef<HTMLDivElement, SignalNodeProps>(
  function SignalNode(
    { src, label, className = "", priority = false, style, float = true },
    ref
  ) {
    const [reduceMotion, setReduceMotion] = useState(false);

    useEffect(() => {
      setReduceMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    }, []);

    const shouldFloat = float && !reduceMotion;

    return (
      <motion.div
        ref={ref}
        className={`absolute flex flex-col items-center ${className}`}
        style={style}
        data-signal
        data-float={shouldFloat ? "" : undefined}
        animate={shouldFloat ? { y: [0, -8, 0] } : undefined}
        transition={
          shouldFloat
            ? {
                y: {
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
            : undefined
        }
        whileHover={
          reduceMotion ? undefined : { scale: 1.06, rotate: [-1, 1, 0] }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label}
          className="h-auto w-16 select-none object-contain sm:w-20 md:w-24"
          draggable={false}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
        <span className="font-hand mt-1 text-xs text-ink/80 sm:text-sm">
          {label}
        </span>
      </motion.div>
    );
  }
);

export default SignalNode;
