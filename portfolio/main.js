(function () {
  'use strict';

  const projectsData = [
    {
      id: 1,
      category: 'landing',
      title: { ru: '☕ Сайт кофейни', en: '☕ Coffee Shop Website' },
      short: {
        ru: 'Лендинг с меню, фотогалереей и формой бронирования столика.',
        en: 'Landing page with menu, photo gallery, and table booking form.'
      },
      details: {
        ru: 'Одностраничный адаптивный сайт кофейни. Реализована семантическая вёрстка, интерактивная карта проезда, галерея напитков и форма онлайн-бронирования с валидацией.',
        en: 'Single-page responsive coffee shop website featuring semantic layout, interactive map, drink gallery, and validated online table booking form.'
      },
      tech: 'HTML5, CSS3 (Flexbox/Grid), JavaScript'
    },
    {
      id: 2,
      category: 'multipage',
      title: { ru: '✈ Блог о путешествиях', en: '✈ Travel Blog' },
      short: {
        ru: 'Многостраничный сайт с картой поездок и галереей фотографий.',
        en: 'Multi-page website with trip map and photo gallery.'
      },
      details: {
        ru: 'Многостраничный блог с удобной навигацией по странам, карточками маршрутов, оптимизированной загрузкой фотографий и адаптацией под мобильные экраны.',
        en: 'Multi-page blog with country navigation, route cards, optimized photo loading, and full mobile responsiveness.'
      },
      tech: 'HTML5, CSS3, Responsive Design'
    },
    {
      id: 3,
      category: 'app',
      title: { ru: '📚 Список книг', en: '📚 Book List App' },
      short: {
        ru: 'Интерактивный список прочитанного с поиском и фильтрами.',
        en: 'Interactive reading list with search and filters.'
      },
      details: {
        ru: 'Веб-приложение для учёта прочитанных книг. Поддерживает добавление заметок, фильтрацию по жанрам, поиск по автору и сохранение списка в localStorage.',
        en: 'Web application to track read books. Supports notes, genre filtering, author search, and localStorage persistence.'
      },
      tech: 'HTML5, CSS3, Vanilla JS, LocalStorage'
    }
  ];

  const i18n = {
    ru: {
      skip_link: 'Перейти к основному содержанию',
      a11y_vision: 'Режим для слабовидящих',
      a11y_sr_off: 'Скринридер: выкл',
      a11y_read: 'Прочитать страницу',
      a11y_hearing: 'Режим для слабослышащих: выкл',
      nav_about: 'Обо мне',
      nav_skills: 'Навыки',
      nav_gallery: 'Галерея',
      nav_projects: 'Проекты',
      nav_contact: 'Контакты',
      hero_name: 'Тимур',
      hero_role: 'Начинающий веб-разработчик',
      about_title: 'Обо мне',
      about_text: 'Привет! Я изучаю веб-разработку и создаю сайты на HTML и CSS. Это мой первый проект, сделанный с нуля. Стремлюсь писать чистый код и делать удобные, адаптивные интерфейсы.',
      transcript_title: '📝 Текстовая расшифровка приветствия (для слабослышащих)',
      transcript_body: '[Звуковой фон: спокойная музыка] «Здравствуйте! Меня зовут Тимур. На этом сайте вы можете посмотреть мои учебные веб-проекты, проверить их работу с помощью фильтров и связаться со мной через форму обратной связи».',
      skills_title: 'Навыки',
      skill_1: 'HTML5 — семантическая вёрстка',
      skill_2: 'CSS3 — flexbox, grid, адаптивность',
      skill_3: 'Основы JavaScript',
      skill_4: 'Git и публикация сайтов',
      slider_title: 'Превью работ',
      slide1_title: '☕ Сайт кофейни',
      slide1_desc: 'Адаптивный лендинг с интерактивным меню и бронированием',
      slide2_title: '✈ Блог о путешествиях',
      slide2_desc: 'Многостраничный сайт с маршрутами и фотогалереей',
      slide3_title: '📚 Список книг',
      slide3_desc: 'Веб-приложение с живым поиском и сохранением прогресса',
      projects_title: 'Мои проекты',
      filter_all: 'Все',
      filter_landing: 'Лендинги',
      filter_multipage: 'Многостраничные',
      filter_app: 'JS-приложения',
      search_placeholder: 'Поиск по проектам...',
      card_more: 'Смотреть проект →',
      contact_title: 'Связаться со мной',
      contact_note: '💬 Предпочтительный способ связи: текстовые сообщения и e-mail (без звонков).',
      form_name: 'Имя',
      form_email: 'E-mail',
      form_message: 'Сообщение (сохраняется автоматически)',
      form_submit: 'Отправить',
      footer_text: '© 2026 Тимур. Учебный проект на HTML + CSS + JS.'
    },
    en: {
      skip_link: 'Skip to main content',
      a11y_vision: 'Low vision mode',
      a11y_sr_off: 'Screen reader: off',
      a11y_read: 'Read page',
      a11y_hearing: 'Hard of hearing mode: off',
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_gallery: 'Gallery',
      nav_projects: 'Projects',
      nav_contact: 'Contact',
      hero_name: 'Timur',
      hero_role: 'Junior Web Developer',
      about_title: 'About Me',
      about_text: 'Hi! I am learning web development and building websites with HTML and CSS. This is my first project built from scratch. I strive to write clean code and create user-friendly, responsive interfaces.',
      transcript_title: '📝 Text transcript of greeting (for hard of hearing)',
      transcript_body: '[Background audio: calm music] "Hello! My name is Timur. On this site you can explore my web projects, filter them, and contact me via text form."',
      skills_title: 'Skills',
      skill_1: 'HTML5 — semantic markup',
      skill_2: 'CSS3 — flexbox, grid, responsiveness',
      skill_3: 'JavaScript basics',
      skill_4: 'Git and website deployment',
      slider_title: 'Work Preview',
      slide1_title: '☕ Coffee Shop Website',
      slide1_desc: 'Responsive landing page with interactive menu and booking',
      slide2_title: '✈ Travel Blog',
      slide2_desc: 'Multi-page site with travel routes and photo gallery',
      slide3_title: '📚 Book List App',
      slide3_desc: 'Web app with live search and progress saving',
      projects_title: 'My Projects',
      filter_all: 'All',
      filter_landing: 'Landing Pages',
      filter_multipage: 'Multi-page',
      filter_app: 'JS Apps',
      search_placeholder: 'Search projects...',
      card_more: 'View project →',
      contact_title: 'Contact Me',
      contact_note: '💬 Preferred contact method: text messages and e-mail (no phone calls).',
      form_name: 'Name',
      form_email: 'E-mail',
      form_message: 'Message (saved automatically)',
      form_submit: 'Send',
      footer_text: '© 2026 Timur. Educational project on HTML + CSS + JS.'
    }
  };

  let currentLang = 'ru';
  try { currentLang = localStorage.getItem('portfolio-lang') || 'ru'; } catch (e) {}
  let currentFilter = 'all';

  /* Кнопка «Наверх» */
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      scrollTopBtn.classList.toggle('show', window.scrollY > 250);
    });
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.a11yNotify) window.a11yNotify('Вы перешли в начало страницы');
    });
  }

  /* Слайдер */
  const slidesEl = document.getElementById('slides');
  const slideItems = document.querySelectorAll('.slide');
  const dotsEl = document.getElementById('slider-dots');
  let currentSlide = 0;

  if (slidesEl && slideItems.length > 0 && dotsEl) {
    slideItems.forEach(function (_, index) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (index === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Слайд ' + (index + 1));
      dot.addEventListener('click', function () { goToSlide(index); });
      dotsEl.appendChild(dot);
    });

    function goToSlide(index) {
      if (index < 0) index = slideItems.length - 1;
      if (index >= slideItems.length) index = 0;
      currentSlide = index;
      slidesEl.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
      dotsEl.querySelectorAll('.dot').forEach(function (d, i) {
        d.classList.toggle('active', i === currentSlide);
      });
      if (window.a11yNotify) {
        window.a11yNotify('Открыт слайд ' + (currentSlide + 1) + ' из ' + slideItems.length);
      }
    }

    document.getElementById('prev-slide').addEventListener('click', function () { goToSlide(currentSlide - 1); });
    document.getElementById('next-slide').addEventListener('click', function () { goToSlide(currentSlide + 1); });
  }

  /* Фильтры, поиск и анимация карточек */
  const projectsGrid = document.getElementById('projects-grid');
  const searchInput = document.getElementById('project-search');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });

  function renderProjects() {
    if (!projectsGrid) return;
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    projectsGrid.innerHTML = '';

    const filtered = projectsData.filter(function (project) {
      const matchCat = currentFilter === 'all' || project.category === currentFilter;
      const matchSearch =
        project.title[currentLang].toLowerCase().includes(query) ||
        project.short[currentLang].toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    filtered.forEach(function (project) {
      const article = document.createElement('article');
      article.className = 'project-card';
      article.innerHTML =
        '<span class="card-tag">' + i18n[currentLang]['filter_' + project.category] + '</span>' +
        '<h3>' + project.title[currentLang] + '</h3>' +
        '<p>' + project.short[currentLang] + '</p>' +
        '<button type="button" class="card-more-btn">' + i18n[currentLang].card_more + '</button>';

      article.addEventListener('click', function () { openModal(project); });
      projectsGrid.appendChild(article);
      observer.observe(article);
    });
  }

  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderProjects();
      if (window.a11yNotify) window.a11yNotify('Применён фильтр: ' + btn.textContent);
    });
  });

  if (searchInput) searchInput.addEventListener('input', renderProjects);

  /* Модальное окно */
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');

  function openModal(project) {
    if (!modalOverlay) return;
    document.getElementById('modal-category').textContent = i18n[currentLang]['filter_' + project.category];
    document.getElementById('modal-title').textContent = project.title[currentLang];
    document.getElementById('modal-desc').textContent = project.details[currentLang];
    document.getElementById('modal-tech').textContent = 'Стек: ' + project.tech;
    modalOverlay.classList.add('open');
    if (window.a11yNotify) window.a11yNotify('Открыто окно проекта: ' + project.title[currentLang]);
  }

  function closeModal() {
    if (modalOverlay && modalOverlay.classList.contains('open')) {
      modalOverlay.classList.remove('open');
      if (window.a11yNotify) window.a11yNotify('Окно проекта закрыто');
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* Переключение языка */
  const langToggle = document.getElementById('lang-toggle');

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    try { localStorage.setItem('portfolio-lang', lang); } catch (e) {}
    if (langToggle) langToggle.textContent = lang === 'ru' ? 'EN' : 'RU';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.dataset.i18n;
      if (i18n[lang][key]) el.textContent = i18n[lang][key];
    });

    if (searchInput) searchInput.placeholder = i18n[lang].search_placeholder;
    renderProjects();
    if (window.a11yNotify) window.a11yNotify('Язык интерфейса: ' + lang.toUpperCase());
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      setLanguage(currentLang === 'ru' ? 'en' : 'ru');
    });
  }

  /* Автосохранение формы в localStorage */
  const contactForm = document.getElementById('contact-form');
  const draftFields = ['name', 'email', 'message'];

  draftFields.forEach(function (id) {
    const input = document.getElementById(id);
    if (!input) return;
    try {
      const saved = localStorage.getItem('portfolio-draft-' + id);
      if (saved) input.value = saved;
    } catch (e) {}

    input.addEventListener('input', function () {
      try { localStorage.setItem('portfolio-draft-' + id, input.value); } catch (e) {}
    });
  });

  if (contactForm) {
    contactForm.addEventListener('submit', function () {
      draftFields.forEach(function (id) {
        try { localStorage.removeItem('portfolio-draft-' + id); } catch (e) {}
      });
      if (window.a11yNotify) window.a11yNotify('Форма отправлена!');
    });
  }

  setLanguage(currentLang);
})();
