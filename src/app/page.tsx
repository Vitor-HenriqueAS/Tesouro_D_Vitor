"use client";

import { useCallback, useState } from "react";
import { flushSync } from "react-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import ParallaxBand from "@/components/ParallaxBand";
import Footer from "@/components/Footer";
import { ADVERSARIOS, COMPANHEIROS, Tema } from "@/lib/onepiece";

type DocumentoComTransicao = Document & {
  startViewTransition?: (atualizar: () => void) => unknown;
};

export default function Home() {
  const [tema, setTema] = useState<Tema>("anime");

  // Troca de tema com transição suave quando o navegador suporta View Transitions.
  const trocarTema = useCallback(
    (novo: Tema) => {
      if (novo === tema) return;

      const doc = document as DocumentoComTransicao;
      const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!doc.startViewTransition || reduzir) {
        setTema(novo);
        return;
      }

      doc.startViewTransition(() => flushSync(() => setTema(novo)));
    },
    [tema]
  );

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <Header tema={tema} onTrocarTema={trocarTema} />

      <main id="conteudo">
        <Hero tema={tema} onTrocarTema={trocarTema} />

        <Section id="companheiros" titulo="Companheiros" tema={tema} personagens={COMPANHEIROS} />

        <ParallaxBand imagem="/backgrounds/3.jpg" palavra="Adversários" />

        <Section id="adversarios" titulo="Adversários" tema={tema} personagens={ADVERSARIOS} />
      </main>

      <Footer />
    </>
  );
}
