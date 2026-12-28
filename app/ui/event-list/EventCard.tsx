import Link from "next/link";
import { formatSessionDate } from "../formatters/event-date";
import styles from "./EventCard.module.css";

interface EventCardProps {
  title: string;
  id: number;
  imageUrl: string | null;
  venueName: string | null;
  address: string | null;
  sourceUrl: string;
  registrationStatus:
    "UPCOMING" | "OPEN" | "CLOSED" | "SOLD_OUT" | "NOT_REQUIRED" | "UNKNOWN";
  nextSession?: {
    startsAt: Date;
    endsAt: Date | null;
    timePrecision: "DATE_TIME" | "DATE_ONLY" | "ALL_DAY";
  };
  priceType: "FREE" | "PAID" | "UNKNOWN";
}

export function EventCard({
  title,
  imageUrl,
  venueName,
  address,
  sourceUrl,
  nextSession,
  id,
  priceType,
  registrationStatus,
}: EventCardProps) {
  const location = [venueName, address].filter(Boolean).join(" — ");

  const priceBadgeClass =
    priceType === "FREE"
      ? styles.badgeFree
      : priceType === "PAID"
        ? styles.badgePaid
        : styles.badgeNeutral;

  const priceLabel =
    priceType === "FREE"
      ? "Gratis"
      : priceType === "PAID"
        ? "De pago"
        : "Precio sin confirmar";

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className={styles.image}
          />
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.badges}>
          <span className={`${styles.badge} ${priceBadgeClass}`}>
            {priceLabel}
          </span>
          {registrationStatus === "OPEN" && (
            <span className={`${styles.badge} ${styles.badgeOpen}`}>
              Inscripción abierta
            </span>
          )}
          {registrationStatus === "UPCOMING" && (
            <span className={`${styles.badge} ${styles.badgeUpcoming}`}>
              Inscripción próximamente
            </span>
          )}
        </div>

        <h2>
          <Link href={`/events/${id}`} className={styles.titleLink}>
            {title}
          </Link>
        </h2>

        {nextSession && (
          <p className={styles.meta}>
            {formatSessionDate(
              nextSession.startsAt,
              nextSession.endsAt,
              nextSession.timePrecision,
            )}
          </p>
        )}

        {location && <p className={styles.meta}>{location}</p>}

        <div className={styles.footer}>
          <Link href={`/events/${id}`} className={styles.detailLink}>
            Ver detalles →
          </Link>
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.officialLink}
          >
            Web oficial ↗
          </a>
        </div>
      </div>
    </article>
  );
}
