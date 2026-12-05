export function newsFeed({ schedule, catalog }) {
  const lives = schedule.shows.map((show) => ({
    date: show.date,
    category: "LIVE",
    href: "#live",
    title: show.newsTitle,
  }));
  const releases = catalog.scheduled().map((item) => ({
    date: item.date,
    category: "RELEASE",
    href: "#film",
    title: `${item.edition} ${item.kind}『${item.title}』リリース予定`,
  }));

  return Object.freeze(
    [...lives, ...releases]
      .sort((a, b) => a.date.value.localeCompare(b.date.value))
      .map((item) => Object.freeze(item)),
  );
}
