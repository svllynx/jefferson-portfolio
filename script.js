/* =====================================================================
   Jefferson Sevillano — Video Editor portfolio
   Vanilla JS, no build step. Videos are configured in videos.js.
   ===================================================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

$('#year').textContent = new Date().getFullYear();
requestAnimationFrame(() => document.body.classList.add('loaded'));

/* ===== Mobile menu (hamburger morph + staggered reveal) ===== */
const burger = $('#burger');
const menu = $('#menu');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.classList.toggle('locked', open);
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ===== Hero: live SMPTE timecode (23.976 → 24 frame count) ===== */
const tcEl = $('#timecode');
const pad = n => String(n).padStart(2, '0');
const t0 = performance.now();
function tick(now) {
  const frames = Math.floor(((now - t0) / 1000) * 24);
  const f = frames % 24, s = Math.floor(frames / 24) % 60, m = Math.floor(frames / 1440) % 60, h = Math.floor(frames / 86400);
  tcEl.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
  requestAnimationFrame(tick);
}
if (!reduceMotion) requestAnimationFrame(tick);

/* =====================================================================
   HERO CANVAS — "Persistence of Vision"
   Edit-timeline clips drift past like long-exposure light streaks at
   different depths. A playhead follows the cursor; every clip it crosses
   flares, because the cut is where attention lives.
   ===================================================================== */
(function heroCanvas() {
  const canvas = $('#heroCanvas');
  const ctx = canvas.getContext('2d');
  const hero = $('.hero');
  let w = 0, h = 0, dpr = 1, lanes = [], running = false, last = 0;
  const mouse = { x: .64, y: .5, tx: .64, ty: .5 };

  const rand = (a, b) => a + Math.random() * (b - a);
  const pickColor = () => {
    const r = Math.random();
    if (r < .07) return [255, 61, 46];    // REC red
    if (r < .13) return [255, 181, 71];   // tungsten
    return [243, 239, 231];               // ink
  };

  function makeClip(x, z) {
    return { x, len: rand(40, 340) * (.5 + z), color: pickColor(), flare: 0 };
  }

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(10, Math.round(h / 30));
    lanes = [];
    for (let i = 0; i < count; i++) {
      const z = Math.pow(Math.random(), 1.6) * .85 + .15;     // depth: most lanes far away
      const lane = { y: (i + .5) * (h / count) + rand(-8, 8), z, speed: 18 + z * 120, thick: 1 + z * 9, clips: [] };
      let x = rand(-200, 0);
      while (x < w * 1.6) {
        const c = makeClip(x, z);
        lane.clips.push(c);
        x += c.len + rand(6, 160) * (1.4 - z);
      }
      lanes.push(lane);
    }
    lanes.sort((a, b) => a.z - b.z);                          // painter's order: far → near
  }

  function draw(dt) {
    mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 4);
    mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 4);
    const px = mouse.x * w;

    ctx.clearRect(0, 0, w, h);

    for (const lane of lanes) {
      const y = lane.y + (mouse.y - .5) * -40 * lane.z;
      const baseA = .05 + lane.z * .32;
      const r = lane.thick / 2;

      for (const c of lane.clips) {
        c.x -= lane.speed * dt;
        const hit = px >= c.x && px <= c.x + c.len;
        c.flare += ((hit ? 1 : 0) - c.flare) * Math.min(1, dt * (hit ? 14 : 2.5));

        const [cr, cg, cb] = c.color;
        const a = Math.min(1, baseA + c.flare * .6);
        const g = ctx.createLinearGradient(c.x, 0, c.x + c.len, 0);
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${a})`);       // head (moving left)
        g.addColorStop(.12, `rgba(${cr},${cg},${cb},${a * .7})`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);          // tail fades like exposure
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(c.x, y - r, c.len, lane.thick, r) : ctx.rect(c.x, y - r, c.len, lane.thick);
        ctx.fill();

        if (c.flare > .05) {
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${c.flare * (.4 + lane.z * .6)})`;
          ctx.beginPath();
          ctx.arc(px, y, r + 2 + c.flare * 3 * lane.z, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // recycle clips that left the frame to the right edge of the lane
      const first = lane.clips[0];
      if (first && first.x + first.len < -20) {
        lane.clips.shift();
        const tail = lane.clips[lane.clips.length - 1];
        lane.clips.push(makeClip(tail.x + tail.len + rand(6, 160) * (1.4 - lane.z), lane.z));
      }
    }

    // playhead
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(255,61,46,0)');
    grad.addColorStop(.5, 'rgba(255,61,46,.9)');
    grad.addColorStop(1, 'rgba(255,61,46,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(px - .5, 0, 1, h);
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(.05, (now - last) / 1000 || 0);
    last = now;
    draw(dt);
    requestAnimationFrame(loop);
  }
  const start = () => { if (running || reduceMotion) return; running = true; last = performance.now(); requestAnimationFrame(loop); };
  const stop = () => { running = false; };

  build();
  draw(0);
  if (reduceMotion) { draw(0); }

  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  let rT; window.addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { build(); draw(0); }, 150); });
  hero.addEventListener('pointermove', e => {
    const b = hero.getBoundingClientRect();
    mouse.tx = (e.clientX - b.left) / b.width;
    mouse.ty = (e.clientY - b.top) / b.height;
  });
  hero.addEventListener('pointerleave', () => { mouse.tx = .64; mouse.ty = .5; });
})();

