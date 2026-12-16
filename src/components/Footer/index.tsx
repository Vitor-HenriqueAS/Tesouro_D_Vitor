import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.rodape}>
      <a href="https://portifolio-vitor-henriqueas.vercel.app/" target="_blank" rel="noopener noreferrer">
        &copy; 2023 | Vitor-Henriqueas
        <span className="visually-hidden"> (abre em nova aba)</span>
      </a>
    </footer>
  );
}
