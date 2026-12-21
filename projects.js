import "./projects.css";

const PROJECTS = {
  1: {
    color: "#D6452E",
    kind: "Desktop",
    ru: {
      title: "«ПДД тест» (Desktop)",
      cat: "Обучающее desktop‑приложение",
      points: [
        "Тренировка и проверка знаний правил дорожного движения",
        "Фокус на понятный UX и быстрые сценарии прохождения",
      ],
    },
    en: {
      title: "Traffic Rules Test (Desktop)",
      cat: "Desktop learning app",
      points: [
        "Practice and test driving rules knowledge",
        "Focus on clear UX and fast test flows",
      ],
    },
  },
  2: {
    color: "#278A5B",
    kind: "Web",
    ru: {
      title: "Администрирование и прием пациентов",
      cat: "Web · внедрено",
      points: [
        "Учет пациентов и администрирование приема",
        "Ориентир на надежность данных и удобство операторов",
      ],
    },
    en: {
      title: "Patient Administration and Admissions",
      cat: "Web · shipped",
      points: [
        "Patient records and appointment administration",
        "Focus on data reliability and operator convenience",
      ],
    },
  },
  3: {
    color: "#3157D5",
    kind: "Web",
    ru: {
      title: "SafeWalk (Web)",
      cat: "Web‑приложение личной безопасности",
      points: [
        "SOS с GPS, маршрут и live‑сопровождение для доверенных контактов",
        "Имитация звонка, AI‑диалог (роли) и скрытая активация по встряхиванию",
      ],
    },
    en: {
      title: "SafeWalk (Web)",
      cat: "Personal safety web app",
      points: [
        "SOS with GPS, route sharing and live escort for trusted contacts",
        "Fake call, AI role‑play dialogue and hidden activation by shake",
      ],
    },
  },
  4: {
    color: "#6C4AD8",
    kind: "AI",
    ru: {
      title: "Финансовый AI‑Аналитик",
      cat: "Дашборды + аналитика + AI чат",
      points: [
        "Исследование PoC автономного ИИ‑агента для финансовой аналитики",
        "Автозагрузка данных из 1С, Bitrix, Excel и банков вместо ручной отчетности (~27 000 строк)",
        "RAG‑архитектура и LLM‑собеседник: аналитика, дашборды и оценка финансовых рисков в диалоге",
      ],
    },
    en: {
      title: "Financial AI Analyst",
      cat: "Dashboards + analytics + AI chat",
      points: [
        "PoC research of an autonomous AI agent for financial analytics",
        "Auto‑loading data from 1C, Bitrix, Excel and banks instead of manual reporting (~27,000 rows)",
        "RAG architecture and an LLM chat: analytics, dashboards and financial risk assessment in dialogue",
      ],
    },
  },
  5: {
    color: "#DE7A29",
    kind: "Bot",
    ru: {
      title: "Telegram‑бот с ИИ для отчетности подрядчиков",
      cat: "Автоматизация отчетности",
      points: [
        "Сбор отчетов и структурирование данных",
        "Снижение ручной нагрузки и ошибок ввода",
      ],
    },
    en: {
      title: "AI Telegram bot for contractor reporting",
      cat: "Reporting automation",
      points: [
        "Collecting reports and structuring data",
        "Less manual work and fewer input errors",
      ],
    },
  },
  6: {
    color: "#C0457E",
    kind: "Bot",
    ru: {
      title: "Telegram‑приложение «Мой Институт»",
      cat: "Внедрено в учебный процесс",
      points: [
        "Единая точка доступа к полезной информации",
        "Ориентир на быстрый доступ с телефона",
      ],
    },
    en: {
      title: "Telegram app “My Institute”",
      cat: "Deployed in the study process",
      points: [
        "A single entry point to useful information",
        "Focus on fast access from a phone",
      ],
    },
  },
};

const DECK_TEXT = {
  ru: {
    eyebrow: "Проекты · плитки",
    title: "Каждый проект решает свою задачу",
    note: "Шесть проектов: desktop, web, AI и Telegram‑боты. Нажмите на плитку — откроется описание.",
    done: "Что сделано",
    close: "Закрыть",
    cta: "Обсудить похожую задачу",
    open: "Открыть описание проекта",
  },
  en: {
    eyebrow: "Projects · tiles",
    title: "Every project solves its own task",
    note: "Six projects: desktop, web, AI and Telegram bots. Click a tile to open the details.",
    done: "What I did",
    close: "Close",
    cta: "Discuss a similar task",
    open: "Open project details",
  },
};

