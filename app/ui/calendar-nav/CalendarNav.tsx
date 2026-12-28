import Link from "next/link";
import type {
  DateRangeResult,
  CalendarView,
} from "../../../src/events/date-range";
import type { EventFilterOptions } from "../../../src/events/repositories/even.repository";
import styles from "./CalendarNav.module.css";

interface CalendarNavProps {
  range: DateRangeResult;
  filters: EventFilterOptions;
}

function buildCalendarHref(
  view: CalendarView,
  date?: string,
  filters?: EventFilterOptions,
): string {
  const params = new URLSearchParams();
  params.set("view", view);
  if (date) {
    params.set("date", date);
  }
  if (filters?.priceType) {
    params.set("price", filters.priceType);
  }
  if (filters?.registrationStatus) {
    params.set("registration", filters.registrationStatus);
  }

  return `/?${params.toString()}`;
}

export function CalendarNav({ range, filters }: CalendarNavProps) {
  return (
    <nav className={styles.navBar} aria-label="Navegación de calendario">
      <div className={styles.viewSwitcher}>
        <Link
          href={buildCalendarHref("week", range.anchorDate, filters)}
          className={`${styles.tabLink} ${
            range.view === "week" ? styles.activeTab : ""
          }`}
        >
          Semana
        </Link>
        <Link
          href={buildCalendarHref("month", range.anchorDate, filters)}
          className={`${styles.tabLink} ${
            range.view === "month" ? styles.activeTab : ""
          }`}
        >
          Mes
        </Link>
      </div>

      <h2 className={styles.periodLabel}>{range.label}</h2>

      <div className={styles.periodControls}>
        {range.canGoPrev ? (
          <Link
            href={buildCalendarHref(range.view, range.prevDate, filters)}
            className={styles.navButton}
          >
            ← Anterior
          </Link>
        ) : (
          <span className={styles.disabledButton} aria-disabled="true">
            ← Anterior
          </span>
        )}

        <Link
          href={buildCalendarHref("day", undefined, filters)}
          className={`${styles.navButton} ${
            range.view === "day" && !range.canGoPrev ? styles.activeTab : ""
          }`}
        >
          Hoy
        </Link>

        <Link
          href={buildCalendarHref(range.view, range.nextDate, filters)}
          className={styles.navButton}
        >
          Siguiente →
        </Link>
      </div>
    </nav>
  );
}
