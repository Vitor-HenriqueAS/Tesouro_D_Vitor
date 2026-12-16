"use client";

import { useRef } from "react";
import Image from "next/image";
import Logo from "@/components/Logo";
import ThemeSwitch from "@/components/ThemeSwitch";
import { useParallax } from "@/hooks/useParallax";
import { Tema } from "@/lib/onepiece";
import styles from "./hero.module.css";

interface HeroProps {
  tema: Tema;
  onTrocarTema: (tema: Tema) => void;
}

export default function Hero({ tema, onTrocarTema }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);

  return (
    <section id="topo" ref={ref} className={styles.hero} aria-labelledby="hero-titulo">
      <div className={styles.fundo} aria-hidden="true">
        <Image
          src="/backgrounds/1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className={styles.fundoImagem}
        />
      </div>
      <div className={styles.reticula} aria-hidden="true" />

      <div className={styles.conteudo}>
        <div className={styles.camadaLogo}>
          <Logo tema={tema} />
        </div>

        <h1 id="hero-titulo" className={styles.titulo}>
          <span className={styles.linha}>
            <span>Uma aventura</span>
          </span>
          <span className={styles.linha}>
            <span>sem limites</span>
          </span>
        </h1>

        <p className={styles.descricao}>
          Deslumbre o Mundo Pirata de One Piece começando da primeira saga de East-Blue, tanto no anime como na
          série da Netflix.
        </p>

        <div className={styles.acoes}>
          <ThemeSwitch tema={tema} onChange={onTrocarTema} />
        </div>
      </div>

      <a href="#companheiros" className={styles.rolar}>
        <span>Começar a jornada</span>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
