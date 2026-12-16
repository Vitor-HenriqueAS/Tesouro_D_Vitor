"use client";

import { Tema, TEMA_LABEL } from "@/lib/onepiece";
import styles from "./themeSwitch.module.css";

interface ThemeSwitchProps {
  tema: Tema;
  onChange: (tema: Tema) => void;
  compacto?: boolean;
}

const OPCOES: Tema[] = ["anime", "serie"];

export default function ThemeSwitch({ tema, onChange, compacto = false }: ThemeSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Ver conteúdo do"
      className={`${styles.switch} ${compacto ? styles.compacto : ""}`}
      data-tema={tema}
    >
      <span className={styles.indicador} aria-hidden="true" />
      {OPCOES.map((opcao) => (
        <button
          key={opcao}
          type="button"
          className={styles.opcao}
          aria-pressed={tema === opcao}
          onClick={() => onChange(opcao)}
        >
          {TEMA_LABEL[opcao]}
        </button>
      ))}
    </div>
  );
}
