import { band, contactChannel, member, socialChannel } from "../../domain/band/band.js";
import { musicVideo } from "../../domain/film/music-video.js";
import { liveSchedule, liveShow } from "../../domain/live/live-show.js";
import { discography, release } from "../../domain/music/release.js";

const profile = band({
  name: "FINDER WILL KARTE",
  shortName: "FWK",
  theme: "出来損ないの心旅記録",
  statement: "「出来損ないの心旅記録」をテーマに活動する、渋谷発のオルタナティブ／ギターロックバンド。",
  originLabel: "SHIBUYA",
  originJa: "渋谷",
  genreLabel: "ALTERNATIVE / GUITAR ROCK",
  genres: ["Alternative Rock", "Guitar Rock"],
  members: [
    member({ order: 1, name: "早坂 知", role: "Vo/Gt" }),
    member({ order: 2, name: "村田 光優", role: "Gt" }),
    member({ order: 3, name: "東郷 優太", role: "Ba" }),
    member({ order: 4, name: "さとじゅん", role: "Dr" }),
  ],
  channels: [
    socialChannel({ id: "x", label: "X", href: "https://x.com/karte_official" }),
    socialChannel({ id: "instagram", label: "INSTAGRAM", href: "https://www.instagram.com/karte_official/" }),
    socialChannel({ id: "tiktok", label: "TIKTOK", href: "https://www.tiktok.com/@karteofficial" }),
    socialChannel({ id: "youtube", label: "YOUTUBE", href: "https://www.youtube.com/@finderwillkarte_official" }),
    socialChannel({ id: "eggs", label: "EGGS", href: "https://eggs.mu/artist/karte_official" }),
  ],
  contact: contactChannel("psychetokyo2017@gmail.com"),
  photos: {
    wide: {
      src: "./images/hero.jpg",
      width: 2358,
      height: 900,
      alt: "格子窓とレンガ壁の前に立つFINDER WILL KARTE",
    },
    square: {
      src: "./images/portrait.jpg",
      width: 600,
      height: 600,
      alt: "格子窓とレンガ壁の前に立つFINDER WILL KARTE",
    },
    portrait: {
      src: "./images/portrait.jpg",
      width: 600,
      height: 600,
      alt: "FINDER WILL KARTEのポートレート",
    },
  },
});

const eggs = profile.channel("eggs");

const reservation = {
  href: "https://x.gd/twdo9",
  label: "お取り置きはこちら",
};

const schedule = liveSchedule(
  [
    liveShow({
      id: "mugen-2026-12-21",
      on: "2026-12-21",
      titleLines: ["夢現-ムゲン- SHIBUYA10- -2026 FINAL-"],
      venue: "渋谷eggman",
      newsTitle: "夢現-ムゲン- SHIBUYA10- -2026 FINAL- / 渋谷eggman",
      note: "開場・開演・チケットの最新は、公式SNSとEggsで確認できます。",
      link: { href: eggs.href, label: "EGGSでライブ情報を見る" },
    }),
    liveShow({
      id: "deepa-2026-12-29",
      on: "2026-12-29",
      titleLines: ["COUNT DOWN Deepa 2026-2027", "day1 ~ OKIYAMA 36th BIRTHDAY BASH!! ~"],
      venue: "大塚Deepa",
      newsTitle: "COUNT DOWN Deepa 2026-2027 day1 / 大塚Deepa",
      dayMark: "DAY 1",
      facts: ["OPEN 12:30 / START 13:00", "1日券 ADV ¥2,500 / DOOR ¥3,000（1 drink ¥700 別）"],
      note: "イベントは12月31日まで。FINDER WILL KARTEの出演は day1（12月29日）です。料金・時刻は会場発表に準じます。",
      link: { href: "https://www.otsukadeepa.jp/schedule/detail/49546", label: "会場サイトで見る" },
    }),
  ],
  { reservation },
);

const LINKCLOUD_COSMOS = "https://linkcloud.mu/84ec1401";
const LINKCLOUD_ARROW = "https://linkcloud.mu/34a19462";

const videos = Object.freeze([
  musicVideo({
    slug: "cosmos",
    title: "cosmos",
    on: "2023-04-22",
    youtubeId: "6O3J2_dpe9U",
    poster: { src: "./images/cosmos.jpg", width: 1280, height: 720 },
  }),
  musicVideo({
    slug: "hana-to-kasa",
    title: "花と傘",
    on: "2021-12-25",
    youtubeId: "T32h-uxqZkg",
    poster: { src: "./images/hana-to-kasa.jpg", width: 640, height: 360 },
  }),
]);

const [cosmosVideo, hanaVideo] = videos;

const catalog = discography([
  release({
    slug: "gift",
    title: "gift",
    on: "2021",
    kind: "SINGLE",
    artwork: { src: "./images/jacket-gift.jpg", width: 600, height: 600, alt: "FINDER WILL KARTE「gift」ジャケット写真" },
    listenUrl: LINKCLOUD_COSMOS,
    listenLabel: "LISTEN",
  }),
  release({
    slug: "hana",
    title: "花と傘",
    on: "2022",
    kind: "SINGLE",
    artwork: { src: "./images/jacket-hana.jpg", width: 600, height: 600, alt: "FINDER WILL KARTE「花と傘」ジャケット写真" },
    listenUrl: LINKCLOUD_COSMOS,
    listenLabel: "LISTEN",
    mvUrl: hanaVideo.watchUrl,
  }),
  release({
    slug: "musica",
    title: "musica",
    on: "2022",
    kind: "SINGLE",
    artwork: { src: "./images/jacket-musica.jpg", width: 600, height: 600, alt: "FINDER WILL KARTE「musica」ジャケット写真" },
    listenUrl: LINKCLOUD_COSMOS,
    listenLabel: "LISTEN",
  }),
  release({
    slug: "cosmos",
    title: "cosmos",
    on: "2023",
    kind: "EP",
    edition: "1st",
    tracks: ["gift", "cosmos", "musica", "花と傘"],
    artwork: { src: "./images/jacket-cosmos.jpg", width: 600, height: 600, alt: "FINDER WILL KARTE 1st EP「cosmos」ジャケット写真" },
    listenUrl: LINKCLOUD_COSMOS,
    listenLabel: "LISTEN",
    mvUrl: cosmosVideo.watchUrl,
  }),
  release({
    slug: "arrow",
    title: "arrow",
    on: "2024",
    kind: "SINGLE",
    artwork: { src: "./images/jacket-arrow.jpg", width: 600, height: 600, alt: "FINDER WILL KARTE 5th digital single「arrow」ジャケット写真" },
    listenUrl: LINKCLOUD_ARROW,
    listenLabel: "LISTEN",
  }),
  release({
    slug: "tokyo",
    title: "東京",
    on: "2025",
    kind: "SINGLE",
    artwork: { src: "./images/jacket-tokyo.jpg", width: 600, height: 600, alt: "FINDER WILL KARTE「東京」ジャケット写真" },
    listenUrl: "https://music.apple.com/jp/album/tokyo-single/6831479444",
    listenLabel: "APPLE MUSIC",
  }),
  release({
    slug: "still-film",
    title: "STILL FILM",
    on: "2027-03",
    kind: "EP",
    edition: "2nd",
    status: "scheduled",
    announcement: "2027年3月リリース予定。収録曲とジャケットの続報は、公式SNSでお知らせします。",
  }),
]);

export const staticSiteRepository = {
  band: () => profile,
  liveSchedule: () => schedule,
  discography: () => catalog,
  featuredVideo: () => cosmosVideo,
  videos: () => videos,
};
