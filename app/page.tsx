import { Suspense } from "react";
import { EventList } from "./ui/event-list/EvenList";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Gran Plan</h1>
        <p>Descubre, apúntate y disfruta.</p>
      </header>

      <Suspense fallback={<p>Cargando actividades...</p>}>
        <EventList />
      </Suspense>
    </main>
  );
}
