import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Video,
  Play,
  ChevronRight,
  X,
  ExternalLink,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { IMAGES } from "../assets/images";
import { UGC_COPY } from "../ugcCopy";

export interface UgcVideoItem {
  id: string;
  title: string;
  format: string;
  tag: string;
  cover: string;
  youtubeId?: string;
}

export interface UgcVideoPortfolioProps {
  id?: string;
  className?: string;
  /**
   * Callback opcional para quando o usuário clicar em ver mais detalhes no Mídia Kit UGC
   */
  onNavigateToUgc?: () => void;
  /**
   * Se true, exibe um banner CTA direcionando para a página completa de UGC (/ugc)
   */
  showCtaToUgcPage?: boolean;
}

export const UgcVideoPortfolio: React.FC<UgcVideoPortfolioProps> = ({
  id = "videos",
  className = "",
  onNavigateToUgc,
  showCtaToUgcPage = false,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("todos");
  const [selectedVideo, setSelectedVideo] = useState<UgcVideoItem | null>(null);

  const getCategoryVideos = (): UgcVideoItem[] => {
    switch (activeCategory) {
      case "beleza":
        return IMAGES.ugcBeleza;
      case "casa":
        return IMAGES.ugcCasa;
      case "tecnologia":
        return IMAGES.ugcTecnologia;
      case "viagem":
        return IMAGES.ugcViagem;
      case "todos":
      default:
        return [
          ...IMAGES.ugcBeleza,
          ...IMAGES.ugcCasa,
          ...IMAGES.ugcTecnologia,
          ...IMAGES.ugcViagem,
        ];
    }
  };

  const activeVideos = getCategoryVideos();

  return (
    <section
      id={id}
      className={`py-16 sm:py-20 md:py-24 bg-stone-50 border-b border-stone-200 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold-500/10 border border-brand-gold-500/20 text-xs font-bold uppercase tracking-widest text-brand-gold-700">
            <Video className="w-3.5 h-3.5 text-brand-gold-600" />
            <span>{UGC_COPY.portfolio.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
            {UGC_COPY.portfolio.title}
          </h2>

          {UGC_COPY.portfolio.description && (
            <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto">
              {UGC_COPY.portfolio.description}
            </p>
          )}

          {/* Abas de Navegação por Nicho */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {UGC_COPY.portfolio.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    isActive
                      ? "bg-stone-900 text-stone-100 shadow-md scale-105"
                      : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-100"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de Vídeos em formato 9:16 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {activeVideos.map((video) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-stone-900 rounded-3xl overflow-hidden border border-stone-800 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Badge de formato do criativo */}
                <div className="absolute top-4 left-4 z-10 bg-stone-950/80 backdrop-blur-md border border-stone-700/80 px-3 py-1 rounded-full text-[11px] text-brand-gold-400 font-bold uppercase tracking-wider">
                  {video.format}
                </div>

                {/* Card Proporção 9:16 com Thumbnail */}
                <div className="relative aspect-[9/16] w-full overflow-hidden bg-stone-950">
                  <img
                    src={video.cover}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      if (video.youtubeId) {
                        (e.currentTarget as HTMLImageElement).src = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Overlay gradiente */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />

                  {/* Botão de Play central */}
                  <button
                    onClick={() => setSelectedVideo(video)}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-brand-gold-500/90 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-brand-gold-400 transition-all cursor-pointer backdrop-blur-sm"
                    aria-label={`Reproduzir ${video.title}`}
                  >
                    <Play className="w-7 h-7 fill-stone-950 ml-1" />
                  </button>

                  {/* Rótulo inferior */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 space-y-1 pointer-events-none">
                    <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-medium">
                      {video.tag}
                    </span>
                    <h4 className="text-sm font-bold text-white leading-snug">
                      {video.title}
                    </h4>
                  </div>
                </div>

                {/* Ação rápida */}
                <div className="p-3 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
                  <span>Vídeo Vertical 9:16</span>
                  <button
                    onClick={() => setSelectedVideo(video)}
                    className="text-brand-gold-400 hover:text-brand-gold-300 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    Assistir <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Banner de CTA para visitar a página completa de UGC (se solicitado) */}
        {showCtaToUgcPage && (
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 p-6 sm:p-8 md:p-10 border border-stone-800 shadow-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold-400 font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mídia Kit Completo de UGC Creator</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                Quer ver métricas, marcas parceiras e ensaios de lifestyle?
              </h3>
              <p className="text-xs sm:text-sm text-stone-300">
                Acesse a página dedicada de UGC Creator da Ana Flávia com dados de audiência, galeria completa e formulário direto de proposta comercial.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              {onNavigateToUgc ? (
                <button
                  onClick={onNavigateToUgc}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-brand-gold-500 hover:bg-brand-gold-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-gold-500/25 cursor-pointer"
                >
                  <span>Acessar Mídia Kit UGC</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href="/ugc"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-brand-gold-500 hover:bg-brand-gold-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-gold-500/25 cursor-pointer"
                >
                  <span>Acessar Mídia Kit UGC</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal Player de Vídeo 9:16 */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm bg-stone-900 rounded-3xl overflow-hidden border border-stone-700 shadow-2xl flex flex-col"
            >
              {/* Header do modal */}
              <div className="p-4 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
                <div className="pr-2 min-w-0">
                  <span className="text-[10px] text-brand-gold-400 font-bold uppercase tracking-wider block">
                    {selectedVideo.format}
                  </span>
                  <h4 className="text-xs font-bold text-white truncate max-w-[200px] sm:max-w-[240px]">
                    {selectedVideo.title}
                  </h4>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {selectedVideo.youtubeId && (
                    <a
                      href={`https://www.youtube.com/shorts/${selectedVideo.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-stone-800 hover:bg-red-600/80 text-stone-300 hover:text-white flex items-center justify-center transition-colors"
                      title="Abrir Short no YouTube"
                      aria-label="Abrir no YouTube"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedVideo(null)}
                    className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Fechar"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Player 9:16 */}
              <div className="relative aspect-[9/16] w-full bg-black flex items-center justify-center overflow-hidden">
                {selectedVideo.youtubeId ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <img
                      src={selectedVideo.cover}
                      alt={selectedVideo.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-6 text-center text-white space-y-3">
                      <div className="w-16 h-16 rounded-full bg-brand-gold-500 text-stone-950 flex items-center justify-center animate-pulse">
                        <Play className="w-8 h-8 fill-stone-950 ml-1" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{selectedVideo.title}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Rodapé do modal */}
              <div className="p-3 bg-stone-950 border-t border-stone-800 text-center">
                {onNavigateToUgc ? (
                  <button
                    onClick={() => {
                      setSelectedVideo(null);
                      onNavigateToUgc();
                    }}
                    className="text-xs text-brand-gold-400 hover:text-brand-gold-300 font-semibold cursor-pointer"
                  >
                    Ver Mídia Kit Completo de UGC Creator →
                  </button>
                ) : (
                  <a
                    href="#contato"
                    onClick={() => setSelectedVideo(null)}
                    className="text-xs text-brand-gold-400 hover:text-brand-gold-300 font-semibold cursor-pointer"
                  >
                    Solicitar Proposta para sua Marca →
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
