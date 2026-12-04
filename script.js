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

  const copyBtn = document.getElementById('copyKey');
  const keyEl = document.getElementById('key');
  if (copyBtn && keyEl) {
    copyBtn.addEventListener('click', async () => {
      const text = keyEl.textContent.trim();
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
        copyBtn.textContent = 'copiado!';
        toast('Chave copiada: ' + text);
        setTimeout(() => { copyBtn.textContent = 'copiar'; }, 1600);
      } else {
        toast('Não deu para copiar — selecione a chave manualmente.');
      }
    });
  }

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
})();
