import anaFlaviaHome from "./images/anaflavia_home.jpeg";
import anaFlaviaLogo from "./images/anaflavia-logo.png";
import flaviaUgc from "./images/flavia_ugc.jpeg";
import flaviaUgcHome from "./images/flavia_ugc_home.jpeg";
import sobreUgc from "./images/sobre_ugc.png";
import galeriaImg38CC from "./images/galeria/38CC75E3-F986-4BFF-87F0-16F2E251FECC.jpeg";
import galeriaImgB50C from "./images/galeria/B50CF22E-39E8-4D9A-B3BD-219B73958469.jpeg";
import galeriaImg5726 from "./images/galeria/IMG_5726.jpeg";
import galeriaImg5731 from "./images/galeria/IMG_5731 2.jpg";
import galeriaImg8564 from "./images/galeria/IMG_8564.jpeg";
import officeAesthetic from "./images/office_aesthetic_1783889836010.jpg";
import miluLogo from "./images/milu-logo.png";
import delreyLogo from "./images/delrey-logo.png";
import luluzinhaLogo from "./images/luluzinha-logo.png";
import ellyLogo from "./images/elly.jpeg";
import timLogo from "./images/tim.jpeg";
import cifLogo from "./images/cif.jpg";
import picpayLogo from "./images/picpay.png";
import eudoraLogo from "./images/eudora.jpeg";
import hortoAcaciasLogo from "./images/horto-acacias.png";
import flexPassagensLogo from "./images/flex_passagens.jpg";
import ifoodLogo from "./images/ifood.jpg";
import lorealLogo from "./images/loreal.jpg";

