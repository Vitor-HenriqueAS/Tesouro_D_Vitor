"use client";

import { RefObject, useEffect } from "react";

/**
 * Marca o elemento com `data-revealed` quando ele entra na tela, uma única vez.
 * O estado inicial escondido só vale com a classe `js` no <html> (ver layout),
 * então quem navega sem JavaScript vê todo o conteúdo.
 */
export function useReveal<T extends HTMLElement>(ref: RefObject<T>, threshold = 0.15) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      el.dataset.revealed = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);
}
