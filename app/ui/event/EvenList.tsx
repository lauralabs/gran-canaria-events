import { connection } from "next/server";
import { getEventsByCalendarRange } from "../../../src/events/services/event.service";
import { CalendarNav } from "../calendar-nav/CalendarNav";
import { EventCard } from "./EventCard";
import { EventFilters } from "../event-filters/EventFilters";
import styles from "./EventList.module.css";
import Link from "next/link";

interface EventListProps {
  searchParams: Promise<{
    view?: string;
    date?: string;
    price?: string;
    registration?: string;
  }>;
}

export async function EventList({ searchParams }: EventListProps) {
  await connection();
  const { view, date, price, registration } = await searchParams;
  const { range, filters, events } = await getEventsByCalendarRange(
    view,
    date,
    price,
    registration,
  );

  return (
    <section>
      <CalendarNav range={range} filters={filters} />
      <EventFilters range={range} filters={filters} />

      {events.length === 0 ? (
        <div className={styles.empty} role="status" aria-live="polite">
          <p className={styles.emptyText}>
            No hay eventos para los filtros seleccionados.
          </p>
          <Link href="/" className={styles.resetLink} scroll={false}>
            Ver todos los eventos
          </Link>
        </div>
      ) : (
        <ul className={styles.grid}>
          {events.map((event) => (
            <li key={event.id}>
              <EventCard
                id={event.id}
                title={event.title}
                imageUrl={event.imageUrl}
                venueName={event.venueName}
                address={event.address}
                sourceUrl={event.sourceUrl}
                nextSession={event.sessions[0]}
                priceType={event.priceType}
                registrationStatus={event.registrationStatus}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
