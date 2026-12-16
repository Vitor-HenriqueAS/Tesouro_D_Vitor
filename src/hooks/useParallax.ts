"use client";

import { RefObject, useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Escreve em `--p` o progresso da seção pela viewport, de -1 (entrando por baixo)
 * a 1 (saindo por cima). As camadas usam essa variável só em `transform`, então o
 * navegador anima na GPU, sem layout nem paint por frame.
 * Só calcula enquanto a seção está visível e respeita prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement>(ref: RefObject<T>) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced) {
      el.style.setProperty("--p", "0");
      return;
    }

    let frame = 0;
    let visivel = false;
    let ativo = true;

    const atualizar = () => {
      frame = 0;
      if (!ativo) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progresso = (vh / 2 - (rect.top + rect.height / 2)) / ((vh + rect.height) / 2);
      el.style.setProperty("--p", Math.max(-1, Math.min(1, progresso)).toFixed(4));
    };

    const agendar = () => {
      if (visivel && !frame) frame = requestAnimationFrame(atualizar);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visivel = entry.isIntersecting;
      agendar();
    });

    observer.observe(el);
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar, { passive: true });
    atualizar();

    return () => {
      ativo = false;
      observer.disconnect();
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, reduced]);
}