/* =====================================================================
   VIDEOS — rendered from videos.js
   ===================================================================== */
function parseSrc(src) {
  if (!src) return null;
  let m;
  if ((m = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/))([\w-]{11})/)))
    return { type: 'youtube', id: m[1], embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1` };
  if ((m = src.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
    return { type: 'vimeo', id: m[1], embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1&title=0&byline=0&portrait=0` };
  if ((m = src.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/)))
    return { type: 'drive', id: m[1], embed: `https://drive.google.com/file/d/${m[1]}/preview` };
  return { type: 'file', embed: src };
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HUES = [8, 32, 210, 345, 45, 190, 15, 260];
const PLAY_SVG = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>';

function mediaHTML(v, i, label) {
  const parsed = parseSrc(v.src);
  const poster = v.poster || (parsed?.type === 'youtube' ? `https://i.ytimg.com/vi/${parsed.id}/hqdefault.jpg` : '');
  const preview = v.preview || (parsed?.type === 'file' ? v.src : '');
  const h = HUES[i % HUES.length];
  const sx = 20 + ((i * 37) % 60), sy = 15 + ((i * 23) % 50);
  let html = '';
  if (poster) html += `<img src="${esc(poster)}" alt="" loading="lazy" />`;
  else html += `
    <div class="slate" style="--h:${h};--sx:${sx}%;--sy:${sy}%">
      <span class="slate-tl mono">${label}</span>
      <span class="slate-tr mono">${esc(v.duration || '')}</span>
      <span class="slate-id">Slot ${pad(i + 1)}<br /><small>your edit here</small></span>
      <span class="mono">${parsed ? 'Linked · click to play' : 'Add src in videos.js'}</span>
    </div>`;
  if (preview) html += `<video muted loop playsinline preload="none" src="${esc(preview)}"></video>`;
  return html;
}

function cardHTML(v, i, kind) {
  const label = kind === 'vertical' ? '9:16' : '16:9';
  return `
    <div class="bezel"><div class="core">
      <div class="clip-media">
        ${mediaHTML(v, i, label)}
        <span class="clip-tag mono">${esc(v.category)}</span>
        <span class="clip-dur mono">${esc(v.duration)}</span>
      </div>
      <div class="clip-meta">
        <div><h3>${esc(v.title)}</h3><p>${esc(v.client)}</p></div>
        <span class="clip-arrow" aria-hidden="true">${PLAY_SVG}</span>
      </div>
    </div></div>`;
}

