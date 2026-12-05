import { newsFeed, pickupNews } from "../../domain/news/news-feed.js";
import { calendarDate } from "../../domain/shared/calendar-date.js";

export function getHomePage({ repository, clock }) {
  const profile = repository.band();
  const schedule = repository.liveSchedule();
  const catalog = repository.discography();
  const videos = repository.videos ? repository.videos() : [repository.featuredVideo()];
  const video = repository.featuredVideo();
  const today = calendarDate(clock.today());
  const news = newsFeed({ schedule, catalog });

  return Object.freeze({
    profile,
    schedule,
    catalog,
    video,
    videos,
    news,
    pickup: pickupNews(news, today),
    today,
    nextShow: schedule.next(today),
    year: clock.year(),
  });
}
