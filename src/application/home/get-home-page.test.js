import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { staticSiteRepository } from "../../infrastructure/repository/static-site-repository.js";
import { calendarDate, daysBetween } from "../../domain/shared/calendar-date.js";
import { getHomePage } from "./get-home-page.js";

const clock = { today: () => "2026-12-05", year: () => "2026" };

describe("トップページ", () => {
  const page = getHomePage({ repository: staticSiteRepository, clock });

  it("12月5日の次のライブは12月21日で、あと16日", () => {
    assert.equal(page.nextShow.id, "mugen-2026-12-21");
    assert.equal(page.nextShow.daysFrom(page.today), 16);
    assert.equal(page.nextShow.weekdayEn, "MON");
    assert.equal(page.nextShow.weekdayJa, "月");
  });

  it("お知らせは日付順", () => {
    assert.deepEqual(
      page.news.map((item) => [item.date.value, item.category]),
      [
        ["2026-12-21", "LIVE"],
        ["2026-12-29", "LIVE"],
        ["2027-03", "RELEASE"],
      ],
    );
    assert.equal(page.news[2].title, "2nd EP『STILL FILM』リリース予定");
  });

  it("eggmanの翌日からはDeepaが次のライブになる", () => {
    const later = getHomePage({
      repository: staticSiteRepository,
      clock: { today: () => "2026-12-22", year: () => "2026" },
    });
    assert.equal(later.nextShow.id, "deepa-2026-12-29");
    assert.equal(later.nextShow.weekdayEn, "TUE");
    assert.equal(later.nextShow.dayMark, "DAY 1");
  });

  it("両方終わったあとは次のライブがない", () => {
    const done = getHomePage({
      repository: staticSiteRepository,
      clock: { today: () => "2027-01-01", year: () => "2027" },
    });
    assert.equal(done.nextShow, null);
  });

  it("音源の表示名を日付の精度どおりに組む", () => {
    const labels = page.catalog.releases.map((item) => item.metaLabel());
    assert.deepEqual(labels, [
      "2021 · SINGLE",
      "2022 · SINGLE",
      "2022 · SINGLE",
      "2023 · 1st EP",
      "2024 · SINGLE",
      "2025 · SINGLE",
      "2027.03 · 2nd EP",
    ]);
  });
});

describe("日付", () => {
  it("年だけ、年月だけの表記を許す", () => {
    assert.equal(calendarDate("2023").label, "2023");
    assert.equal(calendarDate("2027-03").label, "2027.03");
  });

  it("日がない日付では日数を数えない", () => {
    assert.throws(() => daysBetween(calendarDate("2023"), calendarDate("2023-04-22")));
  });
});
