/* La Française du Logiciel · concept v4 · vanilla, no dependencies.
   Motion is slow and quiet. Only transform and opacity move. Everything has a still state
   under prefers-reduced-motion, and every loop pauses when it is off-screen or the tab is hidden. */
(() => {
  'use strict';
  const d = document, root = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const NNBSP = ' ';
  const raw = (ms) => new Promise((r) => setTimeout(r, ms));
  const frame = () => new Promise((r) => requestAnimationFrame(r));

  // Visibility of an element (and of the tab). wait() resolves when it is on screen.
  function visibility(el, margin = '0px') {
    let vis = false, waiters = [];
    const flush = () => { if (vis && !d.hidden) { waiters.forEach((w) => w()); waiters = []; } };
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; flush(); }, { rootMargin: margin }).observe(el);
    d.addEventListener('visibilitychange', flush);
    return {
      get on() { return vis && !d.hidden; },
      wait() { return (vis && !d.hidden) ? Promise.resolve() : new Promise((r) => waiters.push(r)); },
    };
  }
  // A sleep that only counts time while gate() lets it.
  async function nap(ms, gate) {
    let left = ms;
    while (left > 0) {
      if (gate) await gate();
      const t = performance.now();
      await raw(Math.min(left, 80));
      left -= Math.min(performance.now() - t, 120);
    }
  }
  // A rAF tween whose clock stops while the element is off-screen.
  function tween(dur, fn, vis) {
    return new Promise((done) => {
      let el = 0, last = -1;
      const step = (now) => {
        if (vis && !vis.on) { last = -1; vis.wait().then(() => requestAnimationFrame(step)); return; }
        if (last >= 0) el += Math.min(50, now - last);
        last = now;
        const t = Math.min(1, el / dur);
        fn(t);
        if (t < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    });
  }
  const easeHand = (t) => { const s = t * t * (3 - 2 * t); return .45 * s + .55 * (1 - Math.pow(1 - t, 3)); };

  /* ---------- Fonts first, then the hero settles in (no swap jump) ---------- */
  const fontsP = d.fonts ? Promise.all([d.fonts.load('200 64px Oswald'), d.fonts.load('300 64px Oswald'), d.fonts.load('400 16px "Mona Sans"')]).catch(() => {}) : Promise.resolve();
  Promise.race([fontsP, raw(900)]).then(() => requestAnimationFrame(() => root.classList.add('fonts-ok')));

  /* ---------- Film grain tile (static) ---------- */
  (() => {
    const c = d.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d'); const im = x.createImageData(128, 128);
    for (let i = 0; i < im.data.length; i += 4) {
      const v = Math.random() * 255 | 0;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = v;
      im.data[i + 3] = Math.random() < .5 ? 26 : 0;
    }
    x.putImageData(im, 0, 0);
    root.style.setProperty('--grain', `url(${c.toDataURL()})`);
  })();

  /* ---------- Buttons: the ring that carries the arc of light ---------- */
  $$('.btn').forEach((b) => { const r = d.createElement('span'); r.className = 'ring'; r.setAttribute('aria-hidden', 'true'); r.appendChild(d.createElement('i')); b.prepend(r); });

  /* ---------- Frame: scroll cue, click cue; nav state ---------- */
  (() => {
    const cues = $$('.fx-cue'), click = $('.fx-click');
    let raf = 0, stopT = 0;
    function update() {
      raf = 0;
      const max = root.scrollHeight - innerHeight;
      const y = max > 0 ? (scrollY / max) * innerHeight : 0;
      cues.forEach((c) => { c.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`; });
      root.classList.toggle('is-scrolled', scrollY > 24);
    }
    addEventListener('scroll', () => {
      if (!raf) raf = requestAnimationFrame(update);
      if (reduced) return;
      root.classList.add('is-scrolling');
      clearTimeout(stopT);
      stopT = setTimeout(() => root.classList.remove('is-scrolling'), 700);
    }, { passive: true });
    addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(update); });
    update();
    if (reduced) return;
    addEventListener('pointerdown', (e) => {
      const w = innerWidth, h = innerHeight, x = e.clientX, y = e.clientY;
      const dl = x, dr = w - x, dt = y, db = h - y, m = Math.min(dl, dr, dt, db);
      const cx = m === dl ? 0 : m === dr ? w : x;
      const cy = m === dt ? 0 : m === db ? h : y;
      click.classList.remove('on');
      click.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      void click.offsetWidth; click.classList.add('on');
    }, { passive: true });
  })();

  /* ---------- Fit-text: the closing caps fill the column ---------- */
  function fit() {
    $$('[data-fit]').forEach((el) => {
      const span = el.firstElementChild;
      el.style.fontSize = '100px';
      const w = span.getBoundingClientRect().width;
      if (w > 0) el.style.fontSize = (100 * el.clientWidth / w).toFixed(2) + 'px';
    });
  }
  fit(); fontsP.then(fit);
  let fitRaf; addEventListener('resize', () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fit); });

  /* ---------- Reveals: opacity + 8 px, once ---------- */
  const rio = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el) => rio.observe(el));

  /* ---------- Paintings: ink dots, then the colour develops (.45 s) while they sit mid-screen ---------- */
  {
    const cio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('colour', e.isIntersecting)), { rootMargin: '-30% 0px -30% 0px' });
    $$('.duo').forEach((el) => cio.observe(el));
  }

  /* ---------- One grain for every painting: each is dithered in the page at its displayed size,
     one ink dot = DOT css px, same tone curve, Floyd–Steinberg. The static PNGs are the no-JS fallback. ---------- */
  {
    const DOT = 2, INK = [20, 20, 20], PAPER = [241, 239, 234];
    const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = rej; i.src = src; });
    function dither(img, cssW, cssH, pos = [.5, .5]) {
      const w = Math.max(8, Math.round(cssW / DOT)), h = Math.max(8, Math.round(cssH / DOT));
      const c = d.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true });
      // object-fit: cover, with object-position
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const sw = w / s, sh = h / s;
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, (img.naturalWidth - sw) * pos[0], (img.naturalHeight - sh) * pos[1], sw, sh, 0, 0, w, h);
      const px = g.getImageData(0, 0, w, h), D = px.data, n = w * h, L = new Float32Array(n);
      const hist = new Uint32Array(256);
      for (let i = 0; i < n; i++) { const v = .299 * D[i * 4] + .587 * D[i * 4 + 1] + .114 * D[i * 4 + 2]; L[i] = v; hist[v | 0]++; }
      // autocontrast, 1 % cut each end
      let lo = 0, hi = 255, acc = 0; const cut = n * .01;
      while (lo < 255 && (acc += hist[lo]) < cut) lo++;
      acc = 0; while (hi > 0 && (acc += hist[hi]) < cut) hi--;
      const span = Math.max(1, hi - lo); let mean = 0;
      for (let i = 0; i < n; i++) { L[i] = Math.min(255, Math.max(0, (L[i] - lo) * 255 / span)); mean += L[i]; }
      mean /= n;
      for (let i = 0; i < n; i++) {
        let v = mean + (L[i] - mean) * 1.1;                 // contrast
        v = Math.min(255, Math.max(0, v * 1.25));           // brightness
        L[i] = 255 * Math.pow(v / 255, .85);                // gamma
      }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, o = L[i], v = o < 128 ? 0 : 255, e = o - v; L[i] = v;
        if (x + 1 < w) L[i + 1] += e * 7 / 16;
        if (y + 1 < h) { if (x > 0) L[i + w - 1] += e * 3 / 16; L[i + w] += e * 5 / 16; if (x + 1 < w) L[i + w + 1] += e / 16; }
      }
      for (let i = 0; i < n; i++) { const k = L[i] ? PAPER : INK; D[i * 4] = k[0]; D[i * 4 + 1] = k[1]; D[i * 4 + 2] = k[2]; D[i * 4 + 3] = 255; }
      g.putImageData(px, 0, 0);
      return c.toDataURL('image/png');
    }
    const jobs = [];
    $$('.duo').forEach((duo) => {
      const col = $('.col', duo), dots = $('.dots', duo);
      if (col && dots) jobs.push({ el: duo, src: col.currentSrc || col.src, set: (u) => { dots.src = u; } });
    });
    const sealImg = $('#seal-img');
    if (sealImg) jobs.push({ el: sealImg, src: sealImg.dataset.src, set: (u) => sealImg.setAttribute('href', u) });
    const cache = new Map();
    async function run(job) {
      const r = job.el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const key = Math.round(r.width / DOT) + 'x' + Math.round(r.height / DOT);
      if (job.key === key) return;
      job.key = key;
      try {
        if (!cache.has(job.src)) cache.set(job.src, loadImg(job.src));
        const img = await cache.get(job.src);
        job.set(dither(img, r.width, r.height));
      } catch (_) { job.key = null; }
    }
    // Dither ahead of the viewport, so the swap never shows
    const dio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const job = jobs.find((j) => j.el === e.target); if (job) { job.seen = true; run(job); }
    }), { rootMargin: '1200px 0px' });
    jobs.forEach((j) => dio.observe(j.el));
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => jobs.forEach((j) => j.seen && run(j)), 250); });
  }

  /* ---------- Stage: the living painting (WebGL) ---------- */
  (() => {
    const stage = $('#stage'), cv = $('#stage-gl'), img = $('.stage-img');
    if (reduced || !cv) return;
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const vs = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
    const fs = `precision mediump float;
      varying vec2 vUv;
      uniform sampler2D uTex; uniform vec2 uRes; uniform vec2 uImg; uniform float uTime;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x), u.y); }
      float ridged(vec2 p){ float s=0., a=.55;
        for(int i=0;i<5;i++){ float n=1.-abs(noise(p)*2.-1.); s+=n*n*a; p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(3.1,1.7); a*=.5; }
        return s; }
      void main(){
        float rs=uRes.x/uRes.y, ri=uImg.x/uImg.y;
        vec2 s = rs>ri ? vec2(1., ri/rs) : vec2(rs/ri, 1.);
        vec2 pos = vec2(.5, .42);
        vec2 t = vUv*s + (1.-s)*pos;
        float tm = uTime;
        vec2 w = vec2(noise(t*5.+vec2(tm*.04,0.)), noise(t*5.+vec2(5.2,tm*.04)))-.5;
        t += w*.0014;
        float edge = smoothstep(.62,1.,length((vUv-.5)*vec2(1.,1.2))*1.3);
        vec2 rr = (.6+edge*3.)/uRes*s;
        vec3 c = texture2D(uTex,t).rgb*.2;
        for(int i=0;i<8;i++){ float a=float(i)*.785398; c += texture2D(uTex, t+vec2(cos(a),sin(a))*rr).rgb*.1; }
        float lum = dot(c, vec3(.299,.587,.114));
        float cl = ridged(t*vec2(2.2,3.1)+vec2(tm*.035,-tm*.024));
        float cl2 = ridged(t*vec2(1.2,1.7)-vec2(tm*.02,tm*.015));
        float shape = smoothstep(.55,1.05,cl*.62+cl2*.62);
        float bright = smoothstep(.36,.8,lum);
        c += vec3(1.,.94,.82)*bright*shape*.34;
        float l2 = dot(c, vec3(.299,.587,.114));
        c = mix(vec3(l2), c, .86);
        c *= mix(.9,.72,edge);
        gl_FragColor = vec4(c,1.);
      }`;
    function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    } catch (err) { return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const uRes = U('uRes'), uImg = U('uImg'), uTime = U('uTime');
    let ready = false, t0 = 0, time = Math.random() * 40;
    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.round(stage.clientWidth * dpr), h = Math.round(stage.clientHeight * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(uRes, w, h);
    }
    const load = () => {
      const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight);
      ready = true; resize(); kick();
    };
    (img.complete && img.naturalWidth ? Promise.resolve() : img.decode().catch(() => new Promise((r) => img.addEventListener('load', r, { once: true })))).then(load);
    let running = false, raf = 0, vis = false;
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; kick(); }, { rootMargin: '80px' }).observe(stage);
    d.addEventListener('visibilitychange', kick);
    let rzT; addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => { if (ready) resize(); }, 120); });
    function kick() {
      const should = ready && vis && !d.hidden;
      if (should && !running) { running = true; t0 = performance.now(); raf = requestAnimationFrame(draw); }
      if (!should && running) { running = false; cancelAnimationFrame(raf); }
    }
    let drawn = false;
    function draw(now) {
      if (!running) return;
      time += Math.min(.05, (now - t0) / 1000); t0 = now;
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!drawn) { drawn = true; cv.classList.add('ready'); }
      raf = requestAnimationFrame(draw);
    }
  })();

  /* ---------- Stage: the queue, then the delivered request ---------- */
  (() => {
    const app = $('#app'); if (!app) return;
    const cur = $('#cursor'), screens = $('#screens'), scrA = $('#scr-a'), scrB = $('#scr-b');
    const cols = $('.cols', scrA), colsHTML = cols.innerHTML;
    const barSwaps = $$('.app-bar [data-scr]');
    const btnNew = $('#btn-new'), sheet = $('#sheet'), btnCreate = $('#btn-create'), stock = $('#stock');
    const toast = $('#toast'), rows = $('#rows'), rowsHTML = rows.innerHTML;
    const F = { wood: $('#f-wood') };
    const pipe = Object.fromEntries($$('#pipe > div').map((el) => [el.dataset.k, el]));
    const base = { devis: 6, validee: 5, fab: 8, pose: 3, livree: 2 };

    let Q = {};
    function bind() {
      Q = {
        todo: $('#c-todo'), doing: $('#c-doing'), done: $('#c-done'), add: $('#add'), addText: $('#add-text'),
        ctTodo: $('#ct-todo'), ctDone: $('#ct-done'), ok: $('#ok-stock'),
        card: (id) => $(`.card[data-id="${id}"]`, cols),
      };
    }
    function setCounts(next, bump = []) {
      for (const k in pipe) {
        $('b', pipe[k]).textContent = next[k];
        $('i', pipe[k]).style.setProperty('--w', (next[k] / 24).toFixed(3));
        if (bump.includes(k)) { pipe[k].classList.remove('bump'); void pipe[k].offsetWidth; pipe[k].classList.add('bump'); }
      }
    }
    function show(which) {
      scrA.classList.toggle('on', which === 'a'); scrB.classList.toggle('on', which === 'b');
      barSwaps.forEach((s) => s.classList.toggle('on', s.dataset.scr === which));
    }
    function resetA() { cols.innerHTML = colsHTML; bind(); }
    function resetB() {
      rows.innerHTML = rowsHTML; sheet.classList.remove('open'); stock.classList.remove('show'); toast.classList.remove('show');
      Object.values(F).forEach((f) => { $('span', f).textContent = ''; f.classList.remove('focus'); });
      setCounts(base);
    }
    function swapMeta(card) { const sw = $('.sw', card); if (!sw) return; $$(':scope > span', sw).forEach((s) => s.classList.toggle('on')); }
    function bumpCount(el, n) { el.textContent = n; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

    bind();
    if (reduced) return;   // the still frame: the queue as it is

    const vis = visibility(app);
    const sleep = (ms) => nap(ms, () => vis.wait());

    /* Cursor: eased, slightly curved paths, drawn with rAF */
    let cx = 0, cy = 0, drag = null;
    function put(x, y) {
      cx = x; cy = y;
      cur.style.transform = `translate3d(${(x - 2).toFixed(1)}px, ${(y - 1).toFixed(1)}px, 0)`;
      if (drag) drag.el.style.transform = `translate3d(${(x - drag.x).toFixed(1)}px, ${(y - drag.y).toFixed(1)}px, 0) rotate(-.8deg)`;
    }
    function at(el, fx = .5, fy = .5) {
      const a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
      return [r.left - a.left + r.width * fx, r.top - a.top + r.height * fy];
    }
    async function moveTo(x, y, slow = 1) {
      const x0 = cx, y0 = cy, dist = Math.hypot(x - x0, y - y0);
      if (dist < 1) return;
      const dur = clamp(420 + dist * .95, 520, 1500) * slow;
      const nx = -(y - y0) / dist, ny = (x - x0) / dist, bend = Math.min(60, dist * .12);
      const qx = (x0 + x) / 2 + nx * bend, qy = (y0 + y) / 2 + ny * bend;
      await tween(dur, (t) => {
        const e = easeHand(t), u = 1 - e;
        put(u * u * x0 + 2 * u * e * qx + e * e * x, u * u * y0 + 2 * u * e * qy + e * e * y);
      }, vis);
      await sleep(90);
    }
    const go = (el, fx, fy, slow) => { const [x, y] = at(el, fx, fy); return moveTo(x, y, slow); };
    async function click(el) {
      cur.classList.remove('click'); void cur.offsetWidth; cur.classList.add('click');
      if (el) { el.classList.add('press'); await sleep(140); el.classList.remove('press'); }
      await sleep(160);
    }
    async function typeInto(span, text) {
      for (let k = 1; k <= text.length; k++) {
        span.textContent = text.slice(0, k);
        const ch = text[k - 1];
        await sleep(62 + Math.random() * 78 + (ch === ' ' ? 50 : 0) + (Math.random() < .06 ? 220 : 0));
      }
    }

    /* FLIP: measure, change the DOM, then let transforms carry the cards to their new place */
    function flip(mutate, dur = 900) {
      const els = $$('.card, .add', cols);
      const first = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
      mutate();
      const moved = [];
      $$('.card, .add', cols).forEach((e) => {
        const f = first.get(e); if (!f) return;
        e.style.transition = 'none'; e.style.transform = '';
        const l = e.getBoundingClientRect();
        const dx = f.left - l.left, dy = f.top - l.top;
        if (Math.abs(dx) < .5 && Math.abs(dy) < .5) return;
        e.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        moved.push(e);
      });
      void cols.offsetWidth;
      moved.forEach((e) => { e.style.transition = `transform ${dur}ms cubic-bezier(.16, 1, .3, 1)`; e.style.transform = ''; });
      return sleep(dur + 40).then(() => moved.forEach((e) => { e.style.transition = ''; }));
    }

    async function sceneA() {
      await sleep(1400);
      // 1. The client adds a request
      cur.classList.add('vis');
      await go(Q.add, .28, .5);
      await click();
      Q.add.classList.add('typing'); await sleep(380);
      await typeInto(Q.addText, 'Suivi des heures par chantier');
      await sleep(520);
      const card = d.createElement('div');
      card.className = 'card new'; card.dataset.id = 'heures';
      card.innerHTML = '<b>Suivi des heures par chantier</b><span class="meta">Ajoutée à l’instant</span>';
      const settled = flip(() => {
        Q.todo.insertBefore(card, Q.add);
        Q.add.classList.remove('typing');
      }, 700);
      requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('in')));
      await settled;
      Q.addText.textContent = '';
      bumpCount(Q.ctTodo, 4);
      await sleep(1300);

      // 2. … and moves another one to the top of the queue
      const plan = Q.card('planning'), top = Q.card('export');
      await go(plan, .42, .42);
      await click();
      const [gx, gy] = [cx, cy];
      drag = { el: plan, x: gx, y: gy };
      plan.style.transition = 'none'; plan.classList.add('lift');
      await sleep(240);
      const dy = top.getBoundingClientRect().top - plan.getBoundingClientRect().top;
      await moveTo(gx + 6, gy + dy, 1.25);
      await sleep(200);
      drag = null;
      await flip(() => { Q.todo.insertBefore(plan, Q.todo.firstElementChild); }, 760);
      plan.classList.remove('lift');
      await sleep(500);
      await moveTo(cx + 80, cy + 130, 1.3);
      await sleep(1100);

      // 3. The request in progress is reviewed and delivered; the next one starts
      const stk = Q.card('stock'), old = Q.card('import');
      swapMeta(stk); await sleep(1200);
      old.classList.add('gone'); await sleep(650);
      stk.classList.add('lift');
      await flip(() => { old.remove(); Q.done.insertBefore(stk, Q.done.firstElementChild); }, 1000);
      stk.classList.remove('lift');
      await sleep(700);
      const nxt = Q.card('planning');
      nxt.classList.add('lift');
      await flip(() => { Q.doing.appendChild(nxt); }, 1000);
      nxt.classList.remove('lift');
      bumpCount(Q.ctTodo, 3);
      swapMeta(nxt);
      await sleep(900);
      Q.ok.classList.remove('hide');
      await sleep(700);

      // 4. The client opens the delivery
      await go(Q.ok, .5, .55);
      await click(Q.ok);
      await sleep(200);
    }

    async function sceneB() {
      show('b');
      await moveTo(cx - 40, cy + 40, 1.2);
      await sleep(700);
      await go(btnNew, .5, .6);
      await click(btnNew);
      sheet.classList.add('open'); await sleep(750);
      const field = async (f, text) => {
        await go(f, .3, .55); await click();
        Object.values(F).forEach((o) => o.classList.remove('focus')); f.classList.add('focus');
        await sleep(180); await typeInto($('span', f), text); await sleep(240);
      };
      await field(F.wood, 'Chêne massif');
      F.wood.classList.remove('focus');
      await sleep(350);
      stock.classList.add('show');
      await sleep(1900);
      await go(btnCreate, .5, .6);
      await click(btnCreate);
      sheet.classList.remove('open');
      await sleep(500);
      // the new order slides in at the top of the list
      const list = $$('.tr', rows), h = list[0].getBoundingClientRect().height;
      const last = list[list.length - 1];
      last.classList.add('leave');
      list.forEach((r) => { r.classList.add('slide'); r.style.transform = `translate3d(0, ${h}px, 0)`; });
      setCounts({ ...base, devis: 7 }, ['devis']);
      await sleep(820);
      const row = d.createElement('div');
      row.className = 'tr fresh';
      row.innerHTML = `<span class="n">CM-2413</span><span class="c">M. et Mme Schaller</span><span class="o">Cuisine sur mesure</span><span class="e">Chêne</span><span class="m">12${NNBSP}480&nbsp;€</span><span class="s"><span class="st" data-s="devis">Devis envoyé</span></span>`;
      list.forEach((r) => { r.classList.remove('slide'); r.style.transform = ''; });
      last.remove();
      rows.prepend(row);
      void row.offsetWidth; row.classList.add('in');
      await sleep(400);
      toast.classList.add('show');
      await moveTo(cx - 150, cy + 60, 1.5);
      await sleep(3600);
      toast.classList.remove('show');
      cur.classList.remove('vis');
      await sleep(900);
    }

    async function loop() {
      const a = app.getBoundingClientRect();
      put(a.width * .78, a.height * .9);
      for (;;) {
        await sceneA();
        await sceneB();
        // clean restart: the queue comes back, reset while unseen
        resetA();
        cur.classList.remove('vis');
        show('a');
        await sleep(800);
        resetB();
        const r = app.getBoundingClientRect();
        put(r.width * .78, r.height * .9);
      }
    }
    vis.wait().then(loop);
  })();

  /* ---------- Repository: git log types out, ownership changes hands ---------- */
  (() => {
    const term = $('#term'), repo = $('#repo'), replay = $('#replay'), done = $('#owner-done');
    const lfl = $('[data-o="lfl"]'), client = $('[data-o="client"]');
    const tree = $$('#tree li'), paras = Object.fromEntries($$('.own .prose p.k').map((p) => [p.dataset.k, p]));
    if (!term) return;
    if (reduced) return;   // the still state is already in the HTML
    const LOG = [
      ['a1f03c2', 'Commandes et clients', ['readme', 'src'], 'code'],
      ['7be41d9', 'Devis PDF au nom de la menuiserie', ['src'], null],
      ['e44b8f1', 'Import des clients depuis l’ancien tableur', ['src'], null],
      ['c90e2aa', 'Bon de livraison signé sur tablette', ['src'], null],
      ['5d21f7e', 'Devis reliés au stock bois', ['src'], null],
      ['19d7a35', 'Docs : exploitation et sauvegardes', ['docs', 'infra'], 'docs'],
    ].map(([h, m, t, k]) => [h, m.replace(' : ', NNBSP + ': '), t, k]);
    const vis = visibility(repo);
    const sleep = (ms) => nap(ms, () => vis.wait());
    let runId = 0;
    function hi(keys) { tree.forEach((li) => li.classList.toggle('hi', keys.includes(li.dataset.t))); }
    function line(html, fade = true) { const s = d.createElement('span'); s.className = 'ln' + (fade ? ' fade' : ''); s.innerHTML = html; term.appendChild(s); return s; }
    async function typeCmd(cmd, id) {
      const s = line('<span class="p">$</span> ', false); const c = d.createElement('span'); s.appendChild(c);
      const k = d.createElement('i'); k.className = 't-caret'; s.appendChild(k);
      await sleep(600);
      for (let i = 1; i <= cmd.length; i++) {
        if (id !== runId) return;
        c.textContent = cmd.slice(0, i);
        await sleep(55 + Math.random() * 65 + (cmd[i - 1] === ' ' ? 40 : 0));
      }
      await sleep(320); k.remove();
    }
    function initial() {
      term.innerHTML = ''; hi([]);
      lfl.className = ''; client.className = 'off'; done.classList.add('wait');
      // The paragraphs wait for the log only when they sit beside the repository.
      if (matchMedia('(min-width: 981px)').matches) Object.values(paras).forEach((p) => p.classList.add('wait'));
    }
    async function run() {
      const id = ++runId;
      replay.hidden = true;
      initial();
      await typeCmd('git log --oneline --reverse', id); if (id !== runId) return;
      await sleep(260);
      for (const [h, m, t, k] of LOG) {
        if (id !== runId) return;
        line(`<span class="h">${h}</span> ${m}`); hi(t);
        if (k) paras[k].classList.remove('wait');
        await sleep(620);
      }
      await sleep(400);
      await typeCmd('git remote -v', id); if (id !== runId) return;
      await sleep(240);
      line('origin  forge.menuiserie-morel.fr/commandes'); hi(['root', 'acces']);
      paras.acces.classList.remove('wait');
      await sleep(1300); if (id !== runId) return;
      lfl.className = 'away'; client.className = '';
      await sleep(500);
      done.classList.remove('wait'); paras.leave.classList.remove('wait');
      await sleep(1100); hi([]);
      replay.hidden = false;
    }
    initial();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: .45 });
    io.observe(repo);
    replay.addEventListener('click', run);
  })();

  /* ---------- Seal: orbit layers tilt toward the cursor, damped, back to rest ---------- */
  (() => {
    const sig = $('#sigil'); if (!sig) return;
    const seal = $('#seal'); if (seal && reduced) seal.pauseAnimations();
    const ticks = $('#ticks');
    if (ticks) {
      let s = '';
      for (let i = 0; i < 120; i++) {
        const a = i / 120 * Math.PI * 2, r1 = 430, r2 = i % 10 === 0 ? 452 : 440;
        s += `<line x1="${(Math.cos(a) * r1).toFixed(1)}" y1="${(Math.sin(a) * r1).toFixed(1)}" x2="${(Math.cos(a) * r2).toFixed(1)}" y2="${(Math.sin(a) * r2).toFixed(1)}"/>`;
      }
      ticks.innerHTML = s;
    }
    if (reduced || touch) return;
    const layers = $$('.lyr', sig).map((el) => ({ el, k: +el.dataset.depth }));
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, last = -1;
    function apply() {
      layers.forEach(({ el, k }) => { el.style.transform = `rotateX(${(-y * 7 * k).toFixed(3)}deg) rotateY(${(x * 9 * k).toFixed(3)}deg)`; });
    }
    function step(now) {
      const dt = last < 0 ? 16 : Math.min(48, now - last); last = now;
      const a = 1 - Math.exp(-dt / 320);
      x += (tx - x) * a; y += (ty - y) * a;
      if (Math.abs(tx - x) + Math.abs(ty - y) < .0006) { x = tx; y = ty; apply(); raf = 0; last = -1; return; }
      apply();
      raf = requestAnimationFrame(step);
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
    sig.addEventListener('pointermove', (e) => {
      const r = sig.getBoundingClientRect();
      tx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      ty = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
      kick();
    }, { passive: true });
    sig.addEventListener('pointerleave', () => { tx = ty = 0; kick(); });
  })();

  /* ---------- Footer curtain ---------- */
  (() => {
    const foot = $('#foot'), page = $('.page'), fin = $('.foot-in');
    let raf = 0;
    function size() {
      const h = foot.offsetHeight;
      const ok = h < innerHeight * .85;
      foot.classList.toggle('static', !ok);
      page.style.setProperty('--fh', ok ? h + 'px' : '0px');
      shade();
    }
    function shade() {
      raf = 0;
      if (foot.classList.contains('static') || reduced) { fin.style.setProperty('--fo', 1); return; }
      const h = foot.offsetHeight;
      const shown = scrollY + innerHeight - (root.scrollHeight - h);
      fin.style.setProperty('--fo', (.25 + .75 * clamp(shown / h, 0, 1)).toFixed(3));
    }
    new ResizeObserver(size).observe(foot);
    addEventListener('resize', size);
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(shade); }, { passive: true });
    size();
  })();
})();