export const IMAGES = {
  // Local/Internal Assets
  heroPortrait: anaFlaviaHome,
  anaFlaviaLogo: anaFlaviaLogo,
  flaviaUgc: flaviaUgc,
  flaviaUgcHome: flaviaUgcHome,
  aboutOffice: officeAesthetic,

  // Client Logos / Icons
  clientMilu: miluLogo,
  clientDelRey: delreyLogo,
  clientLuluzinha: luluzinhaLogo,
  clientStudio360: ellyLogo,

  // Brand logos for UGC
  brandTim: timLogo,
  brandCif: cifLogo,
  brandPicpay: picpayLogo,
  brandEudora: eudoraLogo,
  brandMilu: miluLogo,
  brandDelrey: delreyLogo,
  brandElly: ellyLogo,
  brandLuluzinha: luluzinhaLogo,
  brandHortoAcacias: hortoAcaciasLogo,
  brandFlexPassagens: flexPassagensLogo,
  brandIfood: ifoodLogo,
  brandLoreal: lorealLogo,

  ugcBrandLogos: [
    { name: "TIM", logo: timLogo, bgColor: "#01326D", fit: "cover" as const, padding: "p-0" },
    { name: "Cif", logo: cifLogo, bgColor: "#FFFFFF", fit: "contain" as const, padding: "p-2.5 sm:p-3" },
    { name: "PicPay", logo: picpayLogo, bgColor: "#00C869", fit: "cover" as const, padding: "p-0" },
    { name: "iFood", logo: ifoodLogo, bgColor: "#EA1D2C", fit: "cover" as const, padding: "p-0", imgClass: "scale-[1.06]" },
    { name: "L'Oréal Paris", logo: lorealLogo, bgColor: "#FFFFFF", fit: "contain" as const, padding: "p-2 sm:p-2.5" },
    { name: "Eudora", logo: eudoraLogo, bgColor: "#623A52", fit: "cover" as const, padding: "p-0", imgClass: "scale-[1.20]" },
    { name: "Flex Passagens", logo: flexPassagensLogo, bgColor: "#4D35FF", fit: "cover" as const, padding: "p-0" },
    { name: "Milu Tecidos", logo: miluLogo, bgColor: "#0C1013", fit: "cover" as const, padding: "p-0" },
    { name: "Del Rey", logo: delreyLogo, bgColor: "#0C1013", fit: "cover" as const, padding: "p-0" },
    { name: "Floricultura Emily", logo: ellyLogo, bgColor: "#E3C0AA", fit: "cover" as const, padding: "p-0" },
    { name: "Luluzinha Joias", logo: luluzinhaLogo, bgColor: "#0D1014", fit: "cover" as const, padding: "p-0" },
    { name: "Horto Acácias", logo: hortoAcaciasLogo, bgColor: "#47704C", fit: "cover" as const, padding: "p-0" },
  ],

  // Portfolio Cover Cases
  caseModa1: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop",
  caseModa2: "https://images.unsplash.com/photo-1551234250-1553209d5584?q=80&w=600&auto=format&fit=crop",
  caseModa3: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=600&auto=format&fit=crop",

  caseBeleza1: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
  caseBeleza2: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
  caseBeleza3: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=600&auto=format&fit=crop",

  caseJoias1: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop",
  caseJoias2: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=600&auto=format&fit=crop",
  caseJoias3: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop",

  caseEducacao1: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600&auto=format&fit=crop",
  caseEducacao2: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop",
  caseEducacao3: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop",

  // UGC Specific Assets
  ugcHero: anaFlaviaHome,
  ugcBio: sobreUgc,
  sobreUgc: sobreUgc,
  ugcServices: anaFlaviaHome,

  // UGC Video Covers por Nicho (formato vertical 9:16 com vídeos reais do YouTube)
  ugcBeleza: [
    {
      id: "bel-1",
      title: "Cabelo danificado? Reseta amiga! (Eudora Siàge)",
      format: "Publi & Cuidados Capilares",
      tag: "Eudora Siàge • Ultra Bond Reset",
      cover: "https://i.ytimg.com/vi/WRI93_Gaa5I/oar2.jpg",
      youtubeId: "WRI93_Gaa5I",
    },
    {
      id: "bel-2",
      title: "Make Basiquinha para o Dia a Dia",
      format: "Tutorial & Autocuidado",
      tag: "Maquiagem • Batom & Dicas",
      cover: "https://i.ytimg.com/vi/Q9sGCZUZ1jE/oar2.jpg",
      youtubeId: "Q9sGCZUZ1jE",
    },
    {
      id: "bel-3",
      title: "Problema Resolvido: Bota Nova",
      format: "Dica & Lifestyle",
      tag: "Moda & Calçados • Dica Valiosa",
      cover: "https://i.ytimg.com/vi/oN11FuDE8Y4/oar2.jpg",
      youtubeId: "oN11FuDE8Y4",
    },
    {
      id: "bel-4",
      title: "Novo Óleo Extraordinário Elseve (L’Oréal Paris)",
      format: "Publi & Cuidados Capilares",
      tag: "L’Oréal Paris • Elseve Óleo Extraordinário",
      cover: "https://i.ytimg.com/vi/qrhPDPu034U/oar2.jpg",
      youtubeId: "qrhPDPu034U",
    },
  ],

  ugcCasa: [
    {
      id: "cas-1",
      title: "Cif Limpeza Milagrosa (+1.000 Superfícies)",
      format: "Publi & Demonstração",
      tag: "Cif • Limpeza & Rotina Doméstica",
      cover: "https://i.ytimg.com/vi/6bpMZyQEjgE/oar2.jpg",
      youtubeId: "6bpMZyQEjgE",
    },
    {
      id: "cas-2",
      title: "Amo visitar floriculturas: Plantas & Decoração",
      format: "Tour & Decoração",
      tag: "Floricultura Emilly • Flores & Casa",
      cover: "https://i.ytimg.com/vi/Gq8Fgx25qFM/oar2.jpg",
      youtubeId: "Gq8Fgx25qFM",
    },
    {
      id: "cas-3",
      title: "Sobremesa de Família (Pudim com Leite Moça)",
      format: "Receita & Culinária em Família",
      tag: "Leite Moça • Dica & Sobremesa",
      cover: "https://i.ytimg.com/vi/dXy5KM88zws/oar2.jpg",
      youtubeId: "dXy5KM88zws",
    },
    {
      id: "cas-4",
      title: "Não passe raiva e nem fome: peça iFood",
      format: "Publi & Delivery",
      tag: "iFood • Praticidade & Alimentação",
      cover: "https://i.ytimg.com/vi/udz1p0Tny6g/oar2.jpg",
      youtubeId: "udz1p0Tny6g",
    },
  ],

  ugcTecnologia: [
    {
      id: "tec-1",
      title: "Ser PJ é assim: resolve 1, surgem 3! (PicPay)",
      format: "Publi & App Fintech",
      tag: "PicPay Empresas • Gestão PJ",
      cover: "https://i.ytimg.com/vi/Cay-ONcRw_I/oar2.jpg",
      youtubeId: "Cay-ONcRw_I",
    },
    {
      id: "tec-2",
      title: "TIM Ultracombo é TIM pra tudo",
      format: "Campanha Nacional",
      tag: "TIM • Conectividade & Fibra",
      cover: "https://i.ytimg.com/vi/zGhlEXBNV6s/oar2.jpg",
      youtubeId: "zGhlEXBNV6s",
    },
    {
      id: "tec-3",
      title: "TIM House conecta Creators",
      format: "Publi & Ecossistema",
      tag: "TIM House • Conexão & Creators",
      cover: "https://i.ytimg.com/vi/zNB3GN-XYLU/oar2.jpg",
      youtubeId: "zNB3GN-XYLU",
    },
    {
      id: "tec-4",
      title: "TIM Brasil: Economia & Desconto na Prática",
      format: "Publicidade & Telecom",
      tag: "TIM Brasil • Economia & Benefícios",
      cover: "https://i.ytimg.com/vi/IlqGO8jRoxA/oar2.jpg",
      youtubeId: "IlqGO8jRoxA",
    },
  ],

  ugcViagem: [
    {
      id: "via-1",
      title: "Pôr do sol em Ipanema - RJ",
      format: "Turismo & Lifestyle",
      tag: "Rio de Janeiro • Praia de Ipanema",
      cover: "https://i.ytimg.com/vi/Xk_1fuDCwHE/oar2.jpg",
      youtubeId: "Xk_1fuDCwHE",
    },
    {
      id: "via-2",
      title: "Passeio em Família na Serra da Canastra",
      format: "Ecoturismo & Natureza",
      tag: "Minas Gerais • Serra da Canastra",
      cover: "https://i.ytimg.com/vi/T5Zhr5HPujk/oar2.jpg",
      youtubeId: "T5Zhr5HPujk",
    },
    {
      id: "via-3",
      title: "Vem comigo conhecer a minha cidade (Passos - MG)",
      format: "Guia Local & Cultura",
      tag: "Passos - MG • Cultura Regional",
      cover: "https://i.ytimg.com/vi/8v3d9u9XxNM/oar2.jpg",
      youtubeId: "8v3d9u9XxNM",
    },
    {
      id: "via-4",
      title: "Flex Passagens: o guichê foi para o WhatsApp",
      format: "Publi & Viagens",
      tag: "Flex Passagens • Passagens sem Estresse",
      cover: "https://i.ytimg.com/vi/9kCiD5cNO1w/oar2.jpg",
      youtubeId: "9kCiD5cNO1w",
    },
  ],

  // Galeria de Fotos UGC Exclusiva (Carrega exclusivamente da pasta /src/assets/images/galeria)
  ugcGallery: (function () {
    const galeriaGlob = import.meta.glob<string>(
      "./images/galeria/*.{jpg,jpeg,png,JPG,JPEG,PNG,webp,WEBP}",
      { eager: true, import: "default" }
    );

    const globList = Object.entries(galeriaGlob)
      .filter(([p]) => !p.includes(".gitkeep"))
      .map(([path, url], index) => {
        const filename = path.split("/").pop() || `foto-${index + 1}`;
        const cleanTitle = filename
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]/g, " ")
          .trim();
        return {
          id: `gal-${index + 1}`,
          title: cleanTitle,
          category: "Galeria UGC",
          aspect: "auto",
          url: url,
          filename,
        };
      });

    if (globList.length > 0) {
      return globList;
    }

    return [
      {
        id: "gal-1",
        title: "IMG 5726",
        category: "Galeria UGC",
        aspect: "portrait",
        url: galeriaImg5726,
        filename: "IMG_5726.jpeg",
      },
      {
        id: "gal-2",
        title: "IMG 5731",
        category: "Galeria UGC",
        aspect: "square",
        url: galeriaImg5731,
        filename: "IMG_5731 2.jpg",
      },
      {
        id: "gal-3",
        title: "IMG 8564",
        category: "Galeria UGC",
        aspect: "landscape",
        url: galeriaImg8564,
        filename: "IMG_8564.jpeg",
      },
      {
        id: "gal-4",
        title: "Ensaio UGC Vertical",
        category: "Galeria UGC",
        aspect: "portrait",
        url: galeriaImg38CC,
        filename: "38CC75E3-F986-4BFF-87F0-16F2E251FECC.jpeg",
      },
      {
        id: "gal-5",
        title: "Cenário UGC Panorâmico",
        category: "Galeria UGC",
        aspect: "landscape",
        url: galeriaImgB50C,
        filename: "B50CF22E-39E8-4D9A-B3BD-219B73958469.jpeg",
      },
    ];
  })(),
};
