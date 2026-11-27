import React from "react";

interface SealProps {
  char: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/** Traditional vermilion red Hanko / Chinese chop seal */
export const HankoSeal: React.FC<SealProps> = ({
  char,
  size = "md",
  className = "",
}) => {
  const dims =
    size === "sm"
      ? "w-7 h-7 text-xs"
      : size === "lg"
        ? "w-12 h-12 text-xl"
        : "w-9 h-9 text-sm";

  return (
    <span
      aria-hidden="true"
      className={`hanko-seal inline-flex items-center justify-center rounded-[3px] font-hanzi font-bold text-[#F5EDE0] select-none shrink-0 border border-[#F5EDE0]/20 ${dims} ${className}`}
    >
      {char}
    </span>
  );
};

/** Traditional Chinese Huíwén (回纹) gold lattice corner brackets */
export const ScrollCorners: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <>
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#D4AF37]/65 ${className}`}
    />
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#D4AF37]/65 ${className}`}
    />
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#D4AF37]/65 ${className}`}
    />
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#D4AF37]/65 ${className}`}
    />
  </>
);

/** Decorative katana-blade & seal horizontal section header */
export const SectionHeading: React.FC<{
  index: string;
  hanzi: string;
  title: string;
  subtitle?: string;
}> = ({ index, hanzi, title, subtitle }) => (
  <div className="mb-14">
    <div className="flex items-center gap-4 mb-3">
      <HankoSeal char={hanzi} size="sm" />
      <span className="font-mono-code text-xs tracking-[0.22em] text-[#D4AF37] uppercase">
        Chapter {index}
      </span>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-[#D4AF37]/50 via-[#C8322B]/35 to-transparent" />
    </div>
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-[#F5EDE0]">
        {title}
      </h2>
      {subtitle && (
        <p className="font-editorial italic text-lg text-[#B8AA97] max-w-md">
          {subtitle}
        </p>
      )}
    </div>
  </div>
);

/** Glowing swaying ancient Chinese paper lantern SVG */
export const PaperLantern: React.FC<{
  className?: string;
  slow?: boolean;
}> = ({ className = "", slow = false }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none ${slow ? "animate-lantern-slow" : "animate-lantern"} ${className}`}
  >
    <svg viewBox="0 0 64 130" className="w-full h-full drop-shadow-[0_0_20px_rgba(228,71,62,0.55)]">
      <line x1="32" y1="0" x2="32" y2="24" stroke="#D4AF37" strokeWidth="1.5" />
      <rect x="22" y="24" width="20" height="6" rx="2" fill="#2A1E1C" stroke="#D4AF37" strokeWidth="1" />
      <defs>
        <radialGradient id="lanternGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFE19C" />
          <stop offset="45%" stopColor="#E4473E" />
          <stop offset="100%" stopColor="#8A1C17" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="22" ry="27" fill="url(#lanternGlow)" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M22 31 C16 46 16 66 22 81" fill="none" stroke="#6E1612" strokeWidth="0.9" opacity="0.7" />
      <path d="M42 31 C48 46 48 66 42 81" fill="none" stroke="#6E1612" strokeWidth="0.9" opacity="0.7" />
      <line x1="32" y1="29" x2="32" y2="83" stroke="#6E1612" strokeWidth="0.8" opacity="0.55" />
      <rect x="23" y="82" width="18" height="6" rx="2" fill="#2A1E1C" stroke="#D4AF37" strokeWidth="1" />
      <line x1="32" y1="88" x2="32" y2="112" stroke="#D4AF37" strokeWidth="1.4" />
      <path d="M28 112 L32 128 L36 112 Z" fill="#C8322B" />
    </svg>
  </div>
);

/** Layered distant Guilin / Huangshan Karst Mountains SVG silhouette */
export const MountainSilhouetteFar: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 360"
    preserveAspectRatio="none"
    className={className}
  >
    <defs>
      <linearGradient id="mtFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#261D22" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#0B0A0C" stopOpacity="0.98" />
      </linearGradient>
    </defs>
    <path
      d="M0,360 L0,210 C80,190 130,105 215,120 C295,134 335,205 425,180 C515,154 575,55 660,72 C740,88 790,192 885,172 C975,152 1035,62 1125,85 C1210,107 1270,175 1350,150 C1395,136 1420,115 1440,122 L1440,360 Z"
      fill="url(#mtFar)"
    />
  </svg>
);

/** Midground ancient Chinese pagoda silhouette + cliffs */
export const PagodaCliffSilhouette: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 360"
    preserveAspectRatio="none"
    className={className}
  >
    <defs>
      <linearGradient id="mtMid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#161116" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#0B0A0C" stopOpacity="1" />
      </linearGradient>
    </defs>
    {/* Cliff ridges */}
    <path
      d="M0,360 L0,260 C110,230 190,190 310,220 C420,248 530,270 670,255 C790,242 910,205 1045,195 C1150,187 1235,148 1335,178 C1385,193 1418,215 1440,222 L1440,360 Z"
      fill="url(#mtMid)"
    />
    {/* Ancient curved-eave Chinese Pagoda perched on right cliff */}
    <g transform="translate(1155, 76)" fill="#110D11" stroke="#D4AF37" strokeOpacity="0.24" strokeWidth="0.9">
      {/* Spire */}
      <line x1="50" y1="0" x2="50" y2="16" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.5" />
      {/* Tier 1 roof */}
      <path d="M22,30 Q50,14 78,30 L72,34 Q50,24 28,34 Z" />
      <rect x="34" y="33" width="32" height="15" />
      {/* Warm glowing window */}
      <rect x="46" y="37" width="8" height="7" fill="#E4473E" opacity="0.7" stroke="none" />
      {/* Tier 2 roof */}
      <path d="M12,54 Q50,36 88,54 L80,59 Q50,48 20,59 Z" />
      <rect x="28" y="58" width="44" height="19" />
      <rect x="44" y="63" width="12" height="8" fill="#D4AF37" opacity="0.5" stroke="none" />
      {/* Tier 3 roof */}
      <path d="M2,84 Q50,62 98,84 L89,90 Q50,76 11,90 Z" />
      <rect x="22" y="89" width="56" height="28" />
    </g>
    {/* Distant Samurai Torii / Gate silhouette on left ridge */}
    <g transform="translate(128, 148)" fill="#120E12" stroke="#C8322B" strokeOpacity="0.3" strokeWidth="1">
      <path d="M0,12 Q42,2 84,12 L80,19 Q42,12 4,19 Z" />
      <rect x="12" y="25" width="60" height="6" />
      <rect x="20" y="18" width="7" height="58" />
      <rect x="57" y="18" width="7" height="58" />
    </g>
  </svg>
);

/** Foreground swaying bamboo silhouettes */
export const BambooForeground: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 420"
    preserveAspectRatio="none"
    className={className}
  >
    {/* Left bamboo stalks */}
    <g fill="#080709" opacity="0.92">
      <path d="M28,420 Q42,260 66,80 L73,82 Q50,260 39,420 Z" />
      <path d="M78,420 Q85,290 105,150 L111,152 Q92,290 88,420 Z" />
      {/* Bamboo leaves left */}
      <path d="M62,140 Q105,120 142,145 Q100,145 62,140 Z" />
      <path d="M56,195 Q18,170 0,188 Q32,200 56,195 Z" />
      <path d="M98,215 Q148,195 182,222 Q138,224 98,215 Z" />
      <path d="M46,268 Q96,252 130,278 Q88,280 46,268 Z" />
    </g>
    {/* Right bamboo stalks */}
    <g fill="#080709" opacity="0.92">
      <path d="M1412,420 Q1396,255 1370,70 L1362,72 Q1388,255 1400,420 Z" />
      <path d="M1355,420 Q1348,295 1326,165 L1319,167 Q1340,295 1344,420 Z" />
      {/* Bamboo leaves right */}
      <path d="M1374,132 Q1330,112 1288,136 Q1332,140 1374,132 Z" />
      <path d="M1382,190 Q1418,166 1440,180 Q1408,196 1382,190 Z" />
      <path d="M1332,226 Q1282,208 1245,235 Q1290,236 1332,226 Z" />
      <path d="M1388,274 Q1338,260 1305,286 Q1348,287 1388,274 Z" />
    </g>
  </svg>
);
