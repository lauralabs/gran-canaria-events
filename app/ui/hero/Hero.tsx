import Link from "next/link";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Portada de Gran Plan">
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span>Gran Plan</span>
        </Link>

        <nav aria-label="Navegación principal">
          <a href="#agenda" className={styles.navLink}>
            Agenda
          </a>
        </nav>
      </header>

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          Agenda cultural y de ocio de Gran Canaria
        </p>
        <h1 className={styles.title}>Asómate a lo que pasa en la isla.</h1>
        <p className={styles.subtitle}>
          Música, arte, tradición y experiencias en los 21 municipios.
        </p>
        <a href="#agenda" className={styles.cta}>
          Explorar la agenda <span aria-hidden="true">↓</span>
        </a>
      </div>

      <span className={styles.locationTag}>
        Ventana del Nublo · Cumbres de Gran Canaria
      </span>
    </section>
  );
}
