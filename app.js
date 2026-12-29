import {
  UI_COPY,
  PROOF_METRICS,
  CATEGORIES,
  SYSTEMS,
  HARDWARE_PLATES,
  SPEC_LAYERS,
  CHANNELS,
  FEATURED_WORKS,
  MILESTONES,
  ETHOS,
} from './data.js';

let currentLang = 'en';
let currentCategory = 'all';

const t = (val) => (typeof val === 'string' ? val : val[currentLang] || val.en);

function initPreferences() {
  try {
    const savedLang = localStorage.getItem('shizi_lang');
    if (savedLang === 'en' || savedLang === 'zh') {
      currentLang = savedLang;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith('zh')) {
      currentLang = 'zh';
    }
  } catch (e) {}
}

function setTheme(next) {
  document.documentElement.setAttribute('data-theme', next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'dark' ? '#0B0E11' : '#F7F6F2');
  }
  try {
    localStorage.setItem('shizi_theme', next);
  } catch (e) {}
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  try {
    localStorage.setItem('shizi_lang', lang);
  } catch (e) {}

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  renderAll();
}

function applyStaticCopy() {
  const dict = UI_COPY[currentLang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
}

function renderProofBar() {
  const root = document.getElementById('proof-bar');
  root.innerHTML = PROOF_METRICS.map(
    (item) => `
      <div class="proof-card">
        <div class="proof-value">${item.value}</div>
        <div class="proof-label">${t(item.label)}</div>
        <div class="proof-sub">${t(item.sub)}</div>
      </div>
    `
  ).join('');
}

function renderFilterBar() {
  const root = document.getElementById('filter-bar');
  root.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === 'all'
        ? SYSTEMS.length
        : SYSTEMS.filter((s) => s.category === cat.id).length;
    const active = cat.id === currentCategory;
    return `
      <button
        type="button"
        class="filter-tab${active ? ' is-active' : ''}"
        role="tab"
        aria-selected="${active ? 'true' : 'false'}"
        data-category="${cat.id}"
      >
        <span>${t(cat.label)}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join('');

  root.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category;
      renderFilterBar();
      renderSystems();
    });
  });
}

function renderSystems() {
  const root = document.getElementById('systems-grid');
  const items =
    currentCategory === 'all'
      ? SYSTEMS
      : SYSTEMS.filter((s) => s.category === currentCategory);

  root.innerHTML = items
    .map((sys) => {
      const badgeTone = `badge-${sys.badge.tone || 'neutral'}`;
      const metricsHtml = sys.metrics
        .map((m) => `<span class="metric-chip">${m}</span>`)
        .join('');
      const tagsHtml = sys.tags
        .map((tg) => `<span class="tag">${tg}</span>`)
        .join('');
      const linksHtml = sys.links
        .map(
          (lnk) => `
            <a class="sys-link" href="${lnk.url}" target="_blank" rel="noopener noreferrer">
              <span>${t(lnk.label)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          `
        )
        .join('');

      return `
        <article class="sys-card">
          <div class="sys-meta">
            <span class="sys-domain">${t(sys.domain)}</span>
            <span class="sys-badge ${badgeTone}">${t(sys.badge)}</span>
          </div>
          <h3 class="sys-title">${t(sys.title)}</h3>
          <p class="sys-summary">${t(sys.summary)}</p>
          <div class="sys-metrics">${metricsHtml}</div>
          <div class="sys-footer">
            <div class="sys-tags">${tagsHtml}</div>
            ${linksHtml ? `<div class="sys-links">${linksHtml}</div>` : ''}
          </div>
        </article>
      `;
    })
    .join('');
}

function openLightbox(plate) {
  const dlg = document.getElementById('lightbox');
  const media = document.getElementById('lightbox-media');
  const img = document.getElementById('lightbox-img');
  document.getElementById('lightbox-kicker').textContent = t(plate.kicker);
  document.getElementById('lightbox-title').textContent = t(plate.title);
  document.getElementById('lightbox-caption').textContent = t(plate.caption);
  media.classList.toggle('is-dark', plate.stage === 'stage-dark');
  img.src = plate.src;
  img.alt = t(plate.title);
  if (typeof dlg.showModal === 'function') {
    dlg.showModal();
  } else {
    dlg.setAttribute('open', '');
  }
}

function renderHardwareProof() {
  const root = document.getElementById('proof-gallery');
  if (!root) return;
  root.innerHTML = HARDWARE_PLATES.map(
    (plate) => `
      <button
        type="button"
        class="proof-plate${plate.wide ? ' is-wide' : ''}"
        data-plate-id="${plate.id}"
        aria-label="${t(plate.title)}"
      >
        <div class="plate-stage ${plate.stage}">
          <img
            src="${plate.src}"
            width="${plate.width}"
            height="${plate.height}"
            alt="${t(plate.title)}"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="plate-body">
          <div class="plate-top">
            <span class="mono-label">${t(plate.kicker)}</span>
            <span class="plate-zoom-hint" aria-hidden="true">${t(plate.zoom)}</span>
          </div>
          <h3 class="plate-title">${t(plate.title)}</h3>
          <p class="plate-caption">${t(plate.caption)}</p>
        </div>
      </button>
    `
  ).join('');

  root.querySelectorAll('.proof-plate').forEach((btn) => {
    btn.addEventListener('click', () => {
      const plate = HARDWARE_PLATES.find((p) => p.id === btn.dataset.plateId);
      if (plate) openLightbox(plate);
    });
  });
}

function renderSpecs() {
  const root = document.getElementById('spec-grid');
  root.innerHTML = SPEC_LAYERS.map(
    (layer) => `
      <article class="spec-card">
        <div class="spec-head">
          <span class="spec-icon ${layer.tone}" aria-hidden="true">${layer.code}</span>
          <div>
            <h3>${t(layer.title)}</h3>
            <p>${t(layer.sub)}</p>
          </div>
        </div>
        <div class="spec-rows">
          ${layer.rows
            .map(
              (r) => `
                <div class="spec-row">
                  <div class="spec-key">${t(r.key)}</div>
                  <div class="spec-val">${t(r.val)}</div>
                </div>
              `
            )
            .join('')}
        </div>
      </article>
    `
  ).join('');
}

function renderChannels() {
  const root = document.getElementById('channels-grid');
  root.innerHTML = CHANNELS.map(
    (ch) => `
      <a class="channel-card" href="${ch.url}" target="_blank" rel="noopener noreferrer">
        <div class="channel-top">
          <span class="channel-platform">${t(ch.platform)}</span>
          <span class="channel-arrow" aria-hidden="true">↗</span>
        </div>
        <div class="channel-handle">${ch.handle}</div>
        <div class="channel-stat">${t(ch.stat)}</div>
      </a>
    `
  ).join('');
}

function renderWorks() {
  const root = document.getElementById('works-list');
  root.innerHTML = FEATURED_WORKS.map(
    (w) => `
      <a class="work-row" href="${w.url}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="work-title">${t(w.title)}</div>
          <div class="work-meta">${w.meta}</div>
        </div>
        <span class="work-tag">${w.tag} ↗</span>
      </a>
    `
  ).join('');
}

function renderMilestones() {
  const root = document.getElementById('timeline');
  root.innerHTML = MILESTONES.map(
    (m) => `
      <li class="timeline-item">
        <div class="timeline-date">${m.date}</div>
        <h3 class="timeline-title">${t(m.title)}</h3>
        <p class="timeline-desc">${t(m.desc)}</p>
      </li>
    `
  ).join('');

  const ethosRoot = document.getElementById('ethos-strip');
  ethosRoot.innerHTML = ETHOS.map(
    (e) => `
      <div class="ethos-card">
        <strong>${t(e.title)}</strong>
        <p>${t(e.desc)}</p>
      </div>
    `
  ).join('');
}

function renderAll() {
  applyStaticCopy();
  renderProofBar();
  renderFilterBar();
  renderSystems();
  renderHardwareProof();
  renderSpecs();
  renderChannels();
  renderWorks();
  renderMilestones();
}

const lightbox = document.getElementById('lightbox');
if (lightbox) {
  document.getElementById('lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  setTheme(cur === 'dark' ? 'light' : 'dark');
});

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

initPreferences();
setLang(currentLang);
