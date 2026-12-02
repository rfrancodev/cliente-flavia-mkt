import React, { useEffect, useRef, useState } from "react";
import { Users, TrendingUp, BarChart3 } from "lucide-react";

// Ícones vetorizados com cores fiéis das plataformas
export const InstagramIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="ig-grad" cx="20%" cy="100%" r="130%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#ig-grad)" />
    <circle cx="12" cy="12" r="4.2" stroke="white" strokeWidth="1.8" fill="none" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="white" />
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.88 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .54.04.79.1V9.92a6.34 6.34 0 00-.79-.05 6.34 6.34 0 106.34 6.34V9.05a8.16 8.16 0 004.76 1.52v-3.4c-.34 0-.68-.16-1-.48z" />
  </svg>
);

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
    <polygon points="10,8.5 16,12 10,15.5" fill="white" />
  </svg>
);

// Coroa Dourada de Destaque
export const WinnerCrown: React.FC<{ className?: string; isVisible?: boolean }> = ({
  className = "w-6 h-6",
  isVisible = true,
}) => (
  <div
    className={`transition-all duration-700 ease-out transform ${
      isVisible ? "scale-100 opacity-100 rotate-[-12deg]" : "scale-0 opacity-0 rotate-[-45deg]"
    }`}
  >
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M5 24L7 11L12.5 17L16 8L19.5 17L25 11L27 24H5Z"
        fill="#FCD34D"
        stroke="#1E1E1E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M5 24H27V26C27 26.5 26.5 27 26 27H6C5.5 27 5 26.5 5 26V24Z"
        fill="#F59E0B"
        stroke="#1E1E1E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="10.5" r="1.8" fill="#FDE68A" stroke="#1E1E1E" strokeWidth="1.5" />
      <circle cx="16" cy="7.5" r="2.2" fill="#FDE68A" stroke="#1E1E1E" strokeWidth="1.5" />
      <circle cx="25" cy="10.5" r="1.8" fill="#FDE68A" stroke="#1E1E1E" strokeWidth="1.5" />
      <ellipse cx="16" cy="20" rx="6" ry="1.8" fill="#FEF08A" opacity="0.6" />
    </svg>
  </div>
);

interface DonutSlice {
  percentage: number;
  label: string;
  color: string;
  fillGradientId?: string;
}

interface PureDonutChartProps {
  slices: DonutSlice[];
  centerValue: string;
  centerSub: string;
  gradientDefs?: React.ReactNode;
  progress: number;
}

