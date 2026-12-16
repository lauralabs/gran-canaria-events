import Link from "next/dist/client/link";
import { formatSessionDate } from "../formatters/event-date";
import styles from "./EventCard.module.css";

interface EventCardProps {
  title: string;
  id: number;
  imageUrl: string | null;
  venueName: string | null;
  address: string | null;
  sourceUrl: string;
  nextSession?: {
    startsAt: Date;
    endsAt: Date | null;
    timePrecision: "DATE_TIME" | "DATE_ONLY" | "ALL_DAY";
  };
}

export function EventCard({
  title,
  imageUrl,
  venueName,
  address,
  sourceUrl,
  nextSession,
  id,
}: EventCardProps) {
  const location = [venueName, address].filter(Boolean).join(" — ");

  return (
    <article className={styles.card}>
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className={styles.image}
        />
      )}
      <div className={styles.content}>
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
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Ver en la web oficial
        </a>
      </div>
    </article>
  );
}
