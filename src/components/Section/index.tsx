"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionContent from "@/components/SectionContent";
import PersonImg from "@/components/PersonImg";
import { useReveal } from "@/hooks/useReveal";
import { getPersonagem, Tema } from "@/lib/onepiece";
import styles from "./section.module.css";

interface SectionProps {
  id: string;
  titulo: string;
  tema: Tema;
  personagens: readonly string[];
}

function nomeCurto(tema: Tema, id: string) {
  return getPersonagem(tema, id)?.name.split(",")[0] ?? id;
}

export default function Section({ id, titulo, tema, personagens }: SectionProps) {
  const [indice, setIndice] = useState(0);
  const abasRef = useRef<(HTMLButtonElement | null)[]>([]);
  const listaRef = useRef<HTMLDivElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const interagiu = useRef(false);
  useReveal(painelRef);

  const total = personagens.length;
  const atual = personagens[indice];
  const panelId = `${id}-painel`;
  const tabId = (personagem: string) => `${id}-aba-${personagem}`;

  // Centraliza a miniatura ativa só dentro da faixa (sem rolar a página).
  useEffect(() => {
    if (!interagiu.current) return;
    const lista = listaRef.current;
    const aba = abasRef.current[indice];
    if (!lista || !aba || lista.scrollWidth <= lista.clientWidth) return;

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lista.scrollTo({
      left: aba.offsetLeft - (lista.clientWidth - aba.offsetWidth) / 2,
      behavior: reduzir ? "auto" : "smooth",
    });
  }, [indice]);

  const limitar = (valor: number) => Math.max(0, Math.min(total - 1, valor));

  const selecionar = (novo: number, focar = false) => {
    const limitado = limitar(novo);
    interagiu.current = true;
    setIndice(limitado);
    if (focar) abasRef.current[limitado]?.focus({ preventScroll: true });
  };

  // Atualização funcional: cliques rápidos seguidos nunca usam um índice velho.
  const mover = (passo: number) => {
    interagiu.current = true;
    setIndice((atual) => limitar(atual + passo));
  };

  // Padrão de abas do WAI-ARIA: setas circulam, Home e End vão às pontas.
  const aoTeclar = (event: KeyboardEvent<HTMLDivElement>) => {
    const mapa: Record<string, number> = {
      ArrowRight: (indice + 1) % total,
      ArrowLeft: (indice - 1 + total) % total,
      Home: 0,
      End: total - 1,
    };
    if (!(event.key in mapa)) return;
    event.preventDefault();
    selecionar(mapa[event.key], true);
  };

  return (
    <section id={id} className={styles.secao} aria-labelledby={`${id}-titulo`}>
      <Image
        src="/backgrounds/manga.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={55}
        className={styles.manga}
        aria-hidden="true"
      />

      <div ref={painelRef} className={styles.container} data-reveal>
        <header className={styles.cabecalho}>
          <p className={styles.chamada}>Saga East Blue</p>
          <h2 id={`${id}-titulo`} className={styles.titulo}>
            {titulo}
          </h2>
        </header>

        <SectionContent tema={tema} personagemId={atual} panelId={panelId} tabId={tabId(atual)} />

        <div className={styles.seletor}>
          <button
            type="button"
            className={styles.seta}
            onClick={() => mover(-1)}
            disabled={indice === 0}
            aria-label="Personagem anterior"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            ref={listaRef}
            role="tablist"
            aria-label={`Escolha entre ${titulo.toLowerCase()}`}
            className={styles.lista}
            onKeyDown={aoTeclar}
          >
            {personagens.map((personagem, i) => (
              <PersonImg
                key={personagem}
                ref={(el) => {
                  abasRef.current[i] = el;
                }}
                tema={tema}
                personagem={personagem}
                nome={nomeCurto(tema, personagem)}
                selecionado={i === indice}
                tabId={tabId(personagem)}
                panelId={panelId}
                onSelecionar={() => selecionar(i)}
              />
            ))}
          </div>

          <button
            type="button"
            className={styles.seta}
            onClick={() => mover(1)}
            disabled={indice === total - 1}
            aria-label="Próximo personagem"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className={styles.progresso} aria-hidden="true">
          <span className={styles.contador}>
            {String(indice + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className={styles.trilho}>
            <span className={styles.barra} style={{ transform: `scaleX(${(indice + 1) / total})` }} />
          </span>
        </div>
      </div>
    </section>
  );
}
