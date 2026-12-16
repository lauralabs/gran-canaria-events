import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getEventById } from "../../../src/events/services/event.service";
import { formatSessionDate } from "../formatters/event-date";
import {
  formatEventPrice,
  formatRegistrationStatus,
} from "../formatters/event-meta";
import styles from "./EventDetail.module.css";

interface EventDetailProps {
  params: Promise<{ id: string }>;
}

export async function EventDetail({ params }: EventDetailProps) {
  await connection();
  const { id } = await params;

  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const event = await getEventById(numericId);
  if (!event) {
    notFound();
  }

  const locationParts = [
    event.venueName,
    event.address,
    event.locationMunicipality?.name,
  ].filter(Boolean);

  return (
    <article>
      {event.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={event.imageUrl}
          alt={event.title}
          className={styles.heroImage}
        />
      )}

      <h1 className={styles.title}>{event.title}</h1>

      <div className={styles.metaGrid}>
        <div className={styles.metaItem}>
          <h2>Fechas y horario</h2>
          {event.sessions.length > 0 ? (
            <ul className={styles.sessionList}>
              {event.sessions.map((session) => (
                <li key={session.id}>
                  {formatSessionDate(
                    session.startsAt,
                    session.endsAt,
                    session.timePrecision,
                  )}
                </li>
              ))}
            </ul>
          ) : event.availabilityStartsAt ? (
            <p>
              Del{" "}
              {formatSessionDate(
                event.availabilityStartsAt,
                event.availabilityEndsAt,
                "DATE_ONLY",
              )}
            </p>
          ) : (
            <p>Consultar fechas en la fuente oficial</p>
          )}
        </div>

        <div className={styles.metaItem}>
          <h2>Ubicación</h2>
          <p>
            {locationParts.length > 0
              ? locationParts.join(" — ")
              : (event.originMunicipality?.name ?? "Gran Canaria")}
          </p>
        </div>

        <div className={styles.metaItem}>
          <h2>Precio</h2>
          <p>{formatEventPrice(event)}</p>
        </div>

        <div className={styles.metaItem}>
          <h2>Inscripción</h2>
          <p>{formatRegistrationStatus(event.registrationStatus)}</p>
        </div>
      </div>

      <div className={styles.actions}>
        {event.registrationUrl && (
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            Ir a inscripción
          </a>
        )}
        <a
          href={event.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.secondaryButton}
        >
          Ver publicación oficial
        </a>
      </div>

      {event.description && (
        <section className={styles.section}>
          <h2>Descripción</h2>
          <div
            className={styles.description}
            dangerouslySetInnerHTML={{ __html: event.description }}
          />
        </section>
      )}

      {event.requirements && (
        <section className={styles.section}>
          <h2>Requisitos</h2>
          <p>{event.requirements}</p>
        </section>
      )}

      <footer className={styles.sourceNote}>
        {event.organizerName && <p>Organiza: {event.organizerName}</p>}
        <p>Fuente: {event.source.name}</p>
      </footer>
    </article>
  );
}
