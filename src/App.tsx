import React, { useState, useEffect, useRef, ChangeEvent, FormEvent } from "react";
import { 
  Instagram, 
  Mail, 
  Phone, 
  ArrowRight, 
  Check, 
  CheckCircle2, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  TrendingUp, 
  User, 
  Video, 
  Award, 
  X, 
  Briefcase, 
  ChevronRight, 
  ChevronDown,
  Calculator, 
  Smartphone, 
  Eye, 
  Heart, 
  MessageCircle, 
  Database,
  ArrowUpRight,
  MousePointerClick,
  Target,
  Film,
  Palette,
  Layers,
  Type
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CLIENTS, 
  SERVICES, 
  PRODUCTS, 
  DESIGNS, 
} from "./data";
import { SITE_COPY } from "./copy";
import { IMAGES } from "./assets/images";
import { UgcPage } from "./components/UgcPage";
import { UgcVideoPortfolio } from "./components/UgcVideoPortfolio";

export default function App() {
  // Routing state for /ugc, /creator and /ogc (suporta pathname, hash e query params)
  const isUgcRoute = () => {
    if (typeof window === "undefined") return false;
    const fullLoc = (window.location.pathname + window.location.hash + window.location.search).toLowerCase();
    return fullLoc.includes("ugc") || fullLoc.includes("ogc") || fullLoc.includes("creator");
  };

  const [currentRoute, setCurrentRoute] = useState<"home" | "ugc">(() => {
    return isUgcRoute() ? "ugc" : "home";
  });

  useEffect(() => {
    const handleNavigationChange = () => {
      setCurrentRoute(isUgcRoute() ? "ugc" : "home");
    };

    window.addEventListener("popstate", handleNavigationChange);
    window.addEventListener("hashchange", handleNavigationChange);
    return () => {
      window.removeEventListener("popstate", handleNavigationChange);
      window.removeEventListener("hashchange", handleNavigationChange);
    };
  }, []);

  const navigateTo = (route: "home" | "ugc") => {
    setCurrentRoute(route);
    if (typeof window !== "undefined") {
      const targetPath = route === "ugc" ? "/ugc" : "/";
      window.history.pushState({}, "", targetPath);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  
  // ROI Calculator States
  const [budget, setBudget] = useState(400); // R$
  const [ticket, setTicket] = useState(120); // R$ average product price
  const [nicheConversionFactor, setNicheConversionFactor] = useState(1.2); // weight multiplier

  // Contact Form States
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    segment: "moda",
    phone: "",
    email: "",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [dbSavedStatus, setDbSavedStatus] = useState<'success' | 'failed' | 'submitting' | null>(null);
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    company?: string;
    phone?: string;
    email?: string;
  }>({});

  // Design Portfolio Auto-Highlight states
  const [highlightedDesignId, setHighlightedDesignId] = useState<string>("d1");
  const [isDesignHovered, setIsDesignHovered] = useState<boolean>(false);

  // Auto-highlight effect for Design Portfolio (3 seconds per card)
  useEffect(() => {
    if (isDesignHovered) return;

    const interval = setInterval(() => {
      setHighlightedDesignId((currentId) => {
        const currentIndex = DESIGNS.findIndex(d => d.id === currentId);
        const nextIndex = (currentIndex + 1) % DESIGNS.length;
        return DESIGNS[nextIndex].id;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isDesignHovered]);

  // Form Submission
  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length <= 2) {
      return digits;
    }
    if (digits.length <= 6) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let finalValue = value;
    if (name === "phone") {
      finalValue = formatPhone(value);
    }
    setFormData(prev => ({ ...prev, [name]: finalValue }));
    
    // Clear field-specific error as soon as user types
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Validations
    const errors: { name?: string; company?: string; phone?: string; email?: string } = {};
    
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      errors.name = "Por favor, insira o seu nome completo (mínimo de 3 caracteres).";
    }
    
    if (!formData.company.trim() || formData.company.trim().length < 2) {
      errors.company = "Por favor, insira o nome da sua empresa (mínimo de 2 caracteres).";
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = "Por favor, insira um e-mail válido (ex: nome@empresa.com).";
    }
    
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      errors.phone = "Por favor, insira um WhatsApp válido com DDD (ex: (35) 99899-2647).";
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return; // Stop submission
    }
    
    // Clear errors if all pass
    setFormErrors({});

    const newLead = {
      ...formData,
      id: Date.now().toString(),
      date: new Date().toLocaleString("pt-BR")
    };
    
    setFormSubmitted(true);
    setDbSavedStatus("submitting");

    const whatsappText = encodeURIComponent(
      `Olá Ana Flávia! Meu nome é ${formData.name} da empresa ${formData.company}. Vi seu portfólio profissional de Marketing & UGC e gostaria de agendar uma consulta sobre nossa estratégia de conteúdo no segmento de ${formData.segment}.`
    );
    const whatsappUrl = `https://wa.me/5535998992647?text=${whatsappText}`;

    // Cache locally immediately to guarantee no lead is lost
    try {
      const existing = JSON.parse(localStorage.getItem("aff_saved_leads") || "[]");
      existing.unshift(newLead);
      localStorage.setItem("aff_saved_leads", JSON.stringify(existing.slice(0, 50)));
    } catch (storageErr) {
      console.warn("Could not save to localStorage:", storageErr);
    }

    // Send to Cloudflare Pages D1 Database (Serverless Backend)
    fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newLead)
    }).then(response => {
      if (!response.ok) {
        console.warn("Backend submission failed, saved locally instead.");
        setDbSavedStatus("failed");
      } else {
        console.log("Successfully stored lead in D1 Database via Cloudflare Pages Function!");
        setDbSavedStatus("success");
      }
    }).catch(err => {
      console.warn("Network error submitting lead to database. Saved locally.", err);
      setDbSavedStatus("failed");
    });
  };

  // ROI calculations
  // UGC generally delivers 3.2% CTR and 2.5x higher conversion than static standard ads.
  // Each UGC video corresponds to R$ 200, starting from R$ 400 (which gives 2 UGC videos)
  const estimatedVideos = Math.max(2, Math.floor(budget / 200));
  const estimatedViews = estimatedVideos * 12500;
  // Adjusted to include a realistic conversion rate from views to purchases (CTR of 2.2% * Landing Page Conversion of 2.0%)
  const estimatedConversions = Math.round((estimatedViews * 0.022 * 0.02) * nicheConversionFactor);
  const estimatedRevenue = estimatedConversions * ticket;
  const roas = (estimatedRevenue / budget).toFixed(1);

  if (currentRoute === "ugc") {
    return <UgcPage onNavigateHome={() => navigateTo("home")} />;
  }

  return (
    <div className="min-h-screen bg-brand-olive-50 text-brand-olive-900 overflow-x-hidden font-sans">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-40 bg-brand-olive-50/80 backdrop-blur-md border-b border-brand-olive-100 px-4 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-brand-olive-900 group-hover:text-brand-gold-500 transition-colors">
              {SITE_COPY.header.brandName} <span className="text-brand-gold-500 italic">{SITE_COPY.header.brandSurname}</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#sobre" className="text-sm font-semibold text-brand-olive-700 hover:text-brand-olive-900 transition-colors">{SITE_COPY.header.nav.about}</a>
            <a href="#portfolio" className="text-sm font-semibold text-brand-olive-700 hover:text-brand-olive-900 transition-colors">{SITE_COPY.header.nav.portfolioUgc}</a>
            <a href="#servicos" className="text-sm font-semibold text-brand-olive-700 hover:text-brand-olive-900 transition-colors">{SITE_COPY.header.nav.services}</a>
            <a href="#calculadora" className="text-sm font-semibold text-brand-olive-700 hover:text-brand-olive-900 transition-colors">{SITE_COPY.header.nav.calculator}</a>
            <a href="#contato" className="text-sm font-semibold text-brand-olive-700 hover:text-brand-olive-900 transition-colors">{SITE_COPY.header.nav.contact}</a>
            
            {/* Link direto para a nova página de UGC Creator */}
            <button
              onClick={() => navigateTo("ugc")}
              className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-brand-gold-500/20 text-brand-olive-900 border border-brand-gold-500/50 hover:bg-brand-gold-500 hover:text-brand-olive-950 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
              title="Acessar Mídia Kit & Portfólio de UGC Creator"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold-600" />
              <span>Área UGC</span>
            </button>
          </nav>

          {/* CTA Header Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateTo("ugc")}
              className="md:hidden inline-flex items-center px-3 py-1.5 text-xs font-bold tracking-wide uppercase bg-brand-gold-500/20 text-brand-olive-900 rounded-full border border-brand-gold-500/40"
            >
              UGC
            </button>
            <a 
              href="#contato" 
              className="inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-bold tracking-wide uppercase bg-brand-olive-900 text-brand-olive-50 hover:bg-brand-gold-500 hover:text-brand-olive-900 transition-all rounded-full border border-brand-olive-800 shadow-sm"
              id="header-cta-btn"
            >
              {SITE_COPY.header.ctaButton}
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 border-b border-brand-olive-100">
        {/* Abstract background blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-300/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-olive-500/10 rounded-full blur-2xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-olive-100 border border-brand-olive-300 rounded-full text-brand-olive-800 text-xs font-bold tracking-wide uppercase">
              <Sparkles className="h-3 w-3 text-brand-gold-500 animate-pulse" />
              {SITE_COPY.hero.badge}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-brand-olive-900 leading-[1.1]">
              {SITE_COPY.hero.titlePrimary} <span className="italic text-brand-gold-500 font-medium relative inline-block">
                {SITE_COPY.hero.titleHighlight}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-brand-olive-700 leading-relaxed max-w-2xl">
              {SITE_COPY.hero.description}
            </p>

            {/* Quick Metrics highlights */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-brand-olive-100">
              {SITE_COPY.hero.metrics.map((metric, i) => (
                <div key={i} className={i > 0 ? "border-l border-brand-olive-100 pl-4" : ""}>
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-brand-olive-900">{metric.value}</div>
                  <div className="text-xs text-brand-olive-600 font-medium uppercase tracking-wider">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a 
                href="#portfolio" 
                className="inline-flex items-center justify-center px-6 py-3.5 bg-brand-olive-900 text-brand-olive-50 hover:bg-brand-gold-500 hover:text-brand-olive-900 transition-all font-bold tracking-wide text-sm rounded-lg shadow-md hover:shadow-lg text-center"
              >
                {SITE_COPY.hero.ctaExplore}
                <Smartphone className="ml-2 h-4 w-4" />
              </a>
              <a 
                href="#contato" 
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white text-brand-olive-900 hover:bg-brand-olive-100 transition-all font-bold tracking-wide text-sm rounded-lg border border-brand-olive-300 text-center"
              >
                {SITE_COPY.hero.ctaProposal}
                <ArrowRight className="ml-2 h-4 w-4 text-brand-gold-500" />
              </a>
            </div>
          </div>

          {/* Right Column Image */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Background design accents */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-brand-gold-500 to-brand-olive-700 opacity-20 blur-xl" />
            
            <div className="relative bg-brand-olive-800 rounded-2xl p-2.5 sm:p-3 shadow-2xl max-w-sm sm:max-w-md w-full border border-brand-olive-700">
              <div className="absolute top-4 left-4 z-10 bg-brand-olive-900/90 text-brand-gold-500 text-[10px] uppercase tracking-widest font-mono font-bold px-3 py-1 rounded-full border border-brand-gold-500/30 backdrop-blur-sm shadow-md">
                {SITE_COPY.hero.portraitLabel}
              </div>
              
              {/* Ana Flavia Portrait - altura adaptável para caber a imagem inteira sem cortes */}
              <div className="relative rounded-xl overflow-hidden bg-brand-olive-900/50 flex items-center justify-center">
                <img 
                  src={IMAGES.heroPortrait} 
                  alt="Ana Flávia Franco" 
                  className="w-full h-auto max-h-[560px] sm:max-h-[620px] object-contain rounded-xl transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Overlaid Floating Metrics */}
              <div className="mt-3 bg-brand-olive-950/95 border border-brand-olive-700 p-3.5 sm:p-4 rounded-xl backdrop-blur-md text-brand-olive-100 shadow-xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm font-semibold tracking-wide text-brand-gold-300">Ana Flávia Franco</span>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <TrendingUp className="h-2.5 w-2.5" /> ATIVA
                  </span>
                </div>
                <p className="text-xs text-brand-olive-50 font-medium">
                  "{SITE_COPY.hero.floatingQuote}"
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Brand Carousel / Clients List */}
      <section className="bg-brand-olive-900 py-10 text-brand-olive-100 overflow-hidden border-y border-brand-olive-800 relative">
        {/* Subtle decorative gradient fades on the edges */}
        <div className="absolute left-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-r from-brand-olive-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-16 sm:w-24 bg-gradient-to-l from-brand-olive-900 to-transparent z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 text-center mb-8">
          <p className="text-xs uppercase tracking-widest text-brand-gold-400 font-bold max-w-2xl mx-auto leading-relaxed">
            {SITE_COPY.clients.title}
          </p>
        </div>

        {/* Outer scrolling marquee container */}
        <div className="w-full relative select-none">
          <div 
            className={`animate-marquee flex gap-6 ${isCarouselPaused ? "paused" : ""}`}
            onMouseEnter={() => setIsCarouselPaused(true)}
            onMouseLeave={() => setIsCarouselPaused(false)}
          >
            {/* Duplicate array multiple times to ensure seamless infinite looping */}
            {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, i) => (
              <div 
                key={i} 
                onClick={() => {
                  document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group flex items-center gap-4 bg-brand-olive-800/40 border border-brand-olive-700/60 hover:border-brand-gold-500/60 hover:bg-brand-olive-800/90 px-5 py-3.5 rounded-2xl transition-all duration-300 cursor-pointer min-w-[260px] sm:min-w-[290px] shrink-0 shadow-md"
              >
                {/* Real representation image for the client's business */}
                <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-brand-olive-700/50 shadow-md">
                  <img 
                    src={client.image} 
                    alt={client.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>

                <div className="text-left flex-1 min-w-0">
                  <div className="text-xs font-bold text-brand-olive-100 group-hover:text-brand-gold-300 transition-colors duration-300 truncate">
                    {client.name}
                  </div>
                  <div className="text-[9px] text-brand-gold-400 font-extrabold tracking-wider uppercase mt-1 flex items-center gap-1 transition-colors duration-300 group-hover:text-brand-gold-300">
                    <span>{SITE_COPY.clients.partnerLabel}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 text-brand-gold-400 shrink-0" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-16 md:py-24 bg-white border-b border-brand-olive-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Image & Location Column */}
            <div className="lg:col-span-5 relative">
              <div className="absolute top-0 right-0 w-72 h-72 bg-brand-gold-300/10 rounded-full blur-3xl -z-10" />
              <div className="relative rounded-2xl overflow-hidden border border-brand-olive-100 shadow-xl">
                <img 
                  src={IMAGES.aboutOffice} 
                  alt="Aesthetic workspace" 
                  className="w-full h-[320px] md:h-[400px] object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Accent */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-brand-olive-50">
                  <div className="flex items-center gap-2 text-brand-gold-400 text-xs font-bold uppercase tracking-widest mb-1">
                    <Award className="h-4 w-4" /> Produção Profissional
                  </div>
                  <p className="text-xs text-stone-300">
                    Produção com equipamentos modernos e aplicativos especializados.
                  </p>
                </div>
              </div>
            </div>

            {/* About Text Column */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              <div className="space-y-3">
                <h3 className="text-brand-gold-500 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                  <User className="h-3 w-3" /> {SITE_COPY.about.badge}
                </h3>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-olive-900 leading-tight">
                  {SITE_COPY.about.greeting} <span className="font-serif italic font-normal text-brand-gold-500">{SITE_COPY.about.greetingHighlight}</span>
                </h2>
              </div>

              <div className="text-brand-olive-800 space-y-4 text-base leading-relaxed">
                <p>
                  {SITE_COPY.about.paragraph1}
                </p>
                <p>
                  {SITE_COPY.about.paragraph2}
                </p>
                <p>
                  {SITE_COPY.about.paragraph3}
                </p>
              </div>

              {/* Focus Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {SITE_COPY.about.pillars.map((pillar, i) => {
                  const Icon = i === 0 ? Target : Film;
                  return (
                    <div 
                      key={i} 
                      className="flex gap-4 p-5 bg-brand-gold-500 text-brand-olive-950 rounded-2xl border border-brand-gold-400/30 shadow-md hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-xl bg-brand-olive-950 text-brand-gold-300 flex items-center justify-center shrink-0 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold tracking-wide text-brand-olive-950">{pillar.title}</h4>
                        <p className="text-xs text-brand-olive-900/90 font-medium mt-1 leading-relaxed">{pillar.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <a 
                  href="#portfolio" 
                  className="inline-flex items-center gap-2 text-brand-olive-900 font-bold text-sm hover:text-brand-gold-500 transition-colors group"
                >
                  {SITE_COPY.about.ctaPortfolio} 
                  <ArrowRight className="h-4 w-4 text-brand-gold-500 group-hover:translate-x-1.5 transition-transform" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Portfólio de Vídeo UGC (Reaproveitado da Página UGC com os 12 vídeos reais 9:16, player interativo e filtros por nicho) */}
      <UgcVideoPortfolio
        id="portfolio"
        onNavigateToUgc={() => navigateTo("ugc")}
        showCtaToUgcPage={true}
      />



      {/* Services and Products Section (Bento Grid) */}
      <section id="servicos" className="py-16 md:py-24 bg-white border-b border-brand-olive-100">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h3 className="text-brand-gold-500 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
              <Briefcase className="h-3.5 w-3.5" /> {SITE_COPY.servicesAndProducts.badge}
            </h3>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-olive-900">
              {SITE_COPY.servicesAndProducts.title} <span className="italic font-serif text-brand-gold-500 font-medium">{SITE_COPY.servicesAndProducts.titleHighlight}</span>
            </h2>
            <p className="text-sm sm:text-base text-brand-olive-700">
              {SITE_COPY.servicesAndProducts.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* SERVICES COLUMN */}
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-brand-olive-100">
                <h3 className="font-serif text-2xl font-bold text-brand-olive-900 flex items-center gap-2">
                  <span className="w-2.5 h-6 bg-brand-olive-900 rounded-full" />
                  {SITE_COPY.servicesAndProducts.servicesTitle}
                </h3>
                <span className="text-xs font-bold text-brand-gold-500 uppercase tracking-widest">{SITE_COPY.servicesAndProducts.servicesSubtitle}</span>
              </div>

              <div className="space-y-4">
                {SERVICES.map((s) => (
                  <div 
                    key={s.id} 
                    className="p-4 bg-brand-olive-50 hover:bg-brand-olive-100/60 rounded-xl border border-brand-olive-100/80 transition-all duration-300 hover:translate-x-1 group flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-brand-olive-900 text-brand-gold-500 flex items-center justify-center font-bold text-xs shrink-0 shadow-inner group-hover:bg-brand-gold-500 group-hover:text-brand-olive-900 transition-colors">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-olive-900 group-hover:text-brand-gold-500 transition-colors">{s.name}</h4>
                      <p className="text-xs text-brand-olive-700 mt-1 leading-relaxed">{s.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PRODUCTS COLUMN */}
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-brand-olive-100">
                <h3 className="font-serif text-2xl font-bold text-brand-olive-900 flex items-center gap-2">
                  <span className="w-2.5 h-6 bg-brand-gold-500 rounded-full" />
                  {SITE_COPY.servicesAndProducts.productsTitle}
                </h3>
                <span className="text-xs font-bold text-brand-olive-600 uppercase tracking-widest">{SITE_COPY.servicesAndProducts.productsSubtitle}</span>
              </div>

              <div className="space-y-4">
                {PRODUCTS.map((p) => (
                  <div 
                    key={p.id} 
                    className="p-4 bg-white hover:bg-brand-olive-50 rounded-xl border border-brand-olive-100 hover:border-brand-gold-500/40 transition-all duration-300 hover:translate-x-1 group flex items-start gap-4 shadow-sm"
                  >
                    <div className="w-8 h-8 rounded-full bg-brand-gold-400/20 text-brand-gold-500 flex items-center justify-center font-bold text-xs shrink-0 shadow-inner group-hover:bg-brand-gold-500 group-hover:text-brand-olive-900 transition-colors">
                      ★
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-olive-900 group-hover:text-brand-gold-500 transition-colors">{p.name}</h4>
                      <p className="text-xs text-brand-olive-700 mt-1 leading-relaxed">{p.description}</p>
                    </div>
                  </div>
                ))}

                {/* B2B Special Package Promotion Card */}
                <div className="p-6 bg-brand-olive-900 rounded-xl border border-brand-olive-800 text-brand-olive-100 text-center space-y-4 relative overflow-hidden mt-6 shadow-lg">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold-500/10 rounded-full blur-xl" />
                  <div className="inline-flex px-3 py-1 bg-brand-gold-500 text-brand-olive-900 text-[10px] font-extrabold uppercase tracking-widest rounded-full">
                    {SITE_COPY.servicesAndProducts.b2bPromo.badge}
                  </div>
                  <h4 className="font-serif text-lg font-bold text-white">{SITE_COPY.servicesAndProducts.b2bPromo.title}</h4>
                  <p className="text-xs text-brand-olive-300 leading-relaxed max-w-md mx-auto">
                    {SITE_COPY.servicesAndProducts.b2bPromo.description}
                  </p>
                  <a 
                    href="#contato" 
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-olive-900 text-xs font-bold uppercase tracking-wider rounded-full transition-colors"
                  >
                    {SITE_COPY.servicesAndProducts.b2bPromo.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Portfólio de Designs Section */}
      <section className="py-16 bg-brand-olive-50 border-b border-brand-olive-100">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="text-center max-w-xl mx-auto space-y-4 mb-12">
            <h3 className="text-brand-gold-500 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
              <Award className="h-3.5 w-3.5" /> {SITE_COPY.designs.badge}
            </h3>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-brand-olive-900">
              {SITE_COPY.designs.title}
            </h2>
            <p className="text-xs sm:text-sm text-brand-olive-700">
              {SITE_COPY.designs.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESIGNS.map((d) => {
              const isLight = d.id === "d1";
              const isActive = highlightedDesignId === d.id;
              return (
                <div 
                  key={d.id} 
                  onMouseEnter={() => {
                    setIsDesignHovered(true);
                    setHighlightedDesignId(d.id);
                  }}
                  onMouseLeave={() => {
                    setIsDesignHovered(false);
                  }}
                  className={`group relative flex flex-col justify-between min-h-[500px] rounded-3xl overflow-hidden border isolate p-5 transition-all duration-500 ${
                    isActive 
                      ? "border-brand-gold-500/90 shadow-2xl -translate-y-2.5 scale-[1.015] ring-2 ring-brand-gold-400/20" 
                      : "border-brand-olive-200/30 shadow-md hover:shadow-xl hover:-translate-y-1"
                  } ${
                    isLight 
                      ? "bg-stone-50 text-stone-900" 
                      : "bg-white text-stone-250"
                  }`}
                >
                  {/* Smartphone screen backlight gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${d.color} opacity-100 transition-transform duration-700 -z-10 ${
                    isActive ? "scale-[1.04]" : "scale-100 group-hover:scale-[1.02]"
                  }`} />
                  
                  {/* Top Phone Interface / Header simulation */}
                  <div className="space-y-3">
                    {/* Phone status bar decoration with client's Instagram */}
                    <div className={`flex items-center justify-between text-[10px] ${
                      isLight 
                        ? (isActive ? "text-stone-950 font-semibold border-stone-800/30" : "text-stone-800/60 border-stone-800/10") 
                        : (isActive ? "text-brand-gold-300 font-semibold border-brand-gold-500/20" : "text-white/40 border-white/10")
                    } font-mono tracking-wider border-b pb-2 transition-colors duration-500`}>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          isActive 
                            ? "bg-brand-gold-400 animate-ping" 
                            : (isLight ? "bg-stone-600 animate-pulse" : "bg-emerald-400 animate-pulse")
                        }`} />
                        <span className={`font-semibold ${
                          isActive 
                            ? "text-brand-gold-400" 
                            : (isLight ? "text-stone-800" : "text-white/50")
                        } transition-colors duration-500`}>{d.handle}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {isActive && !isDesignHovered && (
                          <span className="text-[8px] uppercase tracking-widest text-brand-gold-400 animate-pulse mr-1">AUTO</span>
                        )}
                        <Instagram className={`h-3.5 w-3.5 transition-colors duration-500 ${
                          isActive ? "text-brand-gold-400 scale-110" : (isLight ? "text-stone-800" : "text-white/50")
                        }`} />
                      </div>
                    </div>

                    {/* Middle Mock Post Design Canvas (Realistic Social Media Layout) */}
                    <div className={`relative h-44 rounded-xl overflow-hidden shadow-inner flex flex-col justify-between p-4 border transition-all duration-500 ${
                      isActive 
                        ? (isLight ? "border-[#bfb1d1]/60 bg-white/40 shadow-md scale-[1.01]" : "border-white/20 bg-black/25 shadow-md scale-[1.01]") 
                        : (isLight ? "border-stone-800/15 bg-white/25" : "border-white/10 bg-black/15")
                    }`}>
                      
                      {/* Brand-specific visual elements */}
                      {d.id === "d1" && (
                        <>
                          {/* Studio 360 lashes visual effect with beautiful soft center */}
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(215,192,212,0.35)_0%,transparent_75%)]" />
                          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border border-[#bfb1d1]/50 rounded-full flex items-center justify-center transition-transform duration-1000 ${isActive ? "rotate-45 scale-110" : ""}`}>
                            <div className="w-24 h-24 border border-dashed border-[#bfb1d1]/30 rounded-full" />
                          </div>
                          {/* Small sparkling icon */}
                          <Sparkles className="absolute top-3 right-3 h-4 w-4 text-[#bfb1d1] animate-pulse" />
                        </>
                      )}

                      {d.id === "d2" && (
                        <>
                          {/* Luluzinha delicate golden border frame */}
                          <div className="absolute inset-2 border border-[#D4AF37]/40 rounded-lg pointer-events-none" />
                          <div className="absolute inset-3 border border-double border-[#D4AF37]/25 rounded-md pointer-events-none" />
                        </>
                      )}

                      {d.id === "d3" && (
                        <>
                          {/* Colégio Del Rey school design accent */}
                          <div className="absolute top-0 right-0 w-24 h-full bg-[#F39C12] -skew-x-[35deg] origin-top opacity-20 pointer-events-none" />
                          <div className="absolute bottom-0 left-0 w-16 h-4 bg-[#F39C12] rounded-r opacity-90" />
                        </>
                      )}

                      {d.id === "d4" && (
                        <>
                          {/* Milu Tecidos fabric wave effect */}
                          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-[#F7EBE1]/10 rounded-full blur-md" />
                          <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#8B1C33] rounded-full mix-blend-color-dodge opacity-25" />
                        </>
                      )}

                      {/* Header with Client Name inside post */}
                      <div className="z-10 flex items-center gap-1.5">
                        <div className={`w-5 h-5 rounded-full ${d.brandColors[2].bgClass} text-stone-900 font-bold text-[8px] flex items-center justify-center shadow-sm`}>
                          {d.client.substring(0, 1)}
                        </div>
                        <span className={`text-[9px] font-bold ${isLight ? "text-stone-800" : "text-stone-200"} tracking-wide uppercase`}>{d.client}</span>
                      </div>

                      {/* Inner Text with real fonts */}
                      <div className="z-10 space-y-1">
                        <h4 className={`${d.fontClass} ${isLight ? "text-stone-900" : "text-white"} font-bold leading-tight drop-shadow-sm text-base tracking-wide`}>
                          {d.title}
                        </h4>
                        <p className={`text-[10px] ${isLight ? "text-stone-700 font-semibold" : "text-stone-200"} italic font-medium font-serif`}>
                          {d.subtitle}
                        </p>
                      </div>

                      {/* Small Bottom Status decoration */}
                      <div className={`z-10 flex justify-between text-[8px] ${isLight ? "text-stone-600" : "text-stone-400"} font-mono tracking-widest uppercase`}>
                        <span>TEMPLATE POST</span>
                        <span>{isActive ? "★ EM DESTAQUE" : "#FEEDORGANIZADO"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Brand Asset details below simulation screen */}
                  <div className={`space-y-4 pt-4 border-t ${
                    isLight 
                      ? (isActive ? "border-stone-800/20" : "border-stone-800/10") 
                      : (isActive ? "border-white/20" : "border-white/10")
                  } z-10`}>
                    
                    {/* Brand Color Palettes Display */}
                    <div className="space-y-1.5">
                      <div className={`flex items-center gap-1 text-[9px] font-bold tracking-wider ${
                        isLight ? "text-stone-600" : "text-stone-400"
                      } uppercase font-mono`}>
                        <Palette className={`h-3 w-3 ${isActive ? "text-brand-gold-400 animate-spin-slow" : "text-brand-gold-500"}`} /> Paleta de Cores
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {d.brandColors.map((color, idx) => (
                          <div 
                            key={idx} 
                            className={`flex items-center gap-1 ${
                              isLight 
                                ? (isActive ? "bg-white border-stone-300 shadow-sm" : "bg-white border-stone-200/80") 
                                : (isActive ? "bg-black/45 border-white/15" : "bg-black/30 border-white/5")
                            } border py-0.5 px-2 rounded-full text-[9px] ${
                              isLight ? "text-stone-800 font-semibold" : "text-stone-300"
                            } font-mono font-medium transition-all duration-300`}
                          >
                            <span className={`w-2.5 h-2.5 rounded-full ${color.bgClass} shadow-sm border border-black/10 shrink-0`} />
                            <span>{color.name}</span>
                            <span className="text-[8px] text-stone-500 font-semibold">{color.hex}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Brand Typography Details */}
                    <div className={`grid grid-cols-2 gap-2 ${
                      isLight 
                        ? (isActive ? "bg-stone-200/50 border-stone-300" : "bg-stone-100 border-stone-200") 
                        : (isActive ? "bg-black/30 border-white/10" : "bg-black/20 border-white/5")
                    } p-2.5 rounded-xl border text-left transition-colors duration-500`}>
                      <div className="space-y-0.5">
                        <div className={`flex items-center gap-1 text-[8px] font-bold tracking-wider ${isLight ? "text-stone-600" : "text-stone-400"} uppercase font-mono`}>
                          <Type className="h-2.5 w-2.5 text-brand-gold-500" /> Tipografia
                        </div>
                        <div className={`text-[9px] ${isLight ? "text-stone-900 font-bold" : "text-stone-200 font-semibold"} truncate`}>{d.typography}</div>
                      </div>
                      <div className="space-y-0.5">
                        <div className={`flex items-center gap-1 text-[8px] font-bold tracking-wider ${isLight ? "text-stone-600" : "text-stone-400"} uppercase font-mono`}>
                          <Layers className="h-2.5 w-2.5 text-brand-gold-500" /> Diretriz Visual
                        </div>
                        <div className={`text-[9px] ${isLight ? "text-stone-900 font-bold" : "text-stone-200 font-semibold"} truncate`} title={d.visualStyle}>
                          {d.visualStyle}
                        </div>
                      </div>
                    </div>

                    {/* Bottom details card (Glassmorphism) */}
                    <div className={`${
                      isLight 
                        ? (isActive ? "bg-white/90 border-brand-gold-500/40 shadow-sm" : "bg-stone-100 border-stone-200") 
                        : (isActive ? "bg-white/10 border-white/20 shadow-md" : "bg-white/5 border-white/10")
                    } border backdrop-blur-md p-3 rounded-xl text-left transition-all duration-500`}>
                      <p className={`text-[9px] ${
                        isLight ? "text-brand-gold-600 font-black" : "text-brand-gold-300 font-extrabold"
                      } uppercase tracking-wider`}>Objetivo de Design</p>
                      <p className={`text-[11px] ${
                        isLight ? "text-stone-800 font-semibold" : "text-stone-200"
                      } leading-relaxed font-medium mt-1`}>{d.description}</p>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Interactive Campaign ROI Planner Section */}
      <section id="calculadora" className="py-16 md:py-24 bg-brand-olive-900 text-brand-olive-100 border-b border-brand-olive-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold-500/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Info and stats Column */}
            <div className="lg:col-span-6 space-y-6 md:space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-olive-850 border border-brand-olive-700 rounded-full text-brand-gold-400 text-xs font-bold tracking-wide uppercase">
                <Calculator className="h-3 w-3" /> {SITE_COPY.calculator.badge}
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                {SITE_COPY.calculator.title}
              </h2>

              <p className="text-sm sm:text-base text-brand-olive-300 leading-relaxed">
                {SITE_COPY.calculator.description}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold-500 text-brand-olive-900 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </div>
                  <p className="text-xs sm:text-sm text-brand-olive-200">
                    <strong>Audiência Retida:</strong> UGC retém até 5x mais a atenção nos primeiros 3 segundos do que anúncios tradicionais.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-gold-500 text-brand-olive-900 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </div>
                  <p className="text-xs sm:text-sm text-brand-olive-200">
                    <strong>Alta Conversão:</strong> Empresas que adotam UGC no funil veem em média um incremento de 42% no ROAS de mídia paga.
                  </p>
                </div>
              </div>

              {/* Conversion chart comparison */}
              <div className="p-4 bg-brand-olive-850 rounded-xl border border-brand-olive-800 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-gold-400">
                  Taxa Média de Conversão (E-commerce / Serviços)
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[11px] text-stone-400 mb-1">
                      <span>Anúncios Estáticos Tradicionais (Estúdio Frio)</span>
                      <span>~0.8% a 1.2%</span>
                    </div>
                    <div className="h-2 bg-brand-olive-950 rounded-full overflow-hidden">
                      <div className="h-full bg-stone-600 rounded-full" style={{ width: "25%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] text-brand-gold-400 font-bold mb-1">
                      <span>UGC Narrativo Estratégico (Ana Flávia Franco)</span>
                      <span>~2.2% a 3.6%</span>
                    </div>
                    <div className="h-2 bg-brand-olive-950 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-gold-500 rounded-full" style={{ width: "78%" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Calculator Applet Column */}
            <div className="lg:col-span-6 bg-brand-olive-850 p-6 sm:p-8 rounded-2xl border border-brand-olive-800 shadow-2xl space-y-6 text-left">
              <div className="flex items-center justify-between border-b border-brand-olive-800 pb-4">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-brand-gold-400" />
                  {SITE_COPY.calculator.resultsTitle}
                </h3>
                <span className="text-[10px] text-brand-gold-400 font-mono tracking-widest font-bold">REAIS (R$)</span>
              </div>

              {/* Slider 1: Campaign Budget */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm font-semibold">
                  <span>{SITE_COPY.calculator.labelBudget}</span>
                  <span className="text-brand-gold-400 font-bold text-base">R$ {budget.toLocaleString("pt-BR")}</span>
                </div>
                <input 
                  type="range" 
                  min="400" 
                  max="10000" 
                  step="100" 
                  value={budget} 
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full accent-brand-gold-500 h-1.5 bg-brand-olive-950 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500">
                  <span>R$ 400</span>
                  <span>R$ 10.000</span>
                </div>
              </div>

              {/* Slider 2: Average Ticket Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs sm:text-sm font-semibold">
                  <span>{SITE_COPY.calculator.labelPrice}</span>
                  <span className="text-brand-gold-400 font-bold text-base">R$ {ticket.toLocaleString("pt-BR")}</span>
                </div>
                <input 
                  type="range" 
                  min="30" 
                  max="1000" 
                  step="10" 
                  value={ticket} 
                  onChange={(e) => setTicket(Number(e.target.value))}
                  className="w-full accent-brand-gold-500 h-1.5 bg-brand-olive-950 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500">
                  <span>R$ 30</span>
                  <span>R$ 1.000</span>
                </div>
              </div>

              {/* Dropdown 3: Campaign Segment */}
              <div className="space-y-2">
                <label className="text-xs sm:text-sm font-bold block text-stone-200">{SITE_COPY.calculator.labelNiche}</label>
                <div className="relative">
                  <select 
                    onChange={(e) => setNicheConversionFactor(Number(e.target.value))}
                    className="w-full h-12 pl-4 pr-10 bg-brand-olive-950 border-2 border-brand-olive-700/80 text-white rounded-xl text-xs sm:text-sm font-extrabold appearance-none cursor-pointer focus:outline-none focus:border-brand-gold-400 focus:ring-4 focus:ring-brand-gold-500/20 transition-all duration-300 shadow-md"
                  >
                    <option value="1.2" className="bg-brand-olive-950 text-stone-100 font-semibold py-2">{SITE_COPY.calculator.niches.moda}</option>
                    <option value="1.5" className="bg-brand-olive-950 text-stone-100 font-semibold py-2">{SITE_COPY.calculator.niches.joias}</option>
                    <option value="1.1" className="bg-brand-olive-950 text-stone-100 font-semibold py-2">{SITE_COPY.calculator.niches.beleza}</option>
                    <option value="0.9" className="bg-brand-olive-950 text-stone-100 font-semibold py-2">{SITE_COPY.calculator.niches.educacao}</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-brand-gold-400">
                    <ChevronDown className="h-5 w-5 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Output stats display */}
              <div className="p-4 bg-brand-olive-950 rounded-xl border border-brand-olive-900 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">{SITE_COPY.calculator.estimatedVideos}</div>
                  <div className="font-serif text-lg font-bold text-white mt-1">
                    {estimatedVideos} {estimatedVideos === 1 ? "Vídeo" : "Vídeos"} UGC
                  </div>
                  <div className="text-[9px] text-stone-500">Estratégia + Gravação + Edição</div>
                </div>
                <div>
                  <div className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">{SITE_COPY.calculator.estimatedViews}</div>
                  <div className="font-serif text-lg font-bold text-brand-gold-400 mt-1">
                    ~{estimatedViews.toLocaleString("pt-BR")}
                  </div>
                  <div className="text-[9px] text-stone-500">Estimativa conservadora</div>
                </div>
              </div>

              <div className="p-4 bg-brand-gold-500/10 rounded-xl border border-brand-gold-500/20 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] text-brand-gold-400 font-bold uppercase tracking-wider">{SITE_COPY.calculator.estimatedSales}</div>
                  <div className="font-serif text-xl font-bold text-white mt-1">
                    {estimatedConversions} conversões
                  </div>
                  <div className="text-[9px] text-brand-gold-400/80">CTR de 2.2% e CVR de 2.0%</div>
                </div>
                <div>
                  <div className="text-[10px] text-brand-gold-400 font-bold uppercase tracking-wider">{SITE_COPY.calculator.revenueLabel}</div>
                  <div className="font-serif text-xl font-bold text-emerald-400 mt-1">
                    R$ {estimatedRevenue.toLocaleString("pt-BR")}
                  </div>
                  <div className="text-[9px] text-brand-gold-400/80">{SITE_COPY.calculator.returnLabel}: {roas}x</div>
                </div>
              </div>

              <button 
                onClick={() => {
                  // Prepopulate message
                  setFormData(prev => ({
                    ...prev,
                    message: `Olá Ana Flávia, utilizei o Simulador de Orçamento no seu site e planejei um orçamento aproximado de R$ ${budget} para o meu segmento. Gostaria de entender mais sobre as condições e fechar uma proposta!`
                  }));
                  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-3.5 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-olive-900 font-extrabold text-xs uppercase tracking-wider rounded-lg text-center transition-colors shadow-lg flex items-center justify-center gap-1.5"
              >
                {SITE_COPY.calculator.callToAction} <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Contact & Lead Capture Section */}
      <section id="contato" className="py-16 md:py-24 bg-brand-olive-950 text-brand-olive-100 border-b border-brand-olive-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Contact Channels Column */}
            <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-brand-gold-400 font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold-500 animate-ping" /> {SITE_COPY.contact.badge}
                  </h3>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                    {SITE_COPY.contact.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-brand-olive-300">
                    {SITE_COPY.contact.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  {/* WhatsApp */}
                  <a 
                    href="https://wa.me/5535998992647?text=Olá Ana Flávia, vi seu portfólio de UGC e gostaria de solicitar uma proposta."
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-brand-olive-900 hover:bg-brand-olive-850 rounded-xl border border-brand-olive-800 hover:border-brand-gold-500/40 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-brand-olive-900 transition-colors shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400">WhatsApp Comercial</h4>
                      <p className="text-sm font-semibold text-white mt-0.5">(35) 99899-2647</p>
                      <span className="text-[10px] text-brand-gold-400 font-semibold uppercase tracking-wider flex items-center gap-1 mt-0.5">Falar Agora <ArrowUpRight className="h-3 w-3" /></span>
                    </div>
                  </a>

                  {/* Email */}
                  <a 
                    href="mailto:aflaviafocodigital@gmail.com"
                    className="flex items-center gap-4 p-4 bg-brand-olive-900 hover:bg-brand-olive-850 rounded-xl border border-brand-olive-800 hover:border-brand-gold-500/40 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-400 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-brand-olive-900 transition-colors shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400">E-mail Corporativo</h4>
                      <p className="text-sm font-semibold text-white mt-0.5">aflaviafocodigital@gmail.com</p>
                      <span className="text-[10px] text-brand-gold-400 font-semibold uppercase tracking-wider flex items-center gap-1 mt-0.5">Enviar E-mail <ArrowUpRight className="h-3 w-3" /></span>
                    </div>
                  </a>

                  {/* Instagram */}
                  <a 
                    href="https://www.instagram.com/anaflavia.focodigital2" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-brand-olive-900 hover:bg-brand-olive-850 rounded-xl border border-brand-olive-800 hover:border-brand-gold-500/40 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-rose-950/80 border border-rose-500/30 text-rose-400 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-brand-olive-900 transition-colors shrink-0">
                      <Instagram className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-stone-400">Instagram Profissional</h4>
                      <p className="text-sm font-semibold text-white mt-0.5">@anaflavia.focodigital2</p>
                      <span className="text-[10px] text-brand-gold-400 font-semibold uppercase tracking-wider flex items-center gap-1 mt-0.5">Ver Perfil <ArrowUpRight className="h-3 w-3" /></span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Small location tag slide 10 */}
              <div className="text-xs text-brand-olive-400 pt-6 border-t border-brand-olive-900">
                <span>Atendimento presencial no Sul de Minas Gerais (Passos e região) e produção remota de UGC para empresas de todo o Brasil.</span>
              </div>
            </div>

            {/* B2B Lead Capture Form Column */}
            <div className="lg:col-span-7 bg-brand-olive-900 p-6 sm:p-8 rounded-2xl border border-brand-olive-800 shadow-2xl flex flex-col justify-between">
              
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-bold text-white border-b border-brand-olive-800 pb-3">
                  Solicitar Proposta e Orçamento de Campanhas
                </h3>
                
                {formSubmitted ? (
                  <div className="p-6 bg-brand-olive-850 rounded-xl border border-brand-gold-500/30 text-center space-y-4 my-8">
                    {dbSavedStatus === "submitting" ? (
                      <div className="space-y-4 py-4">
                        <div className="w-12 h-12 border-4 border-brand-gold-500 border-t-transparent rounded-full animate-spin mx-auto" />
                        <h4 className="font-serif text-lg font-bold text-white">Enviando dados...</h4>
                        <p className="text-xs text-brand-olive-300 max-w-sm mx-auto leading-relaxed">
                          Salvando sua solicitação com segurança no banco de dados Cloudflare D1. Por favor, aguarde.
                        </p>
                      </div>
                    ) : dbSavedStatus === "success" ? (
                      <>
                        <div className="w-16 h-16 bg-brand-gold-500 text-brand-olive-900 rounded-full flex items-center justify-center font-bold text-3xl mx-auto shadow-lg">
                          ✓
                        </div>
                        <h4 className="font-serif text-lg font-bold text-white">Salvo no Banco de Dados!</h4>
                        <p className="text-xs text-brand-olive-300 max-w-sm mx-auto leading-relaxed">
                          Sua solicitação foi registrada Ana Flávia entrará em contato em breve!
                        </p>
                        <p className="text-[11px] text-brand-gold-400">
                          Se você preferir falar agora, use o botão opcional abaixo para iniciar a conversa no WhatsApp.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                          <a 
                            href={`https://wa.me/5535998992647?text=${encodeURIComponent(`Olá Ana Flávia! Enviei o formulário no seu site. Meu nome é ${formData.name} da empresa ${formData.company} e gostaria de agendar uma conversa.`)}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-olive-900 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors inline-flex items-center gap-2 justify-center"
                          >
                            Falar no WhatsApp (Opcional) <Phone className="h-4 w-4" />
                          </a>
                          <button 
                            onClick={() => {
                              setFormSubmitted(false);
                              setDbSavedStatus(null);
                            }}
                            className="px-4 py-3 bg-brand-olive-800 hover:bg-brand-olive-750 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors border border-brand-olive-700 cursor-pointer"
                          >
                            Enviar Outra Mensagem
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-16 h-16 bg-amber-500 text-brand-olive-900 rounded-full flex items-center justify-center font-bold text-3xl mx-auto shadow-lg animate-pulse">
                          ⚠
                        </div>
                        <h4 className="font-serif text-lg font-bold text-amber-400">Direcionando para o WhatsApp</h4>
                        <p className="text-xs text-brand-olive-300 max-w-sm mx-auto leading-relaxed">
                          Tivemos uma instabilidade temporária ao salvar no banco de dados. Para garantir seu atendimento, você está sendo redirecionado para o WhatsApp da Ana Flávia!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                          <a 
                            href={`https://wa.me/5535998992647?text=${encodeURIComponent(`Olá Ana Flávia! Meu nome é ${formData.name} da empresa ${formData.company}. Tentei preencher o formulário no seu site e gostaria de agendar uma conversa.`)}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-olive-900 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors inline-flex items-center gap-2 justify-center"
                          >
                            {SITE_COPY.contact.success.ctaManual} <Phone className="h-4 w-4" />
                          </a>
                          <button 
                            onClick={() => {
                              setFormSubmitted(false);
                              setDbSavedStatus(null);
                            }}
                            className="px-4 py-3 bg-brand-olive-800 hover:bg-brand-olive-750 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors border border-brand-olive-700 cursor-pointer"
                          >
                            Voltar ao Formulário
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-brand-olive-400 font-bold block">{SITE_COPY.contact.form.name}:</label>
                        <input 
                          type="text" 
                          name="name" 
                          value={formData.name}
                          onChange={handleFormChange}
                          placeholder={SITE_COPY.contact.form.namePlaceholder}
                          className={`w-full h-11 px-4 bg-brand-olive-950 border ${formErrors.name ? 'border-red-500 focus:border-red-400' : 'border-brand-olive-800 focus:border-brand-gold-500'} text-brand-olive-100 rounded-lg text-xs font-semibold focus:outline-none`}
                        />
                        {formErrors.name && (
                          <span className="text-[10px] text-red-400 font-medium block mt-1">{formErrors.name}</span>
                        )}
                      </div>

                      {/* Company Name input */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-brand-olive-400 font-bold block">{SITE_COPY.contact.form.company}:</label>
                        <input 
                          type="text" 
                          name="company" 
                          value={formData.company}
                          onChange={handleFormChange}
                          placeholder={SITE_COPY.contact.form.companyPlaceholder}
                          className={`w-full h-11 px-4 bg-brand-olive-950 border ${formErrors.company ? 'border-red-500 focus:border-red-400' : 'border-brand-olive-800 focus:border-brand-gold-500'} text-brand-olive-100 rounded-lg text-xs font-semibold focus:outline-none`}
                        />
                        {formErrors.company && (
                          <span className="text-[10px] text-red-400 font-medium block mt-1">{formErrors.company}</span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-brand-olive-400 font-bold block">{SITE_COPY.contact.form.phone}:</label>
                        <input 
                          type="tel" 
                          name="phone" 
                          value={formData.phone}
                          onChange={handleFormChange}
                          placeholder={SITE_COPY.contact.form.phonePlaceholder}
                          className={`w-full h-11 px-4 bg-brand-olive-950 border ${formErrors.phone ? 'border-red-500 focus:border-red-400' : 'border-brand-olive-800 focus:border-brand-gold-500'} text-brand-olive-100 rounded-lg text-xs font-semibold focus:outline-none`}
                        />
                        {formErrors.phone && (
                          <span className="text-[10px] text-red-400 font-medium block mt-1">{formErrors.phone}</span>
                        )}
                      </div>

                      {/* Segment select */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] uppercase tracking-wider text-brand-olive-400 font-bold block">{SITE_COPY.contact.form.segment}:</label>
                        <select 
                          name="segment"
                          value={formData.segment}
                          onChange={handleFormChange}
                          className="w-full h-11 px-4 bg-brand-olive-950 border border-brand-olive-800 text-brand-olive-100 rounded-lg text-xs font-bold focus:outline-none focus:border-brand-gold-500 cursor-pointer"
                        >
                          <option value="moda" className="bg-brand-olive-950 text-brand-olive-100 py-2">Moda & Tecidos</option>
                          <option value="beleza" className="bg-brand-olive-950 text-brand-olive-100 py-2">Estética & Bem-Estar</option>
                          <option value="joias" className="bg-brand-olive-950 text-brand-olive-100 py-2">Joias & Semijoias</option>
                          <option value="educacao" className="bg-brand-olive-950 text-brand-olive-100 py-2">Educação & Cursos</option>
                          <option value="outros" className="bg-brand-olive-950 text-brand-olive-100 py-2">Outros Segmentos</option>
                        </select>
                      </div>
                    </div>

                    {/* Email input */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-brand-olive-400 font-bold block">{SITE_COPY.contact.form.email}:</label>
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder={SITE_COPY.contact.form.emailPlaceholder}
                        className={`w-full h-11 px-4 bg-brand-olive-950 border ${formErrors.email ? 'border-red-500 focus:border-red-400' : 'border-brand-olive-800 focus:border-brand-gold-500'} text-brand-olive-100 rounded-lg text-xs font-semibold focus:outline-none`}
                      />
                      {formErrors.email && (
                        <span className="text-[10px] text-red-400 font-medium block mt-1">{formErrors.email}</span>
                      )}
                    </div>

                    {/* Message textarea */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-wider text-brand-olive-400 font-bold block">{SITE_COPY.contact.form.message}:</label>
                      <textarea 
                        name="message" 
                        rows={3}
                        value={formData.message}
                        onChange={handleFormChange}
                        placeholder={SITE_COPY.contact.form.messagePlaceholder}
                        className="w-full px-4 py-2.5 bg-brand-olive-950 border border-brand-olive-800 text-brand-olive-100 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-gold-500 resize-none"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-4 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-olive-900 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      {SITE_COPY.contact.form.button} <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-olive-950 py-12 text-brand-olive-400 text-center border-t border-brand-olive-900 px-4">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="font-serif text-xl font-bold tracking-tight text-white">
            {SITE_COPY.header.brandName} <span className="text-brand-gold-500 italic">{SITE_COPY.header.brandSurname}</span>
          </div>
          <p className="text-xs max-w-md mx-auto leading-relaxed">
            {SITE_COPY.meta.description}
          </p>
          <div className="flex items-center justify-center gap-6 pt-2">
            <a href="https://www.instagram.com/anaflavia.focodigital2" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="mailto:aflaviafocodigital@gmail.com" className="hover:text-white transition-colors" aria-label="E-mail">
              <Mail className="h-5 w-5" />
            </a>
            <a href="https://wa.me/5535998992647" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="WhatsApp">
              <Phone className="h-5 w-5" />
            </a>
          </div>

          <div className="pt-2">
            <button
              onClick={() => navigateTo("ugc")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-gold-500 text-brand-olive-950 font-bold text-xs uppercase tracking-wider hover:bg-brand-gold-400 transition-all cursor-pointer shadow-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-olive-900" />
              <span>Conhecer Mídia Kit & Portfólio de UGC Creator (/ugc)</span>
            </button>
          </div>
          <div className="text-[10px] text-stone-600 pt-4 border-t border-brand-olive-900 space-y-1">
            <p>© {new Date().getFullYear()} {SITE_COPY.header.brandName} {SITE_COPY.header.brandSurname}. {SITE_COPY.footer.rights}</p>
            <p>{SITE_COPY.footer.disclaimer}</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
