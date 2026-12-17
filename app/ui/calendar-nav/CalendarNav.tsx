import Link from "next/link";
import type {
  DateRangeResult,
  CalendarView,
} from "../../../src/events/date-range";
import styles from "./CalendarNav.module.css";

interface CalendarNavProps {
  range: DateRangeResult;
}

function buildCalendarHref(view: CalendarView, date?: string): string {
  const params = new URLSearchParams();
  params.set("view", view);
  if (date) {
    params.set("date", date);
  }
  return `/?${params.toString()}`;
}

export function CalendarNav({ range }: CalendarNavProps) {
  return (
    <nav className={styles.navBar} aria-label="Navegación de calendario">
      <div className={styles.viewSwitcher}>
        <Link
          href={buildCalendarHref("week", range.anchorDate)}
          className={`${styles.tabLink} ${
            range.view === "week" ? styles.activeTab : ""
          }`}
        >
          Semana
        </Link>
        <Link
          href={buildCalendarHref("month", range.anchorDate)}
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
            href={buildCalendarHref(range.view, range.prevDate)}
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
          href={buildCalendarHref("day")}
          className={`${styles.navButton} ${
            range.view === "day" && !range.canGoPrev ? styles.activeTab : ""
          }`}
        >
          Hoy
        </Link>

        <Link
          href={buildCalendarHref(range.view, range.nextDate)}
          className={styles.navButton}
        >
          Siguiente →
        </Link>
      </div>
    </nav>
  );
}
