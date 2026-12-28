import Link from "next/link";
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

  const municipalityName =
    event.locationMunicipality?.name ??
    event.originMunicipality?.name ??
    "Gran Canaria";

  const locationParts = [
    event.venueName,
    event.address,
    event.locationMunicipality?.name,
  ].filter(Boolean);

  const firstSession = event.sessions[0];

  const primaryDate = firstSession
    ? formatSessionDate(
        firstSession.startsAt,
        firstSession.endsAt,
        firstSession.timePrecision,
      )
    : event.availabilityStartsAt
      ? `Del ${formatSessionDate(
          event.availabilityStartsAt,
          event.availabilityEndsAt,
          "DATE_ONLY",
        )}`
      : "Consultar fechas en la fuente oficial";

  return (
    <article className={styles.page}>
      <nav className={styles.topBar} aria-label="Navegación de retorno">
        <Link href="/#agenda" className={styles.backLink}>
          ← Volver a la agenda
        </Link>
        <span className={styles.breadcrumb}>Agenda / {municipalityName}</span>
      </nav>

      <header
        className={`${styles.hero} ${!event.imageUrl ? styles.heroNoImage : ""}`}
      >
        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>{municipalityName}</p>
          <h1 className={styles.title}>{event.title}</h1>
          <p className={styles.heroDate}>{primaryDate}</p>
        </div>

        {event.imageUrl && (
          <div className={styles.heroImageWrapper}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={event.imageUrl}
              alt={event.title}
              className={styles.heroImage}
            />
          </div>
        )}
      </header>

      <div className={styles.body}>
        <div>
          <p className={styles.eyebrow}>01 / La experiencia</p>
          <h2 className={styles.sectionTitle}>Sobre el evento</h2>

          {event.description ? (
            <div
              className={styles.description}
              dangerouslySetInnerHTML={{ __html: event.description }}
            />
          ) : (
            <p className={styles.description}>
              Consulta toda la información ampliada en la publicación oficial.
            </p>
          )}

          {event.requirements && (
            <aside className={styles.noticeBox}>
              <h3 className={styles.noticeTitle}>Antes de ir</h3>
              <p className={styles.noticeText}>{event.requirements}</p>
            </aside>
          )}

          <p className={styles.sourceNote}>
            Fuente oficial: {event.source.name}
          </p>
        </div>

        <aside className={styles.sidebarCard}>
          <p className={styles.eyebrow}>02 / Información práctica</p>
          <h2 className={styles.sidebarTitle}>Datos del evento</h2>

          <ul className={styles.infoList}>
            <li className={styles.infoItem}>
              <span className={styles.infoLabel}>Fecha y hora</span>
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
              ) : (
                <p className={styles.infoValue}>{primaryDate}</p>
              )}
            </li>

            <li className={styles.infoItem}>
              <span className={styles.infoLabel}>Lugar</span>
              <p className={styles.infoValue}>
                {locationParts.length > 0
                  ? locationParts.join(" — ")
                  : municipalityName}
              </p>
            </li>

            {event.organizerName && (
              <li className={styles.infoItem}>
                <span className={styles.infoLabel}>Organiza</span>
                <p className={styles.infoValue}>{event.organizerName}</p>
              </li>
            )}
          </ul>

          <hr className={styles.divider} />

          <div className={styles.priceRow}>
            <span className={styles.infoLabel}>Precio</span>
            <span className={styles.priceBadge}>{formatEventPrice(event)}</span>
          </div>

          <div className={styles.actions}>
            {event.registrationUrl ? (
              <>
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryButton}
                >
                  Ir a inscripción ↗
                </a>
                <a
                  href={event.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryButton}
                >
                  Ver publicación oficial ↗
                </a>
              </>
            ) : (
              <a
                href={event.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryButton}
              >
                Ir a la web oficial ↗
              </a>
            )}
          </div>

          <p className={styles.registrationNote}>
            {formatRegistrationStatus(event.registrationStatus)}
          </p>
        </aside>
      </div>
    </article>
  );
}
