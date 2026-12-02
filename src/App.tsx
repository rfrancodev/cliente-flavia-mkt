import { useEffect } from "react";
import { UgcPage } from "./components/UgcPage";

/**
 * Entrada unificada do site Ana Flávia Franco.
 * Tanto a raiz (https://anaflaviafranco.com) quanto /ugc (https://anaflaviafranco.com/ugc)
 * entregam a mesma página principal completa sem redirecionamentos forçados.
 */
export default function App() {
  useEffect(() => {
    const handleHashScroll = () => {
      if (typeof window === "undefined") return;
      const hash = window.location.hash;
      if (hash && hash.length > 1 && !hash.toLowerCase().includes("ugc")) {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    handleHashScroll();
    window.addEventListener("hashchange", handleHashScroll);
    return () => window.removeEventListener("hashchange", handleHashScroll);
  }, []);

  return <UgcPage />;
}
