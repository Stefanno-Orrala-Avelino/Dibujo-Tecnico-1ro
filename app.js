/**
 * TRAZO.CAD — Lógica Multi-Página, Visores Duales (PNG/SVG) y Modal Técnico
 * Vanilla JS (ES6+) sin dependencias externas.
 */
(() => {
  'use strict';

  const DATA = window.TRAZO_DATA || {};
  const {
    CATEGORY_LABELS = {},
    BLUEPRINTS = [],
    HISTORY_ERAS = {},
    APPLICATIONS = {},
  } = DATA;

  /* ==========================================================================
     1. Tema Blueprint (#0F172A) / Papel Técnico (#F8FAFC)
     ========================================================================== */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    const isBlueprint = theme === 'blueprint';
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isBlueprint));
    if (themeLabel) themeLabel.textContent = isBlueprint ? 'PAPEL' : 'CIANOTIPO';
    try {
      localStorage.setItem('trazo-theme', theme);
    } catch (_) {
      // Ignorar si localStorage está restringido
    }
  }

  try {
    const savedTheme = localStorage.getItem('trazo-theme');
    if (savedTheme === 'blueprint' || savedTheme === 'paper') {
      applyTheme(savedTheme);
    }
  } catch (_) {}

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = htmlEl.getAttribute('data-theme') === 'blueprint' ? 'paper' : 'blueprint';
      applyTheme(next);
    });
  }

  /* ==========================================================================
     2. Navegación Responsiva y Activo según Página Actual
     ========================================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const activeNavKey = document.body.dataset.nav;

  if (activeNavKey) {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === activeNavKey);
    });
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==========================================================================
     3. Coordenadas del Cursor Estilo CAD (X / Y mm)
     ========================================================================== */
  const coordX = document.getElementById('coord-x');
  const coordY = document.getElementById('coord-y');
  let coordRafPending = false;

  if (coordX && coordY) {
    window.addEventListener(
      'mousemove',
      (e) => {
        if (coordRafPending) return;
        coordRafPending = true;
        requestAnimationFrame(() => {
          const mmX = (e.clientX * 0.264).toFixed(1).padStart(5, '0');
          const mmY = (e.clientY * 0.264).toFixed(1).padStart(5, '0');
          coordX.textContent = `X: ${mmX}`;
          coordY.textContent = `Y: ${mmY}`;
          coordRafPending = false;
        });
      },
      { passive: true }
    );
  }

  /* ==========================================================================
     4. Visores Multimedia Conmutables (.media-box con data-media-switch)
     ========================================================================== */
  document.addEventListener('click', (e) => {
    const switchBtn = e.target.closest('.media-switch__btn');
    if (!switchBtn) return;

    const box = switchBtn.closest('[data-media-box]');
    if (!box) return;

    const mode = switchBtn.dataset.mode;
    box.querySelectorAll('.media-switch__btn').forEach((b) => {
      const active = b.dataset.mode === mode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    box.querySelectorAll('[data-media-view]').forEach((view) => {
      view.hidden = view.dataset.mediaView !== mode;
    });
  });

  /* ==========================================================================
     5. Galería de Planos (Completa o Filtrada por Página de Segmento)
     ========================================================================== */
  const galleryGrid = document.getElementById('gallery-grid');
  const galleryCount = document.getElementById('gallery-count');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  let currentFilter = galleryGrid ? galleryGrid.dataset.category || 'all' : 'all';

  function renderGallery(filter) {
    if (!galleryGrid) return;
    const items =
      filter === 'all' ? BLUEPRINTS : BLUEPRINTS.filter((bp) => bp.category === filter);

    if (galleryCount) {
      galleryCount.textContent = String(items.length);
    }

    galleryGrid.innerHTML = items
      .map(
        (bp) => `
        <button
          type="button"
          class="blueprint-card measure-hover"
          data-blueprint-id="${bp.id}"
          aria-label="Abrir vista ampliada y ficha técnica de ${bp.title}"
        >
          <div class="blueprint-card__preview">
            <span class="blueprint-card__tag mono">${bp.id}</span>
            <img
              src="${bp.image}"
              alt="Lámina técnica de ${bp.title}"
              class="blueprint-card__thumb"
              loading="lazy"
            />
            <div class="blueprint-card__badge-row">
              <span class="mini-badge mono">PNG + SVG</span>
            </div>
          </div>
          <div class="blueprint-card__body">
            <span class="blueprint-card__cat mono">${CATEGORY_LABELS[bp.category] || ''}</span>
            <h3 class="blueprint-card__title">${bp.title}</h3>
            <div class="blueprint-card__meta mono">
              <span>ESC ${bp.scale}</span>
              <span class="blueprint-card__cta">INSPECCIONAR →</span>
            </div>
          </div>
        </button>
      `
      )
      .join('');
  }

  if (galleryGrid) {
    renderGallery(currentFilter);

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        if (filter === currentFilter) return;
        currentFilter = filter;
        filterBtns.forEach((b) => {
          const active = b.dataset.filter === filter;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderGallery(filter);
      });
    });

    galleryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.blueprint-card');
      if (!card) return;
      openModal(card.dataset.blueprintId, card);
    });
  }

  /* ==========================================================================
     6. Modal de Vista Ampliada (Modo SVG / Modo Imagen PNG + Zoom + Ficha)
     ========================================================================== */
  const modal = document.getElementById('blueprint-modal');
  const modalCode = document.getElementById('modal-code');
  const modalTitle = document.getElementById('modal-title');
  const modalSvgStage = document.getElementById('modal-svg-stage');
  const modalDesc = document.getElementById('modal-desc');
  const modalCategory = document.getElementById('modal-category');
  const modalScale = document.getElementById('modal-scale');
  const modalProjection = document.getElementById('modal-projection');
  const modalLines = document.getElementById('modal-lines');
  const modalStandard = document.getElementById('modal-standard');
  const modalCloseBtn = document.getElementById('modal-close');
  const zoomInBtn = document.getElementById('zoom-in');
  const zoomOutBtn = document.getElementById('zoom-out');
  const zoomResetBtn = document.getElementById('zoom-reset');
  const zoomLevelLabel = document.getElementById('zoom-level');

  let currentZoom = 1;
  let lastFocusedTrigger = null;
  let activeModalBp = null;
  let modalMode = 'svg';

  function updateZoom(nextZoom) {
    if (!modalSvgStage || !zoomLevelLabel) return;
    currentZoom = Math.min(2.2, Math.max(0.75, Number(nextZoom.toFixed(2))));
    modalSvgStage.style.transform = `scale(${currentZoom})`;
    zoomLevelLabel.textContent = `${Math.round(currentZoom * 100)}%`;
  }

  function renderModalStage() {
    if (!activeModalBp || !modalSvgStage) return;
    if (modalMode === 'png') {
      modalSvgStage.innerHTML = `<img src="${activeModalBp.image}" alt="${activeModalBp.title}" class="modal__img-preview" />`;
    } else {
      modalSvgStage.innerHTML = activeModalBp.renderSvg(`modal-${activeModalBp.id}`);
    }
  }

  function openModal(blueprintId, triggerEl) {
    if (!modal) return;
    const bp = BLUEPRINTS.find((item) => item.id === blueprintId);
    if (!bp) return;

    activeModalBp = bp;
    modalMode = 'svg';
    lastFocusedTrigger = triggerEl || document.activeElement;
    if (modalCode) modalCode.textContent = `${bp.id} // PLANO NORMALIZADO`;
    if (modalTitle) modalTitle.textContent = bp.title;
    if (modalDesc) modalDesc.textContent = bp.description;
    if (modalCategory) modalCategory.textContent = CATEGORY_LABELS[bp.category] || '';
    if (modalScale) modalScale.textContent = bp.scale;
    if (modalProjection) modalProjection.textContent = bp.projection;
    if (modalLines) modalLines.textContent = bp.lineTypes;
    if (modalStandard) modalStandard.textContent = bp.standard;

    modal.querySelectorAll('[data-modal-mode]').forEach((b) => {
      const isSvg = b.dataset.modalMode === 'svg';
      b.classList.toggle('is-active', isSvg);
      b.setAttribute('aria-pressed', String(isSvg));
    });

    renderModalStage();
    updateZoom(1);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.dataset.closeModal === 'true') {
        closeModal();
        return;
      }
      const modeBtn = e.target.closest('[data-modal-mode]');
      if (modeBtn) {
        modalMode = modeBtn.dataset.modalMode;
        modal.querySelectorAll('[data-modal-mode]').forEach((b) => {
          const active = b.dataset.modalMode === modalMode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderModalStage();
      }
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (zoomInBtn) zoomInBtn.addEventListener('click', () => updateZoom(currentZoom + 0.25));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => updateZoom(currentZoom - 0.25));
    if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => updateZoom(1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ==========================================================================
     7. Línea de Tiempo Interactiva (en historia.html)
     ========================================================================== */
  const timelineNodes = Array.from(document.querySelectorAll('.timeline-node'));
  const timelineDetail = document.getElementById('timeline-detail');
  const timelineOverviewItems = Array.from(document.querySelectorAll('.timeline-overview__item'));

  function renderEra(eraKey) {
    if (!timelineDetail) return;
    const era = HISTORY_ERAS[eraKey];
    if (!era) return;

    timelineNodes.forEach((node) => {
      const active = node.dataset.era === eraKey;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-selected', String(active));
    });

    timelineDetail.innerHTML = `
      <div class="timeline-stage__copy">
        <span class="timeline-stage__era mono">${era.eyebrow}</span>
        <h3 class="timeline-stage__title">${era.title}</h3>
        <p class="timeline-stage__text">${era.text}</p>
        <ul class="timeline-stage__highlights">
          ${era.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <div style="margin-top: 1.25rem;">
          <a href="${era.page}" class="btn btn--primary">
            <span>Abrir página de esta etapa</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div class="media-box" data-media-box>
        <div class="media-box__toolbar">
          <span class="media-box__label mono">VISOR HISTÓRICO</span>
          <div class="media-switch" role="group" aria-label="Cambiar formato visual">
            <button type="button" class="media-switch__btn mono is-active" data-mode="png" aria-pressed="true">LÁMINA PNG</button>
            <button type="button" class="media-switch__btn mono" data-mode="svg" aria-pressed="false">ESQUEMA SVG</button>
          </div>
        </div>
        <div class="media-box__stage">
          <div data-media-view="png">
            <img src="${era.image}" alt="${era.title}" class="media-box__img" />
          </div>
          <div data-media-view="svg" hidden>
            ${era.svg}
          </div>
        </div>
      </div>
    `;
  }

  if (timelineDetail && timelineNodes.length > 0) {
    renderEra('antiguedad');
    timelineNodes.forEach((node) => {
      node.addEventListener('click', () => renderEra(node.dataset.era));
    });
    timelineOverviewItems.forEach((item) => {
      item.addEventListener('click', () => {
        renderEra(item.dataset.jumpEra);
        timelineDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  /* ==========================================================================
     8. Pestañas Interactivas de Aplicaciones (en aplicaciones.html)
     ========================================================================== */
  const appTabs = Array.from(document.querySelectorAll('.app-tab'));
  const appPanel = document.getElementById('app-panel');

  function renderApplication(appKey) {
    if (!appPanel) return;
    const app = APPLICATIONS[appKey];
    if (!app) return;

    appTabs.forEach((tab) => {
      const active = tab.dataset.app === appKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    appPanel.innerHTML = `
      <div class="app-panel__info">
        <span class="app-panel__badge mono">${app.badge}</span>
        <h3 class="app-panel__title">${app.title}</h3>
        <p class="app-panel__desc">${app.description}</p>
        <ul class="app-panel__specs">
          ${app.specs.map((spec) => `<li>${spec}</li>`).join('')}
        </ul>
        <div class="app-panel__tools" aria-label="Herramientas y normas habituales" style="margin-bottom: 1.25rem;">
          ${app.tools.map((t) => `<span class="tool-chip mono">${t}</span>`).join('')}
        </div>
        <a href="${app.page}" class="btn btn--primary">
          <span>Explorar disciplina completa</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <div class="media-box" data-media-box>
        <div class="media-box__toolbar">
          <span class="media-box__label mono">MULTIMEDIA TÉCNICA</span>
          <div class="media-switch" role="group" aria-label="Cambiar formato visual">
            <button type="button" class="media-switch__btn mono is-active" data-mode="png" aria-pressed="true">LÁMINA PNG</button>
            <button type="button" class="media-switch__btn mono" data-mode="svg" aria-pressed="false">ESQUEMA SVG</button>
          </div>
        </div>
        <div class="media-box__stage">
          <div data-media-view="png">
            <img src="${app.image}" alt="${app.title}" class="media-box__img" />
          </div>
          <div data-media-view="svg" hidden>
            ${app.svg}
          </div>
        </div>
      </div>
    `;
  }

  if (appPanel && appTabs.length > 0) {
    renderApplication('mecanica');
    appTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => renderApplication(tab.dataset.app));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const next = appTabs[(index + 1) % appTabs.length];
          next.focus();
          renderApplication(next.dataset.app);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = appTabs[(index - 1 + appTabs.length) % appTabs.length];
          prev.focus();
          renderApplication(prev.dataset.app);
        }
      });
    });
  }

  /* ==========================================================================
     9. Animaciones de Aparición al Scroll (IntersectionObserver)
     ========================================================================== */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }
})();
