import "./styles/globals.css";
import type { Metadata } from "next";
import { arvo, melindaFont, ptSerif } from "@/fonts";

export const metadata: Metadata = {
  title: "One Piece | East Blue no anime e na série",
  description:
    "Deslumbre o Mundo Pirata de One Piece começando da primeira saga de East-Blue, tanto no anime como na série da Netflix.",
  viewport: "width=device-width, initial-scale=1.0",
  themeColor: "#0b0d12",
  keywords: "Vitor-HenriqueAS, One Piece, East-Blue, Anime, Série, história",
  openGraph: {
    title: "One Piece | Uma aventura sem limites",
    description: "A saga East Blue no anime e na série da Netflix.",
    type: "website",
    locale: "pt_BR",
  },
};

// Marca o <html> antes da primeira pintura: as animações de entrada só escondem
// conteúdo quando há JavaScript para revelá-lo depois.
const jsFlag = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontes = `${arvo.variable} ${ptSerif.variable} ${melindaFont.variable}`;

  return (
    <html lang="pt-BR" className={fontes} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
