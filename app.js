(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  $('#yr').textContent = new Date().getFullYear();

  /* split the name into letters */
  $$('[data-split]').forEach(el => {
    const t = el.textContent; el.textContent = '';
    [...t].forEach((c, i) => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i); s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<i></i>'; s.firstChild.textContent = c; el.append(s); });
  });

  /* storm: particle web + procedural lightning */
  const cv = $('#storm'), ctx = cv.getContext('2d');
  let W, H, dpr, pts = [], bolts = [], flash = 0, mouse = { x: -999, y: -999 };
  const rnd = (a, b) => a + Math.random() * (b - a);
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, W * H / 17000));
    pts = Array.from({ length: n }, () => ({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-.18, .18), vy: rnd(-.12, .12), r: rnd(.7, 1.7) }));
  }
  function bolt(x1, y1, x2, y2, w = 2.4, depth = 0) {
    const segs = [];
    (function split(ax, ay, bx, by, d) {
      if (d === 0) { segs.push([ax, ay, bx, by]); return; }
      const mx = (ax + bx) / 2 + rnd(-1, 1) * Math.hypot(bx - ax, by - ay) * .22;
      const my = (ay + by) / 2 + rnd(-1, 1) * Math.hypot(bx - ax, by - ay) * .08;
      split(ax, ay, mx, my, d - 1); split(mx, my, bx, by, d - 1);
      if (d === 4 && Math.random() < .55 && depth < 2) bolt(mx, my, mx + rnd(-1, 1) * 220, my + rnd(60, 260), w * .55, depth + 1);
    })(x1, y1, x2, y2, 7);
    bolts.push({ segs, w, life: 1, depth });
  }
  function strike(x = rnd(W * .1, W * .9), y = rnd(H * .45, H * .9)) {
    bolt(x + rnd(-120, 120), -20, x, y); flash = .22;
  }
  window.addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; if (fine) { root.style.setProperty('--gx', e.clientX + 'px'); root.style.setProperty('--gy', e.clientY + 'px'); } });
  window.addEventListener('pointerdown', e => { if (!e.target.closest('a,button') && !reduce) strike(e.clientX, e.clientY); });
  $('#strike').addEventListener('click', () => { reduce ? flash = .2 : strike(); });

  let last = 0, next = 0, vis = true;
  document.addEventListener('visibilitychange', () => { vis = !document.hidden; if (vis) requestAnimationFrame(frame); });
  function frame(t) {
    if (!vis) return;
    const dt = Math.min(48, t - last || 16); last = t;
    ctx.clearRect(0, 0, W, H);
    const sc = scrollY / Math.max(1, document.body.scrollHeight - H);
    const g = ctx.createRadialGradient(W * .7, H * (.1 + sc * .3), 0, W * .7, H * .2, Math.max(W, H) * .9);
    g.addColorStop(0, '#141a30'); g.addColorStop(.55, '#090b14'); g.addColorStop(1, '#06070b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const p of pts) {
      if (!reduce) { p.x += p.vx * dt * .06 * 16; p.y += p.vy * dt * .06 * 16; }
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 160 && d > 1 && !reduce) { p.x += dx / d * (160 - d) * .012; p.y += dy / d * (160 - d) * .012; }
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      ctx.fillStyle = 'rgba(180,200,255,.55)'; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.3); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          const near = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 170;
          ctx.strokeStyle = near ? `rgba(255,212,59,${(1 - d / 130) * .55})` : `rgba(143,180,255,${(1 - d / 130) * .16})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    if (!reduce && t > next) { strike(); next = t + rnd(5000, 11000); }
    if (flash > 0) { ctx.fillStyle = `rgba(190,210,255,${flash})`; ctx.fillRect(0, 0, W, H); flash = Math.max(0, flash - dt * .0006); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const b of bolts) {
      ctx.globalAlpha = b.life; ctx.shadowColor = '#ffd43b'; ctx.shadowBlur = 22 * b.life;
      ctx.strokeStyle = '#fff6cf'; ctx.lineWidth = b.w * (.5 + b.life * .5);
      ctx.beginPath(); for (const s of b.segs) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); } ctx.stroke();
      b.life -= dt * (b.depth ? .004 : .0028);
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0; bolts = bolts.filter(b => b.life > 0);
    requestAnimationFrame(frame);
  }
  size(); addEventListener('resize', size);
  requestAnimationFrame(frame);

  /* opening strike, then the name drops in */
  if (!reduce) { setTimeout(() => strike(innerWidth * .32, innerHeight * .55), 150); }
  requestAnimationFrame(() => root.classList.add('go'));

  /* progress bar */
  const bar = $('#bar');
  const prog = () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  addEventListener('scroll', prog, { passive: true }); prog();

  /* reveals */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  const watch = () => $$('.rv:not(.in)').forEach(el => io.observe(el));
  watch();

  /* magnetic buttons */
  if (fine && !reduce) $$('[data-magnet]').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', (e.clientX - r.left - r.width / 2) * .22 + 'px'); b.style.setProperty('--my', (e.clientY - r.top - r.height / 2) * .35 + 'px'); });
    b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
  });

  /* row spotlight (delegated so fetched rows work) */
  document.addEventListener('pointermove', e => { const r = e.target.closest?.('.row'); if (!r) return; const b = r.getBoundingClientRect(); r.style.setProperty('--px', e.clientX - b.left + 'px'); r.style.setProperty('--py', e.clientY - b.top + 'px'); });

  /* live GitHub data */
  const esc = s => (s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const box = $('#repos'), live = $('#live');
  const ago = d => { const m = Math.round((Date.now() - new Date(d)) / 864e5); return m < 1 ? 'today' : m < 31 ? m + 'd ago' : m < 365 ? Math.round(m / 30) + 'mo ago' : Math.round(m / 365) + 'y ago'; };
  Promise.all([
    fetch('https://api.github.com/users/raiden6767').then(r => r.ok ? r.json() : Promise.reject()),
    fetch('https://api.github.com/users/raiden6767/repos?sort=pushed&per_page=100').then(r => r.ok ? r.json() : Promise.reject())
  ]).then(([u, repos]) => {
    const list = repos.filter(r => !r.fork && r.name.toLowerCase() !== 'raiden6767').slice(0, 6);
    live.textContent = `${u.public_repos} public repos · ${u.followers} followers · on GitHub since ${new Date(u.created_at).getFullYear()}`;
    box.setAttribute('aria-busy', 'false');
    box.innerHTML = list.length ? list.map((r, i) => `<a class="row rv${r.description ? ' has-desc' : ''}" style="--d:${i}" href="${esc(r.html_url)}"><h3 class="display">${esc(r.name)}</h3>${r.description ? `<p class="desc">${esc(r.description)}</p>` : ''}<p class="meta mono">${r.language ? `<span class="lang">${esc(r.language)}</span>` : ''}<span>★ ${r.stargazers_count}</span><span>${ago(r.pushed_at)}</span></p></a>`).join('')
      : `<p class="empty">Nothing public here yet beyond the profile. Follow along on <a href="https://github.com/raiden6767">GitHub</a>.</p>`;
    watch();
  }).catch(() => {
    live.textContent = 'GitHub is not answering right now.';
    box.setAttribute('aria-busy', 'false');
    box.innerHTML = `<p class="empty">Couldn't load repositories. They're all on <a href="https://github.com/raiden6767?tab=repositories">github.com/raiden6767</a>.</p>`;
  });
})();