const PureDonutChart: React.FC<PureDonutChartProps> = ({
  slices,
  centerValue,
  centerSub,
  gradientDefs,
  progress,
}) => {
  const size = 190;
  const center = size / 2;
  const outerR = 82;
  const innerR = 48;
  const textR = (outerR + innerR) / 2;

  let accumulatedAngle = 0;

  const paths = slices.map((slice, idx) => {
    const animatedPercentage = slice.percentage * progress;
    if (animatedPercentage <= 0.01) return null;

    const safePercentage = Math.min(Math.max(animatedPercentage, 0.05), 99.8);
    const sliceAngle = (safePercentage / 100) * 2 * Math.PI;
    const startAngle = accumulatedAngle;
    const endAngle = accumulatedAngle + sliceAngle;
    accumulatedAngle = endAngle;

    const xOut1 = center + outerR * Math.sin(startAngle);
    const yOut1 = center - outerR * Math.cos(startAngle);
    const xOut2 = center + outerR * Math.sin(endAngle);
    const yOut2 = center - outerR * Math.cos(endAngle);

    const xIn1 = center + innerR * Math.sin(startAngle);
    const yIn1 = center - innerR * Math.cos(startAngle);
    const xIn2 = center + innerR * Math.sin(endAngle);
    const yIn2 = center - innerR * Math.cos(endAngle);

    const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;

    const pathData = [
      `M ${xOut1.toFixed(2)} ${yOut1.toFixed(2)}`,
      `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${xOut2.toFixed(2)} ${yOut2.toFixed(2)}`,
      `L ${xIn2.toFixed(2)} ${yIn2.toFixed(2)}`,
      `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${xIn1.toFixed(2)} ${yIn1.toFixed(2)}`,
      "Z",
    ].join(" ");

    const midAngle = startAngle + sliceAngle / 2;
    const isTiny = slice.percentage < 3;
    const labelR = isTiny ? outerR + 14 : textR;
    const textX =
      center + labelR * Math.sin(midAngle) + (isTiny ? (Math.sin(midAngle) >= 0 ? 6 : -6) : 0);
    const textY = center - labelR * Math.cos(midAngle) + (isTiny ? -4 : 0);

    const labelOpacity = Math.max(0, Math.min(1, (progress - 0.35) / 0.65));

    return (
      <g key={idx} style={{ opacity: Math.min(1, progress * 1.5) }}>
        <path
          d={pathData}
          fill={slice.fillGradientId ? `url(#${slice.fillGradientId})` : slice.color}
          stroke="#FAF7F2"
          strokeWidth="1.5"
        />
        {isTiny && labelOpacity > 0 && (
          <line
            x1={center + (outerR - 2) * Math.sin(midAngle)}
            y1={center - (outerR - 2) * Math.cos(midAngle)}
            x2={center + (outerR + 7) * Math.sin(midAngle)}
            y2={center - (outerR + 7) * Math.cos(midAngle)}
            stroke="#A8A29E"
            strokeWidth="1"
            strokeDasharray="1.5 1.5"
            opacity={labelOpacity}
          />
        )}
        {labelOpacity > 0 && (
          <text
            x={textX}
            y={textY}
            textAnchor="middle"
            dominantBaseline="central"
            fill={isTiny ? "#57534E" : "#FFFFFF"}
            fontSize={isTiny ? "9" : "9.5"}
            fontWeight="bold"
            opacity={labelOpacity}
            className="select-none pointer-events-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
          >
            {slice.label}
          </text>
        )}
      </g>
    );
  });

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        <defs>{gradientDefs}</defs>
        <circle
          cx={center}
          cy={center}
          r={(outerR + innerR) / 2}
          stroke="#EDE6DB"
          strokeWidth={outerR - innerR}
          fill="none"
          opacity={0.4}
        />
        {paths}
      </svg>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center transition-all duration-500 ease-out"
        style={{
          transform: `scale(${0.85 + 0.15 * progress})`,
          opacity: Math.min(1, progress * 1.3),
        }}
      >
        <span className="text-xl sm:text-2xl font-serif font-black text-stone-900 leading-none tracking-tight tabular-nums">
          {centerValue}
        </span>
        {centerSub && (
          <span className="text-[10px] font-bold tracking-widest text-stone-500 uppercase mt-0.5">
            {centerSub}
          </span>
        )}
      </div>
    </div>
  );
};

interface PlatformMetricDetail {
  label: string;
  value: string;
}

interface PlatformData {
  id: "instagram" | "tiktok" | "youtube";
  name: string;
  primaryRate: string;
  primaryRateLabel: string;
  primaryRateStatus?: string;
  audienceValue: string;
  audienceLabel: string;
  averagesTitle: string;
  averages: PlatformMetricDetail[];
}

