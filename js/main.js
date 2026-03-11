/* ============================================================
   BlogForge — Main JS
   ============================================================ */

(function () {
  'use strict';

  /* ── Dark / Light Mode ──────────────────────────────────── */
  const html      = document.documentElement;
  const themeBtn  = document.getElementById('theme-btn');
  const THEME_KEY = 'blogforge-theme';

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function initTheme() {
    const saved   = localStorage.getItem(THEME_KEY);
    const system  = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(saved || system);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(current);
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(THEME_KEY)) applyTheme(e.matches ? 'dark' : 'light');
  });

  initTheme();

  /* ── Mobile Menu ────────────────────────────────────────── */
  const menuBtn    = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('active');
      menuBtn.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', e => {
      if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
        mobileMenu.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Search Overlay ─────────────────────────────────────── */
  const searchBtns    = document.querySelectorAll('.search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput   = document.getElementById('search-input');
  const searchClose   = document.getElementById('search-close');

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add('active');
    searchOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput && searchInput.focus(), 300);
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('active');
    searchOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  searchBtns.forEach(btn => btn.addEventListener('click', openSearch));
  if (searchClose) searchClose.addEventListener('click', closeSearch);

  if (searchOverlay) {
    searchOverlay.addEventListener('click', e => {
      if (e.target === searchOverlay) closeSearch();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  /* ── Sticky Header shadow ───────────────────────────────── */
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      siteHeader.style.boxShadow = window.scrollY > 10 ? 'var(--shadow-md)' : '';
    }, { passive: true });
  }

  /* ── Back to Top ────────────────────────────────────────── */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Reading Progress Bar ───────────────────────────────── */
  const progressBar = document.getElementById('reading-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop  = window.scrollY;
      const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
      const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ── Active nav link ────────────────────────────────────── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href === currentPath) link.classList.add('active');
  });

  /* ── Lazy-load images ───────────────────────────────────── */
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  /* ── Toast notifications ────────────────────────────────── */
  window.showToast = function (message, duration = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };

  /* ── Copy link share ────────────────────────────────────── */
  document.querySelectorAll('.share-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href).then(() => {
        window.showToast('🔗 Link copied to clipboard!');
      }).catch(() => {
        window.showToast('Unable to copy link.');
      });
    });
  });

  /* ── Like button ────────────────────────────────────────── */
  const likeBtn   = document.getElementById('like-btn');
  const likeCount = document.getElementById('like-count');
  if (likeBtn && likeCount) {
    const postId  = likeBtn.dataset.postId || 'post-1';
    const likeKey = 'blogforge-liked-' + postId;
    let count     = parseInt(likeCount.dataset.count || '0', 10);

    if (localStorage.getItem(likeKey)) {
      likeBtn.classList.add('liked');
    }

    likeBtn.addEventListener('click', () => {
      if (localStorage.getItem(likeKey)) {
        likeBtn.classList.remove('liked');
        localStorage.removeItem(likeKey);
        count--;
      } else {
        likeBtn.classList.add('liked');
        localStorage.setItem(likeKey, '1');
        count++;
      }
      likeCount.textContent = count + (count === 1 ? ' person liked this' : ' people liked this');
      likeBtn.style.animation = 'none';
      requestAnimationFrame(() => { likeBtn.style.animation = 'pulse 0.35s ease'; });
    });
  }

  /* ── Smooth scroll for anchor links ────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerOffset = parseInt(getComputedStyle(html).getPropertyValue('--header-height') || '70', 10);
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── Animate elements on scroll ────────────────────────── */
  if ('IntersectionObserver' in window) {
    const animItems = document.querySelectorAll('[data-animate]');
    const animObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
          animObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    animItems.forEach(el => animObserver.observe(el));
  }

  /* ── Skill bar animations ───────────────────────────────── */
  const skillBars = document.querySelectorAll('.skill-progress[data-width]');
  if (skillBars.length && 'IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width;
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    skillBars.forEach(bar => {
      bar.style.width = '0%';
      skillObserver.observe(bar);
    });
  }

  /* ── Filter buttons (category page) ────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const postCards  = document.querySelectorAll('[data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      postCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ── Newsletter form ────────────────────────────────────── */
  document.querySelectorAll('.newsletter-form, .footer-newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value) {
        window.showToast('🎉 Thanks for subscribing!');
        input.value = '';
      }
    });
  });

})();
