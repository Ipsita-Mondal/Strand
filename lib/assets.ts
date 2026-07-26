export type KeeperPose =
  | "happy"
  | "walking"
  | "running"
  | "pulling"
  | "searching"
  | "thinking"
  | "yay"
  | "excited";

export const LOGO = "/assets/strandlogo.svg";

/** Line-art plate used in the colorable hero (Woset-style play) */
export const COLORABLE_HERO = "/assets/happy-color.svg";

export const ILLUS = {
  desk: "/assets/illus1.svg",
  board: "/assets/illus2.svg",
} as const;

export const KEEPER: Record<KeeperPose, string> = {
  happy: "/assets/happy.svg",
  walking: "/assets/walking.svg",
  running: "/assets/running.svg",
  pulling: "/assets/pulling.svg",
  searching: "/assets/searching.svg",
  thinking: "/assets/thinking.svg",
  yay: "/assets/yay.svg",
  excited: "/assets/excited.svg",
};

export const SIGNALS = {
  website: "/assets/website.svg",
  profile: "/assets/profile.svg",
  message: "/assets/mesage.svg",
  folder: "/assets/folder.svg",
  ai: "/assets/AII.svg",
  aiAlt: "/assets/AI.svg",
  data: "/assets/data.svg",
  cloud: "/assets/cloud.svg",
  status: "/assets/status.svg",
  collect: "/assets/collect.svg",
  search: "/assets/search.svg",
  dots: "/assets/dots.svg",
  strands: "/assets/strands.svg",
  strandsAlt: "/assets/strands1.svg",
  front: "/assets/front.svg",
  back: "/assets/back.svg",
  star: "/assets/star.svg",
  stars: "/assets/stars.svg",
  triangle: "/assets/triangle.svg",
  circle: "/assets/circle.svg",
  spot: "/assets/spot.svg",
} as const;

export type SignalKey = keyof typeof SIGNALS;

export const HERO_SIGNALS: {
  key: SignalKey;
  label: string;
  src: string;
}[] = [
  { key: "website", label: "Website", src: SIGNALS.website },
  { key: "folder", label: "Article", src: SIGNALS.folder },
  { key: "message", label: "Review", src: SIGNALS.message },
  { key: "profile", label: "Social", src: SIGNALS.profile },
  { key: "ai", label: "AI chat", src: SIGNALS.ai },
  { key: "data", label: "Docs", src: SIGNALS.data },
];

export const PLAY_COLORS = [
  { id: "ink", hex: "#111111", label: "Ink" },
  { id: "blue", hex: "#6C8CFF", label: "Blue" },
  { id: "yellow", hex: "#FFD85A", label: "Yellow" },
  { id: "green", hex: "#9BC995", label: "Green" },
  { id: "dust", hex: "#C4A484", label: "Dust" },
  { id: "coral", hex: "#E8A598", label: "Coral" },
] as const;
