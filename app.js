/* Rendu du site à partir des contenus centralisés dans data.js. */
(() => {
  'use strict';
  const d = window.siteData;
  if (!d) {
    const message = document.createElement('div');
    message.className = 'site-data-error';
    message.setAttribute('role', 'alert');
    message.textContent = 'Les contenus du site n’ont pas pu être chargés. Actualise la page ou réessaie plus tard.';
    const main = document.querySelector('main');
    if (main) main.prepend(message);
    else document.body.prepend(message);
    return;
  }
  document.querySelector('.table-scroll').setAttribute('aria-label', d.ui.tableLabel);
  const $ = (id) => document.getElementById(id);
  const text = (id, value) => { if ($(id)) $(id).textContent = value; };
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  $('nav').innerHTML = d.nav.map((item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`).join('');
  text('hero-eyebrow', d.hero.eyebrow); $('hero-title').innerHTML = esc(d.hero.title).replace(/\n/g, '<br>'); text('hero-intro', d.hero.intro);
  $('hero-primary').textContent = d.hero.primary; $('hero-secondary').textContent = d.hero.secondary; text('hero-note', d.hero.note);
  $('facts').innerHTML = d.quickFacts.map((fact, i) => `<div class="fact"><span class="fact-number">0${i + 1}</span><strong>${esc(fact.value)}</strong><span>${esc(fact.label)}</span></div>`).join('');
  text('intro-eyebrow', d.introSection.eyebrow); text('intro-title', d.introSection.title); text('intro-text', d.introSection.text);
  $('specialties').innerHTML = d.specialties.map((s) => `<article class="specialty-card ${esc(s.color)}"><div class="card-top"><span class="tag">${esc(s.tag)}</span><span class="card-index">${s.id === 'llce' ? '01' : '02'}</span></div><h3>${esc(s.title)}</h3><p class="full-name">${esc(s.full)}</p><p>${esc(s.summary)}</p><div class="best-for"><span>ÇA TE PARLE SI…</span><p>${esc(s.bestFor)}</p></div><ul>${s.study.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="skill-line"><b>Tu entraînes :</b> ${esc(s.skills)}</p></article>`).join('');
  text('shared-title', d.shared.title); text('shared-text', d.shared.text);
  text('compare-eyebrow', d.comparison.eyebrow); text('compare-title', d.comparison.title); text('compare-note', d.comparison.note);
  $('comparison').innerHTML = `<thead><tr>${d.comparison.columns.map((c, i) => `<th scope="col"${i === 0 ? ' class="first-col"' : ''}>${esc(c)}</th>`).join('')}</tr></thead><tbody>${d.comparison.rows.map((row) => `<tr>${row.map((cell, i) => `<td${i === 0 ? ' class="first-col"' : ''}>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>`;
  text('program-eyebrow', d.programme.eyebrow); text('program-title', d.programme.title); text('program-intro', d.programme.intro); text('program-notice', d.programme.notice);
  const renderWorks = (list, kind) => list.map((w) => {
    const initial = esc(w.title.trim().charAt(0).toUpperCase());
    return `<article class="work-card"><div class="work-media"><span class="work-fallback" aria-hidden="true">${initial}</span><img class="work-thumb" loading="lazy" decoding="async" alt="" data-wiki="${esc(w.wiki)}"></div><div class="work-body"><span class="work-kind">${kind}</span><h4>${esc(w.title)}</h4><p>${esc(w.author)} · ${esc(w.year)}</p><a href="https://en.wikipedia.org/wiki/${encodeURIComponent(w.wiki.replace(/ /g, '_'))}" target="_blank" rel="noopener noreferrer">${esc(d.programme.linkLabel)} <span aria-hidden="true">↗</span></a></div></article>`;
  }).join('');
  $('program-years').innerHTML = [d.programme.first, d.programme.terminal].map((year) => `<section class="year-block"><div class="year-heading"><div><span class="year-kicker">${esc(d.ui.cycleLabel)}</span><h3>${esc(year.heading)}</h3></div><div><span class="year-dates">${esc(year.years)}</span><a class="source-link" href="${esc(year.url)}" target="_blank" rel="noopener noreferrer">${esc(year.source)} ↗</a></div></div><h4 class="work-group-title">${esc(d.programme.literaryLabel)} <span>${year.literary.length} titres</span></h4><div class="work-grid">${renderWorks(year.literary, d.ui.literatureTag)}</div><h4 class="work-group-title film-title">${esc(d.programme.filmLabel)} <span>${year.films.length} titres</span></h4><div class="work-grid">${renderWorks(year.films, d.ui.filmTag)}</div></section>`).join('');

  const amc = d.programme.amc;
  if (amc && $('program-amc')) {
    const axes = (amc.axes || []).map((group) => `<li><strong>${esc(group.level)}</strong><ul>${group.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></li>`).join('');
    const supports = (amc.supports || []).map((item) => `<li>${esc(item)}</li>`).join('');
    $('program-amc').innerHTML = `<p class="eyebrow">${esc(amc.eyebrow)}</p><h3 id="program-amc-title">${esc(amc.title)}</h3><p>${esc(amc.text)}</p><div class="amc-grid"><section class="amc-subcard"><h4>${esc(amc.axesTitle)}</h4><ul>${axes}</ul></section><section class="amc-subcard"><h4>${esc(amc.supportsTitle)}</h4><ul>${supports}</ul></section></div><a href="${esc(amc.url)}" target="_blank" rel="noopener noreferrer">${esc(amc.linkLabel)} <span aria-hidden="true">↗</span></a>`;
  }

  const thumbnailCacheKey = 'spe-anglais-wikipedia-thumbnails-v2';
  const thumbnailCacheTtl = 7 * 24 * 60 * 60 * 1000;
  let thumbnailCache = {};
  try {
    const stored = JSON.parse(localStorage.getItem(thumbnailCacheKey) || '{}') || {};
    const now = Date.now();
    Object.entries(stored).forEach(([wiki, entry]) => {
      if (entry && Number.isFinite(entry.expiresAt) && entry.expiresAt > now) thumbnailCache[wiki] = entry;
    });
  } catch (_) { thumbnailCache = {}; }
  const saveThumbnail = (wiki, url) => {
    thumbnailCache[wiki] = { url: url || null, expiresAt: Date.now() + thumbnailCacheTtl };
    try { localStorage.setItem(thumbnailCacheKey, JSON.stringify(thumbnailCache)); } catch (_) { /* stockage indisponible */ }
  };
  const loadThumbnail = (img) => {
    if (img.dataset.requested) return;
    img.dataset.requested = 'true';
    const wiki = img.getAttribute('data-wiki');
    if (!wiki) return;
    const show = (url) => {
      if (!url) return;
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
      img.src = url;
      if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
    };
    if (Object.prototype.hasOwnProperty.call(thumbnailCache, wiki)) { show(thumbnailCache[wiki].url); return; }
    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wiki.replace(/ /g, '_'))}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const url = data && data.thumbnail && data.thumbnail.source ? data.thumbnail.source : null;
        saveThumbnail(wiki, url);
        show(url);
      })
      .catch(() => saveThumbnail(wiki, null));
  };
  const workThumbs = document.querySelectorAll('.work-thumb[data-wiki]');
  if ('IntersectionObserver' in window) {
    const thumbnailObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { loadThumbnail(entry.target); observer.unobserve(entry.target); }
      });
    }, { rootMargin: '180px 0px' });
    workThumbs.forEach((img) => thumbnailObserver.observe(img));
  } else {
    workThumbs.forEach(loadThumbnail);
  }
  text('themes-eyebrow', d.themes.eyebrow); text('themes-title', d.themes.title); text('themes-caption', d.themes.caption); $('theme-columns').innerHTML = [d.themes.first, d.themes.second].map((items, i) => `<div class="theme-column"><span>0${i + 1} / ${esc(d.ui.themeCategories[i])}</span><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  text('career-eyebrow', d.careers.eyebrow); text('career-title', d.careers.title); text('career-intro', d.careers.intro); text('career-note', d.careers.note);
  $('career-grid').innerHTML = d.careers.groups.map((group) => `<article class="career-card"><span class="career-icon">${esc(group.icon)}</span><h3>${esc(group.sector)}</h3><ul>${group.roles.map((role) => `<li>${esc(role)}</li>`).join('')}</ul><p>${esc(group.edge)}</p></article>`).join('');
  text('choice-eyebrow', d.choose.eyebrow); text('choice-title', d.choose.title); text('choice-llce', d.choose.llce); text('choice-amc', d.choose.amc); text('choice-conclusion', d.choose.conclusion);
  text('faq-eyebrow', d.ui.faqEyebrow);
  $('faq-title').innerHTML = esc(d.ui.faqTitle).replace(/\n/g, '<br>');
  $('faq-list').innerHTML = d.faq.map((item, i) => `<details class="faq-item"><summary><span class="faq-num">0${i + 1}</span>${esc(item.q)}<span class="faq-plus" aria-hidden="true"></span></summary><p>${esc(item.a)}</p></details>`).join('');

  const toggle = document.querySelector('.menu-toggle');
  toggle.setAttribute('aria-label', d.ui.menuOpen);
  text('footer-updated', d.ui.updated); text('footer-title', d.footer.title); text('footer-text', d.footer.text); $('footer-source').textContent = d.footer.sourceLabel; $('footer-source').href = d.footer.sourceUrl; text('footer-back', d.footer.back);

  const header = document.querySelector('.site-header');
  const closeMenu = (returnFocus = false) => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', d.ui.menuOpen);
    header.classList.remove('nav-open');
    if (returnFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? d.ui.menuOpen : d.ui.menuClose);
    header.classList.toggle('nav-open', !open);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', (event) => {
    if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) closeMenu();
  });

  const navLinks = Array.from(document.querySelectorAll('#nav a'));
  const setActiveLink = (href) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === href);
    });
  };

  $('nav').addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (link) {
      setActiveLink(link.getAttribute('href'));
      closeMenu();
    }
  });

  const sectionTargets = navLinks
    .map((link) => {
      const href = link.getAttribute('href');
      const el = href && href.startsWith('#') ? document.querySelector(href) : null;
      return el ? { href, el } : null;
    })
    .filter(Boolean);

  if (sectionTargets.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const match = sectionTargets.find((item) => item.el === entry.target);
          if (match) setActiveLink(match.href);
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

    sectionTargets.forEach((item) => observer.observe(item.el));
  }
})();
