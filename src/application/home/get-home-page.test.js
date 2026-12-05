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

  it("取り置きのお問い合わせフォームリンクを持つ", () => {
    assert.deepEqual(page.schedule.reservation, {
      href: "https://x.gd/twdo9",
      label: "お取り置きはこちら",
    });
  });

  it("コンタクト用のメールアドレスとメールリンクを持つ", () => {
    assert.deepEqual(page.profile.contact, {
      email: "psychetokyo2017@gmail.com",
      mailtoHref: "mailto:psychetokyo2017@gmail.com",
      gmailHref: "https://mail.google.com/mail/?view=cm&fs=1&to=psychetokyo2017%40gmail.com",
    });
  });

  it("公式チャンネルにTikTok @karteofficialを含む", () => {
    assert.deepEqual(page.profile.channel("tiktok"), {
      id: "tiktok",
      label: "TIKTOK",
      href: "https://www.tiktok.com/@karteofficial",
    });
  });

  it("MOVIEはcosmosと花と傘の2本のMVを持つ", () => {
    assert.deepEqual(
      page.videos.map((v) => [v.slug, v.title, v.youtubeId]),
      [
        ["cosmos", "cosmos", "6O3J2_dpe9U"],
        ["hana-to-kasa", "花と傘", "T32h-uxqZkg"],
      ],
    );
  });

  it("リリース済みの各シングル・EPはジャケ写・配信リンク・該当MVリンクを持つ", () => {
    const bySlug = Object.fromEntries(page.catalog.releases.map((r) => [r.slug, r]));
    for (const slug of ["gift", "hana", "musica", "cosmos", "arrow", "tokyo"]) {
      assert.ok(bySlug[slug].artwork?.src.startsWith("./images/jacket-"), `${slug} has jacket artwork`);
      assert.ok(!bySlug[slug].listenUrl?.includes("eggs.mu"), `${slug} does not link to eggs.mu`);
    }
    assert.equal(bySlug.arrow.listenUrl, "https://linkcloud.mu/34a19462");
    assert.equal(bySlug.cosmos.listenUrl, "https://linkcloud.mu/84ec1401");
    assert.equal(bySlug.gift.listenUrl, "https://linkcloud.mu/84ec1401");
    assert.equal(bySlug.hana.listenUrl, "https://linkcloud.mu/84ec1401");
    assert.equal(bySlug.musica.listenUrl, "https://linkcloud.mu/84ec1401");
    assert.equal(bySlug.cosmos.mvUrl, "https://www.youtube.com/watch?v=6O3J2_dpe9U");
    assert.equal(bySlug.hana.mvUrl, "https://www.youtube.com/watch?v=T32h-uxqZkg");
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

  it("ピックアップはその日以降でいちばん近いお知らせを選ぶ", () => {
    assert.equal(page.pickup.date.value, "2026-12-21");
    assert.equal(page.pickup.category, "LIVE");
    assert.equal(page.pickup.href, "#live");

    const afterEggman = getHomePage({
      repository: staticSiteRepository,
      clock: { today: () => "2026-12-22", year: () => "2026" },
    });
    assert.equal(afterEggman.pickup.date.value, "2026-12-29");
    assert.equal(afterEggman.pickup.category, "LIVE");

    const afterLives = getHomePage({
      repository: staticSiteRepository,
      clock: { today: () => "2027-01-01", year: () => "2027" },
    });
    assert.equal(afterLives.pickup.date.value, "2027-03");
    assert.equal(afterLives.pickup.category, "RELEASE");
    assert.equal(afterLives.pickup.href, "#release");

    const afterAll = getHomePage({
      repository: staticSiteRepository,
      clock: { today: () => "2027-05-01", year: () => "2027" },
    });
    assert.equal(afterAll.pickup.date.value, "2027-03");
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
