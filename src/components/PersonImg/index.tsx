import { forwardRef } from "react";
import Image from "next/image";
import { imagens, Tema } from "@/lib/onepiece";
import styles from "./imagem.module.css";

interface PersonImgProps {
  tema: Tema;
  personagem: string;
  nome: string;
  selecionado: boolean;
  tabId: string;
  panelId: string;
  onSelecionar: () => void;
}

/** Miniatura de personagem como aba: clicável, focável e navegável pelas setas. */
const PersonImg = forwardRef<HTMLButtonElement, PersonImgProps>(function PersonImg(
  { tema, personagem, nome, selecionado, tabId, panelId, onSelecionar },
  ref
) {
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={tabId}
      aria-selected={selecionado}
      aria-controls={panelId}
      tabIndex={selecionado ? 0 : -1}
      className={styles.aba}
      onClick={onSelecionar}
    >
      <span className={styles.moldura}>
        <Image
          key={tema}
          src={imagens.thumb(tema, personagem)}
          alt=""
          width={80}
          height={150}
          sizes="80px"
          className={styles.imagem}
        />
      </span>
      <span className={styles.nome}>{nome}</span>
    </button>
  );
});

export default PersonImg;