const PLATFORM_METRICS: PlatformData[] = [
  {
    id: "instagram",
    name: "Instagram",
    primaryRate: "326,7%",
    primaryRateLabel: "Taxa de engajamento",
    primaryRateStatus: "Alto",
    audienceValue: "10,13K",
    audienceLabel: "Seguidores",
    averagesTitle: "Média de engajamento",
    averages: [
      { label: "Visualizações", value: "876,25" },
      { label: "Alcance", value: "500,5" },
      { label: "Curtidas", value: "106,09" },
      { label: "Compartilhamentos", value: "1,5 Mil" },
      { label: "Comentários", value: "53,95" },
    ],
  },
  {
    id: "tiktok",
    name: "TikTok",
    primaryRate: "9,5%",
    primaryRateLabel: "Taxa de engajamento",
    primaryRateStatus: "Alto",
    audienceValue: "2,19K",
    audienceLabel: "Seguidores",
    averagesTitle: "Média de engajamento",
    averages: [
      { label: "Visualizações", value: "187,06" },
      { label: "Compartilhamentos", value: "3,44" },
      { label: "Vídeos", value: "36" },
      { label: "Curtidas", value: "10,81" },
      { label: "Comentários", value: "1,5" },
    ],
  },
  {
    id: "youtube",
    name: "YouTube",
    primaryRate: "0,5%",
    primaryRateLabel: "Retenção do público",
    audienceValue: "19",
    audienceLabel: "Inscritos no canal",
    averagesTitle: "Média de engajamento",
    averages: [
      { label: "Tempo de visualização", value: "23,8 horas" },
      { label: "Visualizações", value: "342,53" },
      { label: "Curtidas", value: "2,27" },
      { label: "Compartilhamentos", value: "0,93" },
    ],
  },
];