const DECK_LAYOUT = [
  [
    { id: 1, ui: "chart", bars: [34, 58, 44, 76, 62, 88] },
    { id: 2, ui: "list", widths: [86, 64, 74] },
    { id: 4, ui: "chat" },
    { id: 5, ui: "meter", widths: [72, 48, 86] },
    { id: 3, ui: "chart", bars: [52, 38, 70, 46, 84, 60] },
    { id: 6, ui: "list", widths: [70, 88, 56] },
  ],
  [
    { id: 3, ui: "list", widths: [78, 58, 84] },
    { id: 6, ui: "chat" },
    { id: 1, ui: "meter", widths: [64, 82, 50] },
    { id: 4, ui: "chart", bars: [40, 66, 54, 80, 48, 72] },
    { id: 2, ui: "meter", widths: [80, 56, 68] },
    { id: 5, ui: "chat" },
  ],
  [
    { id: 5, ui: "chat" },
    { id: 3, ui: "meter", widths: [70, 44, 88] },
    { id: 2, ui: "chart", bars: [46, 72, 58, 90, 66, 50] },
    { id: 6, ui: "list", widths: [82, 60, 72] },
    { id: 4, ui: "meter", widths: [76, 52, 90] },
    { id: 1, ui: "list", widths: [66, 80, 52] },
  ],
];

function getLang() {
  return document.documentElement.dataset.lang === "en" ? "en" : "ru";
}

function tileMarkup(t) {
  const p = PROJECTS[t.id];
  const lang = getLang();
  const title = (p[lang] || p.ru).title;
  const num = String(t.id).padStart(2, "0");
  let ui;
  if (t.ui === "chart") {
    ui = `<span class="tile__ui tile__ui--chart" aria-hidden="true">${t.bars
      .map((h) => `<i style="--h:${h}%"></i>`)
      .join("")}</span>`;
  } else if (t.ui === "list") {
    ui = `<span class="tile__ui tile__ui--list" aria-hidden="true">${t.widths
      .map((w) => `<i style="--w:${w}%"></i>`)
      .join("")}</span>`;
  } else if (t.ui === "meter") {
    ui = `<span class="tile__ui tile__ui--meter" aria-hidden="true">${t.widths
      .map((w) => `<i style="--w:${w}%"></i>`)
      .join("")}</span>`;
  } else {
    ui = `<span class="tile__ui tile__ui--chat" aria-hidden="true"><i></i><i></i><i></i></span>`;
  }
  return (
    `<button class="tile tile--${t.id}" type="button" data-project="${t.id}" aria-haspopup="dialog">` +
    `<span class="tile__top"><span class="tile__kind">${p.kind}</span><span class="tile__num">${num}</span></span>` +
    ui +
    `<span class="tile__title" data-project-title="${t.id}">${title}</span>` +
    `</button>`
  );
}

function buildDeck() {
  if (document.getElementById("showcase")) return;
  const lang = getLang();
  const ui = DECK_TEXT[lang] || DECK_TEXT.ru;
  const section = document.createElement("section");
  section.id = "showcase";
  section.className = "deck";
  section.setAttribute("aria-labelledby", "deckTitle");
  section.innerHTML =
    `<div class="shell deck__head">` +
    `<p class="eyebrow" data-deck-i18n="eyebrow">${ui.eyebrow}</p>` +
    `<h2 id="deckTitle" class="display deck__title" data-deck-i18n="title">${ui.title}</h2>` +
    `<p class="deck__note" data-deck-i18n="note">${ui.note}</p>` +
    `</div>` +
    `<div class="deck__viewport">` +
    DECK_LAYOUT.map((row) => `<div class="deck__row">${row.map(tileMarkup).join("")}</div>`).join("") +
    `</div>`;
  const anchor = document.getElementById("experience");
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(section, anchor);
  else {
    const main = document.querySelector("main");
    if (main) main.appendChild(section);
  }
}

