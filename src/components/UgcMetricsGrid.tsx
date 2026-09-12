import React, { useEffect, useRef, useState } from "react";
import { Users, MessageCircle, Eye, TrendingUp } from "lucide-react";

// Ícones vetorizados com cores fiéis das plataformas
export const InstagramIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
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
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.88 2.89 2.89 0 01-2.88-2.88 2.89 2.89 0 012.88-2.88c.28 0 .54.04.79.1V9.92a6.34 6.34 0 00-.79-.05 6.34 6.34 0 106.34 6.34V9.05a8.16 8.16 0 004.76 1.52v-3.4c-.34 0-.68-.16-1-.48z" />
  </svg>
);

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
    <polygon points="10,8.5 16,12 10,15.5" fill="white" />
  </svg>
);

// Coroa Dourada de Destaque com animação de pouso elástico
export const WinnerCrown: React.FC<{ className?: string; isVisible?: boolean }> = ({
  className = "w-6 h-6",
  isVisible = true,
}) => (
  <div
    className={`transition-all duration-700 ease-out transform ${
      isVisible ? "scale-100 opacity-100 rotate-[-12deg]" : "scale-0 opacity-0 rotate-[-45deg]"
    }`}
  >
    <svg viewBox="0 0 32 32" className={className} fill="none">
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

// Interface para fatias da rosca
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
  progress: number; // 0 a 1 sincronizado com o IntersectionObserver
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

  // Calcula o ângulo total acumulado com base no progresso da animação radial (0 a 2*PI)
  let accumulatedAngle = 0;

  const paths = slices.map((slice, idx) => {
    // Escala cada fatia proporcionalmente ao progresso
    const animatedPercentage = slice.percentage * progress;
    if (animatedPercentage <= 0.01) return null;

    const safePercentage = Math.min(Math.max(animatedPercentage, 0.05), 99.8);
    const sliceAngle = (safePercentage / 100) * 2 * Math.PI;
    const startAngle = accumulatedAngle;
    const endAngle = accumulatedAngle + sliceAngle;
    accumulatedAngle = endAngle;

    // Coordenadas dos arcos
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

    // Posição para o texto de porcentagem
    const midAngle = startAngle + sliceAngle / 2;
    const isTiny = slice.percentage < 3;
    const labelR = isTiny ? outerR + 14 : textR;
    const textX = center + labelR * Math.sin(midAngle) + (isTiny ? (Math.sin(midAngle) >= 0 ? 6 : -6) : 0);
    const textY = center - labelR * Math.cos(midAngle) + (isTiny ? -4 : 0);

    // Opacidade dos textos cresce conforme a animação chega na reta final
    const labelOpacity = Math.max(0, Math.min(1, (progress - 0.35) / 0.65));

    return (
      <g key={idx} style={{ opacity: Math.min(1, progress * 1.5) }}>
        <path
          d={pathData}
          fill={slice.fillGradientId ? `url(#${slice.fillGradientId})` : slice.color}
          stroke="#FAF7F2"
          strokeWidth="1.5"
        />
        {/* Linha indicadora para fatias diminutas */}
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
        {/* Trilho de fundo sutil enquanto desenha */}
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
      {/* Texto Central do Donut animado */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center transition-all duration-500 ease-out"
        style={{
          transform: `scale(${0.8 + 0.2 * progress})`,
          opacity: Math.min(1, progress * 1.3),
        }}
      >
        <span className="text-xl sm:text-2xl font-serif font-black text-stone-900 leading-none tracking-tight">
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

export const UgcMetricsGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [progress, setProgress] = useState(0);
  const [contentOpacity, setContentOpacity] = useState(1);

  // IntersectionObserver para detectar entrada e visibilidade na tela
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          setIsInView(true);
        } else {
          setIsInView(false);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Animação contínua em loop:
  // 1. Carregamento suave e lento (2.8s)
  // 2. Intervalo de leitura estática no ápice (5.5s - tempo ideal para assimilação)
  // 3. Dissolução suave e reinício do ciclo (450ms)
  useEffect(() => {
    if (!isInView) return;

    let animationFrameId: number;
    let timeoutId: NodeJS.Timeout;
    let isCancelled = false;

    const drawDuration = 2800; // 2.8s de animação suave
    const pauseDuration = 5500; // 5.5s de pausa no ápice para leitura perfeita
    const resetFadeDuration = 450; // 450ms de dissolução suave

    const runCycle = () => {
      let start: number | null = null;
      setContentOpacity(1);

      const step = (timestamp: number) => {
        if (isCancelled) return;
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const t = Math.min(elapsed / drawDuration, 1);

        // Easing suave e cinematográfico
        const easeVal = 1 - Math.pow(1 - t, 2.5);
        setProgress(easeVal);

        if (t < 1) {
          animationFrameId = requestAnimationFrame(step);
        } else {
          setProgress(1);

          // Pausa de 5.5s para o usuário ler tranquilamente todos os números e gráficos
          timeoutId = setTimeout(() => {
            if (isCancelled) return;

            // Dissolução suave antes de reiniciar
            setContentOpacity(0.15);

            timeoutId = setTimeout(() => {
              if (isCancelled) return;
              setProgress(0);

              timeoutId = setTimeout(() => {
                if (isCancelled) return;
                setContentOpacity(1);
                runCycle();
              }, 120);
            }, resetFadeDuration);
          }, pauseDuration);
        }
      };

      animationFrameId = requestAnimationFrame(step);
    };

    runCycle();

    return () => {
      isCancelled = true;
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
    };
  }, [isInView]);

  // Funções formatadoras para o efeito Count-Up
  const countInteger = (target: number) => {
    if (!isInView) return "0";
    if (progress >= 1) return target.toLocaleString("pt-BR");
    return Math.round(target * progress).toLocaleString("pt-BR");
  };

  const countDecimalK = (target: number) => {
    if (!isInView) return "0,0K";
    if (progress >= 1) return target.toFixed(1).replace(".", ",") + "K";
    return (target * progress).toFixed(1).replace(".", ",") + "K";
  };

  const countPercent = (target: number, decimals: number = 1) => {
    if (!isInView) return "0,0%";
    if (progress >= 1) return target.toFixed(decimals).replace(".", ",") + "%";
    return (target * progress).toFixed(decimals).replace(".", ",") + "%";
  };

  return (
    <div ref={containerRef} className="w-full max-w-5xl mx-auto">
      {/* Grid 2x2 Fiel ao Protótipo com animação de entrada escalonada (Staggered) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        
        {/* ========================================================= */}
        {/* CARD 1: SEGUIDORES */}
        {/* ========================================================= */}
        <div
          className={`bg-[#FAF7F2] rounded-[30px] p-6 sm:p-7 border border-[#E9E2D8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-1000 ease-out transform ${
            hasEnteredView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "0ms" }}
        >
          {/* Header do Card */}
          <div className="flex items-center gap-2.5 pb-4 border-b border-stone-200/60">
            <Users className="w-5 h-5 text-stone-900 shrink-0" />
            <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg tracking-wide uppercase">
              Seguidores Total: 11K
            </h3>
          </div>

          {/* Conteúdo: Lista à esquerda + Rosca à direita */}
          <div
            className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-5 transition-opacity duration-500 ease-in-out"
            style={{ opacity: contentOpacity }}
          >
            {/* Lista com métricas */}
            <div className="sm:col-span-6 space-y-4">
              {/* Instagram (Vencedor com Coroa) */}
              <div className="relative">
                <div className="flex items-center gap-2">
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countInteger(8802)}
                  </span>
                  {/* Coroa com animação de pouso quando progresso > 0.75 */}
                  <div className="-mt-3 ml-0.5">
                    <WinnerCrown className="w-7 h-7 drop-shadow-sm" isVisible={progress > 0.75} />
                  </div>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  Instagram
                </span>
              </div>

              {/* TikTok */}
              <div>
                <div className="flex items-center gap-2">
                  <TikTokIcon className="w-4 h-4 shrink-0 text-stone-900" />
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countInteger(2133)}
                  </span>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  TikTok
                </span>
              </div>

              {/* YouTube */}
              <div>
                <div className="flex items-center gap-2">
                  <YouTubeIcon className="w-4 h-4 shrink-0" />
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countInteger(15)}
                  </span>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  YouTube
                </span>
              </div>
            </div>

            {/* Donut Chart Animado */}
            <div className="sm:col-span-6 flex justify-center">
              <PureDonutChart
                progress={progress}
                centerValue="11K"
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
                  { percentage: 0.1, label: "0,1%", color: "#EF4444" },
                  { percentage: 80.4, label: "80,4%", color: "#E11D48", fillGradientId: "seg-ig" },
                  { percentage: 19.5, label: "19,5%", color: "#6366F1", fillGradientId: "seg-tt" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CARD 2: ENGAJAMENTO NOS ÚLTIMOS 28 DIAS */}
        {/* ========================================================= */}
        <div
          className={`bg-[#FAF7F2] rounded-[30px] p-6 sm:p-7 border border-[#E9E2D8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-1000 ease-out transform ${
            hasEnteredView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          {/* Header do Card */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-200/60">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-5 h-5 text-stone-900 shrink-0" />
              <div>
                <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg tracking-wide uppercase">
                  Engajamento Total: 37,2K
                </h3>
                <span className="text-[11px] text-stone-500 font-serif italic block -mt-0.5">
                  Engajamento em K
                </span>
              </div>
            </div>
          </div>

          {/* Conteúdo: Lista à esquerda + Rosca à direita */}
          <div
            className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-5 transition-opacity duration-500 ease-in-out"
            style={{ opacity: contentOpacity }}
          >
            {/* Lista */}
            <div className="sm:col-span-6 space-y-4">
              {/* Instagram com Coroa */}
              <div className="relative">
                <div className="flex items-center gap-2">
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countDecimalK(36.9)}
                  </span>
                  <div className="-mt-3 ml-0.5">
                    <WinnerCrown className="w-7 h-7 drop-shadow-sm" isVisible={progress > 0.75} />
                  </div>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  Instagram
                </span>
              </div>

              {/* TikTok */}
              <div>
                <div className="flex items-center gap-2">
                  <TikTokIcon className="w-4 h-4 shrink-0 text-stone-900" />
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countInteger(240)}
                  </span>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  TikTok
                </span>
              </div>

              {/* YouTube */}
              <div>
                <div className="flex items-center gap-2">
                  <YouTubeIcon className="w-4 h-4 shrink-0" />
                  <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countInteger(32)}
                  </span>
                </div>
                <span className="text-xs text-stone-500 font-medium pl-6 block -mt-0.5">
                  YouTube
                </span>
              </div>
            </div>

            {/* Donut Chart (Dominado pelo Instagram 99,3%) */}
            <div className="sm:col-span-6 flex justify-center">
              <PureDonutChart
                progress={progress}
                centerValue="37,2K"
                centerSub="TOTAL"
                gradientDefs={
                  <linearGradient id="eng-ig" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="50%" stopColor="#C026D3" />
                    <stop offset="100%" stopColor="#F43F5E" />
                  </linearGradient>
                }
                slices={[
                  { percentage: 0.1, label: "0,1%", color: "#EF4444" },
                  { percentage: 0.6, label: "0,6%", color: "#18181B" },
                  { percentage: 99.3, label: "99,3%", color: "#C026D3", fillGradientId: "eng-ig" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CARD 3: IMPRESSÕES NOS ÚLTIMOS 28 DIAS */}
        {/* ========================================================= */}
        <div
          className={`bg-[#FAF7F2] rounded-[30px] p-6 sm:p-7 border border-[#E9E2D8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-1000 ease-out transform ${
            hasEnteredView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          {/* Header do Card */}
          <div className="flex items-center gap-2.5 pb-4 border-b border-stone-200/60">
            <Eye className="w-5 h-5 text-stone-900 shrink-0" />
            <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg tracking-wide uppercase">
              Impressões Total: 19,5K
            </h3>
          </div>

          {/* Conteúdo: Lista à esquerda + Rosca à direita */}
          <div
            className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-5 transition-opacity duration-500 ease-in-out"
            style={{ opacity: contentOpacity }}
          >
            {/* Lista */}
            <div className="sm:col-span-6 space-y-4">
              {/* Instagram com Coroa */}
              <div className="relative">
                <div className="flex items-center gap-2">
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countDecimalK(16.6)}
                  </span>
                  <div className="-mt-3 ml-0.5">
                    <WinnerCrown className="w-7 h-7 drop-shadow-sm" isVisible={progress > 0.75} />
                  </div>
                </div>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  Instagram
                </span>
              </div>

              {/* TikTok */}
              <div>
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight block tabular-nums">
                  {countInteger(1381)}
                </span>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  TikTok
                </span>
              </div>

              {/* YouTube */}
              <div>
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight block tabular-nums">
                  {countInteger(1462)}
                </span>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  YouTube
                </span>
              </div>
            </div>

            {/* Donut Chart: Instagram 85,4%, YouTube 7,5%, TikTok 7,1% */}
            <div className="sm:col-span-6 flex justify-center">
              <PureDonutChart
                progress={progress}
                centerValue="19,5K"
                centerSub="TOTAL"
                slices={[
                  { percentage: 7.5, label: "7,5%", color: "#EA580C" },
                  { percentage: 85.4, label: "85,4%", color: "#DB2777" },
                  { percentage: 7.1, label: "7,1%", color: "#18181B" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CARD 4: TAXA DE ENGAJAMENTO COM BARRAS ANIMADAS */}
        {/* ========================================================= */}
        <div
          className={`bg-[#FAF7F2] rounded-[30px] p-6 sm:p-7 border border-[#E9E2D8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between transition-all duration-1000 ease-out transform ${
            hasEnteredView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          {/* Header do Card */}
          <div className="flex items-center gap-2.5 pb-4 border-b border-stone-200/60">
            <TrendingUp className="w-5 h-5 text-stone-900 shrink-0" />
            <h3 className="font-serif font-bold text-stone-900 text-base sm:text-lg tracking-wide uppercase">
              Taxa de Engajamento
            </h3>
          </div>

          {/* Conteúdo: Lista à esquerda + Gráfico de Barras Verticais à direita */}
          <div
            className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end pt-5 transition-opacity duration-500 ease-in-out"
            style={{ opacity: contentOpacity }}
          >
            {/* Lista */}
            <div className="sm:col-span-5 space-y-4 pb-1">
              {/* Instagram com Coroa */}
              <div className="relative">
                <div className="flex items-center gap-2">
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight tabular-nums">
                    {countPercent(222.2, 1)}
                  </span>
                  <div className="-mt-3 ml-0.5">
                    <WinnerCrown className="w-7 h-7 drop-shadow-sm" isVisible={progress > 0.75} />
                  </div>
                </div>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  Instagram
                </span>
              </div>

              {/* TikTok */}
              <div>
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight block tabular-nums">
                  {countPercent(17.38, 2)}
                </span>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  TikTok
                </span>
              </div>

              {/* YouTube */}
              <div>
                <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight block tabular-nums">
                  {countPercent(2.19, 2)}
                </span>
                <span className="text-xs text-stone-500 font-medium block -mt-0.5">
                  YouTube
                </span>
              </div>
            </div>

            {/* Gráfico de Barras Verticais Proporcionais Animadas (Crescimento sincronizado com o loop) */}
            <div className="sm:col-span-7 flex items-end justify-center gap-4 sm:gap-5 h-[210px] pt-2">
              
              {/* BARRA 1: Instagram (Alta, Gradiente Roxo/Índigo) */}
              <div className="flex flex-col items-center justify-end h-full flex-1 max-w-[70px]">
                <div
                  className="w-full bg-gradient-to-t from-purple-700 via-purple-600 to-indigo-500 rounded-t-2xl rounded-b-lg flex flex-col items-center justify-start pt-3.5 p-1 shadow-sm origin-bottom"
                  style={{
                    height: "90%",
                    transform: `scaleY(${progress})`,
                  }}
                >
                  {/* Ícone Instagram Branco e rótulo */}
                  <div
                    className="flex flex-col items-center transition-opacity duration-700"
                    style={{ opacity: progress > 0.45 ? 1 : 0 }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                    <span className="text-[11px] font-bold text-white tracking-tight mt-1">
                      222,2%
                    </span>
                  </div>
                </div>
              </div>

              {/* BARRA 2: TikTok (Média, Preto) */}
              <div className="flex flex-col items-center justify-end h-full flex-1 max-w-[70px]">
                {/* Logo e porcentagem no topo com fade-in */}
                <div
                  className="flex flex-col items-center mb-1.5 transition-all duration-500"
                  style={{
                    opacity: progress > 0.45 ? 1 : 0,
                    transform: `translateY(${progress > 0.45 ? "0px" : "8px"})`,
                  }}
                >
                  <TikTokIcon className="w-6 h-6 text-stone-900" />
                  <span className="text-[11px] font-bold text-stone-900 mt-0.5">
                    17,38%
                  </span>
                </div>
                {/* Barra sólida preta crescendo sincronizada */}
                <div
                  className="w-full bg-black rounded-t-2xl rounded-b-lg shadow-sm origin-bottom"
                  style={{
                    height: "36%",
                    transform: `scaleY(${progress})`,
                  }}
                />
              </div>

              {/* BARRA 3: YouTube (Baixa, Vermelho) */}
              <div className="flex flex-col items-center justify-end h-full flex-1 max-w-[70px]">
                {/* Logo e porcentagem no topo com fade-in */}
                <div
                  className="flex flex-col items-center mb-1.5 transition-all duration-500"
                  style={{
                    opacity: progress > 0.45 ? 1 : 0,
                    transform: `translateY(${progress > 0.45 ? "0px" : "8px"})`,
                  }}
                >
                  <YouTubeIcon className="w-6 h-6" />
                  <span className="text-[11px] font-bold text-stone-900 mt-0.5">
                    2,19%
                  </span>
                </div>
                {/* Barra sólida vermelha crescendo sincronizada */}
                <div
                  className="w-full bg-[#FF0000] rounded-t-2xl rounded-b-lg shadow-sm origin-bottom"
                  style={{
                    height: "18%",
                    transform: `scaleY(${progress})`,
                  }}
                />
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
