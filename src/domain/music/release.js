import { calendarDate } from "../shared/calendar-date.js";

export function release({
  slug,
  title,
  on,
  kind,
  edition = null,
  tracks = [],
  artwork = null,
  listenUrl = null,
  listenLabel = "LISTEN",
  mvUrl = null,
  status = "released",
  announcement = null,
}) {
  const date = calendarDate(on);
  const kindLabel = edition ? `${edition} ${kind}` : kind;

  return Object.freeze({
    slug,
    title,
    date,
    kind,
    edition,
    tracks: Object.freeze([...tracks]),
    artwork: artwork ? Object.freeze({ ...artwork }) : null,
    listenUrl,
    listenLabel,
    mvUrl,
    status,
    announcement,
    isScheduled() {
      return status === "scheduled";
    },
    metaLabel() {
      return `${date.label} · ${kindLabel}`;
    },
    trackList() {
      return this.tracks.join(" / ");
    },
  });
}

export function discography(releases) {
  const list = Object.freeze([...releases]);

  return Object.freeze({
    releases: list,
    scheduled() {
      return list.filter((item) => item.isScheduled());
    },
    titles() {
      return list.map((item) => item.title);
    },
  });
}
