import { connection } from "next/server";
import { getEventsByCalendarRange } from "../../../src/events/services/event.service";
import { CalendarNav } from "../calendar-nav/CalendarNav";
import { EventCard } from "./EventCard";
import styles from "./EventList.module.css";

interface EventListProps {
  searchParams: Promise<{ view?: string; date?: string }>;
}

export async function EventList({ searchParams }: EventListProps) {
  await connection();
  const { view, date } = await searchParams;
  const { range, events } = await getEventsByCalendarRange(view, date);

  if (events.length === 0) {
    return <p>No hay actividades disponibles próximamente.</p>;
  }

  return (
    <section>
      <CalendarNav range={range} />

      {events.length === 0 ? (
        <p>No hay actividades disponibles para este periodo.</p>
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
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
