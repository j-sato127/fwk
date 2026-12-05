import { newsFeed } from "../../domain/news/news-feed.js";
import { calendarDate } from "../../domain/shared/calendar-date.js";

export function getHomePage({ repository, clock }) {
  const profile = repository.band();
  const schedule = repository.liveSchedule();
  const catalog = repository.discography();
  const video = repository.featuredVideo();
  const today = calendarDate(clock.today());

  return Object.freeze({
    profile,
    schedule,
    catalog,
    video,
    news: newsFeed({ schedule, catalog }),
    today,
    nextShow: schedule.next(today),
    year: clock.year(),
  });
}
