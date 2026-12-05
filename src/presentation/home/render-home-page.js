import { escapeHtml } from "../shared/escape-html.js";
import { countdownText } from "./countdown-text.js";

const ECG_PATH = "M0 36H92l12 0 8-8 10 16 12-38 14 52 12-28 12 6H280";

const NAV = [
  ["#news", "NEWS", "News"],
  ["#live", "LIVE", "Live"],
  ["#release", "RELEASE", "Release"],
  ["#music", "MUSIC", "Music"],
  ["#band", "BAND", "Band"],
  ["#contact", "CONTACT", "Contact"],
];

const ART = {
  "still-film": "art-still",
};

function external(href, label, className) {
  return `<a class="${className}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
}

function statementHtml(statement) {
  const token = "ギターロック";
  const [before, after] = statement.split(token);
  if (after === undefined) return escapeHtml(statement);
  return `${escapeHtml(before)}<span class="whitespace-nowrap">${token}</span>${escapeHtml(after)}`;
}

function renderLoader(profile) {
  return `<div class="loader" aria-hidden="true">
      <div class="flex flex-col items-center gap-6">
        <svg class="loader-ecg h-10 w-56" viewBox="0 0 280 64" aria-hidden="true">
          <path d="${ECG_PATH}" />
        </svg>
        <p class="loader-name font-brand text-[clamp(0.85rem,3.1vw,1.25rem)] font-semibold uppercase tracking-[0.26em] [word-spacing:0.24em] text-paper">${escapeHtml(profile.name)}</p>
      </div>
    </div>`;
}

function renderHeader(profile) {
  const links = NAV.map(
    ([href, label]) =>
      `<a class="nav-link font-display text-[11px] tracking-[0.28em]" data-nav href="${href}">${label}</a>`,
  ).join("\n");

  return `<header id="site-header" class="fixed inset-x-0 top-0 z-50 border-b border-transparent">
      <div class="flex h-16 items-center justify-between gap-4 px-5 md:px-10">
        <a href="#top" class="flex min-w-0 items-center gap-2.5 text-paper md:gap-3">
          <svg class="h-4 w-9 shrink-0 md:w-12" viewBox="0 0 280 64" aria-hidden="true">
            <path d="${ECG_PATH}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span class="whitespace-nowrap font-brand text-[11px] font-semibold uppercase tracking-[0.16em] [word-spacing:0.18em] md:text-[13px] md:tracking-[0.24em]">${escapeHtml(profile.name)}</span>
        </a>
        <nav class="hidden items-center gap-5 md:flex lg:gap-8" aria-label="メイン">${links}</nav>
        <button id="menu-btn" class="shrink-0 font-display text-[11px] tracking-[0.28em] md:hidden" type="button" aria-expanded="false" aria-controls="menu">MENU</button>
      </div>
    </header>`;
}

function renderMenu() {
  const links = NAV.map(
    ([href, , label]) => `<a class="font-mincho text-4xl" href="${href}">${label}</a>`,
  ).join("\n");
  return `<div id="menu" class="fixed inset-x-0 bottom-0 top-16 z-40 bg-ink px-8 pt-16" hidden>
      <nav class="flex flex-col gap-6" aria-label="モバイル">${links}</nav>
    </div>`;
}

function renderHero(profile) {
  const { wide, square } = profile.photos;
  return `<section class="md:flex md:min-h-[100svh] md:flex-col">
        <div class="hero-frame relative overflow-hidden">
          <img class="hero-photo aspect-square w-full object-cover md:hidden" src="${escapeHtml(square.src)}" width="${square.width}" height="${square.height}" alt="${escapeHtml(square.alt)}" />
          <img class="hero-photo hidden h-full w-full object-cover object-[center_22%] md:block" src="${escapeHtml(wide.src)}" width="${wide.width}" height="${wide.height}" alt="${escapeHtml(wide.alt)}" />
          <div class="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent"></div>
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-ink"></div>
        </div>
        <div class="flex flex-1 flex-col items-center justify-center px-5 py-14 text-center md:py-10">
          <svg class="hero-ecg mb-6 h-8 w-44 md:w-56" viewBox="0 0 280 64" aria-hidden="true"><path d="${ECG_PATH}" /></svg>
          <h1 class="max-w-full font-brand text-[clamp(1.1rem,4.3vw,3.35rem)] font-semibold uppercase leading-none tracking-[0.16em] [word-spacing:0.24em] text-paper md:tracking-[0.28em] md:pl-[0.28em]">${escapeHtml(profile.name)}</h1>
          <p class="mt-5 font-mincho text-base tracking-[0.16em] text-paper md:mt-6 md:text-2xl">${escapeHtml(profile.theme)}</p>
          <p class="mt-4 font-display text-[10px] tracking-[0.22em] text-mute md:text-[11px] md:tracking-[0.36em]">${escapeHtml(profile.originLabel)} · ${escapeHtml(profile.genreLabel)}</p>
        </div>
      </section>`;
}

function renderPickup(item) {
  if (!item) return "";
  return `<section aria-label="ピックアップお知らせ" class="border-y border-white/10 bg-white/[0.025]">
        <div class="wrap">
          <a id="news-pickup" class="group flex flex-col gap-2 py-5 transition-colors hover:text-amber md:flex-row md:items-center md:gap-6" href="${escapeHtml(item.href)}">
            <span class="inline-flex w-fit shrink-0 items-center gap-2 font-display text-[10px] font-medium tracking-[0.34em] text-amber">
              <span class="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true"></span>PICK UP
            </span>
            <span class="flex shrink-0 items-center gap-3 font-display text-xs tracking-[0.2em] text-mute">
              <time data-pickup-date datetime="${escapeHtml(item.date.value)}">${escapeHtml(item.date.label)}</time>
              <span aria-hidden="true">/</span>
              <span data-pickup-category class="text-paper/85">${escapeHtml(item.category)}</span>
            </span>
            <span data-pickup-title class="font-mincho text-[15px] leading-relaxed text-paper transition-colors [word-break:auto-phrase] group-hover:text-amber md:flex-1 md:text-lg">${escapeHtml(item.title)}</span>
            <span class="hidden shrink-0 items-center gap-2 font-display text-[11px] tracking-[0.24em] text-mute transition-colors group-hover:text-amber md:inline-flex">MORE <span class="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></span>
          </a>
        </div>
      </section>`;
}

function renderNews(items) {
  const rows = items
    .map((item, index) => {
      const delay = index === 0 ? "" : ` style="transition-delay: ${index * 80}ms"`;
      return `<li data-reveal${delay}>
              <a class="group grid gap-2 border-b border-white/15 py-6 transition-colors hover:text-amber md:grid-cols-[8.5rem_5.5rem_1fr_auto] md:items-center md:gap-6" data-news-item href="${item.href}">
                <time class="font-display text-sm tracking-[0.14em] text-mute" datetime="${escapeHtml(item.date.value)}">${escapeHtml(item.date.label)}</time>
                <span class="font-display text-[11px] tracking-[0.28em]" data-news-category>${escapeHtml(item.category)}</span>
                <span class="font-mincho text-lg leading-snug md:text-xl" data-news-title>${escapeHtml(item.title)}</span>
                <span class="hidden font-display text-sm transition-transform group-hover:translate-x-1 md:inline" aria-hidden="true">→</span>
              </a>
            </li>`;
    })
    .join("\n");

  return `<section id="news" class="scroll-mt-20 py-24 md:py-32">
        <div class="wrap">
          <div class="mb-10 flex items-end justify-between" data-reveal>
            <h2 class="font-display text-[12px] font-medium tracking-[0.42em]">NEWS</h2>
            <span class="font-display text-[11px] tracking-[0.28em] text-mute">01</span>
          </div>
          <ul class="border-t border-white/15">${rows}</ul>
        </div>
      </section>`;
}

function renderLive(page) {
  const days = page.nextShow ? page.nextShow.daysFrom(page.today) : null;
  const reservation = page.schedule.reservation;
  const rows = page.schedule.shows
    .map((show, index) => {
      const last = index === page.schedule.shows.length - 1;
      const dateLine = show.dayMark ? `${show.date.yearMonth} · ${show.dayMark}` : show.date.yearMonth;
      const title = show.titleLines.map((line) => escapeHtml(line)).join("<br />");
      const facts = show.facts.length
        ? `<p class="mt-3 text-sm leading-relaxed text-mute">${show.facts.map((line) => escapeHtml(line)).join("<br />")}</p>`
        : "";
      const reserveLink = reservation
        ? external(
            reservation.href,
            reservation.label,
            "inline-flex items-center gap-2 border-b border-amber/70 pb-1 text-sm tracking-[0.14em] text-amber transition-colors hover:border-paper hover:text-paper",
          )
        : "";
      return `<article class="live-row border-t ${last ? "border-b" : ""} border-white/15 py-10 md:py-14" data-show="${escapeHtml(show.date.value)}" data-reveal>
            <div class="grid items-end gap-6 md:grid-cols-12">
              <div class="md:col-span-4">
                <p class="font-display text-[11px] tracking-[0.32em] text-amber"><span class="next-flag">NEXT · </span>${escapeHtml(show.weekdayEn)} / ${escapeHtml(show.weekdayJa)}</p>
                <p class="font-mincho text-[clamp(4.5rem,10vw,7.5rem)] leading-none">${escapeHtml(show.date.day)}</p>
                <p class="mt-2 font-display text-sm tracking-[0.22em] text-mute">${escapeHtml(dateLine)}</p>
              </div>
              <div class="md:col-span-8">
                <h3 class="font-mincho text-2xl leading-snug md:text-4xl">${title}</h3>
                <p class="mt-4 font-gothic text-base text-paper">${escapeHtml(show.venue)}</p>
                ${facts}
                <p class="mt-3 max-w-xl text-sm leading-relaxed text-mute">${escapeHtml(show.note)}</p>
                <div class="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
                  ${reserveLink}
                  ${external(show.link.href, show.link.label, "inline-flex items-center gap-3 border-b border-paper/40 pb-1 font-display text-[11px] tracking-[0.28em] hover:border-amber hover:text-amber")}
                </div>
              </div>
            </div>
          </article>`;
    })
    .join("\n");

  return `<section id="live" class="scroll-mt-20 border-t border-white/10 py-24 md:py-32">
        <div class="wrap">
          <div class="mb-10 flex flex-wrap items-end justify-between gap-4" data-reveal>
            <h2 class="font-display text-[12px] font-medium tracking-[0.42em]">LIVE <span class="ml-3 text-mute">02</span></h2>
            <p id="countdown" class="font-mincho text-base text-amber md:text-lg">${escapeHtml(countdownText(days))}</p>
          </div>
          ${rows}
        </div>
      </section>`;
}

function renderRelease(page) {
  const upcoming = page.catalog.scheduled()[0];
  const [first, second] = upcoming.title.split(" ");
  const videos = page.videos ?? [page.video];
  const tabs = videos
    .map((video, index) => {
      const num = String(index + 1).padStart(2, "0");
      return `<button class="scroll-tab border-b pb-1 font-display text-[11px] tracking-[0.22em] transition-colors" type="button" data-movie-tab="${escapeHtml(video.slug)}" aria-pressed="${index === 0 ? "true" : "false"}">${num} <span class="font-mincho tracking-[0.08em]">${escapeHtml(video.title)}</span></button>`;
    })
    .join("\n");
  const cards = videos
    .map(
      (video, index) => `<article class="w-[86vw] max-w-[780px] shrink-0" data-video-card="${escapeHtml(video.slug)}">
            <div class="relative aspect-video overflow-hidden border border-white/15 bg-black" data-video-player>
              <button class="group absolute inset-0" type="button" data-play-video data-embed="${escapeHtml(video.embedUrl)}" data-embed-title="${escapeHtml(video.embedTitle)}">
                <img class="absolute inset-0 h-full w-full object-cover" src="${escapeHtml(video.poster.src)}" width="${video.poster.width}" height="${video.poster.height}" alt="" loading="${index === 0 ? "eager" : "lazy"}" draggable="false" />
                <span class="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/20"></span>
                <span class="relative mx-auto grid h-20 w-20 place-items-center rounded-full border border-paper/80 bg-ink/50 backdrop-blur-sm">
                  <svg class="ml-1 h-7 w-7" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5.5v13l12-6.5-12-6.5Z" fill="#f3ecdf" /></svg>
                </span>
                <span class="sr-only">「${escapeHtml(video.title)}」のミュージックビデオを再生</span>
              </button>
            </div>
            <div class="mt-4 flex flex-wrap items-baseline justify-between gap-3 text-sm text-mute">
              <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <p class="font-mincho text-base text-paper">${escapeHtml(video.title)}</p>
                <p>${escapeHtml(video.label)}</p>
              </div>
              ${external(video.watchUrl, "YOUTUBEで見る", "border-b border-white/30 pb-0.5 font-display text-[11px] tracking-[0.24em] hover:border-amber hover:text-amber")}
            </div>
          </article>`,
    )
    .join("\n");

  return `<section id="release" class="scroll-mt-20 border-t border-white/10 py-24 md:py-32">
        <div class="wrap">
          <div class="mb-8 flex items-end justify-between" data-reveal>
            <h2 class="font-display text-[12px] font-medium tracking-[0.42em]">RELEASE</h2>
            <span class="font-display text-[11px] tracking-[0.28em] text-mute">03</span>
          </div>
          <div class="sprocket" data-reveal aria-hidden="true"></div>
          <div class="grid items-end gap-8 border-b border-white/10 py-10 md:grid-cols-12 md:py-14" data-reveal>
            <h3 class="font-display text-[clamp(3.4rem,11vw,8.2rem)] font-light leading-[0.86] tracking-[0.08em] md:col-span-7">${escapeHtml(first)}<br />${escapeHtml(second)}</h3>
            <div class="md:col-span-5 md:pb-3">
              <p class="font-mincho text-2xl">${escapeHtml(upcoming.edition)} ${escapeHtml(upcoming.kind)}</p>
              <p class="mt-3 font-display text-sm tracking-[0.34em] text-amber">${escapeHtml(upcoming.date.label)}</p>
              <p class="mt-5 max-w-sm text-sm leading-relaxed text-mute">${escapeHtml(upcoming.announcement)}</p>
            </div>
          </div>
          <div class="pt-14" data-reveal>
            <div class="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p class="font-display text-[11px] tracking-[0.32em] text-mute">MOVIE</p>
                <p class="mt-2 font-display text-[10px] tracking-[0.32em] text-mute">SCROLL / DRAG</p>
              </div>
              <div class="flex flex-wrap items-center gap-6" role="group" aria-label="ミュージックビデオを選ぶ">${tabs}</div>
            </div>
          </div>
        </div>
        <div id="movie-scroll" class="bleed-scroll mt-6" tabindex="0" aria-label="ミュージックビデオ一覧。横にスクロールできます。">${cards}</div>
      </section>`;
}

function renderMusic(page) {
  const tabs = page.catalog.releases
    .map((item, index) => {
      const num = String(index + 1).padStart(2, "0");
      return `<button class="scroll-tab border-b pb-1 font-display text-[11px] tracking-[0.2em] transition-colors" type="button" data-music-tab="${escapeHtml(item.slug)}" aria-pressed="${index === 0 ? "true" : "false"}">${num} <span class="font-mincho tracking-[0.06em]">${escapeHtml(item.title)}</span></button>`;
    })
    .join("\n");
  const cards = page.catalog.releases
    .map((item) => {
      const scheduled = item.isScheduled();
      const border = scheduled ? "border border-dashed border-amber/50" : "border border-white/15";
      const metaColor = scheduled ? "text-amber" : "text-mute";
      const cover = item.artwork
        ? `<div class="art bg-black"><img class="h-full w-full object-cover" src="${escapeHtml(item.artwork.src)}" width="${item.artwork.width}" height="${item.artwork.height}" alt="${escapeHtml(item.artwork.alt)}" loading="lazy" draggable="false" /></div>`
        : `<div class="art ${ART[item.slug] ?? ""}"></div>`;
      const listenLink = item.listenUrl
        ? external(
            item.listenUrl,
            item.listenLabel,
            "inline-block border-b border-amber/60 pb-0.5 font-display text-[11px] tracking-[0.22em] text-amber transition-colors hover:border-paper hover:text-paper",
          )
        : "";
      const mvLink = item.mvUrl
        ? external(
            item.mvUrl,
            "YOUTUBE MV",
            "inline-block border-b border-paper/40 pb-0.5 font-display text-[11px] tracking-[0.22em] text-paper transition-colors hover:border-amber hover:text-amber",
          )
        : "";
      const links = [listenLink, mvLink].filter(Boolean).join("\n");
      const extra = scheduled
        ? `<p class="mt-3 text-xs leading-relaxed text-mute">リリース予定</p>`
        : `${item.trackList() ? `<p class="mt-3 text-xs leading-relaxed text-mute">${escapeHtml(item.trackList())}</p>` : ""}${links ? `<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">${links}</div>` : ""}`;
      return `<article class="release-card w-[78vw] max-w-[280px] shrink-0 ${border} bg-ink" data-release-card="${escapeHtml(item.slug)}">
            ${cover}
            <div class="p-5">
              <p class="font-display text-[11px] tracking-[0.28em] ${metaColor}">${escapeHtml(item.metaLabel())}</p>
              <h3 class="mt-4 font-mincho text-3xl">${escapeHtml(item.title)}</h3>
              ${extra}
            </div>
          </article>`;
    })
    .join("\n");

  return `<section id="music" class="scroll-mt-20 border-t border-white/10 py-24 md:py-32">
        <div class="wrap" data-reveal>
          <div class="mb-4 flex items-end justify-between">
            <h2 class="font-display text-[12px] font-medium tracking-[0.42em]">MUSIC</h2>
            <span class="font-display text-[11px] tracking-[0.28em] text-mute">04</span>
          </div>
          <p class="max-w-xl text-sm leading-relaxed text-mute">配信シングルとEP。各配信ストアとMVはこちらから。</p>
          <div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3" role="group" aria-label="リリースを選ぶ">${tabs}</div>
          <p class="mt-4 font-display text-[10px] tracking-[0.32em] text-mute">SCROLL / DRAG</p>
        </div>
        <div id="music-scroll" class="bleed-scroll mt-6" tabindex="0" aria-label="リリース一覧。横にスクロールできます。">${cards}</div>
      </section>`;
}

function renderBand(profile) {
  const people = profile.members
    .map((person, index) => {
      const edge = index === profile.members.length - 1 ? "border-y" : "border-t";
      return `<li class="grid grid-cols-[2.5rem_5.5rem_1fr] items-baseline gap-3 ${edge} border-[#1c1612]/15 py-5">
                  <span class="font-display text-xs tracking-[0.18em] text-inksoft">${person.indexLabel}</span>
                  <span class="font-display text-[11px] tracking-[0.18em]">${escapeHtml(person.roleLabel)}</span>
                  <span class="font-mincho text-2xl">${escapeHtml(person.name)}</span>
                </li>`;
    })
    .join("\n");
  const photo = profile.photos.portrait;

  return `<section id="band" class="scroll-mt-20 bg-sheet py-24 text-[#1c1612] md:py-32">
        <div class="wrap">
          <div class="mb-12 flex items-end justify-between text-inksoft" data-reveal>
            <h2 class="font-display text-[12px] font-medium tracking-[0.42em]">BAND</h2>
            <span class="font-display text-[11px] tracking-[0.28em]">05</span>
          </div>
          <div class="grid items-start gap-12 border-l-[3px] border-brick pl-5 md:grid-cols-12 md:gap-16 md:pl-10">
            <figure class="md:col-span-5" data-reveal>
              <img class="aspect-square w-full object-cover" src="${escapeHtml(photo.src)}" width="${photo.width}" height="${photo.height}" alt="${escapeHtml(photo.alt)}" loading="lazy" />
              <figcaption class="mt-3 font-display text-[10px] tracking-[0.32em] text-inksoft">${escapeHtml(profile.originLabel)}</figcaption>
            </figure>
            <div class="md:col-span-7" data-reveal style="transition-delay: 80ms">
              <p class="font-mincho text-2xl leading-relaxed md:text-[2rem] md:leading-relaxed">${statementHtml(profile.statement)}</p>
              <ol class="mt-12">${people}</ol>
            </div>
          </div>
        </div>
      </section>`;
}

function renderContact(page) {
  const contact = page.profile.contact;
  if (!contact) return "";
  const reservation = page.schedule.reservation;

  return `<section id="contact" class="scroll-mt-20 py-24 md:py-32">
        <div class="wrap">
          <div class="mb-10 flex items-end justify-between" data-reveal>
            <h2 class="font-display text-[12px] font-medium tracking-[0.42em]">CONTACT</h2>
            <span class="font-display text-[11px] tracking-[0.28em] text-mute">06</span>
          </div>
          <div class="border-y border-white/15 py-10 md:py-14" data-reveal>
            <p class="max-w-2xl text-sm leading-relaxed text-mute">ライブ出演のご依頼・取材・その他お問い合わせは、下記のメールアドレスまでご連絡ください。</p>
            <a class="mt-6 inline-block break-all font-display text-[clamp(1.25rem,3.6vw,2.5rem)] font-light tracking-[0.06em] text-paper transition-colors hover:text-amber" href="${escapeHtml(contact.mailtoHref)}">${escapeHtml(contact.email)}</a>
            <div class="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a class="inline-flex items-center gap-2 border-b border-amber/70 pb-1 text-sm tracking-[0.14em] text-amber transition-colors hover:border-paper hover:text-paper" href="${escapeHtml(contact.mailtoHref)}">メールアプリで開く</a>
              ${external(contact.gmailHref, "Gmailで開く", "inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-sm tracking-[0.14em] text-paper transition-colors hover:border-amber hover:text-amber")}
              ${reservation ? external(reservation.href, reservation.label, "inline-flex items-center gap-2 border-b border-paper/40 pb-1 text-sm tracking-[0.14em] text-mute transition-colors hover:border-amber hover:text-amber") : ""}
            </div>
          </div>
        </div>
      </section>`;
}

function renderFooter(page) {
  const contact = page.profile.contact;
  const reservation = page.schedule.reservation;
  const links = page.profile.channels
    .map((channel) => external(channel.href, channel.label, "font-display text-[12px] tracking-[0.24em] hover:text-amber"))
    .join("\n");
  const contactLink = contact
    ? `<a class="font-display text-[12px] tracking-[0.24em] hover:text-amber" href="${escapeHtml(contact.mailtoHref)}">CONTACT</a>`
    : "";
  const reserveLink = reservation
    ? external(
        reservation.href,
        reservation.label,
        "border-b border-amber/60 pb-0.5 text-xs tracking-[0.14em] text-amber transition-colors hover:border-paper hover:text-paper",
      )
    : "";
  const footerNav = [links, contactLink, reserveLink].filter(Boolean).join("\n");

  return `<footer class="border-t border-white/10 px-5 py-16 md:px-10">
      <div class="mx-auto flex w-full max-w-[1120px] flex-col gap-10">
        <div>
          <p class="font-brand text-[14px] font-semibold uppercase tracking-[0.28em] [word-spacing:0.2em]">${escapeHtml(page.profile.name)}</p>
          <p class="mt-3 font-mincho text-sm tracking-[0.18em] text-mute">${escapeHtml(page.profile.theme)}</p>
        </div>
        <nav class="flex flex-wrap items-center gap-x-8 gap-y-3" aria-label="公式リンク">${footerNav}</nav>
        <p class="font-display text-[11px] tracking-[0.18em] text-mute">© <span id="year">${escapeHtml(page.year)}</span> ${escapeHtml(page.profile.name)}</p>
      </div>
    </footer>`;
}

export function renderHomePage(page) {
  return `<a class="skip font-gothic text-sm" href="#news">本文へスキップ</a>
    <div id="progress" aria-hidden="true"></div>
    ${renderLoader(page.profile)}
    ${renderHeader(page.profile)}
    ${renderMenu()}
    <main id="top">
      ${renderHero(page.profile)}
      ${renderPickup(page.pickup)}
      ${renderNews(page.news)}
      ${renderLive(page)}
      ${renderRelease(page)}
      ${renderMusic(page)}
      ${renderBand(page.profile)}
      ${renderContact(page)}
    </main>
    ${renderFooter(page)}
    <noscript>
      <style>
        [data-reveal] { opacity: 1 !important; transform: none !important; }
        .loader { display: none !important; }
      </style>
    </noscript>`;
}
