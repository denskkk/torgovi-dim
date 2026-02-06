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
      back: "← Назад до новин",
      "n1.title": "📢 Офіційно зареєстровано!",
      "n1.body":
        "<p>2 серпня 2025 року було зареєстровано Торговий дім “МИ” — один із ключових напрямів діяльності громадської організації «Громадське об’єднання УКРАЇНА — ЦЕ МИ».</p><p>Це платформа економічної взаємодії та підтримки підприємців — від малого бізнесу до великих виробництв.</p>",
      "n2.title": "Презентація проєкту Торговий дім «МИ» — нові можливості для українського бізнесу",
      "n2.date": "Сьогодні",
      "n2.body":
        "<p>🔹 Презентація проєкту Торговий дім «МИ» — нові можливості для українського бізнесу</p><p>Сьогодні відбулася презентація нового масштабного проєкту — Торговий дім «МИ», що має стати потужною платформою для розвитку малого та середнього бізнесу по всій території України.</p><p>🔸 Під час заходу ми та наші партнери ТД «Take Profit» та ТД «MENA» створили консорціум та представили ключові можливості, які відкриває проєкт для підприємців, зокрема переробників, виробників, торгових партнерів та учасників із різних галузей.</p><p>Презентація включала:</p><ul><li>Інструменти для реалізації продукції як в Україні, так і за її межами</li><li>Механізми для масштабування бізнесу та виходу на експортні ринки</li><li>Формування єдиної партнерської мережі, яка об’єднує проєкти, ресурси та досвід</li></ul><p>Цей проєкт — це не лише про торгівлю. Це про створення стійкої бізнес-екосистеми, де українські підприємці зможуть зростати, об’єднуватися, інвестувати та виходити на нові рівні.</p>",

      "n3.title": "Засідання Ради жінок-підприємиць",
      "n3.date": "25.06",
      "n3.body":
        "<p>📍25.06 відбулася важлива подія – засідання Ради жінок-підприємиць при Голові Київської обласної державної адміністрації.</p><p>Від ГО «Громадське об’єднання УКРАЇНА-ЦЕ МИ» у заході взяли участь представники Юлія Савчук та Світлана Балицька.</p><p>Ми мали честь представити новий напрям діяльності нашої організації:</p><p>🔹 проєкт Торговий дім «МИ», який об’єднує українських виробників, представників малого та середнього бізнесу з різних регіонів України.</p><p>Цей проєкт не лише сприяє популяризації національного продукту, а й створює платформу для економічного зростання. У перспективі — вихід на зовнішні ринки, що відкриє нові горизонти для українського бізнесу.</p><p>Під час зустрічі ми познайомилися з багатьма активними та натхненними жінками-підприємицями. Обговорювали можливості подальшої співпраці, нові ідеї для спільних ініціатив та проєктів.</p><p>Попереду – багато важливого. Разом ми – сила! 💙💛</p>",

      "n4.title":
        "Взяли участь у другому засіданні Ради жінок-підприємиць у Київській обласній державній адміністрації",
      "n4.date": "—",
      "n4.body":
        "<p>📍 Взяли участь у другому засіданні Ради жінок-підприємиць, що проходило у Київській обласній державній адміністрації.</p><p>Від ГО «Громадське об’єднання УКРАЇНА — ЦЕ МИ» були присутні Юлія Савчук та Світлана Балицька.</p><p>Під час заходу мали нагоду представити діяльність нашої організації та поділитися досвідом реалізації важливих ініціатив, зокрема:</p><p>🔹 Проєкт Торговий дім «МИ» — ініціатива, що об’єднує українських виробників, представників малого та середнього бізнесу з усіх куточків України. Цей проєкт створений як платформа для економічного розвитку, обміну досвідом і взаємопідтримки підприємців.</p><p>🤝 Дякуємо за можливість бути частиною діалогу та об’єднувати зусилля задля розвитку українського бізнесу.</p>",

      "n5.title": "Розвиток у дії! 🚀",
      "n5.date": "—",
      "n5.body":
        "<p>Провели зустріч по Торговому дому «МИ», де обговорили контакти та запити до наших партнерів з різних країн. Особливо активно зараз розвиваємо співпрацю з Азербайджаном, Південною Кореєю, країнами Африки та Оманом.</p><p>Презентували головам регіонів та активним учасникам нові можливості для розвитку компаній, фермерів та власників бізнесу у кожному регіоні — для розширення продажів по всій Україні та виходу на міжнародні ринки. 🌍🤝</p>",

      "n6.title": "Засідання Українсько-Азербайджанської ділової ради",
      "n6.date": "2026",
      "n6.body":
        "<p>Представники Торгового дому «МИ» взяли участь у засіданні Українсько-Азербайджанської ділової ради, де обговорили ключові питання розвитку торговельно-економічних відносин між нашими країнами.</p><p>Під час зустрічі було напрацьовано та погоджено спільний план дій на 2026 рік — з акцентом на розширення співпраці, посилення економічних зв’язків та створення нових можливостей для бізнесу.</p><p>Ми й надалі працюватимемо задля зміцнення партнерства та відкриття нових перспектив для українських і азербайджанських компаній. 🤝🇺🇦🇦🇿</p>",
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
      back: "← Back to news",
      "n1.title": "📢 Officially registered!",
      "n1.body":
        "<p>On August 2, 2025, Trade House “WE” was officially registered — one of the key areas of activity of the civic organization “Public Association UKRAINE — IT’S US”.</p><p>It is a platform for economic cooperation and support for entrepreneurs — from small businesses to large manufacturers.</p>",
      "n2.title": "Trade House “WE” project presentation — new opportunities for Ukrainian business",
      "n2.date": "Today",
      "n2.body":
        "<p>🔹 Trade House “WE” project presentation — new opportunities for Ukrainian business</p><p>Today, a presentation of a new large-scale project took place — Trade House “WE”, designed to become a powerful platform for developing small and medium-sized businesses across Ukraine.</p><p>🔸 During the event, we and our partners TD “Take Profit” and TD “MENA” formed a consortium and presented key opportunities the project opens for entrepreneurs, including processors, manufacturers, trading partners, and participants from various industries.</p><p>The presentation included:</p><ul><li>Tools to sell products in Ukraine and abroad</li><li>Mechanisms to scale businesses and enter export markets</li><li>Building a unified partner network that brings together projects, resources, and expertise</li></ul><p>This project is not only about trade. It is about creating a resilient business ecosystem where Ukrainian entrepreneurs can grow, cooperate, invest, and reach new levels.</p>",

      "n3.title": "Meeting of the Council of Women Entrepreneurs",
      "n3.date": "25.06",
      "n3.body":
        "<p>📍On 25.06, an important event took place — a meeting of the Council of Women Entrepreneurs under the Head of the Kyiv Regional State Administration.</p><p>Representatives Yuliia Savchuk and Svitlana Balytska attended on behalf of the NGO “Public Association UKRAINE — IT’S US”.</p><p>We had the honor to present a new direction of our organization’s work:</p><p>🔹 the Trade House “WE” project, which unites Ukrainian manufacturers and small & medium-sized businesses from different regions of Ukraine.</p><p>This project not only promotes national products, but also creates a platform for economic growth. In the future — entering foreign markets, opening new horizons for Ukrainian business.</p><p>During the meeting, we met many active and inspiring women entrepreneurs. We discussed opportunities for further cooperation, new ideas for joint initiatives and projects.</p><p>There is a lot ahead. Together we are strong! 💙💛</p>",

      "n4.title":
        "We took part in the second meeting of the Council of Women Entrepreneurs at the Kyiv Regional State Administration",
      "n4.date": "—",
      "n4.body":
        "<p>📍 We took part in the second meeting of the Council of Women Entrepreneurs held at the Kyiv Regional State Administration.</p><p>Yuliia Savchuk and Svitlana Balytska represented the NGO “Public Association UKRAINE — IT’S US”.</p><p>During the event, we had the opportunity to present our organization’s work and share experience in implementing important initiatives, in particular:</p><p>🔹 The Trade House “WE” project — an initiative that unites Ukrainian manufacturers and small & medium-sized businesses from all regions of Ukraine. The project is designed as a platform for economic development, experience exchange, and mutual support for entrepreneurs.</p><p>🤝 Thank you for the opportunity to be part of the dialogue and to unite efforts for the development of Ukrainian business.</p>",

      "n5.title": "Growth in action! 🚀",
      "n5.date": "—",
      "n5.body":
        "<p>We held a meeting about the Trade House “WE” project, discussing contacts and requests from our partners in different countries. We are especially actively developing cooperation with Azerbaijan, South Korea, African countries, and Oman.</p><p>We presented regional leaders and active participants with new opportunities for developing companies, farmers, and business owners in each region — expanding sales across Ukraine and entering international markets. 🌍🤝</p>",

      "n6.title": "Meeting of the Ukrainian–Azerbaijani Business Council",
      "n6.date": "2026",
      "n6.body":
        "<p>Representatives of the Trade House “WE” took part in a meeting of the Ukrainian–Azerbaijani Business Council, where key issues of developing trade and economic relations between our countries were discussed.</p><p>During the meeting, a joint action plan for 2026 was developed and agreed — with a focus on expanding cooperation, strengthening economic ties, and creating new business opportunities.</p><p>We will continue working to strengthen partnerships and open new prospects for Ukrainian and Azerbaijani companies. 🤝🇺🇦🇦🇿</p>",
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

  initBurgerNav();
  initYear();
  initLanguage();
})();
