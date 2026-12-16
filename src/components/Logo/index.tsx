import Image from "next/image";
import { imagens, Tema, TEMA_LABEL } from "@/lib/onepiece";
import styles from "./logo.module.css";

interface LogoProps {
  tema: Tema;
  variante?: "hero" | "header";
}

// Proporções reais dos arquivos, para a imagem não esticar.
const DIMENSOES: Record<Tema, { width: number; height: number }> = {
  anime: { width: 352, height: 124 },
  serie: { width: 440, height: 122 },
};

export default function Logo({ tema, variante = "hero" }: LogoProps) {
  const { width, height } = DIMENSOES[tema];
  const hero = variante === "hero";

  return (
    <Image
      // A chave nova remonta a imagem e repete o pulo do logo ao trocar de tema.
      key={tema}
      src={imagens.logo(tema)}
      alt={`One Piece, logo do ${TEMA_LABEL[tema].toLowerCase()}`}
      width={width}
      height={height}
      sizes={hero ? "(max-width: 600px) 80vw, 440px" : "120px"}
      className={hero ? styles.hero : styles.header}
      priority={hero}
    />
  );
}
