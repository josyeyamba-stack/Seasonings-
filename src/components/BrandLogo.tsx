import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showPattern?: boolean;
}

// Reusable SVG Traditional African Beadwork Border
export function TraditionalBorder({ className = "", height = 32 }: { className?: string; height?: number }) {
  return (
    <div className={`w-full overflow-hidden leading-none select-none ${className}`} style={{ height }}>
      <svg
        width="100%"
        height={height}
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="umafrika-beadwork"
            width="180"
            height="40"
            patternUnits="userSpaceOnUse"
            viewBox="0 0 180 40"
          >
            {/* Rich black background */}
            <rect width="180" height="40" fill="#0D0D0D" />

            {/* --- Downward-pointing triangles from top edge (y=0) --- */}
            {/* Hollow white nested triangle */}
            <polygon points="0,0 24,0 12,18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="4,0 20,0 12,12" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Solid Herbal Green triangle */}
            <polygon points="24,0 48,0 36,18" fill="#749E4D" />

            {/* Hollow Red nested triangle */}
            <polygon points="48,0 72,0 60,18" fill="none" stroke="#B83E26" strokeWidth="2.5" />
            <polygon points="52,0 68,0 60,12" fill="none" stroke="#B83E26" strokeWidth="1.5" />

            {/* Solid Gold/Yellow triangle */}
            <polygon points="72,0 96,0 84,18" fill="#E5A93B" />

            {/* Hollow white nested triangle */}
            <polygon points="96,0 120,0 108,18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="100,0 116,0 108,12" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Solid Dark/Charcoal triangle */}
            <polygon points="120,0 144,0 132,18" fill="#2E5A44" opacity="0.4" />

            {/* Hollow Red nested triangle */}
            <polygon points="144,0 168,0 156,18" fill="none" stroke="#B83E26" strokeWidth="2.5" />
            <polygon points="148,0 164,0 156,12" fill="none" stroke="#B83E26" strokeWidth="1.5" />

            {/* Solid Gold/Yellow */}
            <polygon points="168,0 192,0 180,18" fill="#E5A93B" />


            {/* --- Upward-pointing triangles from bottom edge (y=40) --- */}
            {/* Solid Gold/Yellow */}
            <polygon points="-12,40 12,40 0,22" fill="#E5A93B" />

            {/* Hollow Red nested triangle */}
            <polygon points="12,40 36,40 24,22" fill="none" stroke="#B83E26" strokeWidth="2.5" />
            <polygon points="16,40 32,40 24,28" fill="none" stroke="#B83E26" strokeWidth="1.5" />

            {/* Solid Herbal Green */}
            <polygon points="36,40 60,40 48,22" fill="#749E4D" />

            {/* Hollow White nested triangle */}
            <polygon points="60,40 84,40 72,22" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="64,40 80,40 72,28" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Solid Dark */}
            <polygon points="84,40 108,40 96,22" fill="#111111" />

            {/* Hollow Red nested */}
            <polygon points="108,40 132,40 120,22" fill="none" stroke="#B83E26" strokeWidth="2.5" />
            <polygon points="112,40 128,40 120,28" fill="none" stroke="#B83E26" strokeWidth="1.5" />

            {/* Solid Herbal Green */}
            <polygon points="132,40 156,40 144,22" fill="#749E4D" />

            {/* Hollow White nested */}
            <polygon points="156,40 180,40 168,22" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
            <polygon points="160,40 176,40 168,28" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#umafrika-beadwork)" />
      </svg>
    </div>
  );
}

export default function BrandLogo({ className = "", size = "md", showPattern = true }: BrandLogoProps) {
  // Scaling sizes
  const sizes = {
    sm: {
      container: "w-32",
      patternHeight: 12,
      titleText: "text-base tracking-normal",
      subtitleContainer: "py-0.5 px-2 -mt-0.5",
      subtitleText: "text-[9px] font-semibold",
    },
    md: {
      container: "w-44",
      patternHeight: 16,
      titleText: "text-2xl tracking-normal font-black",
      subtitleContainer: "py-1 px-4 -mt-1",
      subtitleText: "text-xs font-bold",
    },
    lg: {
      container: "w-60",
      patternHeight: 22,
      titleText: "text-3xl sm:text-4xl tracking-normal font-black",
      subtitleContainer: "py-1.5 px-6 -mt-1",
      subtitleText: "text-sm sm:text-base font-bold",
    },
    xl: {
      container: "w-80",
      patternHeight: 28,
      titleText: "text-4xl sm:text-5xl tracking-normal font-black",
      subtitleContainer: "py-2 px-8 -mt-1.5",
      subtitleText: "text-lg sm:text-xl font-bold",
    }
  };

  const config = sizes[size];

  return (
    <div className={`flex flex-col items-center justify-center select-none ${config.container} ${className}`}>
      {/* 1. Header Black Pattern Strip */}
      {showPattern && (
        <TraditionalBorder height={config.patternHeight} className="rounded-t-lg" />
      )}

      {/* 2. Brand Name Container - Bold solid black background precisely framing "UM'ΛFRIKΛ" */}
      <div className="w-full bg-[#0D0D0D] py-1 flex items-center justify-center border-x border-[#0D0D0D]">
        <span 
          className={`font-sans font-black text-white text-center leading-none ${config.titleText}`}
          style={{ letterSpacing: "0.03em" }}
        >
          UM'ΛFRIKΛ
        </span>
      </div>

      {/* 3. Herbal Green Pentagon Banner pointing downwards with "Seasonings" */}
      <div className="w-full flex justify-center relative z-10">
        <div 
          className={`bg-[#749E4D] text-white text-center leading-none shadow-sm flex items-center justify-center ${config.subtitleContainer}`}
          style={{
            clipPath: "polygon(0% 0%, 100% 0%, 100% 75%, 50% 100%, 0% 75%)",
            width: "82%",
            aspectRatio: "5.5 / 1.7",
          }}
        >
          <span className={`font-sans tracking-wide text-white ${config.subtitleText}`}>
            Seasonings
          </span>
        </div>
      </div>
    </div>
  );
}
