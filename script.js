/* script.js - funcionalidades: tsParticles, modal, theme toggle, upload foto, menús */
document.addEventListener('DOMContentLoaded', () => {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ===== tsParticles init (simple, interactive) =====
  if (window.tsParticles) {
    tsParticles.load('tsparticles', {
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      particles: {
        number: { value: 30, density: { enable: true, area: 800 } },
        color: { value: ['#1fb6ff', '#2b8bd6', '#ff6b61'] },
        shape: { type: 'circle' },
        opacity: { value: 0.12 },
        size: { value: { min: 4, max: 18 } },
        move: { enable: true, speed: 1.2, random: true, outModes: { default: 'out' } },
        links: { enable: true, distance: 180, color: '#2b8bd6', opacity: 0.08, width: 1 }
      },
      interactivity: {
        events: { onHover: { enable: true, mode: 'grab' }, onClick: { enable: true, mode: 'push' } },
        modes: { grab: { distance: 140 }, push: { quantity: 2 } }
      },
      detectRetina: true
    }).catch(e => console.warn('tsParticles error', e));
  }

  // ===== Sidebar sub-menu toggle =====
  document.querySelectorAll('.has-sub .sub-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const sub = btn.nextElementSibling;
      if (sub) sub.style.display = expanded ? 'none' : 'block';
      const chev = btn.querySelector('.chevron');
      if (chev) chev.style.transform = expanded ? 'rotate(0deg)' : 'rotate(180deg)';
    });
  });

  // Mobile menu toggle (show nav list)
  const menuToggleMobile = document.getElementById('menuToggleMobile');
  const navEl = document.querySelector('.nav');
  if (menuToggleMobile && navEl) {
    menuToggleMobile.addEventListener('click', () => {
      navEl.classList.toggle('open');
    });
  }

  // ===== Theme toggle (persist) =====
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const THEME_KEY = 'site-theme'; // 'dark' or 'light'
  const applyTheme = (t) => {
    if (t === 'light') {
      root.style.setProperty('--bg-1', '#f6fafc');
      root.style.setProperty('--bg-2', '#eef7fb');
      root.style.setProperty('--text', '#0b1720');
      root.style.setProperty('--panel', 'rgba(10,20,30,0.04)');
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
      themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      root.style.setProperty('--bg-1', '#0b1116');
      root.style.setProperty('--bg-2', '#071218');
      root.style.setProperty('--text', '#dceefc');
      root.style.setProperty('--panel', 'rgba(255,255,255,0.03)');
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
      themeToggle.setAttribute('aria-pressed', 'false');
    }
  };
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(saved);
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = localStorage.getItem(THEME_KEY) || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }


  // ===== Typewriter effect for name =====
  const typeNameEl = document.getElementById('typeName');
  if (typeNameEl) {
    const text = typeNameEl.textContent.trim();
    typeNameEl.textContent = '';
    let i = 0;
    const t = setInterval(() => {
      if (i < text.length) { typeNameEl.textContent += text.charAt(i); i++; }
      else clearInterval(t);
    }, 60);
  }

  // ===== Skill bars IntersectionObserver =====
  const bars = document.querySelectorAll('.bar-fill');
  if ('IntersectionObserver' in window && bars.length) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const el = en.target;
          const w = el.dataset.width || el.getAttribute('data-width') || 0;
          el.style.width = w + '%';
          o.unobserve(el);
        }
      });
    }, { threshold: 0.35 });
    bars.forEach(b => obs.observe(b));
  } else {
    bars.forEach(b => b.style.width = (b.dataset.width || 0) + '%');
  }

  // ===== Modal (projects & posts) =====
  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalOk = document.getElementById('modalOk');

  const openModal = (title, html) => {
    if (!modalOverlay) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = html || '<p>Contenido próximamente...</p>';
    modalOverlay.classList.add('show');
    modalOverlay.setAttribute('aria-hidden', 'false');
    modalOk.focus();
  };
  const closeModal = () => {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('show');
    modalOverlay.setAttribute('aria-hidden', 'true');
  };
  modalClose?.addEventListener('click', closeModal);
  modalOk?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

  // wire card buttons (projects & posts)
  document.querySelectorAll('.open-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      const title = card?.dataset?.title || card?.querySelector('h3')?.textContent || 'Detalle';
      const desc = card?.dataset?.desc || card?.querySelector('p')?.textContent || '';
      const html = `<p>${desc}</p><p><strong>Tecnologías:</strong> ejemplo, ejemplo</p>`;
      openModal(title, html);
    });
  });

  // ===== Contact form (simulado) =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('input[name="name"]')?.value || 'amigo';
      openModal('Mensaje enviado', `<p>¡Gracias ${name}! Tu mensaje fue recibido. Responderé pronto.</p>`);
      contactForm.reset();
    });
  }

  // ===== Smooth scroll for anchors =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(ev) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        ev.preventDefault();
        const top = target.getBoundingClientRect().top + window.pageYOffset - 60;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // small accessibility: close modal with Esc
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});
