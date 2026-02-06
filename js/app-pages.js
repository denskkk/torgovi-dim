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
      "footer.contacts": "Контакти",
      "footer.presentation": "Презентація (PDF)",
      "footer.telegramRequests": "Telegram «Запити ТД»",
      "footer.telegramInfo": "Telegram Інфоканал",
      "footer.instagram": "Instagram",
      "footer.facebook": "Facebook",

      "news.badge": "Новина",
      "news.read": "Читати →",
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
      "about.title": "Про нас",
      "about.body":
        "<p>Торговий дім “МИ” — платформа економічної взаємодії та підтримки підприємців у межах діяльності громадської організації «Громадське об’єднання УКРАЇНА — ЦЕ МИ».</p><p>Ми об’єднуємо агросектор, виробничі потужності та інвестиційні можливості, сприяємо розвитку внутрішньої кооперації та виходу українських товарів і послуг на міжнародні ринки.</p>",
      "events.title": "Події",
      "events.body": "Тут буде розділ із подіями, зустрічами та анонсами. (Можна додати конкретні дати та локації.)",
      "events.newsTitle": "Новини",
      "events.newsLead": "Загальний огляд усіх публікацій Торгового дому «МИ».",
      "contacts.title": "Контакти",
      "contacts.body":
        "<p>Додайте тут офіційні контакти (email, телефон, адреса). Поки що — місце для заповнення.</p><p>Email: <a href=\"mailto:info@example.org\">info@example.org</a><br/>Телефон: <a href=\"tel:+380000000000\">+38 (000) 000-00-00</a></p>",
      "apply.title": "Заявка на участь",
      "apply.subtitle": "Заповніть коротку форму — ми зв’яжемося з вами для уточнення деталей співпраці.",
      "apply.name": "Ім’я та прізвище",
      "apply.company": "Компанія / організація",
      "apply.email": "Email",
      "apply.phone": "Телефон",
      "apply.message": "Коротко про запит",
      "apply.submit": "Надіслати",
      "pdf.title": "Презентація",
      "pdf.subtitle": "Вбудований перегляд PDF. Замініть файл: assets/docs/presentation.pdf",
      "pdf.download": "Завантажити PDF",
    },
    en: {
      skip: "Skip to content",
      "nav.about": "About",
      "nav.events": "Events",
      "nav.contacts": "Contacts",
      "nav.apply": "Participation request",
      "footer.contacts": "Contacts",
      "footer.presentation": "Presentation (PDF)",
      "footer.telegramRequests": "Telegram: TD requests",
      "footer.telegramInfo": "Telegram: Info channel",
      "footer.instagram": "Instagram",
      "footer.facebook": "Facebook",

      "news.badge": "News",
      "news.read": "Read →",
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
      "about.title": "About",
      "about.body":
        "<p>Trade House “WE” is a platform for economic cooperation and support for entrepreneurs within the civic organization “Public Association UKRAINE — IT’S US”.</p><p>We unite the agrarian sector, production capacities, and investment opportunities, supporting cooperation and international market access for Ukrainian goods and services.</p>",
      "events.title": "Events",
      "events.body": "This section will include announcements, meetings, and events. (You can add dates and locations.)",
      "events.newsTitle": "News",
      "events.newsLead": "A consolidated overview of all Trade House publications.",
      "contacts.title": "Contacts",
      "contacts.body":
        "<p>Add official contacts here (email, phone, address). Placeholder for now.</p><p>Email: <a href=\"mailto:info@example.org\">info@example.org</a><br/>Phone: <a href=\"tel:+380000000000\">+38 (000) 000-00-00</a></p>",
      "apply.title": "Participation request",
      "apply.subtitle": "Fill out a short form — we will contact you to clarify cooperation details.",
      "apply.name": "Full name",
      "apply.company": "Company / organization",
      "apply.email": "Email",
      "apply.phone": "Phone",
      "apply.message": "Short request",
      "apply.submit": "Send",
      "pdf.title": "Presentation",
      "pdf.subtitle": "Embedded PDF viewer. Replace the file: assets/docs/presentation.pdf",
      "pdf.download": "Download PDF",
    },
  };

  const setLanguage = (lang) => {
    const safeLang = lang === 'en' ? 'en' : 'uk';
    document.documentElement.setAttribute('lang', safeLang);
    document.documentElement.dataset.lang = safeLang;

    $$('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === safeLang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    const dict = dictionaries[safeLang];
    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = dict[key];
      if (typeof value !== 'string') return;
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

  const initYear = () => {
    const el = $('#year');
    if (el) el.textContent = String(new Date().getFullYear());
  };

  const initLanguage = () => {
    const stored = (() => {
      try {
        return localStorage.getItem('siteLang');
      } catch {
        return null;
      }
    })();
    const fromQuery = new URLSearchParams(location.search).get('lang');
    setLanguage(fromQuery || stored || 'uk');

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
  initYear();
  initLanguage();
  initApplyForm();
})();
