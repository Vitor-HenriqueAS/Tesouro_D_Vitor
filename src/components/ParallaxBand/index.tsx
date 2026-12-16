"use client";

import { useRef } from "react";
import Image from "next/image";
import { useParallax } from "@/hooks/useParallax";
import styles from "./parallaxBand.module.css";

interface ParallaxBandProps {
  imagem: string;
  palavra: string;
}

/** Faixa decorativa entre as seções: fundo lento, palavra em contorno e o Going Merry atravessando. */
export default function ParallaxBand({ imagem, palavra }: ParallaxBandProps) {
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref);

  return (
    <div ref={ref} className={styles.faixa} aria-hidden="true">
      <div className={styles.fundo}>
        <Image src={imagem} alt="" fill sizes="100vw" quality={75} className={styles.fundoImagem} />
      </div>
      <div className={styles.reticula} />
      <p className={styles.palavra}>{palavra}</p>
      <div className={styles.navio}>
        <Image src="/personagens/going-merry.png" alt="" width={441} height={566} sizes="160px" />
      </div>
      <div className={styles.ondas} />
    </div>
  );
}
