import { WEEKDAY_EN, WEEKDAY_JA, calendarDate, daysBetween, weekdayIndex } from "../shared/calendar-date.js";

export function liveShow({ id, on, titleLines, venue, newsTitle, facts = [], note, link, dayMark = null }) {
  const date = calendarDate(on);
  const weekday = weekdayIndex(date);

  return Object.freeze({
    id,
    date,
    titleLines: Object.freeze([...titleLines]),
    venue,
    newsTitle,
    facts: Object.freeze([...facts]),
    note,
    link: Object.freeze({ ...link }),
    dayMark,
    weekdayEn: WEEKDAY_EN[weekday],
    weekdayJa: WEEKDAY_JA[weekday],
    daysFrom(today) {
      return daysBetween(today, date);
    },
    isPast(today) {
      return this.daysFrom(today) < 0;
    },
  });
}

export function liveSchedule(shows, { reservation = null } = {}) {
  const ordered = Object.freeze([...shows].sort((a, b) => a.date.value.localeCompare(b.date.value)));

  return Object.freeze({
    shows: ordered,
    reservation: reservation ? Object.freeze({ ...reservation }) : null,
    upcoming(today) {
      return ordered.filter((show) => !show.isPast(today));
    },
    next(today) {
      return this.upcoming(today)[0] ?? null;
    },
  });
}
