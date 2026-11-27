import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { NAV_CHAPTERS } from "../data/portfolioData";

interface ParallaxScrollProgressProps {
  activeSection: string;
}

export const ParallaxScrollProgress: React.FC<ParallaxScrollProgressProps> = ({
  activeSection,
}) => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const navOffset = id === "top" ? 0 : 72;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Crimson & Imperial Gold Silk Progress Ribbon */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[70] bg-white/5 pointer-events-none">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#C8322B] via-[#E4473E] to-[#D4AF37]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* Right-Edge Vertical Hanzi Chapter Scroll Rail */}
      <aside
        aria-label="Scroll chapter navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 py-4 px-2 rounded-full bg-[#121014]/70 backdrop-blur-md border border-[#D4AF37]/20"
      >
        {NAV_CHAPTERS.map((chapter) => {
          const isActive = activeSection === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleJump(chapter.id)}
              className="group relative flex items-center justify-center w-7 h-7 cursor-pointer"
              aria-label={`Jump to ${chapter.label}`}
              title={`${chapter.hanzi} — ${chapter.label}`}
            >
              <span
                className={`font-hanzi text-xs transition-all duration-300 ${
                  isActive
                    ? "text-[#F5EDE0] scale-110 font-bold"
                    : "text-[#8A7C6B] group-hover:text-[#D4AF37]"
                }`}
              >
                {chapter.hanzi}
              </span>
              {isActive && (
                <motion.span
                  layoutId="chapter-rail-active"
                  className="absolute inset-0 -z-10 rounded-[3px] bg-[#C8322B] shadow-[0_0_12px_rgba(200,50,43,0.75)]"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                />
              )}
              <span className="pointer-events-none absolute right-10 whitespace-nowrap rounded px-2.5 py-1 text-[11px] font-mono-code uppercase tracking-wider bg-[#151116] text-[#F5EDE0] border border-[#D4AF37]/30 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
                {chapter.label}
              </span>
            </button>
          );
        })}
      </aside>
    </>
  );
};
