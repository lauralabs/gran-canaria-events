import { Suspense } from "react";
import { EventDetail } from "../../ui/event-detail/EventDetail";
import styles from "./page.module.css";
import type { Metadata } from "next";
import { getEventById } from "../../../src/events/services/event.service";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const numericId = Number(id);

  if (Number.isNaN(numericId)) {
    return { title: "Evento no encontrado" };
  }

  const event = await getEventById(numericId);

  if (!event) {
    return { title: "Evento no encontrado" };
  }

  const description =
    event.description?.slice(0, 160) ??
    "Consulta horarios, lugar y detalles de esta actividad en Gran Canaria.";

  return {
    title: event.title,
    description,
    openGraph: {
      title: event.title,
      description,
      images: event.imageUrl ? [{ url: event.imageUrl }] : undefined,
    },
  };
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
  return (
    <main className={styles.container}>
      <Suspense fallback={<p>Cargando detalles de la actividad...</p>}>
        <EventDetail params={params} />
      </Suspense>
    </main>
  );
}
