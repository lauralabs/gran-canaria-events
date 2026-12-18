import { Suspense } from "react";
import { EventList } from "./ui/event-list/EvenList";
import styles from "./page.module.css";

interface HomePageProps {
  searchParams: Promise<{
    view?: string;
    date?: string;
    price?: string;
    registration?: string;
  }>;
}

export default function Home({ searchParams }: HomePageProps) {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Gran Plan</h1>
        <p>Descubre, apúntate y disfruta.</p>
      </header>

      <Suspense fallback={<p>Cargando actividades...</p>}>
        <EventList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
