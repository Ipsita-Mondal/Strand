import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coming soon — Strand",
  description:
    "Early access to Strand is on the way. We'll ping you when doors open.",
};

export default function ComingSoonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
