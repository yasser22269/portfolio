/* Single-page portfolio: hash routes like #/ar/projects/sukna, Arabic and English, dark and light. */
(() => {
  const S = window.SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let lang = 'ar';
  const L = (pair) => (Array.isArray(pair) ? pair[lang === 'ar' ? 0 : 1] : pair);
  const tt = (ar, en) => (lang === 'ar' ? ar : en);
  const href = (p = '') => `#/${lang}${p}`;

  /* Material-style icons */
  const path = {
    search: 'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM2 13h2a1 1 0 0 0 0-2H2a1 1 0 0 0 0 2zm18 0h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2zM11 2v2a1 1 0 0 0 2 0V2a1 1 0 0 0-2 0zm0 18v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-2 0zM5.99 4.58a1 1 0 0 0-1.41 1.41l1.06 1.06a1 1 0 0 0 1.41-1.41L5.99 4.58zm12.37 12.37a1 1 0 0 0-1.41 1.41l1.06 1.06a1 1 0 0 0 1.41-1.41l-1.06-1.06zm1.06-10.96a1 1 0 0 0-1.41-1.41l-1.06 1.06a1 1 0 0 0 1.41 1.41l1.06-1.06zM7.05 18.36a1 1 0 0 0-1.41-1.41l-1.06 1.06a1 1 0 0 0 1.41 1.41l1.06-1.06z',
    moon: 'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z',
    menu: 'M4 18h16a1 1 0 0 0 0-2H4a1 1 0 0 0 0 2zm0-5h16a1 1 0 0 0 0-2H4a1 1 0 0 0 0 2zM3 7a1 1 0 0 0 1 1h16a1 1 0 0 0 0-2H4a1 1 0 0 0-1 1z',
    close: 'M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12 5.7 16.89a1 1 0 1 0 1.41 1.41L12 13.41l4.89 4.89a1 1 0 0 0 1.41-1.41L13.41 12l4.89-4.89a1 1 0 0 0 0-1.4z',
    mail: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-.4 4.25-6.54 4.09a2 2 0 0 1-2.12 0L4.4 8.25a.85.85 0 1 1 .9-1.44L12 11l6.7-4.19a.85.85 0 1 1 .9 1.44z',
    chat: 'M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM7 9h10a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2zm6 5H7a1 1 0 0 1 0-2h6a1 1 0 0 1 0 2zm4-6H7a1 1 0 0 1 0-2h10a1 1 0 0 1 0 2z',
    download: 'M16.59 9H15V4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5H7.41a1 1 0 0 0-.71 1.71l4.59 4.59a1 1 0 0 0 1.41 0l4.59-4.59A1 1 0 0 0 16.59 9zM5 19a1 1 0 0 0 1 1h12a1 1 0 0 0 0-2H6a1 1 0 0 0-1 1z',
    arrow: 'M5 13h11.17l-4.88 4.88a1 1 0 0 0 1.42 1.42l6.59-6.59a1 1 0 0 0 0-1.41l-6.58-6.6a1 1 0 1 0-1.42 1.41L16.17 11H5a1 1 0 0 0 0 2z',
    check: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2.71 14.29L5.7 12.7a1 1 0 0 1 1.41-1.41L10 14.17l6.88-6.88a1 1 0 0 1 1.41 1.41l-7.59 7.59a1 1 0 0 1-1.41 0z',
    plus: 'M18 13h-5v5a1 1 0 0 1-2 0v-5H6a1 1 0 0 1 0-2h5V6a1 1 0 0 1 2 0v5h5a1 1 0 0 1 0 2z',
    api: 'M8.7 15.9 4.8 12l3.9-3.9a1 1 0 0 0-1.4-1.4l-4.59 4.59a1 1 0 0 0 0 1.41l4.59 4.6a1 1 0 0 0 1.4-1.4zm6.6 0 3.9-3.9-3.9-3.9a1 1 0 0 1 1.4-1.4l4.59 4.59a1 1 0 0 1 0 1.41l-4.59 4.6a1 1 0 0 1-1.4-1.4z',
    dashboard: 'M4 13h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1zm0 8h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1zm10 0h6a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1zM13 4v4a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1z',
    card: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-1 14H5a1 1 0 0 1-1-1v-5h16v5a1 1 0 0 1-1 1zm1-10H4V7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v1z',
    bolt: 'M10.67 21h-1l1-7H7.17c-.88 0-.33-.75-.31-.78C8.15 10.94 10.09 7.54 12.68 3h1l-1 7h3.51c.4 0 .62.19.4.66C12.64 17.55 10.67 21 10.67 21z',
    layers: 'M12.6 18.06a1 1 0 0 1-1.2 0l-6.15-4.78a1 1 0 0 0-1.22 0 1 1 0 0 0 0 1.57l6.75 5.25a2 2 0 0 0 2.45 0l6.75-5.25a1 1 0 0 0 0-1.57 1 1 0 0 0-1.22 0l-6.16 4.78zm.63-3.02 6.75-5.25a1 1 0 0 0 0-1.58l-6.75-5.25a2 2 0 0 0-2.45 0L4.03 8.22a1 1 0 0 0 0 1.58l6.75 5.25a2 2 0 0 0 2.45-.01z',
    web: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z',
    external: 'M18 19H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5a1 1 0 0 0 0-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a1 1 0 0 0-2 0v5a1 1 0 0 1-1 1zM14 4a1 1 0 0 0 1 1h2.59l-9.13 9.13a1 1 0 0 0 1.41 1.41L19 6.41V9a1 1 0 0 0 2 0V3h-6a1 1 0 0 0-1 1z',
    pin: 'M12 2a7 7 0 0 0-7 7c0 4.17 4.42 9.92 6.24 12.11a1 1 0 0 0 1.53 0C14.58 18.92 19 13.17 19 9a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z',
    phone: 'M19.23 15.26l-2.54-.29a1.99 1.99 0 0 0-1.64.57l-1.84 1.84a15.05 15.05 0 0 1-6.59-6.59l1.85-1.85c.43-.43.64-1.03.57-1.64l-.29-2.52a2 2 0 0 0-1.99-1.77H5.03c-1.13 0-2.07.94-2 2.07.53 8.54 7.36 15.36 15.89 15.89 1.13.07 2.07-.87 2.07-2v-1.73c.01-1.01-.75-1.86-1.76-1.98z',
    spark: 'M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z',
    code: 'M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z',
  };
  const ic = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path[n]}"/></svg>`;
  /* Brand logos inline, so they show even when the page is opened from disk. */
  const brandPaths = {"apple": "M16.37 1.43c0 1.14-.47 2.23-1.2 3-.8.88-2.1 1.56-3.17 1.47-.13-1.1.42-2.27 1.13-3 .8-.86 2.17-1.5 3.24-1.47zM20.6 17.3c-.55 1.27-.82 1.84-1.53 2.96-1 1.56-2.4 3.5-4.13 3.52-1.54.01-1.94-1-4.03-.99-2.09.01-2.52 1-4.06.99-1.74-.02-3.06-1.77-4.06-3.33C.0 16.1-.3 11 1.46 8.3c1.25-1.92 3.22-3.04 5.07-3.04 1.89 0 3.08 1.03 4.64 1.03 1.52 0 2.44-1.04 4.62-1.04 1.65 0 3.4.9 4.64 2.45-4.08 2.24-3.42 8.07.17 9.6z", "github": "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.7-2.8 5.7-5.5 6 .5.4.9 1 .9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3", "linkedin": "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z", "play": "M3.6 1.3c-.3.3-.5.8-.5 1.4v18.6c0 .6.2 1.1.5 1.4L14 12 3.6 1.3zM15.3 13.3l-2.8 2.9-7.3 7.3 11.9-6.8-1.8-3.4zm5.8-3.1-3.3-1.9L14.6 12l3.2 3.7 3.3-1.9c1.2-.7 1.2-2.9 0-3.6zM5.2.5l7.3 7.3 2.8 2.9 1.8-3.4L5.2.5z", "whatsapp": "M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zM20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z"};
  const brand = (n) => `<svg class="bmask" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${brandPaths[n]}"/></svg>`;

  /* State */
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  let theme = store.get('theme') || 'dark';
  const applyTheme = () => {
    document.documentElement.dataset.theme = theme;
    $('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0E1B2C' : '#ffffff');
  };

  /* Shared pieces */
  const heading = ({ eyebrow, title, sub, center }) => `
    <div class="${center ? 'center' : ''}">
      ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
      <h2 class="h2">${esc(title)}</h2>
      ${sub ? `<p class="sub">${esc(sub)}</p>` : ''}
    </div>`;
  const mono = (p, sz = 40) => p.icon
    ? `<img class="mono" style="--sz:${sz}px;background:#fff" src="assets/shots/${p.icon}.webp" alt="" width="${sz}" height="${sz}" loading="lazy">`
    : `<span class="mono" style="--c:${p.color};--sz:${sz}px" aria-hidden="true">${esc(p.mono)}</span>`;
  const btn = (label, { to, ext, cls = '', icon, brandIcon, attrs = '' } = {}) => {
    const inner = `${brandIcon ? brand(brandIcon) : ''}${icon ? ic(icon, icon === 'arrow' ? 'flip' : '') : ''}<span>${esc(label)}</span>`;
    if (ext) return `<a class="btn ${cls}" href="${ext}" target="_blank" rel="noopener" ${attrs}>${inner}</a>`;
    return `<a class="btn ${cls}" href="${to}" ${attrs}>${inner}</a>`;
  };
  const shotSrc = (n) => `assets/shots/${n}.webp`;

  /* A PHP snippet built from the project's own data, shown where there is no screenshot. */
  const codeWindow = (p, lines = 4) => {
    const stack = p.tech.slice(0, lines === 4 ? 3 : 5).map((t) => `<span class="s">'${esc(t)}'</span>`).join(', ');
    const feats = p.features.slice(0, lines === 4 ? 0 : 3).map((f) => `\n    <span class="s">'${esc(f[1])}'</span>,`).join('');
    return `<div class="code"><div class="browser-bar"><i></i><i></i><i></i></div><pre><span class="c">// ${esc(p.slug)}.php</span>
<span class="k">$project</span> = <span class="s">'${esc(p.name[1])}'</span>;
<span class="k">$stack</span>   = [${stack}];${feats ? `\n<span class="k">$ships</span>   = [${feats}\n];` : ''}
<span class="k">$status</span>  = <span class="v">'${p.link ? 'live' : 'production'}'</span>;</pre></div>`;
  };
  /* A designed cover for projects with no public screenshot. */
  const cover = (p, big = false) => `
    <div class="cover ${big ? 'big' : ''}" style="--c:${p.color}">
      ${mono(p, big ? 72 : 52)}
      <b>${esc(L(p.name))}</b>
      <div class="cover-tech">${p.tech.slice(0, big ? 6 : 3).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </div>`;
  const visual = (p) => {
    if (p.phones) return `<div class="phone"><img src="${shotSrc(p.phones[0])}" alt="${esc(L(p.name))}" loading="lazy"></div>`;
    if (p.shot) return `<div class="browser"><div class="browser-bar"><i></i><i></i><i></i></div><img src="${shotSrc(p.shot)}" alt="${esc(L(p.name))}" loading="lazy"></div>`;
    return cover(p);
  };

  const projectCard = (p, i = 0) => `
    <a class="pcard reveal" style="--c:${p.color};transition-delay:${(i % 3) * 90}ms" href="${href('/projects/' + p.slug)}">
      <div class="pcard-visual">${visual(p)}</div>
      <div class="pcard-body">
        <div class="pcard-title">${mono(p)}<span>${esc(L(p.name))}</span></div>
        <p>${esc(L(p.tagline))}</p>
        <div class="chips"><span class="chip">${esc(L(S.categories[p.category]))}</span>${p.freelance ? `<span class="chip badge-free">${tt('عمل حر', 'Freelance')}</span>` : ''}${p.link ? `<span class="chip plain">${tt('موقع منشور', 'Live')}</span>` : ''}${p.appStore || p.googlePlay ? `<span class="chip plain">${tt('على المتاجر', 'On the stores')}</span>` : ''}</div>
      </div>
    </a>`;

  const serviceCard = (s, i = 0) => `
    <a class="card scard reveal" style="transition-delay:${(i % 3) * 80}ms" href="${href('/services/' + s.slug)}">
      <span class="sicon">${ic(s.icon)}</span>
      <h3>${esc(L(s.title))}</h3>
      <p>${esc(L(s.summary))}</p>
      <span class="more">${tt('التفاصيل', 'Details')} ${ic('arrow', 'flip')}</span>
    </a>`;

  const pageHero = (title, sub, trailing = '') => `
    <section class="band dark on-dark page-hero"><div class="wrap">
      ${heading({ title, sub })}
      ${trailing ? `<div class="trailing">${trailing}</div>` : ''}
    </div></section>`;

  const closingCta = () => `
    <section class="band dark on-dark"><div class="wrap">
      ${heading({ center: true, title: tt('عندك مشروع محتاج باك إند قوي؟', 'Have a project that needs a solid back end?'), sub: tt('ابعتلي فكرتك، وهرد عليك بخطة ومدة واضحين.', "Send me your idea and I'll reply with a clear plan and timeline.") })}
      <div class="btns" style="justify-content:center;margin-top:24px">
        ${btn(tt('ابعت فكرتك', 'Send your idea'), { to: href('/contact'), cls: 'lg' })}
        ${btn(tt('كلمني على واتساب', 'Chat on WhatsApp'), { ext: waLink(), cls: 'lg ghost', brandIcon: 'whatsapp' })}
      </div>
    </div></section>`;

  const waLink = (msg) => `https://wa.me/${S.profile.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;

  /* Pages */
  function home() {
    const orbitLogos = S.techLogos.slice(0, 6);
    const featured = S.projects.filter((p) => p.featured && !p.lead);
    const lead = S.projects.find((p) => p.lead);
    const logs = S.techLogos;
    return `
    <section class="band dark on-dark hero" data-section="hero"><div class="wrap">
      <div class="hero-row">
        <div class="hero-text">
          <span class="pill"><span class="dot"></span>${tt('متاح لمشاريع جديدة', 'Available for new projects')}</span>
          <h1>${tt('ببني <span class="grad">الباك إند</span> اللي بيشغّل منتجك بثقة', 'I build the <span class="grad">back end</span> that runs your product with confidence')}</h1>
          <p class="hero-lead">${tt(
            'أنا ياسر عبد الغني، مطور Back-End بخبرة +3 سنين في PHP و Laravel. ببني APIs ولوحات تحكم، وبربط بوابات الدفع والهوية والمزايا اللحظية لمنصات في اللياقة والعقارات والتجارة الإلكترونية والتوصيل والحجوزات والنشر.',
            "I'm Yasser Abd Elghany, a back-end developer with 3+ years in PHP and Laravel. I build APIs and dashboards, and integrate payments, identity and real-time features for platforms in fitness, real estate, e-commerce, delivery, booking and publishing.")}</p>
          <div class="btns">
            ${btn(tt('شوف أعمالي', 'See my work'), { to: href('/projects'), cls: 'lg', icon: 'arrow' })}
            ${btn(tt('ابدأ مشروعك', 'Start a project'), { to: href('/contact'), cls: 'lg ghost' })}
            ${btn(tt('حمّل الـ CV', 'Download CV'), { ext: S.profile.cv, cls: 'lg ghost', icon: 'download' })}
          </div>
        </div>
        <div class="portrait">
          <div class="ring"></div>
          <img class="photo" src="assets/img/photo.webp" alt="${esc(L(S.profile.name))}" width="430" height="430" fetchpriority="high">
          <div class="orbit">
            ${orbitLogos.map((t, i) => `<div class="orb" style="--i:${i}" title="${t.name}"><span><img src="${t.src}" alt="${t.name}" loading="lazy"></span></div>`).join('')}
          </div>
        </div>
      </div>
      <div class="stats">
        ${S.stats.map((s) => `<div class="stat"><b class="count" data-to="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</b><span>${esc(L(s.label))}</span></div>`).join('')}
      </div>
      <div class="marquee" aria-hidden="true"><div class="marquee-track">
        ${[...logs, ...logs].map((t) => `<span class="tile" title="${t.name}"><img src="${t.src}" alt="" loading="lazy"></span>`).join('')}
      </div></div>
    </div></section>

    <section class="band" data-section="featured"><div class="wrap">
      <div class="reveal">${heading({ eyebrow: tt('أعمال مختارة', 'Selected work'), title: tt('منصات شغالة مع مستخدمين حقيقيين', 'Platforms running with real users'), sub: tt('كل مشروع له صفحة بتشرح المشكلة والحل والتقنيات ودوري فيه.', 'Every project has a page covering the problem, the solution, the stack and my role.') })}</div>
      <div style="height:32px"></div>
      ${spotlight(lead)}
      <div style="height:20px"></div>
      <div class="grid cols-3 max-3" style="--min:255px">${featured.map(projectCard).join('')}</div>
      <div style="height:24px"></div>
      ${btn(tt('كل المشاريع', 'All projects'), { to: href('/projects'), cls: 'ghost' })}
    </div></section>

    <section class="band" data-section="services"><div class="wrap">
      <div class="reveal">${heading({ eyebrow: tt('الخدمات', 'Services'), title: tt('كل اللي منتجك محتاجه من ورا الكواليس', 'Everything your product needs behind the scenes') })}</div>
      <div style="height:30px"></div>
      <div class="grid" style="--min:320px">${S.services.map(serviceCard).join('')}</div>
    </div></section>

    <div class="wrap"><div class="cta-box reveal">
      <div>
        <h2>${tt('عندك فريق موبايل ومحتاج API؟', 'Have a mobile team that needs an API?')}</h2>
        <p>${tt('بكتب عقد API بـ OpenAPI و Postman قبل التنفيذ، عشان الفريقين يشتغلوا بالتوازي.', 'I write an OpenAPI and Postman contract before building, so both teams work in parallel.')}</p>
      </div>
      ${btn(tt('خلينا نتكلم', "Let's talk"), { to: href('/contact'), cls: 'lg navy', icon: 'arrow' })}
    </div></div>

    <section class="band" data-section="integrations"><div class="wrap"><div class="split reveal">
      <div>
        ${heading({ eyebrow: tt('التكاملات', 'Integrations'), title: tt('دفع وهوية ومزايا لحظية شغالة في الإنتاج', 'Payments, identity and real-time in production'), sub: tt('بربط البوابات ورا واجهة واحدة مشتركة، مع Webhooks آمنة وسجل لكل عملية.', 'I connect gateways behind one shared interface, with secure webhooks and a log for every transaction.') })}
        <ul class="checks">
          ${[['Dream Fitness: Tap و Tabby و Tamara و MiSPay مع الاسترداد', 'Dream Fitness: Tap, Tabby, Tamara and MiSPay with refunds'], ['Sukna: توثيق نفاذ ودفع Moyasar وواتساب', 'Sukna: Nafath verification, Moyasar and WhatsApp'], ['Willgo: دفع Paymob لمصر والسعودية وتتبع حي', 'Willgo: Paymob for Egypt and KSA with live tracking'], ['Dream Fitness: شات ومكالمات دعم بـ Reverb و LiveKit', 'Dream Fitness: support chat and calls on Reverb and LiveKit']]
            .map((l) => `<li>${ic('check')}<span>${esc(L(l))}</span></li>`).join('')}
        </ul>
        ${btn(tt('ربط بوابات الدفع', 'Payment integration'), { to: href('/services/payments') })}
      </div>
      <div class="card log">
        <div class="log-head">${ic('spark')}<span>${tt('مثال توضيحي لسجل Webhooks', 'Sample webhook log')}</span></div>
        <div class="log-lines" id="log"></div>
      </div>
    </div></div></section>

    <section class="band alt" data-section="process"><div class="wrap">
      <div class="reveal">${heading({ eyebrow: tt('طريقة الشغل', 'How we work'), title: tt('4 خطوات من الفكرة للإطلاق', 'Four steps from idea to launch') })}</div>
      <div style="height:30px"></div>
      <div class="grid" style="--min:250px">
        ${S.steps.map((s, i) => `<div class="card reveal" style="transition-delay:${i * 80}ms"><span class="step-n">0${i + 1}</span><h3>${esc(L(s.title))}</h3><p>${esc(L(s.body))}</p></div>`).join('')}
      </div>
    </div></section>

    <section class="band" data-section="experience"><div class="wrap reveal">
      ${heading({ eyebrow: tt('الخبرة', 'Experience'), title: tt('خبرة في شركات ومنتجات حقيقية', 'Experience in real teams and products') })}
      <div style="height:26px"></div>
      <div class="grid" style="--min:200px;gap:14px">
        ${S.jobs.map((j) => `<div class="card job" style="padding:18px"><b>${esc(j.company)}</b><div>${esc(L(j.title))}</div><div class="muted">${esc(L(j.period))}</div></div>`).join('')}
      </div>
      <div style="height:22px"></div>
      ${btn(tt('اعرف عني أكتر', 'More about me'), { to: href('/about'), cls: 'ghost' })}
    </div></section>

    <section class="band alt" data-section="faq"><div class="wrap reveal">
      ${heading({ center: true, eyebrow: tt('أسئلة شائعة', 'FAQ'), title: tt('إجابات سريعة', 'Quick answers') })}
      ${faqList()}
    </div></section>
    ${closingCta()}`;
  }

  function spotlight(p) {
    return `
    <a class="spot reveal" style="--c:${p.color}" href="${href('/projects/' + p.slug)}">
      <div class="spot-details">
        <div class="spot-head">${mono(p, 60)}<div><h3>${esc(L(p.name))}</h3>${p.company ? `<div style="color:var(--muted);font-size:14.5px">${esc(p.company)}</div>` : ''}</div></div>
        <div class="spot-tag">${esc(L(p.tagline))}</div>
        <p>${esc(L(p.solution))}</p>
        <div class="chips">${p.tech.slice(0, 6).map((t) => `<span class="chip plain">${esc(t)}</span>`).join('')}</div>
        <div class="btns" style="margin-top:22px"><span class="btn">${tt('تفاصيل المشروع', 'View the project')}</span></div>
      </div>
      <div class="spot-visual">${codeWindow(p, 8)}</div>
    </a>`;
  }

  const faqList = () => `<div class="faq">${S.faqs.map((f) => `<details><summary><span>${esc(L(f.q))}</span>${ic('plus')}</summary><p>${esc(L(f.a))}</p></details>`).join('')}</div>`;

  let filterCat = 'all';
  let query = '';
  function projectsPage() {
    const counts = {};
    S.projects.forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1));
    const freeCount = S.projects.filter((p) => p.freelance).length;
    const cats = Object.keys(S.categories).filter((c) => counts[c]);
    return `
    ${pageHero(tt(`${S.projects.length} مشروع`, `${S.projects.length} projects`), tt('منصات باك إند وتكاملات ومواقع لعملاء في السعودية ومصر وبريطانيا وأمريكا والخليج. فلتر حسب المجال، أو اكتب تقنية زي Filament أو Shopify.', 'Back-end platforms, integrations and websites for clients in Saudi Arabia, Egypt, the UK, the US and the Gulf. Filter by field, or type a technology like Filament or Shopify.'))}
    <section class="band"><div class="wrap">
      <label class="search"><span class="sr-only">${tt('ابحث في المشاريع', 'Search projects')}</span>${ic('search')}<input id="pq" type="search" placeholder="${tt('ابحث في المشاريع', 'Search projects')}" value="${esc(query)}"></label>
      <div class="filters" id="filters">
        <button class="filter ${filterCat === 'all' ? 'on' : ''}" data-cat="all">${tt('الكل', 'All')}<span class="num">${S.projects.length}</span></button>
        <button class="filter ${filterCat === 'freelance' ? 'on' : ''}" data-cat="freelance">${tt('عمل حر', 'Freelance')}<span class="num">${freeCount}</span></button>
        ${cats.map((c) => `<button class="filter ${filterCat === c ? 'on' : ''}" data-cat="${c}">${esc(L(S.categories[c]))}<span class="num">${counts[c]}</span></button>`).join('')}
      </div>
      <div id="plist"></div>
    </div></section>
    ${closingCta()}`;
  }
  function renderProjectList() {
    const q = query.trim().toLowerCase();
    const list = S.projects.filter((p) => {
      if (filterCat === 'freelance' && !p.freelance) return false;
      if (filterCat !== 'all' && filterCat !== 'freelance' && p.category !== filterCat) return false;
      if (!q) return true;
      const hay = [p.name[0], p.name[1], p.tagline[0], p.tagline[1], p.tech.join(' '), p.company || '', p.link || ''].join(' ').toLowerCase();
      return hay.includes(q);
    });
    $('#plist').innerHTML = list.length
      ? `<div class="grid cols-3" style="--min:270px">${list.map(projectCard).join('')}</div>`
      : `<p class="empty">${tt('مفيش مشروع مطابق. جرب كلمة تانية.', 'No matching project. Try another word.')}</p>`;
    observeReveals();
  }

  function projectPage(slug) {
    const p = S.projects.find((x) => x.slug === slug);
    if (!p) return notFound();
    const related = S.projects.filter((x) => x.slug !== p.slug && x.category === p.category).concat(S.projects.filter((x) => x.slug !== p.slug && x.category !== p.category && x.featured)).slice(0, 3);
    const gallery = [
      p.shot ? `<div class="browser" style="width:100%"><div class="browser-bar"><i></i><i></i><i></i></div><img src="${shotSrc(p.shot)}" alt="${esc(L(p.name))}"></div>` : '',
      p.phones ? `<div class="gallery">${p.phones.map((s) => `<div class="phone"><img src="${shotSrc(s)}" alt="${esc(L(p.name))}" loading="lazy"></div>`).join('')}</div>` : '',
      !p.shot && !p.phones ? `<div class="grid" style="--min:300px">${cover(p, true)}${codeWindow(p, 8)}</div>` : '',
    ].join('<div style="height:24px"></div>');
    const story = p.challenge
      ? `<div class="grid" style="--min:340px">
          <div class="card reveal"><p class="label">${tt('التحدي', 'The challenge')}</p><p class="prose">${esc(L(p.challenge))}</p></div>
          <div class="card reveal"><p class="label">${tt('الحل', 'The solution')}</p><p class="prose">${esc(L(p.solution))}</p></div>
        </div>`
      : `<div class="card reveal"><p class="label">${tt('عن المشروع', 'About the project')}</p><p class="prose">${esc(L(p.about))}</p></div>`;
    return `
    <section class="band dark on-dark page-hero" style="--c:${p.color}"><div class="wrap">
      <div class="detail-head">${mono(p, 64)}<div><span class="chip">${esc(L(S.categories[p.category]))}</span>${p.freelance ? ` <span class="chip badge-free">${tt('عمل حر', 'Freelance')}</span>` : ''}</div></div>
      ${heading({ title: L(p.name), sub: L(p.tagline) })}
      <div class="btns trailing">
        ${p.link ? btn(tt('زور الموقع', 'Visit the site'), { ext: p.link, icon: 'external' }) : ''}
        ${p.appStore ? btn('App Store', { ext: p.appStore, cls: p.link ? 'ghost' : '', brandIcon: 'apple' }) : ''}
        ${p.googlePlay ? btn('Google Play', { ext: p.googlePlay, cls: p.link || p.appStore ? 'ghost' : '', brandIcon: 'play' }) : ''}
        ${btn(tt('عايز حاجة زي كده', 'I want something similar'), { to: href('/contact'), cls: p.link || p.appStore || p.googlePlay ? 'ghost' : '' })}
        ${btn(tt('كل المشاريع', 'All projects'), { to: href('/projects'), cls: 'ghost' })}
      </div>
    </div></section>
    <section class="band"><div class="wrap">
      ${story}
      <div style="height:20px"></div>
      <div class="grid" style="--min:340px">
        <div class="card reveal"><p class="label">${tt('اللي اتبنى', 'What was built')}</p>
          <ul class="bullets">${p.features.map((f) => `<li>${ic('check')}<span>${esc(L(f))}</span></li>`).join('')}</ul></div>
        <div class="card reveal"><p class="label">${tt('التقنيات', 'Tech stack')}</p>
          <div class="chips">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
          ${p.role ? `<p class="label" style="margin-top:22px">${tt('دوري', 'My role')}</p><p style="margin:0;line-height:1.6">${esc(L(p.role))}</p>` : ''}
          ${p.company ? `<p class="label" style="margin-top:22px">${tt('العميل', 'Client')}</p><p style="margin:0">${esc(p.company)}</p>` : ''}
        </div>
      </div>
      <div style="height:32px"></div>
      <div class="reveal"><p class="label">${p.shot || p.phones ? tt('صور من المشروع', 'Screenshots') : tt('نظرة على المشروع', 'A look at the project')}</p>${gallery}</div>
    </div></section>
    ${related.length ? `<section class="band alt"><div class="wrap">${heading({ title: tt('مشاريع مشابهة', 'Related projects') })}<div style="height:26px"></div><div class="grid cols-3" style="--min:270px">${related.map(projectCard).join('')}</div></div></section>` : ''}
    ${closingCta()}`;
  }

  function servicesPage() {
    return `
    ${pageHero(tt('خدمات تطوير الباك إند', 'Back-end development services'), tt('من تصميم قاعدة البيانات والـ APIs، للوحات التحكم وبوابات الدفع والمزايا اللحظية، لحد النشر والصيانة.', 'From database and API design to dashboards, payment gateways and real-time features, through deployment and maintenance.'))}
    <section class="band"><div class="wrap"><div class="grid" style="--min:320px">${S.services.map(serviceCard).join('')}</div></div></section>
    <section class="band alt"><div class="wrap">${heading({ title: tt('أسئلة شائعة', 'FAQ') })}${faqList()}</div></section>
    ${closingCta()}`;
  }

  function servicePage(slug) {
    const s = S.services.find((x) => x.slug === slug);
    if (!s) return notFound();
    const rel = s.related.map((r) => S.projects.find((p) => p.slug === r)).filter(Boolean);
    return `
    ${pageHero(L(s.title), L(s.intro), btn(tt('اطلب الخدمة', 'Request this service'), { to: href('/contact?service=' + s.slug), cls: 'lg' }))}
    <section class="band"><div class="wrap">
      ${heading({ title: tt('الخدمة بتشمل', "What's included") })}
      <div style="height:26px"></div>
      <div class="grid" style="--min:260px">${s.includes.map((x, i) => `<div class="card inc reveal" style="transition-delay:${i * 60}ms">${ic('check')}<span>${esc(L(x))}</span></div>`).join('')}</div>
    </div></section>
    ${rel.length ? `<section class="band alt"><div class="wrap">${heading({ title: tt('أمثلة من شغلي', 'Examples of my work') })}<div style="height:26px"></div><div class="grid cols-3" style="--min:270px">${rel.map(projectCard).join('')}</div></div></section>` : ''}
    ${closingCta()}`;
  }

  function aboutPage() {
    return `
    ${pageHero(tt('أنا ياسر عبد الغني', "I'm Yasser Abd Elghany"), tt('مطور Back-End من القاهرة، خريج علوم حاسب من معهد مصر العالي للتجارة والحاسبات. بشتغل على الباك إند كله: من تصميم البيانات والـ APIs للوحات التحكم والتكاملات والنشر.', 'A back-end developer from Cairo and a Computer Science graduate of Misr Higher Institute for Commerce & Computers. I own the whole back end, from data and API design to dashboards, integrations and deployment.'),
      `<div class="btns">${btn(tt('حمّل الـ CV', 'Download CV'), { ext: S.profile.cv, icon: 'download' })}${btn('LinkedIn', { ext: S.profile.linkedin, cls: 'ghost', brandIcon: 'linkedin' })}${btn('GitHub', { ext: S.profile.github, cls: 'ghost', brandIcon: 'github' })}</div>`)}
    <section class="band"><div class="wrap">
      ${heading({ title: tt('الخبرة العملية', 'Work experience') })}
      <div style="height:26px"></div>
      <div class="stack" style="--gap:14px">
        ${S.jobs.map((j) => `<div class="card reveal job">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 16px;align-items:baseline">
            <b>${esc(L(j.title))} · <span style="color:var(--accent)">${esc(j.company)}</span></b>
            <span class="muted">${esc(L(j.period))}</span>
          </div>
          <div class="muted" style="margin:4px 0 12px">${esc(L(j.type))}</div>
          <ul class="bullets">${j.points.map((pt) => `<li>${ic('check')}<span style="color:var(--muted)">${esc(L(pt))}</span></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </div></section>
    <section class="band alt"><div class="wrap">
      ${heading({ title: tt('المهارات', 'Skills') })}
      <div style="height:26px"></div>
      <div class="grid" style="--min:270px">
        ${S.skillGroups.map((g) => `<div class="card reveal"><p class="label" style="font-size:16px">${esc(L(g.title))}</p><div class="chips">${g.items.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div></div>`).join('')}
      </div>
    </div></section>
    <section class="band"><div class="wrap"><div class="grid" style="--min:300px">
      <div class="card reveal"><p class="label">${tt('التعليم', 'Education')}</p><p style="margin:0;line-height:1.7;color:var(--muted)">${tt('بكالوريوس علوم الحاسب، معهد مصر العالي للتجارة والحاسبات (2018 – 2022). تقدير جيد جدًا (80.46%)، والترتيب 15 على الدفعة.', "Bachelor's in Computer Science, Misr Higher Institute for Commerce & Computers (2018 – 2022). Very Good (80.46%), ranked 15th in class.")}</p></div>
      <div class="card reveal"><p class="label">${tt('المسابقات', 'Competitions')}</p><p style="margin:0;line-height:1.7;color:var(--muted)">${tt('المركز الأول في تصفيات MET Academy لمسابقة ECPC عامي 2020 و2021، والمشاركة في ECPC في السنتين.', 'First place in the MET Academy ECPC qualifiers in 2020 and 2021, and an ECPC participant both years.')}</p></div>
      <div class="card reveal"><p class="label">${tt('الكورسات', 'Courses')}</p><p style="margin:0;line-height:1.7;color:var(--muted)">${tt('Backend Development من شركة إبداع (2020، 3 شهور)، و Frontend Development من شركة إبداع (2018، 3 شهور).', 'Backend Development, Ibda3 Company (2020, three months), and Frontend Development, Ibda3 Company (2018, three months).')}</p></div>
    </div></div></section>
    ${closingCta()}`;
  }

  function contactPage(params) {
    const service = params.get('service') || '';
    const cards = [
      { icon: 'mail', title: tt('الإيميل', 'Email'), value: S.profile.email, to: `mailto:${S.profile.email}` },
      { brandIcon: 'whatsapp', title: 'WhatsApp', value: S.profile.phone, to: waLink(tt('السلام عليكم يا ياسر، شوفت موقعك وعايز أتكلم عن مشروع.', 'Hi Yasser, I saw your website and want to talk about a project.')) },
      { brandIcon: 'linkedin', title: 'LinkedIn', value: 'in/yasser22269', to: S.profile.linkedin },
      { icon: 'pin', title: tt('الموقع', 'Location'), value: L(S.profile.location) + tt(' · عن بُعد لأي مكان', ' · Remote worldwide') },
    ];
    return `
    ${pageHero(tt('خلينا نبني مشروعك', "Let's build your project"), tt('ابعتلي فكرتك أو احتياجك، وهرد عليك خلال يوم عمل بخطة واضحة.', "Send me your idea or need, and I'll reply within one business day with a clear plan."))}
    <section class="band"><div class="wrap"><div class="split" style="align-items:start">
      <div class="stack" style="--gap:12px">
        ${cards.map((c) => {
          const inner = `<span class="sicon">${c.icon ? ic(c.icon) : brand(c.brandIcon)}</span><div><b>${esc(c.title)}</b><span>${esc(c.value)}</span></div>`;
          if (!c.to) return `<div class="card ccard">${inner}</div>`;
          return `<a class="card ccard" href="${c.to}" ${c.to.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${inner}</a>`;
        }).join('')}
      </div>
      <form class="card form" id="cform" novalidate>
        <div class="row">
          <div class="field"><label for="f-name">${tt('الاسم *', 'Name *')}</label><input class="input" id="f-name" name="name" required autocomplete="name"></div>
          <div class="field"><label for="f-email">${tt('الإيميل *', 'Email *')}</label><input class="input" id="f-email" name="email" type="email" required autocomplete="email"></div>
        </div>
        <div class="row">
          <div class="field"><label for="f-phone">${tt('رقم الموبايل', 'Phone number')}</label><input class="input" id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
          <div class="field"><label for="f-service">${tt('الخدمة', 'Service')}</label><select class="input" id="f-service" name="service">
            <option value="">${tt('اختار خدمة', 'Choose a service')}</option>
            ${S.services.map((s) => `<option value="${s.slug}" ${s.slug === service ? 'selected' : ''}>${esc(L(s.title))}</option>`).join('')}
            <option value="other">${tt('حاجة تانية', 'Something else')}</option>
          </select></div>
        </div>
        <div class="field"><label for="f-msg">${tt('فكرتك *', 'Your idea *')}</label><textarea class="input" id="f-msg" name="message" required placeholder="${tt('احكيلي عن المشروع: إيه المطلوب، وفيه تطبيق أو موقع موجود؟', 'Tell me about the project: what is needed, and is there an existing app or site?')}"></textarea></div>
        <input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off">
        <div id="fmsg"></div>
        <button class="btn lg" type="submit">${tt('ابعت الرسالة', 'Send message')}</button>
      </form>
    </div></div></section>`;
  }

  function bindContact() {
    const form = $('#cform');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = $('#fmsg');
      const data = Object.fromEntries(new FormData(form));
      if (data._honey) return;
      if (!data.name.trim() || !data.message.trim() || !/^\S+@\S+\.\S+$/.test(data.email)) {
        msg.innerHTML = `<div class="form-msg">${tt('اكتب الاسم وإيميل صحيح وفكرتك.', 'Please enter your name, a valid email and your idea.')}</div>`;
        return;
      }
      const button = form.querySelector('button[type=submit]');
      button.disabled = true;
      button.textContent = tt('جاري الإرسال...', 'Sending...');
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${S.profile.email}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, _subject: `Portfolio: ${data.name}`, _template: 'table', _honey: undefined }),
        });
        if (!res.ok) throw new Error();
        form.innerHTML = `<div class="form-msg">${tt('وصلتني رسالتك، هرد عليك قريب.', "Got your message. I'll reply soon.")}</div>`;
      } catch {
        const body = `${data.message}\n\n${data.name}\n${data.email}\n${data.phone || ''}`;
        msg.innerHTML = `<div class="form-msg">${tt('الإرسال ما نجحش. كمّل من هنا:', "Sending failed. Finish from here:")} <a style="color:var(--accent);font-weight:700" href="mailto:${S.profile.email}?subject=${encodeURIComponent('Portfolio: ' + data.name)}&body=${encodeURIComponent(body)}">${tt('ابعت بالإيميل', 'Send by email')}</a> · <a style="color:var(--accent);font-weight:700" target="_blank" rel="noopener" href="${waLink(body)}">WhatsApp</a></div>`;
        button.disabled = false;
        button.textContent = tt('ابعت الرسالة', 'Send message');
      }
    });
  }

  const notFound = () => `${pageHero(tt('الصفحة دي مش موجودة', 'Page not found'), tt('ممكن الرابط اتغير. ارجع للرئيسية أو شوف أعمالي.', 'The link may have changed. Go home or see my work.'), `<div class="btns">${btn(tt('الرئيسية', 'Home'), { to: href('') })}${btn(tt('أعمالي', 'Work'), { to: href('/projects'), cls: 'ghost' })}</div>`)}`;

  /* Shell */
  function shell() {
    const otherLang = lang === 'ar' ? 'en' : 'ar';
    $('#app').innerHTML = `
      <div class="progress" id="progress"></div>
      <header class="header"><div class="wrap">
        <a class="logo" href="${href('')}" aria-label="${esc(L(S.profile.name))}"><span class="logo-mark">YA</span><span class="logo-name">${esc(L(S.profile.short))}</span></a>
        <nav class="nav only-wide" aria-label="${tt('القائمة الرئيسية', 'Main')}">${S.nav.map((n) => `<a href="${href(n.path)}" data-path="${n.path}">${esc(L(n.label))}</a>`).join('')}</nav>
        <span class="spacer only-narrow" style="display:block"></span>
        <button class="hicon" id="open-palette" aria-label="${tt('بحث', 'Search')}" title="${tt('بحث', 'Search')} (Ctrl+K)">${ic('search')}</button>
        <a class="hicon txt" id="lang-switch" href="#" aria-label="${otherLang === 'en' ? 'English' : 'العربية'}">${lang === 'ar' ? 'EN' : 'ع'}</a>
        <button class="hicon" id="theme" aria-label="${tt('تغيير المظهر', 'Toggle theme')}">${ic(theme === 'dark' ? 'sun' : 'moon')}</button>
        ${btn(tt('ابدأ مشروعك', 'Start a project'), { to: href('/contact'), cls: 'only-wide' })}
        <button class="hicon only-narrow" id="open-menu" aria-label="${tt('القائمة', 'Menu')}">${ic('menu')}</button>
      </div></header>
      <main id="main"></main>
      <footer class="footer on-dark"><div class="wrap">
        <div class="footer-top">
          <div class="footer-about">
            <b>${esc(L(S.profile.name))}</b>
            <p>${tt('ببني الباك إند اللي بيشغّل المنصات والتطبيقات: APIs ولوحات تحكم ودفع ومزايا لحظية.', 'I build the back ends that run platforms and apps: APIs, dashboards, payments and real-time features.')}</p>
            <div class="socials">
              <a href="${S.profile.github}" target="_blank" rel="noopener" aria-label="GitHub">${brand('github')}</a>
              <a href="${S.profile.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${brand('linkedin')}</a>
              <a href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${brand('whatsapp')}</a>
            </div>
          </div>
          <nav class="footer-links">${S.nav.map((n) => `<a href="${href(n.path)}">${esc(L(n.label))}</a>`).join('')}<a href="${S.profile.cv}" target="_blank" rel="noopener">CV</a></nav>
        </div>
        <hr>
        <small>© ${new Date().getFullYear()} ${esc(L(S.profile.name))}. ${tt('كل الحقوق محفوظة.', 'All rights reserved.')}</small>
      </div></footer>
      <div class="dock" id="dock">
        <a class="dock-btn dock-item" style="--c:#EA4335" href="mailto:${S.profile.email}" data-label="${tt('الإيميل', 'Email')}" aria-label="${tt('الإيميل', 'Email')}">${ic('mail')}</a>
        <a class="dock-btn dock-item" style="--c:#24292F" href="${S.profile.github}" target="_blank" rel="noopener" data-label="GitHub" aria-label="GitHub">${brand('github')}</a>
        <a class="dock-btn dock-item" style="--c:#0A66C2" href="${S.profile.linkedin}" target="_blank" rel="noopener" data-label="LinkedIn" aria-label="LinkedIn">${brand('linkedin')}</a>
        <a class="dock-btn dock-item" style="--c:#25D366" href="${waLink(tt('السلام عليكم يا ياسر، شوفت موقعك وعايز أتكلم عن مشروع.', 'Hi Yasser, I saw your website and want to talk about a project.'))}" target="_blank" rel="noopener" data-label="WhatsApp" aria-label="WhatsApp">${brand('whatsapp')}</a>
        <button class="dock-btn dock-toggle" id="dock-toggle" style="--c:#25D366" aria-label="${tt('تواصل معي', 'Contact me')}">${ic('chat')}</button>
      </div>
      <div class="menu" id="menu" role="dialog" aria-modal="true">
        <div class="menu-top"><button class="hicon" id="close-menu" aria-label="${tt('إغلاق', 'Close')}">${ic('close')}</button></div>
        <nav>${S.nav.map((n) => `<a href="${href(n.path)}">${esc(L(n.label))}</a>`).join('')}</nav>
        ${btn(tt('ابدأ مشروعك', 'Start a project'), { to: href('/contact'), cls: 'lg' })}
      </div>
      <div class="palette" id="palette" role="dialog" aria-modal="true" aria-label="${tt('بحث', 'Search')}">
        <div class="palette-box">
          <label class="search"><span class="sr-only">${tt('بحث', 'Search')}</span>${ic('search')}<input id="palette-q" type="search" placeholder="${tt('ابحث عن صفحة أو مشروع أو تقنية', 'Search pages, projects or tech')}" autocomplete="off"></label>
          <div class="palette-list" id="palette-list"></div>
          <div class="palette-hint"><kbd>↑</kbd> <kbd>↓</kbd> ${tt('للتنقل', 'to move')} · <kbd>Enter</kbd> ${tt('للفتح', 'to open')} · <kbd>Esc</kbd> ${tt('للإغلاق', 'to close')}</div>
        </div>
      </div>`;

    $('#theme').addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      store.set('theme', theme);
      applyTheme();
      $('#theme').innerHTML = ic(theme === 'dark' ? 'sun' : 'moon');
    });
    $('#lang-switch').addEventListener('click', (e) => {
      e.preventDefault();
      const rest = location.hash.replace(/^#\/(ar|en)/, '');
      store.set('lang', otherLang);
      location.hash = `#/${otherLang}${rest}`;
    });
    const menu = $('#menu');
    $('#open-menu').addEventListener('click', () => menu.classList.add('open'));
    $('#close-menu').addEventListener('click', () => menu.classList.remove('open'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.classList.remove('open'); });
    $('#dock-toggle').addEventListener('click', () => {
      const d = $('#dock');
      d.classList.toggle('open');
      $('#dock-toggle').innerHTML = ic(d.classList.contains('open') ? 'close' : 'chat');
      $('#dock-toggle').style.setProperty('--c', d.classList.contains('open') ? '#0E1B2C' : '#25D366');
    });
    bindPalette();
  }

  /* Command palette */
  let paletteItems = [];
  let paletteIndex = 0;
  function paletteData() {
    return [
      ...S.nav.map((n) => ({ label: L(n.label), hint: tt('صفحة', 'Page'), to: href(n.path), lead: ic('arrow', 'flip') })),
      ...S.projects.map((p) => ({ label: L(p.name), hint: L(S.categories[p.category]), to: href('/projects/' + p.slug), lead: mono(p, 32), extra: [p.name[0], p.name[1], p.tech.join(' '), L(p.tagline)].join(' ') })),
      ...S.services.map((s) => ({ label: L(s.title), hint: tt('خدمة', 'Service'), to: href('/services/' + s.slug), lead: `<span class="sicon" style="width:32px;height:32px;border-radius:10px">${ic(s.icon)}</span>` })),
      { label: tt('حمّل الـ CV', 'Download CV'), hint: 'PDF', to: S.profile.cv, ext: true, lead: ic('download') },
      { label: 'WhatsApp', hint: S.profile.phone, to: waLink(), ext: true, lead: brand('whatsapp') },
    ];
  }
  function renderPalette() {
    const q = $('#palette-q').value.trim().toLowerCase();
    paletteItems = paletteData().filter((i) => !q || (i.label + ' ' + (i.extra || '') + ' ' + i.hint).toLowerCase().includes(q)).slice(0, 12);
    paletteIndex = Math.min(paletteIndex, Math.max(0, paletteItems.length - 1));
    $('#palette-list').innerHTML = paletteItems.length
      ? paletteItems.map((i, n) => `<div class="palette-item ${n === paletteIndex ? 'on' : ''}" data-n="${n}">${i.lead}<span>${esc(i.label)}</span><small>${esc(i.hint)}</small></div>`).join('')
      : `<p class="empty">${tt('مفيش نتايج', 'No results')}</p>`;
  }
  function openPalette() {
    $('#palette').classList.add('open');
    $('#palette-q').value = '';
    paletteIndex = 0;
    renderPalette();
    setTimeout(() => $('#palette-q').focus(), 10);
  }
  const closePalette = () => $('#palette').classList.remove('open');
  function go(item) {
    closePalette();
    if (item.ext) window.open(item.to, '_blank', 'noopener');
    else location.hash = item.to;
  }
  function bindPalette() {
    $('#open-palette').addEventListener('click', openPalette);
    $('#palette').addEventListener('click', (e) => {
      const it = e.target.closest('.palette-item');
      if (it) go(paletteItems[+it.dataset.n]);
      else if (e.target.id === 'palette') closePalette();
    });
    $('#palette-q').addEventListener('input', () => { paletteIndex = 0; renderPalette(); });
    $('#palette-q').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { paletteIndex = Math.min(paletteIndex + 1, paletteItems.length - 1); renderPalette(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { paletteIndex = Math.max(paletteIndex - 1, 0); renderPalette(); e.preventDefault(); }
      if (e.key === 'Enter' && paletteItems[paletteIndex]) go(paletteItems[paletteIndex]);
    });
  }
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    if (e.key === 'Escape') { closePalette(); $('#menu')?.classList.remove('open'); }
  });

  /* Effects */
  let revealObserver;
  function observeReveals() {
    revealObserver ||= new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
    }), { rootMargin: '0px 0px -6% 0px' });
    $$('.reveal:not(.in)').forEach((el) => revealObserver.observe(el));
  }
  function countUp() {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('.count').forEach((el) => {
      const to = +el.dataset.to, suffix = el.dataset.suffix;
      if (calm) { el.textContent = to + suffix; return; }
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - start) / 1400);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suffix;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
  let logTimer;
  function webhookLog() {
    clearInterval(logTimer);
    const box = $('#log');
    if (!box) return;
    const lines = [
      ['POST', '/webhooks/tabby', 'payment.authorized', 200],
      ['POST', '/api/v1/subscriptions', 'created', 201],
      ['POST', '/webhooks/tap', 'charge.captured', 200],
      ['GET', '/api/v1/units?project=12', 'ok', 200],
      ['POST', '/webhooks/tamara', 'order.approved', 200],
      ['POST', '/api/v1/refunds', 'queued', 202],
      ['POST', '/nafath/callback', 'verified', 200],
      ['POST', '/webhooks/shopify', 'products/update', 200],
    ];
    let n = 0;
    const add = () => {
      const [m, p, ev, st] = lines[n % lines.length];
      const el = document.createElement('div');
      el.className = 'log-line';
      el.innerHTML = `<span class="m">${m}</span><span class="p">${p} <span style="color:var(--muted)">${ev}</span></span><span class="st ${st === 202 ? 'w' : ''}">${st}</span>`;
      box.appendChild(el);
      while (box.children.length > 6) box.firstElementChild.remove();
      n++;
    };
    for (let i = 0; i < 3; i++) add();
    logTimer = setInterval(() => (document.body.contains(box) ? add() : clearInterval(logTimer)), 1900);
  }
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const bar = $('#progress');
    if (bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* Router */
  function route() {
    const raw = location.hash.replace(/^#/, '') || '';
    const [pathPart, qs = ''] = raw.split('?');
    const seg = pathPart.split('/').filter(Boolean);
    if (seg[0] !== 'ar' && seg[0] !== 'en') {
      const pref = store.get('lang') || 'ar';
      location.replace(`#/${pref}${seg.length ? '/' + seg.join('/') : ''}`);
      return;
    }
    const langChanged = seg[0] !== lang || !$('#main');
    lang = seg[0];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (langChanged) shell();

    const [, page, slug] = seg;
    const params = new URLSearchParams(qs);
    let html, title;
    const name = L(S.profile.name);
    if (!page) { html = home(); title = `${name} | ${L(S.profile.role)}`; }
    else if (page === 'projects' && slug) { const p = S.projects.find((x) => x.slug === slug); html = projectPage(slug); title = `${p ? L(p.name) : '404'} | ${name}`; }
    else if (page === 'projects') { html = projectsPage(); title = `${tt('أعمالي', 'Work')} | ${name}`; }
    else if (page === 'services' && slug) { const s = S.services.find((x) => x.slug === slug); html = servicePage(slug); title = `${s ? L(s.title) : '404'} | ${name}`; }
    else if (page === 'services') { html = servicesPage(); title = `${tt('الخدمات', 'Services')} | ${name}`; }
    else if (page === 'about') { html = aboutPage(); title = `${tt('عنّي', 'About')} | ${name}`; }
    else if (page === 'contact') { html = contactPage(params); title = `${tt('تواصل', 'Contact')} | ${name}`; }
    else { html = notFound(); title = `404 | ${name}`; }

    const main = $('#main');
    main.innerHTML = html;
    main.style.animation = 'none'; void main.offsetWidth; main.style.animation = '';
    document.title = title;
    $$('.nav a').forEach((a) => {
      const p = a.dataset.path;
      a.classList.toggle('active', p === '' ? !page : Boolean(page) && ('/' + page).startsWith(p));
    });
    scrollTo({ top: 0, behavior: 'instant' });
    observeReveals();
    countUp();
    webhookLog();
    onScroll();
    if (page === 'projects' && !slug) {
      renderProjectList();
      $('#pq').addEventListener('input', (e) => { query = e.target.value; renderProjectList(); });
      $('#filters').addEventListener('click', (e) => {
        const b = e.target.closest('.filter');
        if (!b) return;
        filterCat = b.dataset.cat;
        $$('.filter').forEach((x) => x.classList.toggle('on', x === b));
        renderProjectList();
      });
    }
    if (page === 'contact') bindContact();
  }

  applyTheme();
  addEventListener('hashchange', route);
  route();
})();
