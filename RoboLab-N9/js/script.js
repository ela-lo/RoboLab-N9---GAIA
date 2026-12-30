'use strict';

// ==========================================================================
// RoboLab N9 — საერთო ინტერაქტიული ფუნქციონალი (Vanilla JavaScript)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initHeaderAndMenu();
  initScrollProgress();
  initActiveNavTracking();
  initScrollReveal();
  initFilters();
  initMediaModal();
  initCopyButtons();
  initCircuitNetwork();
});

/**
 * ზედა ყვითელი სქროლ-ინდიკატორის განახლება
 */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  let ticking = false;

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, progress)).toFixed(2)}%`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateProgress();
}

/**
 * ფუტერში მიმდინარე წლის ავტომატური განახლება
 */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * ჰედერის სქროლ-ეფექტი და მობილური ნავიგაციის მართვა
 */
function initHeaderAndMenu() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');

  if (!header) return;

  const updateHeaderState = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  if (!toggle || !nav) return;

  const setMenuOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    const labelKa = isOpen ? 'ნავიგაციის დახურვა' : 'ნავიგაციის გახსნა';
    toggle.setAttribute(
      'aria-label',
      window.RoboLabI18n ? window.RoboLabI18n.t(labelKa) : labelKa
    );
    nav.classList.toggle('is-open', isOpen);
  };

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) {
      setMenuOpen(false);
    }
  });
}

/**
 * აქტიური გვერდის მონიშვნა მთავარ ნავიგაციაში
 */
function initActiveNavTracking() {
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  if (!navLinks.length) return;

  const rawPath = window.location.pathname.replace(/\\/g, '/');
  const currentFile = rawPath.split('/').pop() || 'index.html';

  navLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    const linkFile = href.split('/').pop() || 'index.html';
    const isActive = linkFile === currentFile;

    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * ელემენტების ნაზი გამოჩენა სქროლზე
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * უნივერსალური კატეგორიის ფილტრი (პროექტები, აქტივობები, გალერეა)
 */
function initFilters() {
  const filterBars = document.querySelectorAll('.filter-bar[data-filter-target]');
  if (!filterBars.length) return;

  filterBars.forEach((bar) => {
    const targetId = bar.dataset.filterTarget;
    const targetContainer = document.getElementById(targetId);
    if (!targetContainer) return;

    const buttons = bar.querySelectorAll('.filter-btn');
    const items = targetContainer.querySelectorAll('[data-category]');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.dataset.filter;

        buttons.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });

        items.forEach((item) => {
          const categories = (item.dataset.category || '').split(/\s+/);
          const matches = selected === 'all' || categories.includes(selected);
          item.hidden = !matches;
          if (matches) {
            item.classList.add('is-visible');
          }
        });
      });
    });
  });
}

/**
 * უნივერსალური მოდალური ფანჯარა პროექტების დეტალებისა და გალერეისთვის
 */
function initMediaModal() {
  const modal = document.getElementById('media-modal');
  if (!modal) return;

  const modalImage = document.getElementById('modal-image');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalMeta = document.getElementById('modal-meta');
  const modalGalleryNav = document.getElementById('modal-gallery-nav');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const closeTriggers = modal.querySelectorAll('[data-modal-close]');

  const allGalleryTriggers = Array.from(
    document.querySelectorAll('[data-modal-type="gallery"]')
  );
  const projectTriggers = Array.from(
    document.querySelectorAll('[data-modal-type="project"]')
  );

  let visibleGalleryTriggers = [];
  let activeGalleryIndex = -1;
  let lastFocusedElement = null;

  const getVisibleGalleryTriggers = () =>
    allGalleryTriggers.filter((btn) => !btn.closest('[hidden]'));

  const populateModal = (el) => {
    modalImage.src = el.dataset.modalImage || '';
    modalImage.alt = el.dataset.modalAlt || '';
    modalTitle.textContent = el.dataset.modalTitle || '';
    modalDescription.textContent = el.dataset.modalDescription || '';

    const tagText = el.dataset.modalTag;
    if (tagText) {
      modalTag.textContent = tagText;
      modalTag.hidden = false;
    } else {
      modalTag.hidden = true;
    }

    const metaText = el.dataset.modalMeta;
    if (metaText) {
      modalMeta.textContent = metaText;
      modalMeta.hidden = false;
    } else {
      modalMeta.hidden = true;
    }
  };

  const openModal = (el, isGallery = false) => {
    lastFocusedElement = document.activeElement;

    if (isGallery) {
      visibleGalleryTriggers = getVisibleGalleryTriggers();
      activeGalleryIndex = visibleGalleryTriggers.indexOf(el);
    } else {
      visibleGalleryTriggers = [];
      activeGalleryIndex = -1;
    }

    populateModal(el);
    modalGalleryNav.hidden = !(isGallery && visibleGalleryTriggers.length > 1);

    modal.hidden = false;
    document.body.classList.add('modal-open');

    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    modalImage.src = '';
    activeGalleryIndex = -1;

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  const stepGallery = (direction) => {
    if (activeGalleryIndex < 0 || !visibleGalleryTriggers.length) return;
    activeGalleryIndex =
      (activeGalleryIndex + direction + visibleGalleryTriggers.length) %
      visibleGalleryTriggers.length;
    populateModal(visibleGalleryTriggers[activeGalleryIndex]);
  };

  allGalleryTriggers.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn, true));
  });

  projectTriggers.forEach((card) => {
    card.addEventListener('click', () => openModal(card, false));
  });

  closeTriggers.forEach((trigger) => {
    trigger.addEventListener('click', closeModal);
  });

  if (prevBtn) prevBtn.addEventListener('click', () => stepGallery(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepGallery(1));

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') {
      closeModal();
    } else if (event.key === 'ArrowLeft' && activeGalleryIndex >= 0) {
      stepGallery(-1);
    } else if (event.key === 'ArrowRight' && activeGalleryIndex >= 0) {
      stepGallery(1);
    }
  });
}

/**
 * საკონტაქტო ველების კოპირება და მოკლე შეტყობინება
 */
function initCopyButtons() {
  const buttons = document.querySelectorAll('.copy-btn[data-copy]');
  const toast = document.getElementById('toast');
  if (!buttons.length) return;

  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  };

  const fallbackCopy = (text) => {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(temp);
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      if (!value) return;

      let copied = false;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
          copied = true;
        } catch {
          copied = fallbackCopy(value);
        }
      } else {
        copied = fallbackCopy(value);
      }

      if (copied) {
        showToast(window.RoboLabI18n ? window.RoboLabI18n.t('ტექსტი დაკოპირდა') : 'ტექსტი დაკოპირდა');
      } else {
        showToast(window.RoboLabI18n ? window.RoboLabI18n.t('კოპირება ვერ მოხერხდა') : 'კოპირება ვერ მოხერხდა');
      }
    });
  });
}

/**
 * დახვეწილი ანიმირებული ელექტრონული სქემის ფონი გვერდით სივრცეებში (SVG + CSS)
 */
function initCircuitNetwork() {
  if (document.querySelector('.circuit-bg-strip')) return;

  const createStrip = (side) => {
    const strip = document.createElement('div');
    strip.className = `circuit-bg-strip circuit-bg-strip--${side}`;
    strip.setAttribute('aria-hidden', 'true');

    strip.innerHTML = `
      <svg class="circuit-svg" viewBox="0 0 180 900" fill="none" preserveAspectRatio="xMinYMid slice">
        <defs>
          <filter id="circuit-glow-${side}" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <!-- სტატიკური თხელი სქემის ხაზები -->
        <g class="circuit-traces">
          <path d="M18 40 V150 L58 190 V310 L92 344 V460" />
          <path d="M58 190 H112 L134 212 V285" class="circuit-desktop-only" />
          <path d="M36 410 V520 L74 558 V685 L108 719 V845" />
          <path d="M92 344 H142 L158 360 V420" class="circuit-desktop-only" />
          <path d="M18 650 H52 L74 672" class="circuit-desktop-only" />
          <path d="M134 510 V605 L108 631" class="circuit-desktop-only" />
          <path d="M74 80 L118 124 V162" class="circuit-desktop-only" />
        </g>

        <!-- დროებითი შემაერთებელი ხაზები (სუბტილური ინტერაქცია) -->
        <g class="circuit-links circuit-desktop-only">
          <path class="circuit-link circuit-link--1" d="M58 310 H92" />
          <path class="circuit-link circuit-link--2" d="M74 558 H134" />
        </g>

        <!-- ნელი ყვითელი სიგნალის იმპულსები -->
        <g filter="url(#circuit-glow-${side})">
          <path class="circuit-pulse circuit-pulse--1" pathLength="100" d="M18 40 V150 L58 190 V310 L92 344 V460" />
          <path class="circuit-pulse circuit-pulse--2" pathLength="100" d="M36 410 V520 L74 558 V685 L108 719 V845" />
          <path class="circuit-pulse circuit-pulse--3 circuit-desktop-only" pathLength="100" d="M58 190 H112 L134 212 V285" />
        </g>

        <!-- სქემის საკვანძო წერტილები (Pads) -->
        <g class="circuit-pads">
          <circle cx="18" cy="40" r="2.8" />
          <circle cx="58" cy="190" r="2.8" />
          <circle cx="92" cy="344" r="3" />
          <circle cx="92" cy="460" r="2.8" />
          <circle cx="36" cy="410" r="2.8" />
          <circle cx="74" cy="558" r="2.8" />
          <circle cx="108" cy="845" r="2.8" />
          <circle cx="134" cy="285" r="2.5" class="circuit-desktop-only" />
          <circle cx="158" cy="420" r="2.5" class="circuit-desktop-only" />
          <circle cx="18" cy="650" r="2.5" class="circuit-desktop-only" />
          <circle cx="134" cy="510" r="2.5" class="circuit-desktop-only" />
          <circle cx="74" cy="80" r="2.5" class="circuit-desktop-only" />
        </g>

        <!-- ნაზად მოციმციმე ყვითელი კვანძები -->
        <g class="circuit-nodes" filter="url(#circuit-glow-${side})">
          <circle class="circuit-node circuit-node--1" cx="58" cy="190" r="3.4" />
          <circle class="circuit-node circuit-node--2" cx="92" cy="344" r="3.6" />
          <circle class="circuit-node circuit-node--3" cx="74" cy="558" r="3.4" />
          <circle class="circuit-node circuit-node--4 circuit-desktop-only" cx="134" cy="285" r="3" />
          <circle class="circuit-node circuit-node--5 circuit-desktop-only" cx="108" cy="719" r="3.2" />
        </g>
      </svg>
    `;

    return strip;
  };

  document.body.appendChild(createStrip('left'));
  document.body.appendChild(createStrip('right'));
}