function buildDrawer() {
  const wrap = document.createElement("div");
  wrap.className = "drawer";
  wrap.id = "projectDrawer";
  wrap.hidden = true;
  wrap.innerHTML = `
    <div class="drawer__backdrop" data-drawer-close></div>
    <aside class="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" tabindex="-1">
      <div class="drawer__head">
        <span class="drawer__kind" id="drawerKind"></span>
        <button class="drawer__close" type="button" id="drawerClose" data-drawer-close aria-label="Закрыть">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div class="drawer__body">
        <span class="drawer__num" id="drawerNum"></span>
        <h3 class="display drawer__title" id="drawerTitle"></h3>
        <p class="drawer__cat" id="drawerCat"></p>
        <div class="drawer__block">
          <p class="fact__title" id="drawerDone"></p>
          <ul class="plain" id="drawerPoints"></ul>
        </div>
        <a class="btn btn--solid drawer__cta" id="drawerCta" href="#contacts"></a>
      </div>
    </aside>`;
  document.body.appendChild(wrap);
  return wrap;
}

const drawer = buildDrawer();
let activeId = null;
let lastFocus = null;
let closeTimer = 0;

function fillDrawer(id) {
  const p = PROJECTS[id];
  if (!p) return;
  const lang = getLang();
  const t = p[lang] || p.ru;
  const ui = DECK_TEXT[lang] || DECK_TEXT.ru;
  drawer.style.setProperty("--tile-color", p.color);
  drawer.querySelector("#drawerKind").textContent = p.kind;
  drawer.querySelector("#drawerNum").textContent = String(id).padStart(2, "0") + " / 06";
  drawer.querySelector("#drawerTitle").textContent = t.title;
  drawer.querySelector("#drawerCat").textContent = t.cat;
  drawer.querySelector("#drawerDone").textContent = ui.done;
  drawer.querySelector("#drawerCta").textContent = ui.cta;
  drawer.querySelector("#drawerClose").setAttribute("aria-label", ui.close);
  const list = drawer.querySelector("#drawerPoints");
  list.replaceChildren(
    ...t.points.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    })
  );
}

function renderDeck() {
  const lang = getLang();
  const ui = DECK_TEXT[lang] || DECK_TEXT.ru;
  document.querySelectorAll("[data-deck-i18n]").forEach((el) => {
    const val = ui[el.dataset.deckI18n];
    if (typeof val === "string") el.textContent = val;
  });
  document.querySelectorAll("[data-project-title]").forEach((el) => {
    const p = PROJECTS[el.dataset.projectTitle];
    if (p) el.textContent = (p[lang] || p.ru).title;
  });
  document.querySelectorAll("[data-project]").forEach((el) => {
    const p = PROJECTS[el.dataset.project];
    if (!p) return;
    el.setAttribute("aria-label", ui.open + ": " + (p[lang] || p.ru).title);
  });
  if (activeId) fillDrawer(activeId);
}

function onDrawerKeydown(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    closeDrawer();
    return;
  }
  if (e.key !== "Tab") return;
  const panel = drawer.querySelector(".drawer__panel");
  const nodes = Array.from(
    panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el.offsetParent !== null);
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || active === panel || !panel.contains(active)) {
      e.preventDefault();
      last.focus();
    }
  } else if (active === last || !panel.contains(active)) {
    e.preventDefault();
    first.focus();
  }
}

function openDrawer(id, opener) {
  const p = PROJECTS[id];
  if (!p) return;
  activeId = id;
  lastFocus = opener || document.activeElement;
  fillDrawer(id);
  clearTimeout(closeTimer);
  drawer.hidden = false;
  document.body.classList.add("drawer-open");
  void drawer.offsetWidth;
  drawer.classList.add("is-open");
  document.addEventListener("keydown", onDrawerKeydown);
  drawer.querySelector(".drawer__panel").focus({ preventScroll: true });
}

function closeDrawer() {
  if (activeId === null) return;
  activeId = null;
  drawer.classList.remove("is-open");
  document.body.classList.remove("drawer-open");
  document.removeEventListener("keydown", onDrawerKeydown);
  const restore = lastFocus;
  lastFocus = null;
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    drawer.hidden = true;
    if (restore && typeof restore.focus === "function") restore.focus({ preventScroll: true });
  }, 560);
}

document.addEventListener(
  "click",
  (e) => {
    if (!(e.target instanceof Element)) return;
    const tile = e.target.closest("[data-project]");
    if (tile) {
      openDrawer(tile.dataset.project, tile);
      return;
    }
    if (e.target.closest("[data-drawer-close]")) {
      closeDrawer();
      return;
    }
    if (e.target.closest("#drawerCta")) closeDrawer();
  },
  true
);

new MutationObserver(() => renderDeck()).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-lang", "lang"],
});

buildDeck();
renderDeck();
