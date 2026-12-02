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

export interface UgcSolutionService {
  id: string;
  name: string;
  description: string;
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
  solutions: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    servicesTitle: string;
    servicesSubtitle: string;
    items: UgcSolutionService[];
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
      "Sou cearense de origem e carioca de coração. Atualmente, moro em Minas Gerais e estou encantada com as belezas e a essência mineiras.",
      "Minha alegria é produzir um conteúdo leve, autêntico e cativante, que atrai pessoas para as marcas que represento. Inspirada na vida real, mantenho a espontaneidade, respeitando a essência de cada empresa e apresentando-a de forma natural e interessante."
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
      { name: "iFood", segment: "Delivery & Alimentação", logoText: "iFood", color: "from-red-600 to-red-700" },
      { name: "L'Oréal Paris", segment: "Beleza & Cosméticos", logoText: "L'Oréal", color: "from-neutral-800 to-black" },
      { name: "Eudora", segment: "Beleza & Cosméticos", logoText: "Eudora", color: "from-purple-700 to-purple-900" },
      { name: "Flex Passagens", segment: "Viagens & Turismo", logoText: "Flex", color: "from-indigo-600 to-violet-700" },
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
      { id: "todos", label: "Todos os Vídeos (15)" },
      { id: "beleza", label: "Beleza & Cosméticos (4)" },
      { id: "casa", label: "Casa & Rotina (4)" },
      { id: "tecnologia", label: "Tecnologia & Apps (3)" },
      { id: "viagem", label: "Viagem & Experiências (4)" },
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
        value: "12,3K+",
        detail: "10,13K Instagram · 2,19K TikTok · 19 YouTube",
        growth: "Alto",
        note: "Crescimento orgânico constante",
      },
      {
        id: "taxa-ig",
        label: "Taxa de Engajamento (Instagram)",
        value: "326,7%",
        detail: "876,25 visualizações · 500,5 alcance · 1,5 mil compartilhamentos",
        growth: "Alto",
        note: "Média de 106,09 curtidas e 53,95 comentários",
      },
      {
        id: "taxa-tt",
        label: "Taxa de Engajamento (TikTok)",
        value: "9,5%",
        detail: "187,06 visualizações · 36 vídeos · 10,81 curtidas",
        growth: "Alto",
        note: "3,44 compartilhamentos e 1,5 comentários em média",
      },
      {
        id: "retencao-yt",
        label: "YouTube (Retenção & Tempo)",
        value: "23,8h",
        detail: "342,53 visualizações médias · 0,5% retenção do público",
        growth: "19 inscritos",
        note: "2,27 curtidas e 0,93 compartilhamentos em média",
      },
    ],
  },

  solutions: {
    badge: "Soluções",
    title: "Estratégia, conteúdo e",
    titleHighlight: "presença digital",
    description:
      "Serviços desenvolvidos para empresas que desejam fortalecer sua marca, aumentar autoridade e transformar suas redes sociais em um canal de relacionamento e oportunidades de negócio.",
    servicesTitle: "Serviços",
    servicesSubtitle: "Estratégia · Gestão · Produção",
    items: [
      {
        id: "s1",
        name: "Posicionamento de Marca",
        description:
          "Construção de uma identidade forte e memorável para destacar seu negócio na mente do consumidor.",
      },
      {
        id: "s2",
        name: "Definição de Estratégia",
        description:
          "Planejamento tático de canais, funis de conteúdo e calendários de postagem focados em conversão.",
      },
      {
        id: "s3",
        name: "Gestão de Redes Sociais",
        description:
          "Gerenciamento completo do Instagram, TikTok e outras mídias sociais para crescimento orgânico.",
      },
      {
        id: "s4",
        name: "Captação de Fotos e Vídeos",
        description:
          "Direção criativa e captação de materiais audiovisuais profissionais para sua empresa.",
      },
      {
        id: "s5",
        name: "Edição de Vídeos (Reels & TikTok)",
        description:
          "Cortes dinâmicos, efeitos modernos, legendas atraentes e áudios que geram alto engajamento.",
      },
      {
        id: "s6",
        name: "Criação de Conteúdo",
        description:
          "Desenvolvimento de roteiros estratégicos, posts de carrossel, histórias e interações diárias.",
      },
      {
        id: "s7",
        name: "Design para Redes Sociais",
        description:
          "Identidade visual premium aplicada a cada publicação para transmitir sofisticação.",
      },
      {
        id: "s8",
        name: "UGC (User Generated Content)",
        description:
          "Criação de vídeos autênticos de formato 'criador-usuário', conectando-se diretamente com a dor do cliente.",
      },
      {
        id: "s9",
        name: "Collab de Produtos e Serviços",
        description:
          "Estratégia de parcerias e promoções cruzadas para ampliar o alcance e reputação da marca.",
      },
      {
        id: "s10",
        name: "Análise de Métricas e Resultados",
        description:
          "Relatórios mensais de performance com otimização contínua de ROI e alcance.",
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
