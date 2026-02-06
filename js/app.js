(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const dictionaries = {
    uk: {
      skip: "Перейти до вмісту",
      "nav.about": "Про нас",
      "nav.events": "Події",
      "nav.contacts": "Контакти",
      "nav.apply": "Заявка на участь",

      "hero.title": "Торговий дім “МИ”",
      "hero.cta": "Заявка на участь",
      "hero.more": "Останні новини",
      "hero.videoTitle": "Відео звернення",
      "hero.videoHint": "Фон відтворюється без звуку. Натисніть Play тут, щоб увімкнути зі звуком.",
      "news.title": "Останні новини",
      "news.badge": "Новина",
      "news.read": "Читати →",
      "news.open": "Відкрити →",
      "news.n1.title": "Офіційно зареєстровано Торговий дім “МИ”",
      "news.n1.excerpt": "Запуск платформи економічної взаємодії та підтримки підприємців.",
      "news.n2.title": "Презентація проєкту Торговий дім «МИ» — нові можливості для українського бізнесу",
      "news.n2.excerpt": "Презентували проєкт та ключові можливості для підприємців.",
      "news.n3.title": "Друге засідання Ради жінок-підприємиць у Київській ОДА",
      "news.n3.excerpt": "Представили діяльність організації та проєкт Торговий дім «МИ».",
      "news.n4.title": "Засідання Ради жінок-підприємиць при Голові КОДА",
      "news.n4.excerpt": "Представили проєкт Торговий дім «МИ» та обговорили співпрацю.",
      "news.n5.title": "Розвиток у дії! 🚀",
      "news.n5.excerpt": "Обговорили запити партнерів і міжнародну співпрацю.",
      "news.n6.title": "Засідання Українсько-Азербайджанської ділової ради",
      "news.n6.excerpt": "Погодили спільний план дій на 2026 рік.",
      "footer.contacts": "Контакти",
      "footer.presentation": "Презентація (PDF)",
      "footer.telegramRequests": "Telegram «Запити ТД»",
      "footer.telegramInfo": "Telegram Інфоканал",
      "footer.instagram": "Instagram",
      "footer.facebook": "Facebook",
    },
    en: {
      skip: "Skip to content",
      "nav.about": "About",
      "nav.events": "Events",
      "nav.contacts": "Contacts",
      "nav.apply": "Participation request",

      "hero.title": "Trade House “WE”",
      "hero.body":
        "<p>On August 2, 2025, Trade House “WE” was officially registered — one of the key areas of activity of the civic organization “Public Association UKRAINE — IT’S US”.</p><p>It is a platform for economic cooperation and support for entrepreneurs — from small businesses to large manufacturers.</p><ul><li>Trade House “WE” unites the agrarian sector, production capacities, and investment opportunities.</li><li>It supports building efficient sales markets, internal cooperation, and access of Ukrainian goods and services to international markets.</li><li>It operates on the principles of trust, transparency, and mutually beneficial partnership.</li></ul><p>We are shaping an environment where Ukrainian business can not only survive — but grow. Together we build a strong economy.</p>",
      "hero.cta": "Participation request",
      "hero.more": "Latest news",
      "hero.videoTitle": "Video message",
      "hero.videoHint": "The background plays without sound. Press Play here to listen with audio.",
      "news.title": "Latest news",
      "news.badge": "News",
      "news.read": "Read →",
      "news.open": "Open →",
      "news.n1.title": "Trade House “WE” has been officially registered",
      "news.n1.excerpt": "Launching a platform for economic cooperation and support for entrepreneurs.",
      "news.n2.title": "Trade House “WE” project presentation — new opportunities for Ukrainian business",
      "news.n2.excerpt": "We presented the project and key opportunities for entrepreneurs.",
      "news.n3.title": "Second meeting of the Council of Women Entrepreneurs (Kyiv Regional State Administration)",
      "news.n3.excerpt": "We presented our organization’s work and the Trade House “WE” project.",
      "news.n4.title": "Meeting of the Council of Women Entrepreneurs (Kyiv Regional State Administration)",
      "news.n4.excerpt": "We presented the Trade House “WE” project and discussed cooperation.",
      "news.n5.title": "Growth in action! 🚀",
      "news.n5.excerpt": "We discussed partner requests and international cooperation.",
      "news.n6.title": "Meeting of the Ukrainian–Azerbaijani Business Council",
      "news.n6.excerpt": "A joint action plan for 2026 was agreed.",
      "footer.contacts": "Contacts",
      "footer.presentation": "Presentation (PDF)",
      "footer.telegramRequests": "Telegram: TD requests",
      "footer.telegramInfo": "Telegram: Info channel",
      "footer.instagram": "Instagram",
      "footer.facebook": "Facebook",
    },
  };

  const cacheDefaultI18n = () => {
    $$('[data-i18n]').forEach((el) => {
      if (el.dataset.i18nDefault == null) {
        el.dataset.i18nDefault = el.innerHTML;
      }
    });
  };

  const setLanguage = (lang) => {
    const safeLang = lang === "en" ? "en" : "uk";
    document.documentElement.setAttribute("lang", safeLang);
    document.documentElement.dataset.lang = safeLang;

    $$('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === safeLang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    const dict = dictionaries[safeLang];
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const value = dict[key];
      if (typeof value !== 'string') {
        const fallback = el.dataset.i18nDefault;
        if (typeof fallback === 'string' && safeLang === 'uk') el.innerHTML = fallback;
        return;
      }

      if (value.includes('<')) el.innerHTML = value;
      else el.textContent = value;
    });

    try {
      localStorage.setItem('siteLang', safeLang);
    } catch {
      // ignore
    }
  };

  const initBurgerNav = () => {
    const burger = $('.burger');
    const nav = $('#site-nav');
    if (!burger || !nav) return;

    if (nav.dataset.open !== 'true') nav.dataset.open = 'false';

    const close = () => {
      nav.dataset.open = 'false';
      burger.setAttribute('aria-expanded', 'false');
    };

    const toggle = () => {
      const isOpen = nav.dataset.open === 'true';
      nav.dataset.open = isOpen ? 'false' : 'true';
      burger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    };

    burger.addEventListener('click', toggle);
    nav.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  };

  const initCarousel = () => {
    const track = $('[data-carousel-track]');
    if (!track) return;

    const prev = $('[data-carousel-prev]');
    const next = $('[data-carousel-next]');
    const scrollByCard = (dir) => {
      const firstCard = track.querySelector('.card');
      const amount = (firstCard?.getBoundingClientRect().width || 320) + 14;
      track.scrollBy({ left: dir * amount, behavior: 'smooth' });
    };
    prev?.addEventListener('click', () => scrollByCard(-1));
    next?.addEventListener('click', () => scrollByCard(1));
  };

  const initYear = () => {
    const el = $('#year');
    if (el) el.textContent = String(new Date().getFullYear());
  };

  const initLanguage = () => {
    cacheDefaultI18n();
    const stored = (() => {
      try {
        return localStorage.getItem('siteLang');
      } catch {
        return null;
      }
    })();
    const fromQuery = new URLSearchParams(location.search).get('lang');
    const initial = fromQuery || stored || 'uk';
    setLanguage(initial);

    $$('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-btn') || 'uk'));
    });
  };

  const initApplyForm = () => {
    const form = document.querySelector('[data-apply-form]');
    if (!form) return;

    const status = document.querySelector('[data-form-status]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (status) {
        status.textContent =
          document.documentElement.dataset.lang === 'en'
            ? 'Thank you! We have received your request.'
            : 'Дякуємо! Ми отримали вашу заявку.';
      }
      form.reset();
    });
  };

  initBurgerNav();
  initCarousel();
  initYear();
  initLanguage();
  initApplyForm();
})();
