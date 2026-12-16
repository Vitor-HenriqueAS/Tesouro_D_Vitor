"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import ThemeSwitch from "@/components/ThemeSwitch";
import { Tema } from "@/lib/onepiece";
import styles from "./header.module.css";

interface HeaderProps {
  tema: Tema;
  onTrocarTema: (tema: Tema) => void;
}

const LINKS = [
  { href: "#companheiros", label: "Companheiros" },
  { href: "#adversarios", label: "Adversários" },
];

/** Barra fixa que aparece depois do topo, para trocar de tema e de seção a qualquer momento. */
export default function Header({ tema, onTrocarTema }: HeaderProps) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const topo = document.getElementById("topo");
    if (!topo) return;

    const observer = new IntersectionObserver(([entry]) => setVisivel(!entry.isIntersecting), {
      rootMargin: "-35% 0px 0px 0px",
    });
    observer.observe(topo);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.header} data-visible={visivel} aria-hidden={!visivel}>
      <a href="#topo" className={styles.marca} tabIndex={visivel ? 0 : -1}>
        <Logo tema={tema} variante="header" />
        <span className="visually-hidden">Voltar ao topo</span>
      </a>

      <nav aria-label="Seções" className={styles.nav}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} tabIndex={visivel ? 0 : -1}>
            {link.label}
          </a>
        ))}
      </nav>

      <ThemeSwitch tema={tema} onChange={onTrocarTema} compacto />
    </header>
  );
}
