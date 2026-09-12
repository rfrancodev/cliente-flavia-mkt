/**
 * Centralizador de todos os textos, descrições e configurações da página de UGC Creator
 * (anaflaviafranco.com/ugc)
 */

export interface UgcBrandItem {
  name: string;
  segment: string;
  logoText: string;
  color: string;
}

export interface UgcCopyStructure {
  navigation: {
    backToHome: string;
    homeLabel: string;
    ugcLabel: string;
    ctaHeader: string;
  };
  hero: {
    badge: string;
    name: string;
    role: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statsBadge?: string;
  };
  about: {
    badge: string;
    greeting: string;
    name: string;
    paragraphs: string[];
    pillars: { title: string; desc: string }[];
  };
  brands: {
    badge: string;
    title: string;
    description?: string;
    list: UgcBrandItem[];
  };
  portfolio: {
    badge: string;
    title: string;
    description?: string;
    categories: { id: string; label: string }[];
  };
  gallery: {
    badge: string;
    title: string;
    description?: string;
  };
  performance: {
    badge: string;
    title: string;
    description?: string;
    metrics: {
      id: string;
      label: string;
      value: string;
      detail: string;
      growth: string;
      note: string;
    }[];
  };
  services: {
    badge: string;
    title: string;
    description?: string;
    whyMeTitle: string;
    whyMeCards: { title: string; desc: string }[];
    deliverables: string[];
  };
  contact: {
    badge: string;
    title: string;
    description?: string;
    email: string;
    instagram: string;
    tiktok: string;
    whatsappNumber: string;
    whatsappMessage: string;
    form: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      niche: string;
      niches: { value: string; label: string }[];
      campaignType: string;
      campaignTypes: { value: string; label: string }[];
      message: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
      successTitle: string;
      successMessage: string;
      anotherSubmit: string;
    };
  };
}

