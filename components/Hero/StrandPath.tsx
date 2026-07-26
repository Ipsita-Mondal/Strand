"use client";

import { forwardRef } from "react";

export const HERO_STRAND_D =
  "M 80 340 C 160 280, 220 200, 300 180 C 380 160, 440 240, 520 260 C 600 280, 660 200, 740 180 C 820 160, 880 220, 960 200";

export const COLLECT_STRAND_D =
  "M 80 80 C 200 120, 280 220, 400 260 C 520 300, 640 340, 760 420 C 840 470, 900 540, 940 620";

type StrandPathProps = {
  d?: string;
  className?: string;
  strokeWidth?: number;
  pathId?: string;
};

const StrandPath = forwardRef<SVGPathElement, StrandPathProps>(
  function StrandPath(
    {
      d = HERO_STRAND_D,
      className,
      strokeWidth = 1.8,
      pathId = "strand-path",
    },
    ref
  ) {
    return (
      <path
        ref={ref}
        id={pathId}
        d={d}
        fill="none"
        stroke="#111111"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      />
    );
  }
);

export default StrandPath;
