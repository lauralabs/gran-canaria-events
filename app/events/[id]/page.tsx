import Link from "next/link";
import { Suspense } from "react";
import { EventDetail } from "../../ui/event-detail/EventDetail";
import styles from "./page.module.css";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
  return (
    <main className={styles.container}>
      <Link href="/" className={styles.backLink}>
        ← Volver a actividades
      </Link>

      <Suspense fallback={<p>Cargando detalles de la actividad...</p>}>
        <EventDetail params={params} />
      </Suspense>
    </main>
  );
}
