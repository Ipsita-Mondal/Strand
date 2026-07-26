import type { Metadata } from "next";
import {
  Caveat,
  Comic_Neue,
  Geist,
  Kalam,
  Patrick_Hand,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const comicNeue = Comic_Neue({
  variable: "--font-comic-neue",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  subsets: ["latin"],
  weight: "400",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Strand — AI Visibility Platform",
  description:
    "AI works by connecting tiny pieces of information. Every brand has a strand. We help AI find it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${comicNeue.variable} ${patrickHand.variable} ${caveat.variable} ${kalam.variable} paper-grain antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
