import {
  UI_COPY,
  KPI_CARDS,
  PITCH_HTML,
  S01_FILTERS,
  S01_PROJECTS,
  OSS_REPOS,
  INHOUSE_SYSTEMS,
  HARDWARE_PLATES,
  CREATIVE_HIGHLIGHTS,
  CHANNELS,
  FEATURED_WORKS,
  HONORS,
  SKILL_CARDS,
  EXEC_BANNER,
} from './data.js';

let currentLang = 'zh';
let currentCat = 'all';

const t = (val) => (typeof val === 'string' ? val : val[currentLang] || val.zh);

function initPreferences() {
  try {
    const saved = localStorage.getItem('shizi_resume_lang');
    if (saved === 'zh' || saved === 'en') {
      currentLang = saved;
    }
  } catch (e) {}
}

function setTheme(next) {
  document.documentElement.setAttribute('data-theme', next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#0F141C' : '#FFFFFF');
  try {
    localStorage.setItem('shizi_resume_theme', next);
  } catch (e) {}
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  try {
    localStorage.setItem('shizi_resume_lang', lang);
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
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
}

function renderTopCards() {
  document.getElementById('kpi-row').innerHTML = KPI_CARDS.map(
    (c) => `
      <div class="kpi-card${c.crimson ? ' is-crimson' : ''}">
        <div class="kpi-num">${t(c.num)}</div>
        <div class="kpi-desc">${t(c.desc)}</div>
      </div>
    `
  ).join('');

  document.getElementById('pitch-callout').innerHTML = PITCH_HTML[currentLang];
}

function renderS01Filters() {
  const root = document.getElementById('s01-filters');
  root.innerHTML = S01_FILTERS.map((f) => {
    const count =
      f.id === 'all'
        ? S01_PROJECTS.length
        : S01_PROJECTS.filter((p) => p.cat === f.id).length;
    const active = f.id === currentCat;
    return `
      <button
        type="button"
        class="filter-tab${active ? ' is-active' : ''}"
        role="tab"
        aria-selected="${active ? 'true' : 'false'}"
        data-cat="${f.id}"
      >
        <span>${t(f.label)}</span>
        <span class="filter-count">${count}</span>
      </button>
    `;
  }).join('');

  root.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCat = btn.dataset.cat;
      renderS01Filters();
      renderS01List();
    });
  });
}

function renderS01List() {
  const root = document.getElementById('s01-list');
  const items =
    currentCat === 'all'
      ? S01_PROJECTS
      : S01_PROJECTS.filter((p) => p.cat === currentCat);

  root.innerHTML = items
    .map((p) => {
      const bullets = p.bullets[currentLang].map((b) => `<li>${b}</li>`).join('');
      const links = p.links.length
        ? `<div class="proj-links">${p.links
            .map(
              (l) =>
                `<a class="inline-action" href="${l.url}" target="_blank" rel="noopener noreferrer">${t(l.label)}</a>`
            )
            .join('')}</div>`
        : '';

      return `
        <article class="proj-card">
          <div class="proj-head">
            <div class="proj-title-wrap">
              <h3 class="proj-title">${t(p.title)}</h3>
              <span class="proj-role">${t(p.role)}</span>
            </div>
            <span class="proj-date">${t(p.date)}</span>
          </div>
          <ul class="proj-bullets">${bullets}</ul>
          ${links}
        </article>
      `;
    })
    .join('');
}

