/* ══════════════════════════════════════════════════════════════════
   MINIJUEGO "NO PIERDAS EL CLIP"
   krGame.mount(caja, { lang: () => 'es', talk: () => {} })
   Se usa en index.html y en 404.html. No envía ni guarda nada fuera
   del navegador: el récord se queda en el dispositivo.
══════════════════════════════════════════════════════════════════ */
(function () {
  const TX = {
    es: { label: 'Minijuego No pierdas el clip. Salta con la barra espaciadora o tocando.', hint: 'Toca o presiona espacio para saltar', pause: 'Pausa. Toca para seguir', best: 'Récord', fail: 'RENDER FALLIDO',
          over: s => `Aguantaste ${s} segundos.`, ask: '¿Hacemos un video que aguante más?', rec: '¡Nuevo récord!', again: 'Otra vez', talk: 'Hablemos' },
    en: { label: "Mini game Don't lose the clip. Jump with the space bar or by tapping.", hint: 'Tap or press space to jump', pause: 'Paused. Tap to continue', best: 'Best', fail: 'RENDER FAILED',
          over: s => `You lasted ${s} seconds.`, ask: 'Want a video that lasts longer?', rec: 'New record!', again: 'Again', talk: "Let's talk" }
  };
  const H = 300, FLOOR = 226, R = 27, PX = 74, G = 2300, V0 = -790, STEP = 1 / 120, KEY = 'kr-juego-record';
  const LIME = '#c4ff2e', INK = '#14141c', PINK = '#ff2d78', YEL = '#ffd23e', VIO = '#7a4dff';
  const CLIPS = ['#3a2f73', '#6b2348', '#24506b', '#5b4a1c', '#2d5a3c'];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ── Reglas del juego (sin dibujo, para poder probarlas) ── */
  function sim(rnd = Math.random) {
    const s = { W: 800, mode: 'idle', t: 0, dist: 0, y: 0, vy: 0, obs: [], next: 700, land: 9, buffer: 0 };
    s.speed = () => Math.min(270 + s.t * 7, 420 + Math.min(200, Math.max(0, s.W - 340) * .45));
    s.reset = () => Object.assign(s, { mode: 'run', t: 0, dist: 0, y: 0, vy: 0, obs: [], next: Math.max(460, s.W * .9), land: 9, buffer: 0 });
    s.jump = () => { if (s.y === 0) { s.vy = V0; s.y = -.01; s.buffer = 0; } else s.buffer = .11; };
    s.release = () => { if (s.vy < -380) s.vy = -380; };
    s.step = dt => {
      if (s.mode !== 'run') return;
      const v = s.speed();
      s.t += dt; s.dist += v * dt; s.land += dt; s.buffer = Math.max(0, s.buffer - dt);
      if (s.y < 0) {
        s.vy += G * dt; s.y += s.vy * dt;
        if (s.y >= 0) { s.y = 0; s.vy = 0; s.land = 0; if (s.buffer > 0) s.jump(); }
      }
      s.next -= v * dt;
      if (s.next <= 0) {
        const k = rnd(), hard = s.t > 14;
        const o = k < .36 ? { k: 'cut', w: 24, h: 62 } : k < .7 ? { k: 'clip', w: hard && rnd() < .4 ? 74 : 48, h: 42 } : { k: 'fail', w: 50, h: 50 };
        o.x = s.W + 30; s.obs.push(o);
        s.next = o.w + v * (.98 + rnd() * .85);
      }
      for (const o of s.obs) o.x -= v * dt;
      if (s.obs.length && s.obs[0].x < -120) s.obs.shift();
      const cy = FLOOR - R + s.y, r = R - 6;
      for (const o of s.obs) {
        const nx = Math.max(o.x + 3, Math.min(PX, o.x + o.w - 3)), ny = Math.max(FLOOR - o.h + 3, Math.min(cy, FLOOR));
        if ((nx - PX) ** 2 + (ny - cy) ** 2 < r * r) { s.mode = 'over'; return; }
      }
    };
    return s;
  }

  function mount(box, opt) {
    const s = sim(), T = () => TX[opt.lang()] || TX.es;
    let best = 0, last = 0, acc = 0, raf = 0, k = 1, bits = [], overAt = 0, newRec = false;
    try { best = +localStorage.getItem(KEY) || 0; } catch {}
    box.innerHTML = '<canvas class="kg-c" tabindex="0" role="application"></canvas><div class="kg-end" hidden><p class="kg-s"></p><p class="kg-q"></p><div class="btns"><button type="button" class="btn kg-again"></button><button type="button" class="btn btn-pink kg-talk"></button></div></div><p class="kg-live" role="status"></p>';
    const cv = box.querySelector('canvas'), c = cv.getContext('2d'), end = box.querySelector('.kg-end'), $ = q => box.querySelector(q);

    const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    const text = (tx, x, y, z, col, al = 'left', f = '"Bebas Neue",Impact,sans-serif') => { c.font = `${z}px ${f}`; c.textAlign = al; c.fillStyle = col; c.fillText(tx, x, y); };
    const mod = (a, b) => ((a % b) + b) % b;

    function track(y, h, w, gap, f, seed) {
      const span = w + gap, off = s.dist * f, first = Math.floor(off / span);
      for (let i = first; (i * span - off) < s.W + span; i++) {
        const x = i * span - off, col = CLIPS[mod(i * 7 + seed, CLIPS.length)];
        c.fillStyle = col; rr(x, y, w, h, 7); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 2; c.beginPath();
        for (let q = 10; q < w - 8; q += 7) { const a = 3 + (h * .3) * Math.abs(Math.sin(i * 3.1 + q * .37) * Math.cos(q * .11 + seed)); c.moveTo(x + q, y + h / 2 - a); c.lineTo(x + q, y + h / 2 + a); }
        c.stroke();
      }
    }
    function obstacle(o) {
      const y = FLOOR - o.h;
      if (o.k === 'cut') {            /* corte: cuchilla de la línea de tiempo */
        c.fillStyle = PINK; c.beginPath(); c.moveTo(o.x, y); c.lineTo(o.x + o.w, y); c.lineTo(o.x + o.w, y + 18); c.lineTo(o.x + o.w / 2, y + 32); c.lineTo(o.x, y + 18); c.closePath(); c.fill();
        c.fillRect(o.x + o.w / 2 - 3, y + 26, 6, o.h - 26);
      } else if (o.k === 'clip') {    /* clip roto */
        c.save(); rr(o.x, y, o.w, o.h, 7); c.fillStyle = YEL; c.fill(); c.clip();
        const m = o.x + o.w / 2; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(m + 6, y - 2); c.lineTo(m - 7, y + 13); c.lineTo(m + 7, y + 25); c.lineTo(m - 5, y + o.h + 2); c.stroke(); c.restore();
      } else {                        /* aviso de render */
        c.fillStyle = '#fff'; rr(o.x, y, o.w, o.h, 10); c.fill();
        c.fillStyle = '#e02040'; c.beginPath(); c.moveTo(o.x + o.w / 2, y + 9); c.lineTo(o.x + o.w - 8, y + o.h - 9); c.lineTo(o.x + 8, y + o.h - 9); c.closePath(); c.fill();
        text('!', o.x + o.w / 2, y + o.h - 13, 25, '#fff', 'center');
        text(T().fail, o.x + o.w / 2, y - 9, 16, '#ff8a9c', 'center');
      }
    }
    function player() {
      const run = s.mode === 'run', ph = s.dist * .055, air = s.y < 0, dead = s.mode === 'over';
      const sq = still ? 0 : air ? -.08 : s.land < .16 ? .2 * (1 - s.land / .16) : 0, bob = run && !air && !still ? Math.abs(Math.sin(ph)) * 3 : 0;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(PX, FLOOR + 3, Math.max(8, 25 + s.y * .1), 5, 0, 0, 7); c.fill();
      c.save(); c.translate(PX, FLOOR + s.y);
      c.strokeStyle = '#f5f5f0'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
      for (const d of [0, Math.PI]) { const a = air ? (d ? .7 : -.5) : run ? Math.sin(ph + d) : (d ? .35 : -.35); c.moveTo(a * 5, -10); c.lineTo(a * 14, -3); }
      c.stroke();
      c.translate(0, -7 - bob); c.scale(1 + sq, 1 - sq);
      const g = c.createRadialGradient(-9, -34, 3, 0, -R, R * 1.3); g.addColorStop(0, '#edffa8'); g.addColorStop(.5, LIME); g.addColorStop(1, '#86bd0d');
      c.fillStyle = g; c.beginPath(); c.arc(0, -R + 1, R - 3, 0, 7); c.fill();
      c.strokeStyle = VIO; c.lineWidth = 6; c.beginPath(); c.arc(0, -R + 1, R, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      c.fillStyle = VIO; rr(-R - 5, -R - 9, 13, 21, 6); c.fill();
      c.lineWidth = 3.5; c.beginPath(); c.moveTo(-R + 2, -R + 10); c.quadraticCurveTo(-12, -2, 6, -7); c.stroke(); c.beginPath(); c.arc(8, -8, 4, 0, 7); c.fill(); c.fillStyle = c.strokeStyle = INK;
      if (dead) { c.lineWidth = 3.5; c.beginPath(); for (const x of [3, 17]) { c.moveTo(x - 4, -R - 5); c.lineTo(x + 4, -R + 3); c.moveTo(x + 4, -R - 5); c.lineTo(x - 4, -R + 3); } c.stroke(); }
      else { const blink = !still && mod(performance.now() / 1000, 3.2) < .12 ? 2 : 13; rr(1, -R - 1 - blink / 2, 5, blink, 2.5); c.fill(); rr(14, -R - 1 - blink / 2, 5, blink, 2.5); c.fill(); }
      c.restore();
    }
    function draw() {
      c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, s.W, H);
      const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#15121f'); bg.addColorStop(1, '#0d0d14'); c.fillStyle = bg; c.fillRect(0, 0, s.W, H);
      /* regla de tiempo */
      const off = s.dist * .5; c.fillStyle = 'rgba(255,255,255,.3)';
      for (let i = Math.floor(off / 20); i * 20 - off < s.W; i++) c.fillRect(i * 20 - off, 0, 1.5, i % 5 ? 6 : 13);
      c.globalAlpha = .26; track(96, 34, 190, 14, .25, 1); track(140, 34, 130, 14, .4, 4); c.globalAlpha = 1;
      c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(0, FLOOR, s.W, 2.5);
      track(FLOOR + 9, 52, 176, 8, 1, 2);
      s.obs.forEach(obstacle); player();
      bits.forEach(b => { c.fillStyle = b.c; c.globalAlpha = Math.max(0, 1 - b.t / .7); c.fillRect(b.x, b.y, b.z, b.z); }); c.globalAlpha = 1;
      text(s.t.toFixed(1) + ' s', 20, 58, 38, '#fff');
      text(`${T().best} ${best.toFixed(1)} s`, s.W - 20, 54, 24, 'rgba(255,255,255,.72)', 'right');
      const msg = s.mode === 'idle' ? T().hint : s.mode === 'pause' ? T().pause : s.mode === 'run' && s.t < 1.6 ? T().hint : '';
      if (msg) { c.font = '500 16px -apple-system,Helvetica,sans-serif'; const w = c.measureText(msg).width + 34; c.fillStyle = 'rgba(8,8,14,.86)'; rr(s.W / 2 - w / 2, 88, w, 38, 19); c.fill(); text(msg, s.W / 2, 113, '500 16', '#fff', 'center', '-apple-system,Helvetica,sans-serif'); }
    }
    function loop(now) {
      raf = 0;
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; acc += dt;
      while (acc >= STEP) { s.step(STEP); acc -= STEP; }
      bits.forEach(b => { b.t += dt; b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; }); bits = bits.filter(b => b.t < .7);
      if (s.mode === 'over' && !overAt) finish(now);
      draw();
      if (s.mode === 'run' || bits.length) raf = requestAnimationFrame(loop);
    }
    function go() { if (!raf) { last = performance.now(); acc = 0; raf = requestAnimationFrame(loop); } }
    function finish(now) {
      overAt = now; newRec = s.t > best;
      if (newRec) { best = s.t; try { localStorage.setItem(KEY, best.toFixed(1)); } catch {} }
      if (!still) for (let i = 0; i < 18; i++) bits.push({ x: PX, y: FLOOR - 34 + s.y, vx: (Math.random() - .35) * 420, vy: -Math.random() * 420, z: 4 + Math.random() * 6, t: 0, c: [LIME, PINK, YEL, VIO][i % 4] });
      /* espera corta: un toque tardío no debe reiniciar ni abrir el chat */
      setTimeout(() => { if (s.mode !== 'over') return; end.hidden = false; words(); $('.kg-live').textContent = $('.kg-s').textContent; $('.kg-again').focus({ preventScroll: true }); }, 450);
    }
    function words() {
      cv.setAttribute('aria-label', T().label);
      $('.kg-s').textContent = T().over(s.t.toFixed(1)) + (newRec ? ' ' + T().rec : '');
      $('.kg-q').textContent = T().ask; $('.kg-again').textContent = T().again; $('.kg-talk').textContent = T().talk;
    }
    function start() { end.hidden = true; overAt = 0; bits = []; $('.kg-live').textContent = ''; s.reset(); cv.focus({ preventScroll: true }); go(); }
    function press() { if (s.mode === 'idle') start(); else if (s.mode === 'pause') { s.mode = 'run'; go(); } else if (s.mode === 'run') s.jump(); }
    function pause() { if (s.mode === 'run') { s.mode = 'pause'; draw(); } }
    function size() {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
      const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(w * d); cv.height = Math.round(h * d); k = cv.height / H; s.W = cv.width / k; draw();
    }
    cv.addEventListener('pointerdown', e => { if (e.button === 0) press(); });
    ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, s.release));
    cv.addEventListener('keydown', e => { if (e.code !== 'Space' && e.code !== 'ArrowUp') return; e.preventDefault(); if (!e.repeat) press(); });
    cv.addEventListener('keyup', e => { if (e.code === 'Space' || e.code === 'ArrowUp') s.release(); });
    cv.addEventListener('blur', pause); document.addEventListener('visibilitychange', () => document.hidden && pause());
    new IntersectionObserver(en => { if (!en[0].isIntersecting) pause(); }).observe(cv);
    new ResizeObserver(size).observe(cv);
    $('.kg-again').onclick = start; $('.kg-talk').onclick = opt.talk;
    words(); size(); if (document.fonts) document.fonts.ready.then(draw);
    return { start, refresh() { words(); draw(); }, state: s };
  }
  window.krGame = { mount, sim };
})();
