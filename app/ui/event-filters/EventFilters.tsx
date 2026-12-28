import Link from "next/link";
import type { DateRangeResult } from "../../../src/events/date-range";
import type { EventFilterOptions } from "../../../src/events/repositories/even.repository";
import styles from "./EventFilters.module.css";

interface EventFiltersProps {
  range: DateRangeResult;
  filters: EventFilterOptions;
}

function buildFilterHref(
  range: DateRangeResult,
  nextFilters: EventFilterOptions,
): string {
  const params = new URLSearchParams();
  params.set("view", range.view);
  params.set("date", range.anchorDate);

  if (nextFilters.priceType) {
    params.set("price", nextFilters.priceType);
  }
  if (nextFilters.registrationStatus) {
    params.set("registration", nextFilters.registrationStatus);
  }

  return `/?${params.toString()}`;
}

export function EventFilters({ range, filters }: EventFiltersProps) {
  return (
    <div className={styles.filterBar} aria-label="Filtros de actividades">
      <div className={styles.group}>
        <span className={styles.groupLabel}>Precio:</span>
        <Link
          href={buildFilterHref(range, {
            ...filters,
            priceType: undefined,
          })}
          className={`${styles.chip} ${
            !filters.priceType ? styles.activeChip : ""
          }`}
        >
          Todos
        </Link>
        <Link
          href={buildFilterHref(range, {
            ...filters,
            priceType: "FREE",
          })}
          className={`${styles.chip} ${
            filters.priceType === "FREE" ? styles.activeChip : ""
          }`}
        >
          Gratis
        </Link>
        <Link
          href={buildFilterHref(range, {
            ...filters,
            priceType: "PAID",
          })}
          className={`${styles.chip} ${
            filters.priceType === "PAID" ? styles.activeChip : ""
          }`}
        >
          De pago
        </Link>
      </div>

      <div className={styles.group}>
        <span className={styles.groupLabel}>Inscripción:</span>
        <Link
          href={buildFilterHref(range, {
            ...filters,
            registrationStatus: undefined,
          })}
          className={`${styles.chip} ${
            !filters.registrationStatus ? styles.activeChip : ""
          }`}
        >
          Todas
        </Link>
        <Link
          href={buildFilterHref(range, {
            ...filters,
            registrationStatus: "OPEN",
          })}
          className={`${styles.chip} ${
            filters.registrationStatus === "OPEN" ? styles.activeChip : ""
          }`}
        >
          Abierta
        </Link>
        <Link
          href={buildFilterHref(range, {
            ...filters,
            registrationStatus: "UPCOMING",
          })}
          className={`${styles.chip} ${
            filters.registrationStatus === "UPCOMING" ? styles.activeChip : ""
          }`}
        >
          Próximamente
        </Link>

        <Link
          href={buildFilterHref(range, {
            ...filters,
            registrationStatus: "NOT_REQUIRED",
          })}
          className={`${styles.chip} ${
            filters.registrationStatus === "NOT_REQUIRED"
              ? styles.activeChip
              : ""
          }`}
        >
          Sin inscripción
        </Link>
      </div>
    </div>
  );
}