function renderS02() {
  document.getElementById('s02-oss').innerHTML = OSS_REPOS.map(
    (r) => `
      <article class="oss-card${r.flagship ? ' is-flagship' : ''}">
        <div class="oss-top">
          <span class="oss-name">${r.name}</span>
          <span class="pill ${r.pill.cls}">${t(r.pill)}</span>
        </div>
        <p class="oss-desc">${t(r.desc)}</p>
        <div class="oss-metrics">
          ${r.metrics.map((m) => `<span class="m-chip">${m}</span>`).join('')}
        </div>
        <div class="oss-foot">
          ${r.links
            .map(
              (l) =>
                `<a class="inline-action" href="${l.url}" target="_blank" rel="noopener noreferrer">${t(l.label)}</a>`
            )
            .join('')}
        </div>
      </article>
    `
  ).join('');

  document.getElementById('s02-inhouse').innerHTML = INHOUSE_SYSTEMS.map(
    (item) => `
      <article class="inhouse-card">
        <span class="pill ${item.pill.cls}">${t(item.pill)}</span>
        <h3>${t(item.title)}</h3>
        <p>${t(item.desc)}</p>
      </article>
    `
  ).join('');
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

function renderS03() {
  const root = document.getElementById('proof-gallery');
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
            <span class="mono-kicker">${t(plate.kicker)}</span>
            <span class="plate-zoom" aria-hidden="true">${t(plate.zoom)}</span>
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

function renderS04() {
  document.getElementById('s04-creative').innerHTML = CREATIVE_HIGHLIGHTS.map(
    (c) => `
      <article class="creative-card">
        <h3><span class="pill ${c.pill.cls}">${t(c.pill)}</span>${t(c.title)}</h3>
        <p>${t(c.desc)}</p>
      </article>
    `
  ).join('');

  document.getElementById('s04-channels').innerHTML = CHANNELS.map((ch) =>
    ch.url
      ? `
      <a class="channel-card" href="${ch.url}" target="_blank" rel="noopener noreferrer">
        <div class="channel-top">
          <span>${t(ch.platform)}</span>
          <span class="channel-arrow" aria-hidden="true">↗</span>
        </div>
        <div class="channel-handle">${ch.handle}</div>
        <div class="channel-stat">${t(ch.stat)}</div>
      </a>
    `
      : `
      <div class="channel-card is-static">
        <div class="channel-top">
          <span>${t(ch.platform)}</span>
        </div>
        <div class="channel-handle">${ch.handle}</div>
        <div class="channel-stat">${t(ch.stat)}</div>
      </div>
    `
  ).join('');

  document.getElementById('s04-works').innerHTML = FEATURED_WORKS.map(
    (w) => `
      <a class="work-row" href="${w.url}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="work-title">${t(w.title)}</div>
          <div class="work-meta">${w.meta}</div>
        </div>
        <span class="work-tag">${w.tag}</span>
      </a>
    `
  ).join('');
}

function renderS05() {
  document.getElementById('s05-honors').innerHTML = HONORS.map(
    (h) => `
      <div class="honor-row">
        <div><span class="pill ${h.pill.cls}">${t(h.pill)}</span>${h.text[currentLang]}</div>
        <span class="honor-date">${h.date}</span>
      </div>
    `
  ).join('');

  document.getElementById('s05-skills').innerHTML = SKILL_CARDS.map(
    (s) => `
      <article class="skill-card${s.crimson ? ' is-crimson' : ''}">
        <h3>${t(s.title)}</h3>
        <div>${t(s.body)}</div>
      </article>
    `
  ).join('');

  const b = EXEC_BANNER[currentLang];
  document.getElementById('s05-banner').innerHTML = `
    <div class="exec-banner-title">
      <span class="exec-dot" aria-hidden="true"></span>
      <span>${b.title}</span>
    </div>
    <p>${b.body}</p>
  `;
}

function renderAll() {
  applyStaticCopy();
  renderTopCards();
  renderS01Filters();
  renderS01List();
  renderS02();
  renderS03();
  renderS04();
  renderS05();
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  setTheme(cur === 'dark' ? 'light' : 'dark');
});

document.getElementById('print-btn').addEventListener('click', () => {
  window.print();
});

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

const lightbox = document.getElementById('lightbox');
if (lightbox) {
  document.getElementById('lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}

initPreferences();
setLang(currentLang);
