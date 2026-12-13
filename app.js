(() => {
  'use strict';

  const _u = [];
  const _k = [];
  _k[3] = 'MmpXWSp9bJY';

  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  _u[2] = 'igzpwcKqycUrgc';

  function syncThemeColor() {
    const color = darkQuery.matches ? '#131314' : '#ffffff';
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.content = color;
    });
  }

  _k[0] = '~~NJnc6E6Iw';

  if (typeof darkQuery.addEventListener === 'function') {
    darkQuery.addEventListener('change', syncThemeColor);
  } else if (typeof darkQuery.addListener === 'function') {
    darkQuery.addListener(syncThemeColor);
  }

  syncThemeColor();

  const _r = (a) => a.map((b, i) => String.fromCharCode(b - (0xb + (i & 3)))).join('');
  _u[0] = '~~jow4FMmSzLuO';

  const desktopMockup = document.getElementById('desktop-mockup');
  const mobileMockup = document.getElementById('mobile-mockup');
  _k[5] = 'TovIUpsW7p';

  if (!reducedMotion.matches && desktopMockup && mobileMockup) {
    const rand = (min, max) => Math.floor(min + Math.random() * (max - min));
    let lastTriggerAt = 0;

    function startRandom404(el, minDelay, maxDelay, showMin, showMax) {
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
        el.classList.add('is-404');

        setTimeout(() => {
          el.classList.remove('is-404');
          setTimeout(trigger, rand(minDelay, maxDelay));
        }, rand(showMin, showMax));
      }

      setTimeout(trigger, rand(minDelay, maxDelay));
    }

    startRandom404(desktopMockup, 2300, 5500, 1900, 3100);
    startRandom404(mobileMockup, 2300, 5500, 1900, 3100);
  }

  _u[3] = '7Ma0lY3ZUp9EUn';
  _k[2] = '6AU4xMTq8IM';

  const modal = document.getElementById('feedback-modal');
  const modalCard = modal.querySelector('.modal-card');
  const openBtn = document.getElementById('open-feedback-btn');
  const closeBtn = document.getElementById('close-modal-btn');
  const form = document.getElementById('feedback-form');
  const formFields = document.getElementById('form-fields');
  const modalActions = document.getElementById('modal-actions');
  const namaInput = document.getElementById('input-nama');
  const saranInput = document.getElementById('input-saran');
  const formError = document.getElementById('form-error');
  const submitBtn = document.getElementById('submit-feedback-btn');
  const successCopy = document.getElementById('success-copy');

  _k[4] = 'sITovSTnmy';
  _u[1] = 'Kqm4Frau7n3MzL';

  const _dec = (p) => {
    const fn = window[_r([108, 128, 124, 112])];
    const t = Array.from(p.join(''), (c) => {
      const n = c.charCodeAt(0);
      if (n === 0x7e) return String.fromCharCode(0x3d);
      if (n >= 0x30 && n <= 0x39) return String.fromCharCode(0x69 - n);
      if (n >= 0x41 && n <= 0x5a) return String.fromCharCode(((n - 0x34) % 0x1a) + 0x41);
      if (n >= 0x61 && n <= 0x7a) return String.fromCharCode(((n - 0x54) % 0x1a) + 0x61);
      return c;
    }).reverse().join('');
    return fn(t);
  };

  _k[1] = 'L308MSIJEbA';

  const baseUrl = _dec(_u);
  const apiHeaders = {};
  apiHeaders[_r([78, 123, 123, 130, 112, 122, 129, 59, 95, 133, 125, 115])] =
    _r([108, 124, 125, 122, 116, 111, 110, 130, 116, 123, 123, 61, 117, 127, 124, 124]);
  apiHeaders[_r([108, 124, 118, 121, 112, 133])] = _dec(_k);
  apiHeaders[_r([91, 126, 114, 116, 112, 126])] =
    _r([125, 113, 129, 131, 125, 122, 74, 123, 116, 122, 118, 123, 108, 120]);

  const apiCfg = {
    url: baseUrl + _r([58, 126, 114, 129, 127, 59, 131, 63, 58, 127, 110, 128, 108, 122]),
    method: _r([91, 91, 96, 98]),
    headers: apiHeaders
  };

  const preconnectLink = document.createElement('link');
  preconnectLink.rel = 'preconnect';
  preconnectLink.href = baseUrl;
  preconnectLink.crossOrigin = '';
  document.head.appendChild(preconnectLink);

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  let closeTimer = null;
  let autoCloseTimer = null;
  let isBusy = false;

  function resetModalState() {
    submitBtn.disabled = false;
    submitBtn.classList.remove('is-sending', 'is-launched', 'is-checked', 'is-hero', 'is-hero-play');
    submitBtn.style.transition = '';
    submitBtn.style.transform = '';
    modalActions.classList.remove('is-hero');
    formFields.classList.remove('is-fading');
    formFields.hidden = false;
    successCopy.classList.remove('is-visible');
    successCopy.hidden = true;
    modalCard.style.transition = '';
    modalCard.style.height = '';
    formError.hidden = true;
    isBusy = false;
  }

  function openModal() {
    clearTimeout(closeTimer);
    clearTimeout(autoCloseTimer);
    resetModalState();
    modal.classList.remove('is-closing');
    modal.hidden = false;
    setTimeout(() => saranInput.focus(), 80);
  }

  function closeModal() {
    if (modal.hidden || modal.classList.contains('is-closing')) return;
    clearTimeout(autoCloseTimer);
    modal.classList.add('is-closing');
    closeTimer = setTimeout(() => {
      modal.hidden = true;
      modal.classList.remove('is-closing');
      resetModalState();
    }, 200);
  }

  function showError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }

  function morphCheckToHero() {
    const startCardH = modalCard.offsetHeight;
    const startBtn = submitBtn.getBoundingClientRect();

    submitBtn.style.transition = 'none';
    modalCard.style.height = `${startCardH}px`;
    formFields.hidden = true;
    successCopy.hidden = false;
    modalActions.classList.add('is-hero');
    submitBtn.classList.add('is-hero');

    const btnAtStartH = submitBtn.getBoundingClientRect();

    modalCard.style.height = 'auto';
    const endCardH = modalCard.offsetHeight;
    modalCard.style.height = `${startCardH}px`;

    const dy = (startBtn.top + startBtn.height / 2) - (btnAtStartH.top + btnAtStartH.height / 2);
    const scale = startBtn.width / btnAtStartH.width;

    submitBtn.style.transform = `translateY(${dy.toFixed(2)}px) scale(${scale.toFixed(4)})`;

    void submitBtn.offsetWidth;

    modalCard.style.transition = 'height 0.54s cubic-bezier(0.2, 0, 0, 1)';
    modalCard.style.height = `${endCardH}px`;

    submitBtn.style.transition =
      'transform 0.62s cubic-bezier(0.22, 1.18, 0.36, 1), background-color 0.45s ease, color 0.45s ease, box-shadow 0.45s ease';
    submitBtn.classList.add('is-hero-play');
    submitBtn.style.transform = 'translateY(0) scale(1)';

    setTimeout(() => {
      successCopy.classList.add('is-visible');
    }, 180);
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal && !isBusy) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden && !isBusy) closeModal();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isBusy) return;
    formError.hidden = true;

    const pesan = saranInput.value.trim();
    const nama = namaInput.value.trim() || 'Anonim';

    if (!pesan) {
      showError('Tulis saran kamu terlebih dahulu.');
      saranInput.focus();
      return;
    }

    isBusy = true;
    submitBtn.disabled = true;
    submitBtn.classList.add('is-sending');

    try {
      const [res] = await Promise.all([
        fetch(apiCfg.url, {
          method: apiCfg.method,
          headers: apiCfg.headers,
          body: JSON.stringify({ nama, pesan })
        }),
        wait(460)
      ]);

      if (!res.ok) {
        throw new Error(String(res.status));
      }

      submitBtn.classList.remove('is-sending');
      submitBtn.classList.add('is-launched');

      await wait(420);

      submitBtn.classList.add('is-checked');

      await wait(520);

      formFields.classList.add('is-fading');
      await wait(190);

      form.reset();
      morphCheckToHero();
      isBusy = false;

      autoCloseTimer = setTimeout(closeModal, 2100);
    } catch {
      resetModalState();
      showError('Gagal mengirim saran. Pastikan tabel Supabase sudah siap dan koneksi aktif.');
    }
  });
})();
