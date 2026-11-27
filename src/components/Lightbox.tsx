import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { LightboxImage } from "../data/portfolioData";
import { ScrollCorners } from "./OrientalMotifs";

interface LightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;
  const activeImage = isOpen ? images[currentIndex] : null;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && hasMultiple) {
        onNavigate((currentIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        onNavigate((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, hasMultiple, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activeImage && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[100] bg-[#070608]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-[3px] bg-[#19151A] border border-[#D4AF37]/40 text-[#F5EDE0] hover:bg-[#C8322B] hover:border-[#E4473E] flex items-center justify-center transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous Arrow */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex - 1 + images.length) % images.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[3px] bg-[#19151A]/90 border border-[#D4AF37]/40 text-[#F5EDE0] hover:bg-[#C8322B] flex items-center justify-center transition-colors cursor-pointer z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Next Arrow */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex + 1) % images.length);
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-[3px] bg-[#19151A]/90 border border-[#D4AF37]/40 text-[#F5EDE0] hover:bg-[#C8322B] flex items-center justify-center transition-colors cursor-pointer z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Framed Image & Caption Plaque */}
          <motion.figure
            key={activeImage.src}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
          >
            <div className="relative p-2.5 sm:p-3 scroll-panel rounded-[4px] max-h-[75vh] flex items-center justify-center">
              <ScrollCorners />
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[70vh] max-w-full w-auto h-auto object-contain rounded-[2px]"
              />
            </div>

            <figcaption className="w-full max-w-3xl px-5 py-3 rounded-[3px] bg-[#151116]/95 border border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-code text-xs sm:text-sm text-[#F5EDE0] leading-relaxed">
                {activeImage.caption}
              </span>
              {hasMultiple && (
                <span className="font-mono-code text-xs text-[#E9CF7C] shrink-0">
                  {currentIndex + 1} / {images.length}
                </span>
              )}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
