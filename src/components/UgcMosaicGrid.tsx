import React, { useMemo } from "react";
import { Maximize2 } from "lucide-react";

export interface GalleryImageItem {
  id: string;
  title: string;
  category: string;
  url: string;
  filename: string;
  width: number;
  height: number;
  ratio: number;
  formatType: "tall" | "wide" | "landscape" | "square";
}

interface UgcMosaicGridProps {
  onSelectImage: (item: { url: string; title: string; category: string }) => void;
}

// Dimensões conhecidas das fotos da pasta galeria
const KNOWN_DIMENSIONS: Record<string, { width: number; height: number; title: string }> = {
  "38CC75E3-F986-4BFF-87F0-16F2E251FECC.jpeg": {
    width: 941,
    height: 1672,
    title: "Ensaio Fotográfico UGC",
  },
  "B50CF22E-39E8-4D9A-B3BD-219B73958469.jpeg": {
    width: 1672,
    height: 941,
    title: "Cenário & Produção",
  },
  "IMG_5726.jpeg": {
    width: 2268,
    height: 4032,
    title: "Retrato em Alta Resolução",
  },
  "IMG_5731 2.jpg": {
    width: 1179,
    height: 1254,
    title: "Detalhe & Autenticidade",
  },
  "IMG_8564.jpeg": {
    width: 4032,
    height: 3024,
    title: "Fotografia & Lifestyle",
  },
  "ugc_loreal.PNG": {
    width: 1086,
    height: 1448,
    title: "L’Oréal Paris • Elseve Óleo Extraordinário",
  },
  "pantene_ugc.PNG": {
    width: 941,
    height: 1672,
    title: "Pantene • Sérum Capilar UGC",
  },
};

