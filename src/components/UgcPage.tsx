import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Play,
  X,
  Menu,
  Send,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Instagram,
  Mail,
  Video,
  ExternalLink,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  Star,
  Users,
  Eye,
  Heart,
  BarChart3,
  Award,
  ArrowUpRight,
  Layers,
  Camera,
  Smartphone,
  Check,
  Briefcase
} from "lucide-react";
import { UGC_COPY } from "../ugcCopy";
import { IMAGES } from "../assets/images";
import { UgcMosaicGrid } from "./UgcMosaicGrid";
import { UgcMetricsGrid } from "./UgcMetricsGrid";
import { UgcVideoPortfolio } from "./UgcVideoPortfolio";

interface UgcPageProps {
  onNavigateHome?: () => void;
}

export const UgcPage: React.FC<UgcPageProps> = () => {
  // Estado do menu lateral inspirado no layout da imagem de referência
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Estado do modal de foto ampliada
  const [selectedImage, setSelectedImage] = useState<{
    url: string;
    title: string;
    category: string;
  } | null>(null);

  // Estado do formulário de contato / lead
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    niche: "beleza",
    campaignType: "video_ads",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Handler de envio do formulário conectado à API do Cloudflare Workers
  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const leadSource =
      typeof window !== "undefined" && window.location.pathname.toLowerCase().includes("ugc")
        ? "anaflaviafranco.com/ugc"
        : "anaflaviafranco.com";

    const leadRecord = {
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      segment: `${formData.niche} (${formData.campaignType})`,
      message: formData.message || "Interesse em criação de conteúdo UGC para marca.",
      source: leadSource,
      date: new Date().toLocaleString("pt-BR"),
      id: Date.now().toString(),
    };

    // Cache locally immediately to prevent lead loss
    try {
      const existing = JSON.parse(localStorage.getItem("aff_saved_leads") || "[]");
      existing.unshift(leadRecord);
      localStorage.setItem("aff_saved_leads", JSON.stringify(existing.slice(0, 50)));
    } catch {
      // ignore
    }

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(leadRecord),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          niche: "beleza",
          campaignType: "video_ads",
          message: "",
        });
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMessage(data.error || "Ocorreu um erro ao enviar. Tente novamente ou use o WhatsApp.");
      }
    } catch (err) {
      console.error("Erro na requisição:", err);
      setErrorMessage("Erro de conexão. Por favor, envie diretamente pelo WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased selection:bg-brand-gold-500/30 selection:text-brand-olive-950">
      
      {/* 1. TOPO & NAVEGAÇÃO */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-stone-950/95 backdrop-blur-md border-b border-stone-800 py-3.5 text-stone-100 shadow-lg"
            : "bg-gradient-to-b from-stone-950/80 to-transparent py-4 sm:py-6 text-stone-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Circular */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-brand-gold-500/30 shadow-md bg-[#FAF8F5] p-0.5 hover:scale-105 transition-transform cursor-pointer focus:outline-none"
              title="Ana Flávia Foco Digital"
            >
              <img
                src={IMAGES.anaFlaviaLogo}
                alt="Ana Flávia Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </button>

            <div className="hidden sm:block">
              <span className="font-serif text-sm font-bold text-white block leading-tight">
                Ana Flávia Franco
              </span>
              <span className="text-[10px] tracking-wider uppercase text-brand-gold-400 font-semibold block">
                UGC Creator
              </span>
            </div>
          </div>

          {/* Ações da Direita */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="#contato"
              className="hidden md:inline-flex px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full bg-brand-gold-500 text-stone-950 hover:bg-brand-gold-400 transition-all shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap shrink-0"
            >
              {UGC_COPY.navigation.ctaHeader}
            </a>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2 rounded-full text-stone-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
              aria-label="Abrir menu de navegação"
            >
              <Menu className="w-7 h-7 sm:w-8 sm:h-8" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Lateral Slide-Over */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="fixed inset-y-0 right-0 max-w-sm w-full bg-stone-950 border-l border-stone-800 shadow-2xl p-6 flex flex-col justify-between text-stone-100 z-50 overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-stone-700 bg-stone-900 p-0.5">
                      <img
                        src={IMAGES.anaFlaviaLogo}
                        alt="Ana Flávia Logo"
                        className="w-full h-full object-contain rounded-full"
                      />
                    </div>
                    <div>
                      <span className="font-serif font-bold text-white text-sm block leading-tight">
                        Ana Flávia Franco
                      </span>
                      <span className="text-[10px] font-semibold text-brand-gold-400 tracking-wider uppercase block">
                        UGC Creator
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-stone-900 transition-colors cursor-pointer"
                    aria-label="Fechar menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Links de navegação */}
                <nav className="flex flex-col space-y-1">
                  {[
                    { href: "#sobre", label: "Sobre a Creator" },
                    { href: "#marcas", label: "Marcas Trabalhadas" },
                    { href: "#videos", label: "Vídeos & Portfólio (9:16)" },
                    { href: "#galeria", label: "Galeria de Fotos" },
                    { href: "#metricas", label: "Métricas & Resultados" },
                    { href: "#solucoes", label: "Soluções & Serviços" },
                    { href: "#contato", label: "Fale Comigo & Proposta" },
                  ].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm text-stone-300 hover:text-white hover:bg-stone-900 transition-colors font-medium flex items-center justify-between group"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-stone-600 group-hover:text-brand-gold-400 transition-colors" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-stone-800 space-y-4">
                <a
                  href="#contato"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-3 px-4 rounded-full bg-brand-gold-500 text-stone-950 font-semibold text-xs uppercase tracking-wider hover:bg-brand-gold-400 transition-colors text-center block shadow-lg cursor-pointer"
                >
                  {UGC_COPY.navigation.ctaHeader}
                </a>

                <div className="flex items-center justify-center gap-4 text-stone-400 pt-2">
                  <a
                    href={`https://wa.me/${UGC_COPY.contact.whatsappNumber}?text=${encodeURIComponent(UGC_COPY.contact.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full hover:text-white hover:bg-stone-900 transition-colors"
                    title="WhatsApp"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://instagram.com/${UGC_COPY.contact.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full hover:text-white hover:bg-stone-900 transition-colors"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${UGC_COPY.contact.email}`}
                    className="p-2 rounded-full hover:text-white hover:bg-stone-900 transition-colors"
                    title="E-mail"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. HERO SECTION COM FLAVIA_UGC_HOME.JPEG & TIPOGRAFIA PADRÃO DO SITE */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 text-white pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 border-b border-stone-800">
        {/* Luzes decorativas de estúdio */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-stone-700/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Coluna de Textos & Ações (Garante que os textos solicitados fiquem 100% visíveis logo na primeira tela) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 xl:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left"
            >
              {/* Título Principal com Tipografia Padrão do Site (font-serif Playfair Display) */}
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08]">
                  Ana Flávia <br className="hidden sm:inline" />
                  <span className="italic font-normal text-brand-gold-400">Franco</span>
                </h1>
              </div>

              {/* Subtítulo Hero */}
              <p className="font-sans text-base sm:text-lg text-stone-200 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
                {UGC_COPY.hero.subtitle}
              </p>

              {/* Badge de Estatística / Conexão (se configurado) */}
              {UGC_COPY.hero.statsBadge && (
                <div className="flex items-center justify-center lg:justify-start gap-3 pt-1">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <svg
                        key={s}
                        className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-amber-400 text-amber-400 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                        />
                      </svg>
                    ))}
                  </div>
                  <span className="font-sans text-xs sm:text-sm text-stone-200 font-medium">
                    {UGC_COPY.hero.statsBadge}
                  </span>
                </div>
              )}

              {/* Botões de Ação do Hero */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#contato"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-brand-gold-500 text-stone-950 font-bold text-sm hover:bg-brand-gold-400 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-gold-500/25 cursor-pointer"
                >
                  <span>{UGC_COPY.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#videos"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-stone-900/90 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Video className="w-4 h-4 text-brand-gold-400" />
                  <span>{UGC_COPY.hero.ctaSecondary}</span>
                </a>
              </div>
            </motion.div>

            {/* Coluna da Imagem com flavia_ugc.jpeg */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-6 xl:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Glow decorativo de fundo */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-brand-gold-500/20 via-transparent to-stone-700/30 rounded-3xl blur-xl" />

                <div className="relative rounded-3xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl">
                  <img
                    src={IMAGES.flaviaUgc}
                    alt="Ana Flávia Franco UGC Creator"
                    className="w-full h-auto object-cover max-h-[520px] lg:max-h-[580px] mx-auto select-none"
                    loading="eager"
                  />

                  {/* Badge sobreposta na foto */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-3.5 rounded-2xl bg-stone-950/85 backdrop-blur-md border border-stone-800/90 flex items-center justify-between">
                    <div>
                      <span className="font-sans text-xs sm:text-sm uppercase tracking-wider text-brand-gold-400 font-bold block">
                        {UGC_COPY.hero.badge}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-brand-gold-500/20 text-brand-gold-400 flex items-center justify-center flex-shrink-0 ml-3">
                      <Smartphone className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. ME CONHEÇA! (Bio inspirada na Página 2 do PDF) */}
      <section id="sobre" className="py-20 bg-stone-100 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Foto Natural */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative mx-auto max-w-md">
                <div className="rounded-3xl overflow-hidden border border-stone-300 shadow-xl bg-white aspect-[2/3]">
                  <img
                    src={IMAGES.ugcBio}
                    alt="Ana Flávia Franco"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {/* Selo decorativo */}
                <div className="absolute -top-4 -right-4 bg-stone-900 text-stone-100 p-4 rounded-2xl shadow-lg border border-stone-800">
                  <span className="text-xs font-serif italic text-brand-gold-400 block">Autenticidade</span>
                  <span className="text-sm font-bold">Experiência Real</span>
                </div>
              </div>
            </div>

            {/* Texto de Apresentação */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-stone-600">
                <span className="w-8 h-px bg-stone-400" />
                {UGC_COPY.about.badge}
              </div>

              <div>
                <p className="text-sm text-stone-600 italic font-serif">
                  {UGC_COPY.about.greeting}
                </p>
                <h2 className="text-4xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight">
                  {UGC_COPY.about.name}
                </h2>
              </div>

              <div className="space-y-4 text-stone-700 text-base sm:text-lg leading-relaxed font-normal">
                {UGC_COPY.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Pilares */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {UGC_COPY.about.pillars.map((pillar, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white border border-stone-200 shadow-sm space-y-2">
                    <h3 className="font-serif font-bold text-sm text-stone-900 leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. MARCAS TRABALHADAS (Duas Linhas com Movimento Contínuo Bidirecional) */}
      <section id="marcas" className="py-16 sm:py-20 bg-stone-900 border-b border-stone-800 overflow-hidden relative">
        {/* Degradês laterais para entrada e saída fluida */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-stone-900 via-stone-900/90 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-stone-900 via-stone-900/90 to-transparent z-10" />

        {/* Cabeçalho da Seção */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold-400">
              <Award className="w-3.5 h-3.5 inline mr-1.5" />
              {UGC_COPY.brands.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-tight">
              {UGC_COPY.brands.title}
            </h2>
            {UGC_COPY.brands.description && (
              <p className="text-xs sm:text-sm text-stone-400">
                {UGC_COPY.brands.description}
              </p>
            )}
          </div>
        </div>

        <div className="w-full space-y-6 sm:space-y-8">
          {/* Linha 1: Move-se da esquerda para a direita */}
          <div className="flex overflow-hidden group">
            <div className="animate-marquee-ltr group-hover:[animation-play-state:paused] flex items-center">
              {[
                ...IMAGES.ugcBrandLogos,
                ...IMAGES.ugcBrandLogos,
                ...IMAGES.ugcBrandLogos,
                ...IMAGES.ugcBrandLogos,
              ].map((brand, idx) => (
                <div key={`row1-${idx}`} className="flex-shrink-0 px-3 sm:px-4 md:px-5">
                  <div
                    style={{ backgroundColor: brand.bgColor }}
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-default select-none border-0"
                    title={brand.name}
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className={`w-full h-full ${brand.padding} ${brand.fit === "contain" ? "object-contain" : "object-cover"} ${brand.imgClass || ""}`}
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Linha 2: Move-se da direita para a esquerda */}
          <div className="flex overflow-hidden group">
            <div className="animate-marquee-rtl group-hover:[animation-play-state:paused] flex items-center">
              {[
                ...IMAGES.ugcBrandLogos.slice(6),
                ...IMAGES.ugcBrandLogos.slice(0, 6),
                ...IMAGES.ugcBrandLogos.slice(6),
                ...IMAGES.ugcBrandLogos.slice(0, 6),
                ...IMAGES.ugcBrandLogos.slice(6),
                ...IMAGES.ugcBrandLogos.slice(0, 6),
                ...IMAGES.ugcBrandLogos.slice(6),
                ...IMAGES.ugcBrandLogos.slice(0, 6),
              ].map((brand, idx) => (
                <div key={`row2-${idx}`} className="flex-shrink-0 px-3 sm:px-4 md:px-5">
                  <div
                    style={{ backgroundColor: brand.bgColor }}
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-default select-none border-0"
                    title={brand.name}
                  >
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className={`w-full h-full ${brand.padding} ${brand.fit === "contain" ? "object-contain" : "object-cover"} ${brand.imgClass || ""}`}
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PORTFÓLIO EM VÍDEO POR NICHOS (Abas Verticais 9:16 - Páginas 4, 5, 6 e 7 do PDF) */}
      <UgcVideoPortfolio id="videos" />

      {/* 6. GALERIA DE FOTOS (Mosaico & Lifestyle - Páginas 8 e 9 do PDF) */}
      <section id="galeria" className="py-20 bg-stone-900 text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold-400">
              <Camera className="w-3.5 h-3.5 inline mr-1.5" />
              {UGC_COPY.gallery.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-tight">
              {UGC_COPY.gallery.title}
            </h2>
          </div>

          {/* Mosaico Fotográfico com Formatos e Divisões Exatos da Imagem de Referência */}
          <UgcMosaicGrid
            onSelectImage={(foto) =>
              setSelectedImage({
                url: foto.url,
                title: foto.title,
                category: foto.category,
              })
            }
          />

        </div>
      </section>

      {/* 7. PERFORMANCE NAS REDES (Métricas & Gráficos 2x2 Fiéis ao Protótipo) */}
      <section id="metricas" className="py-20 bg-[#F5EFE6] border-b border-[#E8DFC8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-stone-600">
              <BarChart3 className="w-3.5 h-3.5 inline mr-1.5" />
              {UGC_COPY.performance.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-900 tracking-tight">
              {UGC_COPY.performance.title}
            </h2>
            {UGC_COPY.performance.description && (
              <p className="text-xs sm:text-sm text-stone-600">
                {UGC_COPY.performance.description}
              </p>
            )}
          </div>

          {/* Grid 2x2 com Gráficos Donut e Barras Verticais SVG puro */}
          <UgcMetricsGrid />

        </div>
      </section>

      {/* 7.5. SOLUÇÕES — ESTRATÉGIA, CONTEÚDO E PRESENÇA DIGITAL (SERVIÇOS) */}
      <section id="solucoes" className="py-20 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Cabeçalho da Seção */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold-600 inline-flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 mr-1.5" />
              {UGC_COPY.solutions.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight text-balance">
              {UGC_COPY.solutions.title}{" "}
              <span className="italic font-normal text-brand-gold-600">
                {UGC_COPY.solutions.titleHighlight}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-2xl mx-auto">
              {UGC_COPY.solutions.description}
            </p>
          </div>

          {/* Lista Editorial de Serviços */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-stone-200">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                {UGC_COPY.solutions.servicesTitle}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                {UGC_COPY.solutions.servicesSubtitle}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {UGC_COPY.solutions.items.map((service, index) => (
                <div
                  key={service.id}
                  className="p-5 sm:p-6 bg-white hover:bg-stone-100/70 rounded-2xl border border-stone-200/90 hover:border-brand-gold-500/50 transition-colors duration-200 flex items-start gap-4 group"
                >
                  <span className="font-mono text-xs font-semibold tabular-nums text-brand-gold-600 pt-1 shrink-0 select-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-serif text-base font-bold text-stone-900 group-hover:text-brand-gold-700 transition-colors leading-snug">
                      {service.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 8. SERVIÇOS & POR QUE EU? (Página 11 do PDF) */}
      <section className="py-20 bg-stone-900 text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold-400">
              <Award className="w-3.5 h-3.5 inline mr-1.5" />
              {UGC_COPY.services.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100 tracking-tight">
              {UGC_COPY.services.title}
            </h2>
            {UGC_COPY.services.description && (
              <p className="text-xs sm:text-sm text-stone-400">
                {UGC_COPY.services.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Por que escolher a Ana Flávia */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xl font-serif font-bold text-stone-200">
                {UGC_COPY.services.whyMeTitle}
              </h3>
              <div className="space-y-3">
                {UGC_COPY.services.whyMeCards.map((card, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-stone-800/80 border border-stone-700 space-y-1">
                    <h4 className="font-bold text-sm text-brand-gold-400">{card.title}</h4>
                    <p className="text-xs text-stone-300 leading-relaxed">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Entregáveis & Formatos */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-stone-800 border border-stone-700 space-y-6">
              <h3 className="text-xl font-serif font-bold text-stone-100">
                Formatos Disponíveis para sua Marca
              </h3>
              <ul className="space-y-3">
                {UGC_COPY.services.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-stone-300">
                    <div className="p-1 rounded-full bg-brand-gold-500/20 text-brand-gold-400 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="#contato"
                  className="w-full py-3 rounded-full bg-brand-gold-500 text-stone-950 font-semibold text-xs uppercase tracking-wider hover:bg-brand-gold-400 transition-colors flex items-center justify-center gap-2"
                >
                  Solicitar Proposta Customizada <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 9. FORMULÁRIO DE CONTRATAÇÃO & CONTATOS (Página 13 do PDF) */}
      <section id="contato" className="py-20 bg-stone-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-stone-600">
              {UGC_COPY.contact.badge}
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight">
              {UGC_COPY.contact.title}
            </h2>
            {UGC_COPY.contact.description && (
              <p className="text-sm text-stone-600 max-w-xl mx-auto">
                {UGC_COPY.contact.description}
              </p>
            )}
          </div>

          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-stone-200 shadow-xl">
            {submitSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-stone-900">
                  {UGC_COPY.contact.form.successTitle}
                </h3>
                <p className="text-sm text-stone-600 max-w-md mx-auto">
                  {UGC_COPY.contact.form.successMessage}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={`https://wa.me/${UGC_COPY.contact.whatsappNumber}?text=${encodeURIComponent(
                      `Olá Ana Flávia! Acabei de enviar o formulário no seu Mídia Kit UGC e gostaria de agendar uma conversa.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full bg-brand-gold-500 text-stone-950 text-xs uppercase tracking-wider font-bold hover:bg-brand-gold-400 transition-colors inline-flex items-center justify-center gap-2 shadow-md"
                  >
                    Falar no WhatsApp Agora <Send className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-3 rounded-full bg-stone-900 text-white text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    {UGC_COPY.contact.form.anotherSubmit}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitLead} className="space-y-6">
                
                {errorMessage && (
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium space-y-2">
                    <p>{errorMessage}</p>
                    <a
                      href={`https://wa.me/${UGC_COPY.contact.whatsappNumber}?text=${encodeURIComponent(
                        `Olá Ana Flávia! Meu nome é ${formData.name || "visitante"} da empresa ${formData.company || ""}. Gostaria de solicitar uma proposta de UGC.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-bold underline"
                    >
                      Clique aqui para enviar diretamente pelo WhatsApp →
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700">
                      {UGC_COPY.contact.form.name} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={UGC_COPY.contact.form.namePlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold-500/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700">
                      {UGC_COPY.contact.form.company} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder={UGC_COPY.contact.form.companyPlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold-500/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700">
                      {UGC_COPY.contact.form.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={UGC_COPY.contact.form.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold-500/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700">
                      {UGC_COPY.contact.form.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={UGC_COPY.contact.form.phonePlaceholder}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold-500/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700">
                      {UGC_COPY.contact.form.niche}
                    </label>
                    <select
                      value={formData.niche}
                      onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold-500/50 bg-white"
                    >
                      {UGC_COPY.contact.form.niches.map((n) => (
                        <option key={n.value} value={n.value}>
                          {n.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-700">
                      {UGC_COPY.contact.form.campaignType}
                    </label>
                    <select
                      value={formData.campaignType}
                      onChange={(e) => setFormData({ ...formData, campaignType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold-500/50 bg-white"
                    >
                      {UGC_COPY.contact.form.campaignTypes.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-700">
                    {UGC_COPY.contact.form.message}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={UGC_COPY.contact.form.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold-500/50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? UGC_COPY.contact.form.submittingButton : UGC_COPY.contact.form.submitButton}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Divisor com contatos diretos */}
            <div className="mt-8 pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-stone-400" />
                <a href={`mailto:${UGC_COPY.contact.email}`} className="hover:text-stone-900 font-medium">
                  {UGC_COPY.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-stone-400" />
                <a
                  href={`https://instagram.com/${UGC_COPY.contact.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-stone-900 font-medium"
                >
                  {UGC_COPY.contact.instagram}
                </a>
              </div>

              <div>
                <a
                  href={`https://wa.me/${UGC_COPY.contact.whatsappNumber}?text=${encodeURIComponent(
                    UGC_COPY.contact.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-emerald-600 text-white font-semibold flex items-center gap-1.5 hover:bg-emerald-500 transition-colors"
                >
                  Conversar no WhatsApp
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="py-8 bg-stone-950 text-stone-400 border-t border-stone-800 text-xs text-center space-y-2">
        <p className="font-serif text-sm font-semibold text-stone-200">
          Ana Flávia Franco
        </p>
        <p>© {new Date().getFullYear()} Ana Flávia Franco. Todos os direitos reservados.</p>
      </footer>

      {/* MODAL DE FOTO AMPLIADA */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden border border-stone-700 shadow-2xl cursor-default"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[85vh] overflow-hidden flex items-center justify-center bg-black/60 p-2">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="max-h-[80vh] w-auto max-w-full object-contain rounded-xl"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
