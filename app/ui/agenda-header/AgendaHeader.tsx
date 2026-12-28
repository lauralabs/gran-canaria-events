import styles from "./AgendaHeader.module.css";

interface AgendaHeaderProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function AgendaHeader({
  eyebrow = "01 / La agenda de la isla",
  title = "¿Qué te apetece vivir?",
  subtitle = "Encuentra conciertos, senderos, talleres y fiestas cerca de ti",
}: AgendaHeaderProps) {
  return (
    <header className={styles.header}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.subtitle}>{subtitle}</p>
    </header>
  );
}
