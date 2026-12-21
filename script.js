import "./projects.js";

const THEME_KEY = "ng_theme";
const LANG_KEY = "ng_lang";

const DICT = {
  ru: {
    "meta.title": "Никита Грицов — инженер‑программист",
    "meta.description":
      "Никита Грицов — инженер‑программист. Full Stack, Telegram‑боты, аналитика данных, СУБД, документация, UML/ER.",
    "aria.home": "На главную",
    "aria.nav": "Навигация",
    "aria.theme": "Переключить тему",
    "aria.summary": "Кратко",
    "nav.about": "О себе",
    "nav.skills": "Навыки",
    "nav.experience": "Опыт",
    "nav.projects": "Проекты",
    "nav.cooperation": "Сотрудничество",
    "nav.books": "Книги",
    "nav.contacts": "Контакты",
    "ui.theme": "Тема",
    "tools.langs": "Языки программирования",
    "tools.tools": "Технические инструменты",
    "tools.ai": "ИИ‑инструменты",
    "tools.credit": "Иконки — из гайда",
    "hero.kicker": "Республика Беларусь · г. Минск · готов к командировкам",
    "hero.subtitle": "Инженер‑программист",
    "hero.lead":
      "Нацеленный на результат инженер‑программист с сильным техническим бэкграундом в разработке и работе с данными: сбор и анализ требований, разработка ПО, техдокументация, Telegram‑боты, веб‑разработка (Full Stack), SEO, СУБД, 3D‑моделирование и тестирование ПО.",
    "hero.ctaContact": "Связаться",
    "hero.ctaDownload": "Скачать резюме (PDF)",
    "side.focusTitle": "Фокус",
    "side.focus1": "Full Stack веб‑разработка",
    "side.focus2": "Telegram‑боты и автоматизация",
    "side.focus3": "СУБД, проектирование и аналитика",
    "side.focus4": "Документация, UML/ER, API mapping",
    "side.focus5": "Архитектурное проектирование ПО и систем",
    "side.focus6": "Разработка и внедрение заказных решений",
    "side.langTitle": "Языки",
    "side.lang1": "Русский — родной",
    "side.lang2": "Белорусский — родной",
    "side.lang3": "English — B2 (документация/переписка)",
    "side.extraTitle": "Дополнительно",
    "side.extra1": "Права: категория B",
    "side.extra2": "Git · Docker · RabbitMQ",
    "about.title": "О себе",
    "about.text":
      "Имею подтвержденный опыт оптимизации отчетности в сфере экспорта продукции (ВЭД) и государственном образовательном секторе. Умею переводить сложные бизнес‑потребности в четкие технические требования и доводить проекты до внедрения.",
    "prof.title": "Профессиональные навыки",
    "prof.1": "Сбор и анализ требований",
    "prof.2": "Управление жизненным циклом требований",
    "prof.3": "Проектная документация",
    "prof.4": "UML‑моделирование",
    "prof.5": "ER‑диаграммы, нормализация",
    "prof.6": "Документирование API, mapping данных",
    "prof.7": "Тестирование ПО",
    "prof.8": "Микросервисы и брокеры сообщений",
    "prof.9": "SEO оптимизация",
    "soft.title": "Социальные навыки",
    "soft.1": "Коммуникация «бизнес ↔ техника», структурирование нечетких требований",
    "soft.2": "Root Cause Analysis, Data QA и внимательность к качеству данных",
    "soft.3": "Быстрое погружение в предметные области",
    "soft.4": "Эффективные встречи/презентации для стейкхолдеров",
    "soft.5": "Управление задачами и координация",
    "skills.title": "Технические инструменты",
    "skills.text": "Стек и инструменты, с которыми работаю регулярно.",
    "exp.title": "Опыт работы",
    "exp.text": "Роли, где совмещал ИТ‑эксплуатацию, безопасность и инженерную разработку.",
    "exp.role3": "Специалист по работе с ИИ",
    "exp.3.1": "Разработка, настройка и интеграция моделей ML и LLM в информационные системы",
    "exp.3.2": "Системная аналитика: сбор требований, EDA, ТЗ и проектирование AI‑модулей",
    "exp.3.3": "Разработка ПО, пайплайнов обработки данных, оптимизация и техдокументация",
    "exp.role1": "Системный администратор",
    "exp.1.1": "Администрирование и поддержка инфраструктуры",
    "exp.1.2": "Настройка сетевых устройств, межсетевых экранов, IP‑адресации",
    "exp.1.3": "Сопровождение цифровых процессов (Zoom/Google Meet)",
    "exp.role2": "Инженер по защите информации",
    "exp.2.1": "Поддержка процессов ИБ и технических мер защиты",
    "exp.2.2": "Оптимизация отчетности в сфере экспорта продукции (ВЭД)",
    "edu.title": "Образование",
    "edu.text": "Профильное образование БГУИР и колледж с отличием.",
    "projects.title": "Проекты и активность",
    "projects.text": "То, что делал руками и внедрял в процессы.",
    "ach.title": "Достижения",
    "ach.text": "Конкурсы, олимпиады и публичные выступления.",
    "certs.title": "Сертификация",
    "certs.text": "Курсы и направления развития.",
    "coop.title": "Сотрудничество",
    "coop.text":
      "Могу подключиться к задаче точечно или взять проект “под ключ” — от идеи и контента до внедрения и поддержки.",
    "coop.servicesTitle": "Что могу сделать",
    "coop.s1": "Создание и редактирование фото с AI",
    "coop.s2": "Создание видео по фотографии",
    "coop.s3": "Идеи и контент (структура, тексты, подача)",
    "coop.s4": "SEO оптимизация",
    "coop.s5": "Разработка и автоматизация",
    "coop.formatTitle": "Формат",
    "coop.f1": "Быстрый аудит → план улучшений → реализация",
    "coop.f2": "Прозрачные договоренности по срокам и результату",
    "coop.f3": "Удобная коммуникация: Telegram / почта",
    "books.title": "Книги: рекомендации и советы",
    "books.text": "Подборка, которая помогает прокачивать разработку, мышление и работу с требованиями.",
    "books.devTitle": "Разработка",
    "books.d1": "“Clean Code” — Robert C. Martin",
    "books.d2": "“The Pragmatic Programmer” — Andrew Hunt, David Thomas",
    "books.d3": "“Designing Data‑Intensive Applications” — Martin Kleppmann",
    "books.baTitle": "Бизнес‑анализ и коммуникация",
    "books.b1": "BABOK® Guide — для структуры и практик BA",
    "books.b2": "“The Mom Test” — про вопросы и интервью с пользователями",
    "books.b3": "Совет: фиксируйте критерии приемки и примеры данных (Data mapping) до разработки",
    "contacts.title": "Контакты",
    "contacts.text": "Если у вас есть вакансия/проект — напишите, отвечу быстро.",
    "contacts.reach": "Связаться",
    "contacts.phone": "Телефон",
    "footer.name": "Никита Грицов",
    "footer.role": "Инженер‑программист",
    "footer.top": "Наверх",
  },
  en: {
    "meta.title": "Nikita Gritsov — Software Engineer",
    "meta.description":
      "Nikita Gritsov — software engineer. Full‑stack, Telegram bots, data analytics, databases, documentation, UML/ER.",
    "aria.home": "Back to top",
    "aria.nav": "Navigation",
    "aria.theme": "Toggle theme",
    "aria.summary": "Summary",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.cooperation": "Cooperation",
    "nav.books": "Books",
    "nav.contacts": "Contacts",
    "ui.theme": "Theme",
    "tools.langs": "Programming languages",
    "tools.tools": "Technical tools",
    "tools.ai": "AI tools",
    "tools.credit": "Icons from the guide",
    "hero.kicker": "Belarus · Minsk · open to business trips",
    "hero.subtitle": "Software Engineer",
    "hero.lead":
      "Results‑driven software engineer with a strong technical background in development and data. Experience includes requirements analysis, software engineering, technical documentation, Telegram bots, full‑stack web development, SEO, databases, 3D modeling, and QA/testing.",
    "hero.ctaContact": "Contact",
    "hero.ctaDownload": "Download resume (PDF)",
    "side.focusTitle": "Focus",
    "side.focus1": "Full‑stack web development",
    "side.focus2": "Telegram bots & automation",
    "side.focus3": "Databases, design & analytics",
    "side.focus4": "Docs, UML/ER, API/data mapping",
    "side.focus5": "Software and systems architecture design",
    "side.focus6": "Custom solution development and delivery",
    "side.langTitle": "Languages",
    "side.lang1": "Russian — native",
    "side.lang2": "Belarusian — native",
    "side.lang3": "English — B2 (docs / email)",
    "side.extraTitle": "Extra",
    "side.extra1": "Driving license: category B",
    "side.extra2": "Git · Docker · RabbitMQ",
    "about.title": "About",
    "about.text":
      "Proven experience optimizing reporting for export (foreign trade) and in the public education sector. I translate complex business needs into clear technical requirements and drive projects through implementation.",
    "prof.title": "Professional skills",
    "prof.1": "Requirements elicitation & analysis",
    "prof.2": "Requirements lifecycle management",
    "prof.3": "Project documentation",
    "prof.4": "UML modeling",
    "prof.5": "ER diagrams & normalization",
    "prof.6": "API documentation & data mapping",
    "prof.7": "Software testing / QA",
    "prof.8": "Microservices & message brokers",
    "prof.9": "SEO optimization",
    "soft.title": "Soft skills",
    "soft.1": "Business ↔ engineering communication, structuring fuzzy requirements",
    "soft.2": "Root Cause Analysis, Data QA, attention to data quality",
    "soft.3": "Fast ramp‑up in new domains",
    "soft.4": "Effective stakeholder meetings and presentations",
    "soft.5": "Task management and coordination",
    "skills.title": "Tools & stack",
    "skills.text": "Technologies and tools I use regularly.",
    "exp.title": "Experience",
    "exp.text": "Roles combining IT operations, security, and engineering.",
    "exp.role3": "AI Specialist",
    "exp.3.1": "Development, tuning, and integration of ML and LLM models into business systems",
    "exp.3.2": "Systems analysis: requirements, EDA, specs, and AI module integration design",
    "exp.3.3": "Software development, data pipelines, optimization, and technical documentation",
    "exp.role1": "System Administrator",
    "exp.1.1": "Infrastructure administration and support",
    "exp.1.2": "Network devices, firewalls, IP addressing configuration",
    "exp.1.3": "Support for digital processes (Zoom/Google Meet)",
    "exp.role2": "Information Security Engineer",
    "exp.2.1": "Support of security processes and technical controls",
    "exp.2.2": "Reporting optimization for export operations",
    "edu.title": "Education",
    "edu.text": "BSUIR education and a college diploma with honors.",
    "projects.title": "Projects",
    "projects.text": "Things I built and shipped into real processes.",
    "ach.title": "Achievements",
    "ach.text": "Competitions, olympiads, and public activities.",
    "certs.title": "Courses",
    "certs.text": "Learning tracks and certifications.",
    "coop.title": "Cooperation",
    "coop.text":
      "I can join for a targeted task or deliver end‑to‑end — from ideas and content to implementation and support.",
    "coop.servicesTitle": "What I can do",
    "coop.s1": "AI photo creation & editing",
    "coop.s2": "Video creation from a photo",
    "coop.s3": "Ideas & content (structure, copy, presentation)",
    "coop.s4": "SEO optimization",
    "coop.s5": "Development & automation",
    "coop.formatTitle": "How we work",
    "coop.f1": "Quick audit → improvement plan → delivery",
    "coop.f2": "Clear expectations on timelines and outcomes",
    "coop.f3": "Easy communication: Telegram / email",
    "books.title": "Books: recommendations & tips",
    "books.text": "A short list that helps with engineering, thinking, and requirements work.",
    "books.devTitle": "Engineering",
    "books.d1": '"Clean Code" — Robert C. Martin',
    "books.d2": '"The Pragmatic Programmer" — Andrew Hunt, David Thomas',
    "books.d3": '"Designing Data‑Intensive Applications" — Martin Kleppmann',
    "books.baTitle": "Business analysis & communication",
    "books.b1": "BABOK® Guide — structure and BA practices",
    "books.b2": '"The Mom Test" — user interviews done right',
    "books.b3": "Tip: define acceptance criteria and sample data (data mapping) before coding",
    "contacts.title": "Contacts",
    "contacts.text": "If you have a role or a project — message me, I reply quickly.",
    "contacts.reach": "Reach me",
    "contacts.phone": "Phone",
    "footer.name": "Nikita Gritsov",
    "footer.role": "Software Engineer",
    "footer.top": "Top",
  },
};