function renderList(list, container, kind) {
  list.forEach((v, i) => {
    const card = document.createElement('article');
    card.className = 'clip-card reveal';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Play ${v.title}`);
    card.dataset.cursor = '';
    if (kind === 'landscape') {
      // asymmetric bento rhythm: [7|5] [5|7] … and a full-width closer if odd
      const row = Math.floor(i / 2), left = i % 2 === 0;
      const isLastOdd = i === list.length - 1 && list.length % 2 === 1;
      card.classList.add(isLastOdd ? 's12' : (row % 2 === 0) === left ? 's7' : 's5');
    }
    card.style.setProperty('--d', `${(i % 3) * .08}s`);
    card.innerHTML = cardHTML(v, i, kind);

    const vid = $('video', card);
    if (vid && finePointer) {
      card.addEventListener('mouseenter', () => { vid.play().then(() => card.classList.add('playing')).catch(() => {}); });
      card.addEventListener('mouseleave', () => { card.classList.remove('playing'); vid.pause(); });
    }
    const open = () => openLightbox(v, kind === 'vertical');
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    container.appendChild(card);
  });
}

if (typeof LANDSCAPE !== 'undefined') renderList(LANDSCAPE, $('#landscapeGrid'), 'landscape');
if (typeof VERTICAL !== 'undefined') renderList(VERTICAL, $('#verticalStrip'), 'vertical');

// Showreel
if (typeof SHOWREEL !== 'undefined') {
  const reelMedia = $('#reelMedia');
  reelMedia.innerHTML = mediaHTML(SHOWREEL, 0, 'SHOWREEL').replace('Slot 01', 'Showreel').replace('your edit here', 'drop it in videos.js');
  const rv = $('video', reelMedia);
  if (rv) { rv.preload = 'metadata'; rv.style.opacity = 1; if (!reduceMotion) rv.play().catch(() => {}); }
  $('#reelDuration').textContent = SHOWREEL.duration || '';
  $$('[data-open-reel]').forEach(el => el.addEventListener('click', () => openLightbox(SHOWREEL, false)));
}

/* ===== Lightbox player ===== */
const lb = $('#lightbox'), lbStage = $('#lbStage'), lbMeta = $('#lbMeta');
let lastFocus = null;
function openLightbox(v, vertical) {
  const p = parseSrc(v.src);
  lastFocus = document.activeElement;
  lb.classList.toggle('vertical', !!vertical);
  if (!p) {
    lbStage.innerHTML = `<div class="lb-empty"><span class="mono">Coming soon</span><strong>${esc(v.title)}</strong><span>This sample hasn't been added yet.</span></div>`;
  } else if (p.type === 'file') {
    lbStage.innerHTML = `<video src="${esc(p.embed)}" controls autoplay playsinline ${v.poster ? `poster="${esc(v.poster)}"` : ''}></video>`;
  } else {
    lbStage.innerHTML = `<iframe src="${esc(p.embed)}" title="${esc(v.title)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
  }
  lbMeta.innerHTML = `<b>${esc(v.title)}</b>${v.client ? `<span>${esc(v.client)}</span>` : ''}${v.category ? `<span>${esc(v.category)}</span>` : ''}${v.duration ? `<span>${esc(v.duration)}</span>` : ''}`;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  $('#lbClose').focus();
}
function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  setTimeout(() => { if (!lb.classList.contains('open')) lbStage.innerHTML = ''; }, 600);
  lastFocus?.focus?.();
}
$('#lbClose').addEventListener('click', closeLightbox);
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (lb.classList.contains('open')) closeLightbox();
  else if (menu.classList.contains('open')) setMenu(false);
});

/* ===== Vertical strip arrows ===== */
const strip = $('#verticalStrip');
$$('[data-strip]').forEach(b => b.addEventListener('click', () => {
  const card = $('.clip-card', strip);
  const step = card ? card.getBoundingClientRect().width + 18 : 300;
  strip.scrollBy({ left: step * Number(b.dataset.strip) * 2, behavior: 'smooth' });
}));

/* ===== Custom "Play" cursor over videos ===== */
if (finePointer && !reduceMotion) {
  const cur = $('#cursor');
  let x = -200, y = -200, tx = -200, ty = -200, raf = 0;
  const follow = () => {
    x += (tx - x) * .2; y += (ty - y) * .2;
    cur.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(follow) : 0;
  };
  window.addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY;
    if (!raf) raf = requestAnimationFrame(follow);
  }, { passive: true });
  document.addEventListener('pointerover', e => cur.classList.toggle('on', !!e.target.closest('[data-cursor]')));
}

/* ===== Scroll reveal (IntersectionObserver, blur-up) ===== */
const revealIO = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } });
}, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
$$('.steps .step, .stats li, .svc-grid .svc').forEach((el, i) => el.style.setProperty('--d', `${(i % 4) * .09}s`));
$$('.reveal').forEach(el => revealIO.observe(el));

/* ===== NLE timeline: clips draw in, playhead scrubs with scroll ===== */
(function timeline() {
  const nle = $('#nle'), head = $('#playhead'), tc = $('#playheadTc');
  const lane = $('.lane', nle);
  let active = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { nle.classList.add('in'); active = true; requestAnimationFrame(scrub); }
    else active = false;
  }).observe(nle);
  function scrub() {
    if (!active) return;
    const r = nle.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    const width = lane.getBoundingClientRect().width;
    head.style.transform = `translateX(${p * width}px)`;
    const secs = Math.round(p * 90);
    tc.textContent = `${pad(Math.floor(secs / 60))}:${pad(secs % 60)}`;
    requestAnimationFrame(scrub);
  }
})();

/* ===== Stat counters ===== */
const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target, end = Number(el.dataset.count), dur = 1600, s = performance.now();
    if (reduceMotion) { el.textContent = end; return; }
    const step = now => {
      const t = Math.min(1, (now - s) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 4)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: .6 });
$$('[data-count]').forEach(el => countIO.observe(el));

/* ===== Contact form: graceful Formspree support =====
   Set the form's action to a Formspree endpoint (https://formspree.io/f/xxxx)
   to submit via fetch with an inline success state instead of opening a mail client. */
const form = $('#contactForm');
form.addEventListener('submit', async (e) => {
  const action = form.getAttribute('action') || '';
  if (!action.includes('formspree.io')) return; // default mailto behavior
  e.preventDefault();
  const btn = $('button[type="submit"] span', form);
  const original = btn.textContent;
  btn.textContent = 'Sending…';
  try {
    const res = await fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (res.ok) { form.reset(); btn.textContent = 'Sent — thank you!'; }
    else btn.textContent = 'Something went wrong';
  } catch {
    btn.textContent = 'Network error — try email';
  }
  setTimeout(() => { btn.textContent = original; }, 4000);
});
