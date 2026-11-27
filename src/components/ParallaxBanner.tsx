import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HankoSeal } from "./OrientalMotifs";

interface ParallaxBannerProps {
  imageSrc: string;
  hanziQuote: string;
  englishQuote: string;
  attribution: string;
  sealChar: string;
  objectPosition?: string;
}

export const ParallaxBanner: React.FC<ParallaxBannerProps> = ({
  imageSrc,
  hanziQuote,
  englishQuote,
  attribution,
  sealChar,
  objectPosition = "center",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Dramatic opposing parallax movement between ink painting and calligraphy scroll quote
  const imageY = useTransform(scrollYProgress, [0, 1], ["-22%", "22%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.08, 1.16]);
  const textY = useTransform(scrollYProgress, [0, 1], [26, -26]);

  return (
    <div
      ref={containerRef}
      className="relative h-[280px] sm:h-[340px] w-full overflow-hidden border-y border-[#D4AF37]/20 flex items-center justify-center my-6"
    >
      {/* Parallax Ink-Wash Shan-Shui Artwork */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 -top-[22%] -bottom-[22%] will-change-transform"
      >
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          style={{ objectPosition }}
          className="w-full h-full object-cover opacity-55"
        />
      </motion.div>

      {/* Atmospheric Dark Ink Veil & Seamless Top/Bottom Fades */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0B0A0C] via-[#0B0A0C]/45 to-[#0B0A0C]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,10,12,0.45)_0%,rgba(11,10,12,0.85)_100%)]"
      />

      {/* Counter-Moving Quote Plaque */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-3"
      >
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/70" />
          <HankoSeal char={sealChar} size="sm" />
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/70" />
        </div>

        <p className="font-hanzi text-xl sm:text-2xl tracking-[0.28em] text-[#E9CF7C]">
          {hanziQuote}
        </p>
        <p className="font-editorial italic text-xl sm:text-2xl text-[#F5EDE0] leading-snug">
          “{englishQuote}”
        </p>
        <span className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#B8AA97]">
          — {attribution}
        </span>
      </motion.div>
    </div>
  );
};
