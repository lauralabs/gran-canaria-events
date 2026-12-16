import { connection } from "next/server";
import { getUpcomingEvents } from "../../../src/events/services/event.service";
import { EventCard } from "./EventCard";
import styles from "./EventList.module.css";

export async function EventList() {
  await connection();
  const events = await getUpcomingEvents();

  if (events.length === 0) {
    return <p>No hay actividades disponibles próximamente.</p>;
  }

  return (
    <ul className={styles.grid}>
      {events.map((event) => (
        <li key={event.id}>
          <EventCard
            title={event.title}
            id={event.id}
            imageUrl={event.imageUrl}
            venueName={event.venueName}
            address={event.address}
            sourceUrl={event.sourceUrl}
            nextSession={event.sessions[0]}
          />
        </li>
      ))}
    </ul>
  );
}
