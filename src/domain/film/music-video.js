import { calendarDate } from "../shared/calendar-date.js";

export function musicVideo({ slug, title, on, youtubeId, poster }) {
  const publishedOn = calendarDate(on);

  return Object.freeze({
    slug,
    title,
    publishedOn,
    youtubeId,
    poster: Object.freeze({ ...poster }),
    watchUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`,
    embedTitle: `FINDER WILL KARTE - ${title} Music Video`,
    label: `Music Video · ${publishedOn.label}`,
  });
}
