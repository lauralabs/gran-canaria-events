import { Suspense } from "react";
import { EventList } from "./ui/event-list/EvenList";
import { AgendaHeader } from "./ui/agenda-header/AgendaHeader";
import { Hero } from "./ui/hero/Hero";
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
    <main>
      <Hero />
      <section
        id="agenda"
        className="container"
        style={{ paddingBlock: "4rem" }}
      >
        <AgendaHeader />
        <Suspense fallback={<p>Cargando actividades...</p>}>
          <EventList searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}
