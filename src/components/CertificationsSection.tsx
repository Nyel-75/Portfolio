import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Expand, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS, LightboxImage } from "../data/portfolioData";
import { ScrollCorners, SectionHeading } from "./OrientalMotifs";

interface CertificationsSectionProps {
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onOpenLightbox,
}) => {
  const [yearFilter, setYearFilter] = useState<"all" | "2025" | "2026">("all");

  const filteredCerts = useMemo(() => {
    if (yearFilter === "all") return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) => cert.year === yearFilter);
  }, [yearFilter]);

  const galleryImages: LightboxImage[] = useMemo(
    () =>
      filteredCerts.map((cert) => ({
        src: cert.image,
        alt: cert.title,
        caption: cert.caption,
      })),
    [filteredCerts]
  );

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
    >
      <SectionHeading
        index="05"
        hanzi="証"
        title="Certifications & Honors"
        subtitle="Verified scrolls of completion, national hackathon recognition, and leadership awards."
      />

      {/* Year Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {(
          [
            { id: "all", label: `All Scrolls (${CERTIFICATIONS.length})` },
            {
              id: "2025",
              label: `2025 (${CERTIFICATIONS.filter((c) => c.year === "2025").length})`,
            },
            {
              id: "2026",
              label: `2026 (${CERTIFICATIONS.filter((c) => c.year === "2026").length})`,
            },
          ] as const
        ).map((tab) => {
          const active = yearFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setYearFilter(tab.id)}
              className={`relative px-4 py-2 rounded-[3px] font-mono-code text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                active
                  ? "text-[#F5EDE0] border-[#D4AF37]/60"
                  : "text-[#B8AA97] border-[#D4AF37]/20 bg-[#151116]/70 hover:text-[#F5EDE0]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cert-year-pill"
                  className="absolute inset-0 -z-10 rounded-[3px] bg-gradient-to-r from-[#C8322B]/85 to-[#99221C]/85"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Unified Certificate Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map((cert, idx) => (
          <motion.article
            key={cert.id}
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
            className="relative scroll-panel scroll-panel-hover rounded-[4px] overflow-hidden flex flex-col group"
          >
            <ScrollCorners />

            {/* Uncropped Museum Mat Tray (preserves BOTH landscape & portrait certificates completely) */}
            <button
              type="button"
              onClick={() => onOpenLightbox(galleryImages, idx)}
              className="relative w-full aspect-[4/3] bg-[#0D0B0E] border-b border-[#D4AF37]/20 p-3 flex items-center justify-center overflow-hidden cursor-zoom-in focus:outline-none"
              aria-label={`View certificate: ${cert.title}`}
            >
              <img
                src={cert.image}
                alt={cert.title}
                loading="lazy"
                className="max-w-full max-h-full w-auto h-auto object-contain rounded-[2px] shadow-[0_10px_28px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-[2px] bg-[#0B0A0C]/85 border border-[#D4AF37]/35 font-mono-code text-[10px] uppercase tracking-wider text-[#E9CF7C] opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3 h-3" /> Zoom
              </span>
            </button>

            {/* Card Text Details */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-[0.16em] text-[#E4473E]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {cert.category}
                  </span>
                  <span className="font-mono-code text-[11px] text-[#699B87]">
                    {cert.date}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5EDE0] leading-snug">
                  {cert.title}
                </h3>
              </div>

              <p className="font-mono-code text-xs text-[#B8AA97] pt-3 border-t border-[#D4AF37]/12">
                {cert.issuer}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