export const UGC_COPY: UgcCopyStructure = {
  navigation: {
    backToHome: "Voltar para Início (Social Media)",
    homeLabel: "Social Media & Branding",
    ugcLabel: "UGC Creator",
    ctaHeader: "Solicitar Proposta",
  },

  hero: {
    badge: "UGC & CREATOR",
    name: "Ana Flávia Franco",
    role: "UGC CREATOR",
    subtitle:
      "Conteúdos autênticos, dinâmicos e com alta retenção para conectar marcas a pessoas.",
    ctaPrimary: "Solicitar Proposta",
    ctaSecondary: "Ver Vídeos & Portfólio",
  },

  about: {
    badge: "Sobre mim",
    greeting: "Sua nova creator favorita,",
    name: "Ana Flávia",
    paragraphs: [
      "Sou uma cearense que viveu no Rio e hoje está encantada por Minas Gerais. Aos 49 anos, me especializei e estou me formando em Produção de Conteúdo Digital.",
      "Minha alegria é produzir um conteúdo leve, autêntico e cativante, que atrai pessoas reais para as marcas que represento. Inspirada na vida real, mantenho a espontaneidade, respeitando a essência de cada empresa e apresentando-a de forma natural e interessante."
    ],
    pillars: [
      {
        title: "Conectando pessoas",
        desc: "Comunicação empática e verdadeira que gera identificação imediata.",
      },
      {
        title: "Videos de alta retenção",
        desc: "Roteiros estruturados com gancho magnético, desenvolvimento fluido e chamada para ação persuasiva (CTA).",
      },
      {
        title: "Versatilidade de Formatos",
        desc: "Anuncios e campanhas para Meta Ads (Instagram/Facebook), TikTok, YouTube Shorts, Marketplaces e E-commerce.",
      },
    ],
  },

  brands: {
    badge: "Marcas Trabalhadas",
    title: "CONFIANÇA & PARCERIAS DE SUCESSO",
    list: [
      { name: "TIM", segment: "Telecomunicações", logoText: "TIM", color: "from-blue-600 to-blue-800" },
      { name: "Cif", segment: "Cuidados com a Casa", logoText: "Cif", color: "from-emerald-600 to-green-700" },
      { name: "PicPay", segment: "Fintech & Pagamentos", logoText: "PicPay", color: "from-green-600 to-emerald-800" },
      { name: "Eudora", segment: "Beleza & Cosméticos", logoText: "Eudora", color: "from-purple-700 to-purple-900" },
      { name: "Milu Tecidos", segment: "Moda & Confecção", logoText: "Milu", color: "from-rose-700 to-red-900" },
      { name: "Del Rey", segment: "Vestuário", logoText: "Del Rey", color: "from-sky-700 to-indigo-900" },
      { name: "Floricultura Emilly", segment: "Flores & Decoração", logoText: "Emilly", color: "from-amber-700 to-yellow-800" },
      { name: "Luluzinha Joias", segment: "Joias & Semijoias", logoText: "Luluzinha", color: "from-neutral-800 to-black" },
    ],
  },

  portfolio: {
    badge: "Portfólio em Vídeo",
    title: "CONTEÚDOS POR NICHOS",
    categories: [
      { id: "todos", label: "Todos os Vídeos (12)" },
      { id: "beleza", label: "Beleza & Cosméticos (3)" },
      { id: "casa", label: "Casa & Rotina (3)" },
      { id: "tecnologia", label: "Tecnologia & Apps (3)" },
      { id: "viagem", label: "Viagem & Experiências (3)" },
    ],
  },

  gallery: {
    badge: "Galeria de Fotos",
    title: "FOTOS & LIFESTYLE",
  },

  performance: {
    badge: "Performance nas Redes",
    title: "MÉTRICAS & ALCANCE QUALIFICADO",
    metrics: [
      {
        id: "seguidores",
        label: "Comunidade Total",
        value: "11K+",
        detail: "8.8K Instagram • 2.1K TikTok • YouTube",
        growth: "+19.5%",
        note: "Crescimento orgânico constante",
      },
      {
        id: "engajamento",
        label: "Engajamento Total",
        value: "37.2K",
        detail: "Interações, salvamentos e comentários ativos",
        growth: "+99.3%",
        note: "Alta retenção do público",
      },
      {
        id: "impressoes",
        label: "Impressões no Período",
        value: "19.5K+",
        detail: "Exibições e alcance em posts e vídeos verticais",
        growth: "+85.4%",
        note: "Audiência qualificada",
      },
      {
        id: "taxa",
        label: "Taxa de Engajamento",
        value: "222%",
        detail: "Média no Instagram (muito acima do mercado)",
        growth: "Top Tier",
        note: "Forte conexão com os seguidores",
      },
    ],
  },

  services: {
    badge: "Serviços de Criação",
    title: "FORMATOS NATIVOS & CRIATIVOS",
    whyMeTitle: "Por que trabalhar com a Ana Flávia?",
    whyMeCards: [
      {
        title: "Vídeos Nativos e Criativos",
        desc: "Conteúdos leves que parecem recomendações de amigas, gerando cliques e interesse genuíno pelo produto.",
      },
      {
        title: "Qualidade de Produção & Roteiro",
        desc: "Áudio limpo, iluminação profissional e edição moderna com legendas magnéticas que retêm a atenção.",
      },
      {
        title: "Comunidade e Conexão de Branding",
        desc: "Presença madura e confiável, perfeita para produtos de bem-estar, beleza, utilidades domésticas e viagens.",
      },
    ],
    deliverables: [
      "#Trends adaptadas à identidade da sua marca",
      "Vídeos de alta conversão para Anúncios (Meta Ads / TikTok Ads)",
      "Reels e Shorts com storytelling envolvente",
      "Tutoriais e Reviews no formato 'Como Usar'",
      "Demonstrações de produto (Product Showcase)",
      "Fotos em alta resolução para E-commerce e Marketplaces",
      "Fotos conceituais para Pinterest e Banners de Campanha",
    ],
  },

  contact: {
    badge: "Parcerias Comerciais",
    title: "VAMOS FAZER ACONTECER!",
    email: "aflaviafocodigital@gmail.com",
    instagram: "@anaflavia.focodigital",
    tiktok: "@anaflavia.focodigital",
    whatsappNumber: "5535998992647",
    whatsappMessage: "Olá Ana Flávia! Vi seu portfólio de UGC Creator e gostaria de solicitar uma proposta para minha marca.",
    form: {
      name: "Nome do Responsável",
      namePlaceholder: "Digite seu nome",
      company: "Marca ou Agência",
      companyPlaceholder: "Ex: Nome da sua marca",
      email: "E-mail Profissional",
      emailPlaceholder: "contato@suamarca.com.br",
      phone: "WhatsApp (com DDD)",
      phonePlaceholder: "(00) 00000-0000",
      niche: "Nicho do Produto",
      niches: [
        { value: "beleza", label: "Beleza, Cosméticos & Skincare" },
        { value: "casa", label: "Casa, Limpeza & Decoração" },
        { value: "tecnologia", label: "Tecnologia, Apps & Softwares" },
        { value: "viagem", label: "Viagens, Turismo & Hotelaria" },
        { value: "moda", label: "Moda, Roupas & Acessórios" },
        { value: "alimentos", label: "Alimentos, Bebidas & Bem-estar" },
        { value: "outro", label: "Outro segmento" },
      ],
      campaignType: "Formato de Criação Desejado",
      campaignTypes: [
        { value: "video_ads", label: "Vídeo Criativo para Tráfego Pago (Ads)" },
        { value: "reels_tiktok", label: "Vídeo Orgânico para Reels & TikTok" },
        { value: "review_tutorial", label: "Review Sincero ou Tutorial de Uso" },
        { value: "combo_completo", label: "Combo Vídeo + Fotos para E-commerce" },
        { value: "personalizado", label: "Pacote Personalizado / Múltiplos Vídeos" },
      ],
      message: "Detalhes do Produto ou Campanha (Opcional)",
      messagePlaceholder: "Conte-nos um pouco sobre o produto, prazo esperado ou objetivo da campanha...",
      submitButton: "Enviar Solicitação de Proposta",
      submittingButton: "Enviando Proposta...",
      successTitle: "Solicitação Enviada com Sucesso!",
      successMessage: "Recebemos sua mensagem! Responderemos em até 24 horas úteis com todos os detalhes e disponibilidade.",
      anotherSubmit: "Enviar outra mensagem",
    },
  },
};
