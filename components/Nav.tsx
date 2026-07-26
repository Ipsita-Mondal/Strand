import { LOGO } from "@/lib/assets";

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-paper/90 backdrop-blur-[2px]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 md:px-8">
        <a
          href="#top"
          className="relative z-10 flex h-16 w-44 shrink-0 items-center sm:h-[4.75rem] sm:w-56 md:h-20 md:w-64"
          aria-label="Strand home"
        >
          {/* Logo art sits in a tall padded SVG canvas — scale so the mark reads clearly */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO}
            alt="Strand"
            className="h-[220%] w-auto max-w-none origin-left scale-[2.35] object-contain object-left"
            style={{ marginLeft: "-8%" }}
          />
        </a>

        <div
          className="flex items-center gap-2 text-sm text-ink/80 sm:gap-3"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          <a
            href="#intro"
            className="hidden transition-colors hover:text-ink sm:inline"
          >
            Story
          </a>
          <a
            href="#ai"
            className="hidden transition-colors hover:text-ink md:inline"
          >
            How AI sees
          </a>
          <a href="#collect" className="sticker-btn-fill !py-1.5 !text-xs sm:!px-4">
            <span>How it works</span>
            <span className="sticker-arrow !h-5 !w-5 !text-[10px]" aria-hidden="true">
              →
            </span>
          </a>
          <a href="#cta" className="sticker-btn !py-1.5 !text-xs sm:!px-4">
            <span>Get early access</span>
            <span className="sticker-arrow !h-5 !w-5 !text-[10px]" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
