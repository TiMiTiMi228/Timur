/* ============================================================
   accessibility.js — скринридер, режим для слабовидящих и слабослышащих
   ============================================================ */
(function () {
  'use strict';

  const body = document.body;
  const viToggle = document.getElementById('vi-toggle');
  const srToggle = document.getElementById('sr-toggle');
  const readPageBtn = document.getElementById('sr-read-page');
  const hhToggle = document.getElementById('hh-toggle');
  const live = document.getElementById('a11y-live');
  const visualCaptions = document.getElementById('visual-captions');
  const visualCaptionsText = document.getElementById('visual-captions-text');

  /* ---------- Визуальные субтитры и экранные уведомления ---------- */
  let flashTimer = null;

  function showVisualCaption(text) {
    if (!visualCaptions || !visualCaptionsText || !text) return;
    if (!body.classList.contains('hard-of-hearing')) return;

    visualCaptions.hidden = false;
    visualCaptionsText.textContent = text;

    // Визуальная вспышка привлекает внимание вместо звукового сигнала
    visualCaptions.classList.add('flash');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(function () {
      visualCaptions.classList.remove('flash');
    }, 550);
  }

  /* ---------- Озвучивание и публикация событий ---------- */
  function announce(text) {
    if (!text) return;
    if (live) {
      live.textContent = '';
      setTimeout(function () { live.textContent = text; }, 100);
    }
    showVisualCaption(text);
  }

  // Делаем функцию доступной для других скриптов (например, main.js)
  window.a11yNotify = announce;

  /* ================= 1. РЕЖИМ ДЛЯ СЛАБОВИДЯЩИХ ================= */
  const VI_KEY = 'low-vision';

  function setLowVision(on) {
    body.classList.toggle('low-vision', on);
    if (viToggle) viToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    try { localStorage.setItem(VI_KEY, on ? '1' : '0'); } catch (e) {}
    const msg = on ? 'Режим для слабовидящих включён' : 'Обычный режим зрения включён';
    announce(msg);
    speak(msg);
  }

  if (viToggle) {
    viToggle.addEventListener('click', function () {
      setLowVision(!body.classList.contains('low-vision'));
    });
  }

  try {
    if (localStorage.getItem(VI_KEY) === '1') {
      body.classList.add('low-vision');
      if (viToggle) viToggle.setAttribute('aria-pressed', 'true');
    }
  } catch (e) {}

  /* ================= 2. РЕЖИМ ДЛЯ СЛАБОСЛЫШАЩИХ ================= */
  const HH_KEY = 'hard-of-hearing';

  function setHardOfHearing(on) {
    body.classList.toggle('hard-of-hearing', on);
    if (hhToggle) {
      hhToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      hhToggle.textContent = on ? 'Режим для слабослышащих: вкл' : 'Режим для слабослышащих: выкл';
    }
    try { localStorage.setItem(HH_KEY, on ? '1' : '0'); } catch (e) {}

    // Автоматически раскрываем текстовые расшифровки медиаконтента
    const transcript = document.getElementById('about-transcript');
    if (transcript) {
      transcript.open = on;
    }

    if (visualCaptions) {
      visualCaptions.hidden = !on;
    }

    const msg = on
      ? 'Режим для слабослышащих включён: все звуковые события дублируются текстом и визуальной вспышкой.'
      : 'Режим для слабослышащих выключен';
    announce(msg);
    speak(msg);
  }

  if (hhToggle) {
    hhToggle.addEventListener('click', function () {
      setHardOfHearing(!body.classList.contains('hard-of-hearing'));
    });
  }

  try {
    if (localStorage.getItem(HH_KEY) === '1') {
      setHardOfHearing(true);
    }
  } catch (e) {}

  /* ================= 3. СКРИНРИДЕР (озвучивание текста) ================= */
  const SR_KEY = 'screen-reader';
  let srOn = false;

  const speechSupported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

  function speak(text, onEnd) {
    if (!speechSupported || !text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = document.documentElement.lang === 'en' ? 'en-US' : 'ru-RU';
    utterance.rate = 1;
    utterance.pitch = 1;
    if (onEnd) utterance.onend = onEnd;
    speechSynthesis.speak(utterance);
  }

  function stopSpeaking() {
    if (speechSupported) speechSynthesis.cancel();
  }

  function setScreenReader(on) {
    srOn = on;
    try { localStorage.setItem(SR_KEY, on ? '1' : '0'); } catch (e) {}
    if (srToggle) {
      srToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      srToggle.textContent = on ? 'Скринридер: вкл' : 'Скринридер: выкл';
    }
    if (!on) stopSpeaking();
    const msg = on
      ? (speechSupported ? 'Скринридер включён. Наведите курсор на текст, чтобы прочитать его вслух.'
                         : 'Скринридер не поддерживается этим браузером.')
      : 'Скринридер выключен';
    announce(msg);
    speak(msg);
  }

  if (srToggle) {
    srToggle.addEventListener('click', function () {
      setScreenReader(!srOn);
    });
  }

  try {
    if (localStorage.getItem(SR_KEY) === '1') setScreenReader(true);
  } catch (e) {}

  let hoverTimer = null;
  let lastSpoken = null;

  function readableText(element) {
    if (!element || element.closest('.a11y-bar') || element.closest('.visually-hidden') || element.closest('.visual-captions')) return '';
    return (element.innerText || element.textContent || '').trim();
  }

  document.addEventListener('mouseover', function (event) {
    if (!srOn) return;
    const target = event.target;
    if (!target) return;

    const block = target.closest('h1, h2, h3, p, li, label, a, button, article, footer, summary');
    if (!block) return;

    const text = readableText(block);
    if (!text || block === lastSpoken) return;

    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(function () {
      lastSpoken = block;
      stopSpeaking();
      speak(text);
      announce(text);
    }, 350);
  });

  document.addEventListener('focusin', function (event) {
    if (!srOn) return;
    const text = readableText(event.target);
    if (text) {
      stopSpeaking();
      speak(text);
      announce(text);
    }
  });

  function collectPageBlocks() {
    const blocks = [];
    const header = document.querySelector('header');
    if (header) blocks.push(header);

    document.querySelectorAll('main section').forEach(function (section) {
      blocks.push(section);
    });

    const footer = document.querySelector('footer');
    if (footer) blocks.push(footer);
    return blocks;
  }

  if (readPageBtn) {
    readPageBtn.addEventListener('click', function () {
      if (!speechSupported) {
        announce('Скринридер не поддерживается этим браузером.');
        return;
      }
      stopSpeaking();
      const blocks = collectPageBlocks();
      let index = 0;

      function readNext() {
        if (index >= blocks.length) {
          announce('Чтение страницы завершено');
          speak('Чтение страницы завершено');
          return;
        }
        const text = readableText(blocks[index]);
        index += 1;
        if (text) {
          speak(text, readNext);
        } else {
          readNext();
        }
      }
      announce('Начинаю чтение страницы');
      readNext();
    });
  }

  /* ---- Горячие клавиши ---- */
  // Alt + V — режим для слабовидящих
  // Alt + R — скринридер
  // Alt + H — режим для слабослышащих
  // Alt + P — прочитать страницу
  document.addEventListener('keydown', function (event) {
    if (!event.altKey) return;

    const key = event.key.toLowerCase();
    if (key === 'v') {
      event.preventDefault();
      setLowVision(!body.classList.contains('low-vision'));
    } else if (key === 'r') {
      event.preventDefault();
      setScreenReader(!srOn);
    } else if (key === 'h') {
      event.preventDefault();
      setHardOfHearing(!body.classList.contains('hard-of-hearing'));
    } else if (key === 'p') {
      event.preventDefault();
      if (readPageBtn) readPageBtn.click();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && speechSupported) {
      speechSynthesis.cancel();
    }
  });
})();