export const UgcMetricsGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState<"todas" | "instagram" | "tiktok" | "youtube">("todas");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Animação fluida única na entrada da seção, mantendo os dados 100% nítidos para leitura
  useEffect(() => {
    if (!hasEnteredView) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }

    let animationFrameId: number;
    let start: number | null = null;
    const drawDuration = 1600;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const t = Math.min(elapsed / drawDuration, 1);
      const easeVal = 1 - Math.pow(1 - t, 3);
      setProgress(easeVal);

      if (t < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setProgress(1);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasEnteredView]);

  const countInteger = (target: number) => {
    if (!hasEnteredView) return "0";
    if (progress >= 1) return target.toLocaleString("pt-BR");
    return Math.round(target * progress).toLocaleString("pt-BR");
  };

  const countDecimalK = (target: number, decimals: number = 2) => {
    if (!hasEnteredView) return `0,${"0".repeat(decimals)}K`;
    const val = progress >= 1 ? target : target * progress;
    return val.toFixed(decimals).replace(".", ",") + "K";
  };

  const countPercent = (target: number, decimals: number = 1) => {
    if (!hasEnteredView) return `0,${"0".repeat(decimals)}%`;
    const val = progress >= 1 ? target : target * progress;
    return val.toFixed(decimals).replace(".", ",") + "%";
  };

  const renderPlatformIcon = (id: PlatformData["id"], sizeClass = "w-5 h-5") => {
    if (id === "instagram") return <InstagramIcon className={sizeClass} />;
    if (id === "tiktok") return <TikTokIcon className={`${sizeClass} text-stone-900`} />;
    return <YouTubeIcon className={sizeClass} />;
  };

  const visiblePlatforms =
    selectedPlatform === "todas"
      ? PLATFORM_METRICS
      : PLATFORM_METRICS.filter((p) => p.id === selectedPlatform);

  return (
    <div ref={containerRef} className="w-full max-w-6xl mx-auto space-y-8">
      {/* LINHA SUPERIOR: VISÃO CONSOLIDADA (SEGUIDORES + TAXA DE ENGAJAMENTO) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {/* CARD 1: SEGUIDORES TOTAL */}
        <div
          className={`bg-[#FAF7F2] rounded-[28px] p-6 sm:p-7 border border-[#E9E2D8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-700 ease-out transform ${
            hasEnteredView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="flex items-center gap-2.5 pb-4 border-b border-stone-200/70">
            <Users className="w-5 h-5 text-stone-900 shrink-0" />
            <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg tracking-wide uppercase">
              Comunidade Total: 12,3K
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-5">
            <div className="sm:col-span-6 space-y-4">
              {/* Instagram */}
              <div>
                <div className="flex items-center gap-2">
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countDecimalK(10.13, 2)}
                  </span>
                  <div className="-mt-3 ml-0.5">
                    <WinnerCrown className="w-7 h-7 drop-shadow-sm" isVisible={progress > 0.7} />
                  </div>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  Instagram · Seguidores
                </span>
              </div>

              {/* TikTok */}
              <div>
                <div className="flex items-center gap-2">
                  <TikTokIcon className="w-4 h-4 shrink-0 text-stone-900" />
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countDecimalK(2.19, 2)}
                  </span>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  TikTok · Seguidores
                </span>
              </div>

              {/* YouTube */}
              <div>
                <div className="flex items-center gap-2">
                  <YouTubeIcon className="w-4 h-4 shrink-0" />
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countInteger(19)}
                  </span>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  YouTube · Inscritos no canal
                </span>
              </div>
            </div>

            <div className="sm:col-span-6 flex justify-center">
              <PureDonutChart
                progress={progress}
                centerValue="12,3K"
                centerSub="TOTAL"
                gradientDefs={
                  <>
                    <linearGradient id="seg-ig" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FB7185" />
                      <stop offset="100%" stopColor="#E11D48" />
                    </linearGradient>
                    <linearGradient id="seg-tt" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#A855F7" />
                      <stop offset="100%" stopColor="#6366F1" />
                    </linearGradient>
                  </>
                }
                slices={[
                  { percentage: 0.2, label: "0,2%", color: "#EF4444" },
                  { percentage: 82.1, label: "82,1%", color: "#E11D48", fillGradientId: "seg-ig" },
                  { percentage: 17.7, label: "17,7%", color: "#6366F1", fillGradientId: "seg-tt" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* CARD 2: TAXA DE ENGAJAMENTO & RETENÇÃO */}
        <div
          className={`bg-[#FAF7F2] rounded-[28px] p-6 sm:p-7 border border-[#E9E2D8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-700 ease-out transform ${
            hasEnteredView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "120ms" }}
        >
          <div className="flex items-center gap-2.5 pb-4 border-b border-stone-200/70">
            <TrendingUp className="w-5 h-5 text-stone-900 shrink-0" />
            <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg tracking-wide uppercase">
              Taxa de Engajamento & Retenção
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end pt-5">
            <div className="sm:col-span-5 space-y-4 pb-1">
              {/* Instagram */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countPercent(326.7, 1)}
                  </span>
                  <div className="-mt-3 ml-0.5">
                    <WinnerCrown className="w-7 h-7 drop-shadow-sm" isVisible={progress > 0.7} />
                  </div>
                </div>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  Instagram · <strong className="text-emerald-700 font-semibold">Alto</strong>
                </span>
              </div>

              {/* TikTok */}
              <div>
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight block tabular-nums">
                  {countPercent(9.5, 1)}
                </span>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  TikTok · <strong className="text-emerald-700 font-semibold">Alto</strong>
                </span>
              </div>

              {/* YouTube */}
              <div>
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight block tabular-nums">
                  {countPercent(0.5, 1)}
                </span>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  YouTube · Retenção do público
                </span>
              </div>
            </div>

            {/* Gráfico de Barras Verticais */}
            <div className="sm:col-span-7 flex items-end justify-center gap-4 sm:gap-5 h-[210px] pt-2">
              {/* BARRA 1: Instagram */}
              <div className="flex flex-col items-center justify-end h-full flex-1 max-w-[76px]">
                <div
                  className="w-full bg-gradient-to-t from-purple-700 via-purple-600 to-indigo-500 rounded-t-2xl rounded-b-lg flex flex-col items-center justify-start pt-3.5 p-1 shadow-sm origin-bottom"
                  style={{
                    height: "92%",
                    transform: `scaleY(${progress})`,
                  }}
                >
                  <div
                    className="flex flex-col items-center transition-opacity duration-500"
                    style={{ opacity: progress > 0.45 ? 1 : 0 }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                    <span className="text-[11px] font-bold text-white tracking-tight mt-1 tabular-nums">
                      326,7%
                    </span>
                  </div>
                </div>
              </div>

              {/* BARRA 2: TikTok */}
              <div className="flex flex-col items-center justify-end h-full flex-1 max-w-[76px]">
                <div
                  className="flex flex-col items-center mb-1.5 transition-all duration-500"
                  style={{
                    opacity: progress > 0.45 ? 1 : 0,
                    transform: `translateY(${progress > 0.45 ? "0px" : "8px"})`,
                  }}
                >
                  <TikTokIcon className="w-6 h-6 text-stone-900" />
                  <span className="text-[11px] font-bold text-stone-900 mt-0.5 tabular-nums">
                    9,5%
                  </span>
                </div>
                <div
                  className="w-full bg-stone-950 rounded-t-2xl rounded-b-lg shadow-sm origin-bottom"
                  style={{
                    height: "32%",
                    transform: `scaleY(${progress})`,
                  }}
                />
              </div>

              {/* BARRA 3: YouTube */}
              <div className="flex flex-col items-center justify-end h-full flex-1 max-w-[76px]">
                <div
                  className="flex flex-col items-center mb-1.5 transition-all duration-500"
                  style={{
                    opacity: progress > 0.45 ? 1 : 0,
                    transform: `translateY(${progress > 0.45 ? "0px" : "8px"})`,
                  }}
                >
                  <YouTubeIcon className="w-6 h-6" />
                  <span className="text-[11px] font-bold text-stone-900 mt-0.5 tabular-nums">
                    0,5%
                  </span>
                </div>
                <div
                  className="w-full bg-[#FF0000] rounded-t-2xl rounded-b-lg shadow-sm origin-bottom"
                  style={{
                    height: "14%",
                    transform: `scaleY(${progress})`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LINHA INFERIOR: DETALHAMENTO COMPLETO POR PLATAFORMA (MÉDIA DE ENGAJAMENTO) */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-stone-800">
            <BarChart3 className="w-4 h-4 text-brand-gold-600 shrink-0" />
            <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
              Média de Engajamento por Plataforma
            </h3>
          </div>

          {/* Seletor interativo de plataforma */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#EDE5D8] rounded-xl self-start sm:self-auto">
            {[
              { id: "todas", label: "Todas" },
              { id: "instagram", label: "Instagram" },
              { id: "tiktok", label: "TikTok" },
              { id: "youtube", label: "YouTube" },
            ].map((tab) => {
              const isActive = selectedPlatform === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setSelectedPlatform(tab.id as "todas" | "instagram" | "tiktok" | "youtube")
                  }
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-stone-900 text-stone-50 shadow-sm"
                      : "text-stone-700 hover:text-stone-950"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            visiblePlatforms.length === 1 ? "max-w-2xl mx-auto" : "lg:grid-cols-3"
          }`}
        >
          {visiblePlatforms.map((platform) => (
            <div
              key={platform.id}
              className="bg-[#FAF7F2] rounded-[24px] p-6 border border-[#E9E2D8] shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-5"
            >
              {/* Cabeçalho da Plataforma */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200/70">
                <div className="flex items-center gap-2.5">
                  {renderPlatformIcon(platform.id, "w-5 h-5 shrink-0")}
                  <h4 className="font-serif font-bold text-lg text-stone-900">
                    {platform.name}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="font-serif text-lg font-bold text-stone-900 tabular-nums block leading-tight">
                    {platform.audienceValue}
                  </span>
                  <span className="text-[11px] text-stone-500 font-medium">
                    {platform.audienceLabel}
                  </span>
                </div>
              </div>

              {/* Destaque Principal da Plataforma */}
              <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-stone-200/60">
                <div>
                  <span className="text-xs text-stone-500 font-medium block">
                    {platform.primaryRateLabel}
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                      {platform.primaryRate}
                    </span>
                    {platform.primaryRateStatus && (
                      <span className="text-xs font-semibold text-emerald-700">
                        · {platform.primaryRateStatus}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Grade de Médias de Engajamento */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 block">
                  {platform.averagesTitle}
                </span>

                <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
                  {platform.averages.map((item) => (
                    <div
                      key={item.label}
                      className="pt-2 border-t border-stone-200/60"
                    >
                      <span className="text-base sm:text-lg font-serif font-bold text-stone-900 tabular-nums block leading-snug">
                        {item.value}
                      </span>
                      <span className="text-xs text-stone-500 font-medium block mt-0.5">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
