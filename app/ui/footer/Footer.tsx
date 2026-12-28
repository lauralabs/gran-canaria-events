import Link from "next/link";
import { connection } from "next/server";
import { getLastSuccessfulSyncAt } from "../../../src/events/services/event.service";
import styles from "./Footer.module.css";

export async function Footer() {
  await connection();
  const lastSuccessfulSyncAt = await getLastSuccessfulSyncAt();

  const formattedSync = lastSuccessfulSyncAt
    ? new Intl.DateTimeFormat("es-ES", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Atlantic/Canary",
      }).format(lastSuccessfulSyncAt)
    : null;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandMark} aria-hidden="true" />
            <span>Gran Plan</span>
          </Link>
          <p className={styles.tagline}>
            Agenda cultural y de ocio de Gran Canaria.
          </p>
        </div>

        <div className={styles.meta}>
          {formattedSync && (
            <span className={styles.syncBadge}>
              Última actualización: {formattedSync}
            </span>
          )}
          <span>© 2027 Gran Plan</span>
        </div>
      </div>
    </footer>
  );
}
