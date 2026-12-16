import Image from "next/image";
import { getCartaz, getPersonagem, getTexto, imagens, Tema } from "@/lib/onepiece";
import styles from "./secoes.module.css";

interface SectionContentProps {
  tema: Tema;
  personagemId: string;
  panelId: string;
  tabId: string;
}

/**
 * Painel do personagem ou da saga. Os dados são locais, então a troca é imediata:
 * a `key` nova remonta o painel e dispara a animação de entrada em CSS.
 */
export default function SectionContent({ tema, personagemId, panelId, tabId }: SectionContentProps) {
  const personagem = getPersonagem(tema, personagemId);

  if (!personagem) {
    return (
      <div role="tabpanel" id={panelId} aria-labelledby={tabId} className={styles.vazio}>
        Personagem/Ilha não encontrado.
      </div>
    );
  }

  const ehIlha = personagem.funcao === "ilha";
  const cartaz = getCartaz(personagem);

  return (
    <div
      key={`${tema}-${personagem.id}`}
      role="tabpanel"
      id={panelId}
      aria-labelledby={tabId}
      tabIndex={0}
      className={styles.painel}
    >
      <h3 className={styles.titulo}>
        <span className={styles.nome}>{personagem.name}</span>
        <Image
          src="/personagens/going-merry.png"
          alt=""
          width={441}
          height={566}
          sizes="52px"
          className={styles.navio}
        />
      </h3>

      <div className={styles.corpo}>
        <figure className={styles.foto}>
          <Image
            src={imagens.info(tema, personagem.id)}
            alt={personagem.name}
            fill
            sizes="(max-width: 700px) 88vw, 260px"
            className={styles.fotoImagem}
          />
        </figure>

        <p className={styles.texto}>{getTexto(tema, personagem.id)}</p>
      </div>

      <div className={styles.extras}>
        <div className={styles.detalhes}>
          <h4 className={styles.subtitulo}>{ehIlha ? "Arcos" : "Detalhes"}</h4>

          {ehIlha ? (
            <ol className={styles.arcos}>
              {personagem.arco?.map((arco) => (
                <li key={arco}>{arco}</li>
              ))}
            </ol>
          ) : (
            personagem.details && (
              <dl className={styles.ficha}>
                <div>
                  <dt>Função</dt>
                  <dd>{personagem.funcao}</dd>
                </div>
                <div>
                  <dt>Fruta</dt>
                  <dd>{personagem.details.fruta}</dd>
                </div>
                <div>
                  <dt>Arma</dt>
                  <dd>{personagem.details.arma}</dd>
                </div>
                <div>
                  <dt>Ator/Dublador</dt>
                  <dd>{personagem.details.ator}</dd>
                </div>
              </dl>
            )
          )}
        </div>

        {cartaz && (
          <div className={styles.cartaz}>
            <Image
              src={imagens.cartaz(tema, cartaz)}
              alt={`Cartaz de procurado: ${personagem.name}`}
              width={120}
              height={150}
              sizes="120px"
            />
          </div>
        )}
      </div>
    </div>
  );
}