function applyI18n(lang) {
  const dict = DICT[lang] || DICT.ru;
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  const titleEl = document.querySelector("title[data-i18n]");
  if (titleEl) document.title = dict[titleEl.dataset.i18n] || document.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = dict[key];
    if (typeof val !== "string") return;

    const attr = el.getAttribute("data-i18n-attr");
    if (attr) el.setAttribute(attr, val);
    else el.textContent = val;
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = lang === "ru" ? "RU" : "EN";
}

function getPreferredLang() {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === "ru" || saved === "en") return saved;
  const browser = (navigator.language || "").toLowerCase();
  return browser.startsWith("ru") || browser.startsWith("be") ? "ru" : "en";
}

function initLangToggle() {
  const btn = document.getElementById("langToggle");
  if (!btn) return;
  const initial = getPreferredLang();
  applyI18n(initial);

  btn.addEventListener("click", () => {
    const current = document.documentElement.dataset.lang || "ru";
    const next = current === "ru" ? "en" : "ru";
    localStorage.setItem(LANG_KEY, next);
    applyI18n(next);
  });
}

function setTheme(theme) {
  const root = document.documentElement;
  if (theme === "light" || theme === "dark") {
    root.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  } else {
    delete root.dataset.theme;
    localStorage.removeItem(THEME_KEY);
  }
}

function getPreferredTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return "light";
}

function initThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  const applyLabel = () => {
    const current = document.documentElement.dataset.theme || getPreferredTheme();
    btn.textContent = current === "light" ? "Светлая" : "Тёмная";
    btn.setAttribute("aria-label", "Переключить тему (" + btn.textContent + ")");
  };

  setTheme(getPreferredTheme());
  applyLabel();

  btn.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || getPreferredTheme();
    setTheme(current === "light" ? "dark" : "light");
    applyLabel();
  });
}

function initYear() {
  const el = document.getElementById("year");
  if (!el) return;
  el.textContent = String(new Date().getFullYear());
}

function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.length < 2) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", href);
  });
}

function initGifSlots() {
  document.querySelectorAll(".gifSlot__img").forEach((img) => {
    const markLoaded = () => {
      if (img.naturalWidth > 0) img.classList.add("is-loaded");
    };
    const markMissing = () => img.classList.remove("is-loaded");

    if (img.complete) markLoaded();
    else markMissing();

    img.addEventListener("load", markLoaded);
    img.addEventListener("error", markMissing);
  });
}

function initClock() {
  const nodes = document.querySelectorAll("[data-clock]");
  if (!nodes.length) return;

  const render = () => {
    let time = "";
    try {
      time = new Intl.DateTimeFormat("ru-RU", {
        timeZone: "Europe/Minsk",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch (e) {
      time = "";
    }
    nodes.forEach((node) => {
      node.textContent = time ? "Минск " + time : "Минск";
    });
  };

  render();
  setInterval(render, 30000);
}

function initMarquee() {
  document.querySelectorAll(".marquee__track").forEach((track) => {
    if (track.dataset.cloned === "true") return;

    Array.from(track.children).forEach((node) => {
      track.appendChild(node.cloneNode(true));
    });
    track.dataset.cloned = "true";
  });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function initSceneBackground() {
  const layers = Array.from(document.querySelectorAll(".scene-bg__layer"));
  if (layers.length < 3) return;

  const gate1 = document.querySelector('[data-bg-gate="1"]');
  const gate2 = document.querySelector('[data-bg-gate="2"]');
  if (!gate1 || !gate2) return;

  let ticking = false;

  const passProgress = (el) => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    // Секция-гейт как "линия": пока блок проходит экран, фон кроссфейдится
    const start = vh * 0.88;
    const end = vh * 0.16;
    return smoothstep(0, 1, (start - rect.top) / Math.max(1, start - end));
  };

  const update = () => {
    const stage = passProgress(gate1) + passProgress(gate2); // 0 .. 2

    layers.forEach((layer, index) => {
      const opacity = clamp(1 - Math.abs(stage - index), 0, 1);
      layer.style.opacity = String(opacity);
      layer.classList.toggle("is-active", opacity > 0.55);
    });
    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}

initThemeToggle();
initLangToggle();
initGifSlots();
initSceneBackground();
initMarquee();
initClock();
initYear();
initSmoothScroll();
