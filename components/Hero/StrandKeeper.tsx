"use client";

import { forwardRef } from "react";
import type { KeeperPose } from "@/lib/assets";
import { KEEPER } from "@/lib/assets";

type StrandKeeperProps = {
  pose?: KeeperPose;
  className?: string;
  priority?: boolean;
  alt?: string;
};

const StrandKeeper = forwardRef<HTMLDivElement, StrandKeeperProps>(
  function StrandKeeper(
    {
      pose = "happy",
      className = "",
      priority = false,
      alt = "The Strand Keeper",
    },
    ref
  ) {
    return (
      <div ref={ref} className={`relative ${className}`} data-keeper data-pose={pose}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={KEEPER[pose]}
          alt={alt}
          className="h-auto w-full select-none object-contain"
          draggable={false}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    );
  }
);

export default StrandKeeper;