export const UgcMosaicGrid: React.FC<UgcMosaicGridProps> = ({ onSelectImage }) => {
  // Carrega EXCLUSIVAMENTE os arquivos presentes dentro de src/assets/images/galeria
  const galeriaGlob = import.meta.glob<string>(
    "../assets/images/galeria/*.{jpg,jpeg,png,JPG,JPEG,PNG,webp,WEBP}",
    { eager: true, import: "default" }
  );

  const imagesList: GalleryImageItem[] = useMemo(() => {
    return Object.entries(galeriaGlob)
      .filter(([path]) => !path.includes(".gitkeep"))
      .map(([path, url], index) => {
        const filename = path.split("/").pop() || `foto-${index + 1}`;
        const known = KNOWN_DIMENSIONS[filename];
        const width = known?.width || 1000;
        const height = known?.height || 1000;
        const ratio = width / height;

        let formatType: "tall" | "wide" | "landscape" | "square" = "square";
        if (ratio <= 0.8) {
          formatType = "tall"; // Retrato vertical (ex: 3:4 ou 9:16)
        } else if (ratio > 1.5) {
          formatType = "wide"; // Panorâmica horizontal larga (ex: 16:9)
        } else if (ratio > 1.1) {
          formatType = "landscape"; // Paisagem horizontal moderada (ex: 4:3)
        } else {
          formatType = "square"; // Quadrado (~1:1)
        }

        const cleanTitle =
          known?.title ||
          filename
            .replace(/\.[^/.]+$/, "")
            .replace(/[-_]/g, " ")
            .trim();

        return {
          id: `gal-${index + 1}`,
          title: cleanTitle,
          category: "Galeria UGC",
          url,
          filename,
          width,
          height,
          ratio,
          formatType,
        };
      });
  }, [galeriaGlob]);

  // Separa as imagens pelo seu formato original identificado
  const { tallImages, wideImages, landscapeImages, squareImages, otherImages } = useMemo(() => {
    const tall: GalleryImageItem[] = [];
    const wide: GalleryImageItem[] = [];
    const landscape: GalleryImageItem[] = [];
    const square: GalleryImageItem[] = [];
    const other: GalleryImageItem[] = [];

    imagesList.forEach((img) => {
      // Prioridade por nome se estiver presente
      if (img.filename.includes("5726") || img.filename.includes("38CC")) {
        tall.push(img);
      } else if (img.filename.includes("B50C")) {
        wide.push(img);
      } else if (img.filename.includes("8564")) {
        landscape.push(img);
      } else if (img.filename.includes("5731")) {
        square.push(img);
      } else {
        if (img.formatType === "tall") tall.push(img);
        else if (img.formatType === "wide") wide.push(img);
        else if (img.formatType === "landscape") landscape.push(img);
        else if (img.formatType === "square") square.push(img);
        else other.push(img);
      }
    });

    return {
      tallImages: tall,
      wideImages: wide,
      landscapeImages: landscape,
      squareImages: square,
      otherImages: other,
    };
  }, [imagesList]);

  // Se não houver fotos, exibe aviso limpo
  if (imagesList.length === 0) {
    return (
      <div className="w-full py-16 text-center text-stone-400 bg-stone-900/40 rounded-2xl border border-stone-800">
        <p className="text-sm">Nenhuma imagem encontrada na pasta de galeria.</p>
      </div>
    );
  }

  // Define os slots do mosaico principal usando as fotos originais
  const tallLeft = tallImages[0] || imagesList[0];
  const tallRight = tallImages[1] || (imagesList.length > 1 ? imagesList[1] : tallLeft);
  const centerTopWide = wideImages[0] || (imagesList.length > 2 ? imagesList[2] : imagesList[0]);
  const centerBottomSquare = squareImages[0] || (imagesList.length > 3 ? imagesList[3] : imagesList[0]);
  const centerBottomLandscape = landscapeImages[0] || (imagesList.length > 4 ? imagesList[4] : imagesList[0]);

  // Lista de imagens já utilizadas no bloco de destaque
  const usedIds = new Set([
    tallLeft?.id,
    tallRight?.id,
    centerTopWide?.id,
    centerBottomSquare?.id,
    centerBottomLandscape?.id,
  ]);

  // Imagens adicionais exibidas no grid complementar (destacando as novas fotos UGC primeiro)
  const featuredExtraOrder = ["ugc_loreal.PNG", "pantene_ugc.PNG"];
  const extraImages = imagesList
    .filter((img) => !usedIds.has(img.id))
    .sort((a, b) => {
      const idxA = featuredExtraOrder.indexOf(a.filename);
      const idxB = featuredExtraOrder.indexOf(b.filename);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });

  // Renderiza um card individual mantendo gap nítido e impedindo qualquer sobreposição
  const renderCard = (
    item: GalleryImageItem,
    customClass: string = "",
    objectPosition: string = "object-cover object-center"
  ) => {
    return (
      <div
        key={item.id}
        onClick={() => onSelectImage({ url: item.url, title: item.title, category: item.category })}
        className={`group relative overflow-hidden rounded-xl bg-stone-900 border border-stone-800 hover:border-brand-gold-400/80 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 ${customClass}`}
      >
        <img
          src={item.url}
          alt={item.title}
          loading="lazy"
          className={`w-full h-full ${objectPosition} group-hover:scale-[1.03] transition-transform duration-500 rounded-xl`}
        />
        {/* Overlay informativo e botão de zoom compacto */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2.5 sm:p-3 pointer-events-none">
          <div className="truncate pr-1">
            <span className="text-[9px] text-brand-gold-400 font-bold uppercase tracking-wider block leading-tight">
              {item.category}
            </span>
            <span className="text-[11px] text-white font-medium block truncate drop-shadow">
              {item.title}
            </span>
          </div>
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white shrink-0">
            <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-3 sm:gap-4">
      {/* GRID MOSAICO PRINCIPAL COM DIMENSÕES REDUZIDAS PELA METADE
          - Lateral Esquerda: Retrato Vertical Alto (9:16)
          - Centro Superior: Panorâmico Horizontal Largo (16:9)
          - Centro Inferior: Quadrado (~1:1) + Retângulo Horizontal (4:3) lado a lado
          - Lateral Direita: Retrato Vertical Alto (9:16)
          Com espaçamento claro (gap) proporcional e zero sobreposição.
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-2 sm:gap-2.5 md:gap-3 items-stretch">
        
        {/* Coluna Esquerda (md: 3 colunas): Retrato Vertical Alto */}
        <div className="sm:col-span-1 md:col-span-3 flex flex-col">
          {renderCard(
            tallLeft,
            "w-full h-full min-h-[170px] sm:min-h-[210px] md:min-h-[260px]",
            "object-cover object-top"
          )}
        </div>

        {/* Coluna Central (md: 6 colunas): Panorâmico no topo + Quadrado e Paisagem abaixo */}
        <div className="sm:col-span-2 md:col-span-6 flex flex-col gap-2 sm:gap-2.5 md:gap-3">
          {/* Top: Bloco Panorâmico Horizontal Largo */}
          <div className="w-full">
            {renderCard(
              centerTopWide,
              "w-full aspect-[16/9] min-h-[95px] sm:min-h-[110px]",
              "object-cover object-center"
            )}
          </div>

          {/* Bottom: Quadrado e Paisagem lado a lado com gap garantido */}
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 md:gap-3 flex-1">
            <div className="w-full h-full">
              {renderCard(
                centerBottomSquare,
                "w-full h-full aspect-square min-h-[80px] sm:min-h-[95px]",
                "object-cover object-center"
              )}
            </div>
            <div className="w-full h-full">
              {renderCard(
                centerBottomLandscape,
                "w-full h-full aspect-square sm:aspect-[4/3] min-h-[80px] sm:min-h-[95px]",
                "object-cover object-center"
              )}
            </div>
          </div>
        </div>

        {/* Coluna Direita (md: 3 colunas): Retrato Vertical Alto */}
        <div className="sm:col-span-1 md:col-span-3 flex flex-col">
          {renderCard(
            tallRight,
            "w-full h-full min-h-[170px] sm:min-h-[210px] md:min-h-[260px]",
            "object-cover object-top"
          )}
        </div>

      </div>

      {/* GRID COMPLEMENTAR DE FOTOS DA PASTA GALERIA */}
      {extraImages.length > 0 && (
        <div className="pt-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-2.5 md:gap-3">
            {extraImages.map((foto) => {
              const objectPos =
                foto.formatType === "tall"
                  ? "object-cover object-top"
                  : "object-cover object-center";
              return renderCard(foto, "w-full aspect-[3/4]", objectPos);
            })}
          </div>
        </div>
      )}
    </div>
  );
};
