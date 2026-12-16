import detalhesApi from "@/app/api/detalhesOnePiece.json";
import textoApi from "@/app/api/texts.json";

export type Tema = "anime" | "serie";

export interface Personagem {
  id: string;
  name: string;
  funcao: string;
  arco?: string[];
  cartaz?: string;
  details?: {
    fruta: string;
    arma: string;
    ator: string;
    cartaz?: string;
  };
}

type Catalogo = Record<string, Personagem>;

export const COMPANHEIROS = ["east-blue", "goldroger", "luffy", "koby", "zoro", "shanks", "nami", "usopp", "sanji"] as const;
export const ADVERSARIOS = ["alvida", "morgan", "buggy", "garp", "kuro", "mihawk", "arlong"] as const;

export const TEMA_LABEL: Record<Tema, string> = { anime: "Anime", serie: "Série" };

export function getPersonagem(tema: Tema, id: string): Personagem | undefined {
  return (detalhesApi[tema].east_blue as Catalogo)[id];
}

export function getTexto(tema: Tema, id: string): string {
  return (textoApi[tema].east_blue as Record<string, string>)[id] ?? "";
}

export function getCartaz(personagem: Personagem): string | undefined {
  return personagem.details?.cartaz ?? personagem.cartaz;
}

export const imagens = {
  thumb: (tema: Tema, id: string) => `/personagens/${tema}/${id}.jpg`,
  info: (tema: Tema, id: string) => `/imagemInfo/${tema}/${id}.jpg`,
  cartaz: (tema: Tema, cartaz: string) => `/personagens/${tema}/cartaz/${cartaz}.png`,
  logo: (tema: Tema) => `/one-piece-logo-${tema}.png`,
};
