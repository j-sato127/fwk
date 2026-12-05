import { calendarDate, daysBetween } from "../../domain/shared/calendar-date.js";
import { pickupNews } from "../../domain/news/news-feed.js";
import { countdownText } from "./countdown-text.js";

export function bindHomePage(document, today) {
  const header = document.querySelector("#site-header");
  const progress = document.querySelector("#progress");
  const menu = document.querySelector("#menu");
  const menuBtn = document.querySelector("#menu-btn");

  function setMenu(open) {
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("is-open"));
    } else {
      menu.classList.remove("is-open");
    }
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "CLOSE" : "MENU";
    document.body.classList.toggle("overflow-hidden", open);
    header.classList.toggle("is-solid", open || window.scrollY > 8);
  }

  menu.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "transform") return;
    if (!menu.classList.contains("is-open")) menu.hidden = true;
  });

  menuBtn.addEventListener("click", () => {
    setMenu(!menu.classList.contains("is-open"));
  });
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        const current = link.getAttribute("href") === `#${visible.target.id}`;
        if (current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
  );
  sections.forEach((section) => spy.observe(section));

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.transform = `scaleX(${ratio})`;
    if (!menu.classList.contains("is-open")) {
      header.classList.toggle("is-solid", window.scrollY > 8);
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        reveal.unobserve(entry.target);
      });
    },
    { threshold: 0.16 },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

  const todayDate = calendarDate(today);
  let next = null;
  document.querySelectorAll("[data-show]").forEach((row) => {
    const days = daysBetween(todayDate, calendarDate(row.dataset.show));
    if (days < 0) row.classList.add("is-past");
    if (days >= 0 && (!next || days < next.days)) next = { row, days };
  });
  if (next) {
    next.row.dataset.next = "true";
    const countdown = document.querySelector("#countdown");
    if (countdown) countdown.textContent = countdownText(next.days);
  }

  const pickupLink = document.querySelector("#news-pickup");
  if (pickupLink) {
    const items = [...document.querySelectorAll("[data-news-item]")].map((el) => {
      const time = el.querySelector("time");
      return {
        date: calendarDate(time.getAttribute("datetime")),
        category: el.querySelector("[data-news-category]").textContent,
        title: el.querySelector("[data-news-title]").textContent,
        href: el.getAttribute("href"),
      };
    });
    const picked = pickupNews(items, todayDate);
    if (picked) {
      pickupLink.setAttribute("href", picked.href);
      const dateEl = pickupLink.querySelector("[data-pickup-date]");
      dateEl.setAttribute("datetime", picked.date.value);
      dateEl.textContent = picked.date.label;
      pickupLink.querySelector("[data-pickup-category]").textContent = picked.category;
      pickupLink.querySelector("[data-pickup-title]").textContent = picked.title;
    }
  }

  document.querySelectorAll(".live-row").forEach((row) => {
    row.addEventListener("pointermove", (event) => {
      const rect = row.getBoundingClientRect();
      row.style.setProperty("--x", `${event.clientX - rect.left}px`);
      row.style.setProperty("--y", `${event.clientY - rect.top}px`);
    });
  });

  function enableDragScroll(scroller) {
    if (!scroller) return;
    let drag = null;
    let suppressClick = false;
    scroller.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, left: scroller.scrollLeft, moved: false };
    });
    scroller.addEventListener("pointermove", (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        scroller.setPointerCapture(event.pointerId);
        scroller.classList.add("is-dragging");
      }
      if (drag.moved) scroller.scrollLeft = drag.left - dx;
    });
    function endDrag(event) {
      if (!drag || event.pointerId !== drag.id) return;
      suppressClick = drag.moved;
      if (scroller.hasPointerCapture(event.pointerId)) {
        scroller.releasePointerCapture(event.pointerId);
      }
      scroller.classList.remove("is-dragging");
      drag = null;
    }
    scroller.addEventListener("pointerup", endDrag);
    scroller.addEventListener("pointercancel", endDrag);
    scroller.addEventListener(
      "click",
      (event) => {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      },
      true,
    );
  }

  const movieScroller = document.querySelector("#movie-scroll");
  enableDragScroll(movieScroller);
  enableDragScroll(document.querySelector("#music-scroll"));

  const movieTabs = [...document.querySelectorAll("[data-movie-tab]")];
  const movieCards = [...document.querySelectorAll("[data-video-card]")];
  if (movieScroller && movieTabs.length && movieCards.length) {
    function setActiveTab(slug) {
      movieTabs.forEach((tab) => {
        tab.setAttribute("aria-pressed", String(tab.dataset.movieTab === slug));
      });
    }

    movieTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = movieCards.find((card) => card.dataset.videoCard === tab.dataset.movieTab);
        if (!target) return;
        const padLeft = parseFloat(getComputedStyle(movieScroller).paddingLeft) || 0;
        movieScroller.scrollTo({ left: Math.max(0, target.offsetLeft - padLeft), behavior: "smooth" });
        setActiveTab(tab.dataset.movieTab);
      });
    });

    movieScroller.addEventListener(
      "scroll",
      () => {
        const maxScroll = movieScroller.scrollWidth - movieScroller.clientWidth;
        if (maxScroll > 0 && movieScroller.scrollLeft >= maxScroll - 2) {
          setActiveTab(movieCards[movieCards.length - 1].dataset.videoCard);
          return;
        }
        if (movieScroller.scrollLeft <= 2) {
          setActiveTab(movieCards[0].dataset.videoCard);
          return;
        }
        const center = movieScroller.scrollLeft + movieScroller.clientWidth / 2;
        let closest = movieCards[0];
        let minDist = Infinity;
        movieCards.forEach((card) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const dist = Math.abs(cardCenter - center);
          if (dist < minDist) {
            minDist = dist;
            closest = card;
          }
        });
        if (closest) setActiveTab(closest.dataset.videoCard);
      },
      { passive: true },
    );
  }

  document.querySelectorAll("[data-play-video]").forEach((play) => {
    play.addEventListener("click", () => {
      const player = play.closest("[data-video-player]");
      if (!player) return;
      const frame = document.createElement("iframe");
      frame.src = play.dataset.embed;
      frame.title = play.dataset.embedTitle;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.className = "absolute inset-0 h-full w-full";
      player.replaceChildren(frame);
    });
  });
}
