(() => {
  const T = window.I18N;
  const $ = (s) => document.querySelector(s);

  // Line icons (24x24, stroke). Used for services, values, models, why.
  const P = {
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z"/>',
    network: '<rect x="9" y="2.5" width="6" height="5" rx="1"/><rect x="2.5" y="16.5" width="6" height="5" rx="1"/><rect x="15.5" y="16.5" width="6" height="5" rx="1"/><path d="M12 7.5v4.5M5.5 16.5V12h13v4.5"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    data: '<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>',
    devops: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>',
    erp: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><path d="M17.25 13.5v7.5M13.5 17.25H21"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    design: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    camera: '<rect x="2.5" y="7" width="13" height="9" rx="1.5"/><path d="M15.5 10l6-3v10l-6-3"/><path d="M6 20h7"/>',
    training: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
    neutral: '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    loop: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M13 9l3 3-3 3"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.2c3 .2 5.5 2.3 5.5 5.8"/>',
    flex: '<path d="M4 7h11M4 17h7"/><circle cx="18" cy="7" r="2.5"/><circle cx="14" cy="17" r="2.5"/><path d="M20.5 17H17"/>',
    team: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/>',
    puzzle: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    phone: '<path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    price: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>'
  };
  const icon = (k) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || ''}</svg>`;

  const SERVICES = [['software', 'code'], ['cloud', 'cloud'], ['network', 'network'], ['security', 'shield'], ['data', 'data'], ['devops', 'devops'],
    ['managed', 'headset'], ['erp', 'erp'], ['advisory', 'compass'], ['design', 'design'], ['security2', 'camera'], ['training', 'training']];
  const VALUES = ['neutral', 'loop', 'people', 'lock', 'flex'];
  const MODELS = ['puzzle', 'team', 'gear'];
  const WHYS = ['phone', 'price', 'chat', 'shield'];
  const TECH = ['AWS', 'Microsoft Azure', 'Google Cloud', 'Microsoft 365', 'Google Workspace', 'Linux', 'Windows Server', 'VMware', 'Docker', 'Kubernetes', 'Terraform',
    'Cisco', 'Fortinet', 'MikroTik', 'Ubiquiti', 'Python', 'JavaScript / TypeScript', 'React', 'Node.js', '.NET', 'Flutter', 'PostgreSQL', 'SQL Server', 'Power BI', 'Odoo', 'Salesforce'];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  // The latest Top Touch Invoices version, read from its releases below; until then the
  // "Version {v} ·" part of the text is left out.
  let appVersion = '';
  const fill = (s) => appVersion ? s.replace('{v}', appVersion) : s.replace(/^[^·]*\{v\}[^·]*·\s*/, '');

  function render(lang) {
    const t = (k) => fill((T[lang] && T[lang][k]) || T.en[k] || '');
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const [attr, key] = el.dataset.i18nAttr.split(':'); el.setAttribute(attr, t(key));
    });
    // Each page names its own title key (inv.meta.title, p2.meta.title); the home page uses meta.title.
    document.title = t(document.querySelector('title').dataset.i18n || 'meta.title');
    // The switch is a real link to the other language, so it also works when opened in a new tab.
    const other = lang === 'ar' ? 'en' : 'ar';
    const sw = $('#lang');
    sw.textContent = t('lang.switch');
    sw.setAttribute('href', `?lang=${other}`);
    sw.setAttribute('hreflang', other);
    // Links to other pages of this site carry the language, so Arabic visitors stay in Arabic.
    document.querySelectorAll('a[href^="/"]').forEach((a) => {
      const base = a.dataset.href || (a.dataset.href = a.getAttribute('href'));
      const [pathPart, hash] = base.split('#');
      a.setAttribute('href', lang === 'ar' ? `${pathPart}?lang=ar${hash !== undefined ? `#${hash}` : ''}` : base);
    });

    // Each page only has some of these sections; fill the ones that exist.
    const put = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
    put('#values', VALUES.map((ic, i) => `<div class="value rv">${icon(ic)}<h3>${esc(t(`value.${i + 1}.t`))}</h3><p>${esc(t(`value.${i + 1}.d`))}</p></div>`).join(''));
    put('#svc-grid', SERVICES.map(([k, ic]) => `<article class="svc rv">${icon(ic)}<h3>${esc(t(`svc.${k}.t`))}</h3><p>${esc(t(`svc.${k}.d`))}</p><ul>${
      t(`svc.${k}.l`).split('|').map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join(''));
    put('#steps', [1, 2, 3, 4].map((i) => `<li class="rv"><h3>${esc(t(`how.${i}.t`))}</h3><p>${esc(t(`how.${i}.d`))}</p></li>`).join(''));
    put('#models-grid', MODELS.map((ic, i) => `<div class="model rv">${icon(ic)}<h3>${esc(t(`models.${i + 1}.t`))}</h3><p>${esc(t(`models.${i + 1}.d`))}</p></div>`).join(''));
    put('#tech-chips', TECH.map((x) => `<span class="chip">${esc(x)}</span>`).join(''));
    put('#industries', t('ind.list').split('|').map((x) => `<li class="rv">${esc(x)}</li>`).join(''));
    put('#whys', WHYS.map((ic, i) => `<div class="why rv">${icon(ic)}<h3>${esc(t(`why.${i + 1}.t`))}</h3><p>${esc(t(`why.${i + 1}.d`))}</p></div>`).join(''));
    put('#inv-features', t('inv.features').split('|').map((x) => {
      const [h, d] = x.split('::');
      return `<div class="value rv"><h3>${esc(h)}</h3><p>${esc(d || '')}</p></div>`;
    }).join(''));

    const sel = $('#f-service');
    if (sel) {
      const cur = sel.value;
      sel.innerHTML = `<option value="">${esc(t('contact.service.any'))}</option>` +
        `<option value="zatca-phase-2">${esc(t('svc.p2.t'))}</option>` + SERVICES.map(([k]) => `<option value="${k}">${esc(t(`svc.${k}.t`))}</option>`).join('');
      sel.value = cur;
    }
    reveal();
  }

  // language: ?lang=ar in the URL wins, then the saved choice, then the browser language
  let lang = new URLSearchParams(location.search).get('lang');
  if (!T[lang]) { try { lang = localStorage.getItem('tt-lang'); } catch (e) { lang = null; } }
  if (!T[lang]) lang = (navigator.language || '').startsWith('ar') ? 'ar' : 'en';
  $('#lang').addEventListener('click', (e) => {
    e.preventDefault();
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('tt-lang', lang); } catch (e) {}
    // Keep the address in step, so a copied or bookmarked link opens in this language.
    history.replaceState(null, '', `?lang=${lang}${location.hash}`);
    render(lang);
  });

  // mobile menu
  const links = $('#links'), burger = $('#burger');
  burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', String(o)); });
  links.addEventListener('click', (e) => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });

  // highlight the section in view
  const navObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.querySelectorAll('a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin: '-45% 0px -50% 0px'});
  ['services', 'how', 'models', 'software', 'why', 'contact'].forEach((id) => { const s = document.getElementById(id); if (s) navObs.observe(s); });

  // fade sections in as they scroll into view
  const rvObs = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); }
  }), {rootMargin: '0px 0px -8% 0px'}) : null;
  function reveal() { document.querySelectorAll('.rv:not(.in)').forEach((el) => rvObs ? rvObs.observe(el) : el.classList.add('in')); }

  // contact form: Netlify Forms collects submissions (Netlify dashboard > Forms > contact)
  const form = $('#form');
  if (form) form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach((el) => { const bad = !el.value.trim() || (el.type === 'email' && !el.checkValidity()); el.setAttribute('aria-invalid', String(bad)); if (bad) ok = false; });
    if (!ok) return;
    const note = $('#form-note'), btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    let sent = false;
    try {
      const r = await fetch('/', {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: new URLSearchParams(new FormData(form)).toString()});
      sent = r.ok;
    } catch (err) { sent = false; }
    btn.disabled = false;
    note.hidden = false;
    note.dataset.ok = String(sent);
    note.textContent = T[lang][sent ? 'contact.sent' : 'contact.fail'];
    if (sent) form.reset();
  });

  document.querySelectorAll('#year').forEach((el) => { el.textContent = new Date().getFullYear(); });
  render(lang);

  // the download buttons always fetch the latest release; show which version that is
  if ($('[data-i18n="inv.req"]')) {
    fetch('https://api.github.com/repos/sharjeelz/top-touch-invoices-releases/releases/latest')
      .then((r) => r.ok ? r.json() : null)
      .then((rel) => { if (rel && rel.tag_name) { appVersion = rel.tag_name.replace(/^v/, ''); render(lang); } })
      .catch(() => {});
  }

  // download buttons: put the visitor's own system first
  const ua = navigator.userAgent || '';
  const os = /Mac|iPhone|iPad/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'win' : '';
  if (os) document.querySelectorAll('[data-os]').forEach((a) => {
    const mine = a.dataset.os === os;
    a.classList.toggle('btn-gold', mine); a.classList.toggle('btn-ghost', !mine);
    if (mine) a.parentElement.prepend(a);
  });

  // hero network animation: drifting nodes joined by fine lines, off under reduced motion
  const cv = document.getElementById('net');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, pts = [], raf = 0;
  function size() {
    const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(Math.min(90, W * H / 14000));
    let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    pts = Array.from({length: n}, () => ({x: rnd() * W, y: rnd() * H, vx: (rnd() - .5) * .25, vy: (rnd() - .5) * .25, r: rnd() * 1.6 + .6}));
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    const max = 140;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
        if (d < max) { ctx.strokeStyle = `rgba(150,180,230,${(1 - d / max) * .28})`; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      ctx.fillStyle = i % 9 === 0 ? 'rgba(226,194,122,.9)' : 'rgba(200,220,255,.75)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!still) raf = requestAnimationFrame(frame);
  }
  const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); size(); frame(); });
  ro.observe(cv);
  document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) frame(); });
})();
