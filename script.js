(() => {
  const nav = document.getElementById('nav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('on'), 2600);
  }

  function wireCopy(btnId, keyId) {
    const btn = document.getElementById(btnId);
    const key = document.getElementById(keyId);
    if (!btn || !key) return;
    btn.addEventListener('click', async () => {
      const text = key.textContent.trim();
      let ok = true;
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {
        ok = false;
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          ok = true;
        } catch (e2) { ok = false; }
      }
      if (ok) {
        btn.textContent = 'copiado!';
        toast('Chave copiada: ' + text);
        setTimeout(() => { btn.textContent = 'copiar'; }, 1600);
      } else {
        toast('Não deu para copiar — selecione a chave manualmente.');
      }
    });
  }
  wireCopy('copyKey', 'key');
  wireCopy('copyAfkKey', 'afkKey');
  wireCopy('copyAfkKey2', 'afkKey2');
  wireCopy('copyClimbKey', 'climbKey');
  wireCopy('copyClimbKey2', 'climbKey2');

  document.querySelectorAll('[data-download]').forEach((a) => {
    a.addEventListener('click', () => {
      toast('Download iniciado — extraia o ZIP e leia o README.');
    });
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }

  // setup carousel + lightbox
  const setupDock = document.getElementById('setupDock');
  const setupTrack = document.getElementById('setupTrack');
  const setupDots = document.getElementById('setupDots');
  const setupSlides = setupTrack ? Array.from(setupTrack.children) : [];
  let setupIndex = 0;
  let setupTimer = null;

  function setupGo(i) {
    if (!setupTrack || !setupSlides.length) return;
    setupIndex = (i + setupSlides.length) % setupSlides.length;
    setupTrack.style.transform = 'translateX(-' + (setupIndex * 100) + '%)';
    if (setupDots) {
      Array.from(setupDots.children).forEach((d, k) => d.classList.toggle('on', k === setupIndex));
    }
  }
  function setupStart() {
    if (!setupTrack) return;
    clearInterval(setupTimer);
    setupTimer = setInterval(() => setupGo(setupIndex + 1), 5000);
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add('on');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('on');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
  }

  if (setupTrack) {
    setupStart();
    setupSlides.forEach((s) => {
      s.addEventListener('click', () => openLightbox(s.getAttribute('data-img')));
    });
    if (setupDots) {
      Array.from(setupDots.children).forEach((d, k) => {
        d.addEventListener('click', () => { setupGo(k); setupStart(); });
      });
    }
    if (setupDock) {
      setupDock.addEventListener('mouseenter', () => clearInterval(setupTimer));
      setupDock.addEventListener('mouseleave', setupStart);
    }
  }
  const setupHide = document.getElementById('setupHide');
  if (setupHide && setupDock) {
    setupHide.addEventListener('click', () => setupDock.classList.add('hidden'));
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    const closeBtn = document.getElementById('lightboxClose');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  }
})();
