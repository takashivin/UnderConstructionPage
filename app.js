(() => {
  'use strict';

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  document.title = CONFIG.page.title;
  setText('headline', CONFIG.page.headline);
  setText('subtext', CONFIG.page.subtext.replace(/\s+([^\s]+)$/, '\u00A0$1'));
  setText('footer-text', CONFIG.page.footer);
  setText('err-code-desktop', CONFIG.animation.statusCode);
  setText('err-code-mobile', CONFIG.animation.statusCode);
  setText('err-label-desktop', CONFIG.animation.statusLabel);

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function syncThemeColor() {
    const color = darkQuery.matches ? '#131314' : '#ffffff';
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.content = color;
    });
  }

  if (typeof darkQuery.addEventListener === 'function') {
    darkQuery.addEventListener('change', syncThemeColor);
  } else if (typeof darkQuery.addListener === 'function') {
    darkQuery.addListener(syncThemeColor);
  }

  syncThemeColor();

  const desktopMockup = document.getElementById('desktop-mockup');
  const mobileMockup = document.getElementById('mobile-mockup');

  if (CONFIG.animation.enabled && !reducedMotion.matches && desktopMockup && mobileMockup) {
    const rand = (min, max) => Math.floor(min + Math.random() * (max - min));
    let lastTriggerAt = 0;

    function startRandom503(el, minDelay, maxDelay, showMin, showMax) {
      function trigger() {
        if (document.hidden) {
          setTimeout(trigger, rand(1500, 3000));
          return;
        }

        const now = Date.now();
        if (now - lastTriggerAt < 650) {
          setTimeout(trigger, rand(650, 1250));
          return;
        }

        lastTriggerAt = now;
        el.classList.add('is-503');

        setTimeout(() => {
          el.classList.remove('is-503');
          setTimeout(trigger, rand(minDelay, maxDelay));
        }, rand(showMin, showMax));
      }

      setTimeout(trigger, rand(minDelay, maxDelay));
    }

    const { minIntervalMs, maxIntervalMs, minShowMs, maxShowMs } = CONFIG.animation;
    startRandom503(desktopMockup, minIntervalMs, maxIntervalMs, minShowMs, maxShowMs);
    startRandom503(mobileMockup, minIntervalMs, maxIntervalMs, minShowMs, maxShowMs);
  }

  const subtextEl = document.getElementById('subtext');
  const openBtn = document.getElementById('open-feedback-btn');
  const modal = document.getElementById('feedback-modal');

  if (!CONFIG.feedback.enabled) {
    if (openBtn) openBtn.remove();
    if (modal) modal.remove();
    if (subtextEl) subtextEl.classList.add('no-cta');
    return;
  }

  setText('open-feedback-label', CONFIG.feedback.buttonText);

  const feedbackScript = document.createElement('script');
  feedbackScript.src = 'feedback.js';
  feedbackScript.defer = true;
  document.body.appendChild(feedbackScript);
})();
