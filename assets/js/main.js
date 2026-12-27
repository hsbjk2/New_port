/* ==========================================================================
   Aldena Studio — interactions
   No framework. All controls are progressive enhancements over static HTML.
   ========================================================================== */
(function () {
  'use strict';

  /* The home page has a full-screen opening animation. Stop the browser from
     restoring an old scroll offset on load/reload: the opening transforms
     make its scroll anchor sit 200px low, which shifts the hero up and shows
     a black band below it. Back/forward navigation is left alone. */
  (function keepHomeAtTop() {
    if (!document.body || !document.body.classList.contains('page-home')) return;
    if (window.location.hash) return;
    var navType = '';
    try {
      var nav = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
      navType = nav ? nav.type : '';
    } catch (e) {}
    if (navType === 'back_forward') return;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  })();

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };

  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  /* ------------------------------------------------------------------
     Particle Text — Canvas 2D recreation of the reference component.
     Every glyph is sampled into a grid of square particles that are
     repelled by the pointer, then spring back to their original cells.
     ------------------------------------------------------------------ */
  var particleInstances = [];
  var cursorApi = null;

  function widthToStretch(v) {
    var map = [[50, 'ultra-condensed'], [62.5, 'extra-condensed'], [75, 'condensed'], [87.5, 'semi-condensed'], [100, 'normal'], [112.5, 'semi-expanded'], [125, 'expanded'], [150, 'extra-expanded'], [200, 'ultra-expanded']];
    var best = 'normal', diff = Infinity;
    map.forEach(function (p) { var d = Math.abs(p[0] - v); if (d < diff) { diff = d; best = p[1]; } });
    return best;
  }

  function setCanvasFont(ctx, font, size) {
    var w = font.wght, fam = font.fam;
    var candidates = [
      (font.fstyle === 'italic' ? 'italic ' : '') + w + ' ' + size + 'px ' + fam,
      w + ' ' + size + 'px ' + fam,
      size + 'px ' + fam
    ];
    ctx.font = '1px serif';
    for (var i = 0; i < candidates.length; i++) {
      ctx.font = candidates[i];
      if (ctx.font !== '1px serif') break;
    }
    if ('fontStretch' in ctx) ctx.fontStretch = font.wdth == null ? 'normal' : widthToStretch(font.wdth);
    return ctx.font;
  }

  function fontVariation(font) {
    return font.wdth == null ? '"wght" ' + font.wght : '"wght" ' + font.wght + ', "wdth" ' + font.wdth;
  }

  function measureParticleText(text, font, letterSpacingEm) {
    var span = document.createElement('span');
    var a = span.style;
    a.position = 'absolute'; a.left = '-99999px'; a.top = '-99999px'; a.visibility = 'hidden';
    a.whiteSpace = 'nowrap'; a.pointerEvents = 'none'; a.margin = '0'; a.padding = '0';
    a.fontFamily = font.fam; a.fontStyle = font.fstyle; a.fontWeight = String(font.wght);
    a.fontSize = '100px'; a.lineHeight = '1'; a.letterSpacing = letterSpacingEm + 'em';
    if ('fontStretch' in a) a.fontStretch = font.wdth == null ? 'normal' : widthToStretch(font.wdth);
    a.fontVariationSettings = fontVariation(font);
    span.textContent = text;
    var host = document.body || document.documentElement;
    host.appendChild(span);
    var w = span.getBoundingClientRect().width;
    host.removeChild(span);
    return w > 0 ? w : 1;
  }

  function initParticle(root) {
    if (!root || root.__particle) return root && root.__particle;
    var text = (root.getAttribute('data-particle-text') || root.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return null;
    var computed = window.getComputedStyle(root);
    var color = root.getAttribute('data-particle-color') || computed.color || '#ffffff';
    var isHero = root.classList.contains('hero-title');
    var cfg = {
      text: text,
      font: {
        fam: computed.fontFamily || 'Baskervville, serif',
        fstyle: computed.fontStyle || 'normal',
        wght: 600,
        wdth: isHero ? 50 : 100
      },
      lineHeight: 1,
      letterSpacing: -0.04,
      color: color,
      mode: 'repel',
      shape: 'square',
      density: 10,
      coverage: 0.95,
      softness: 0.9,
      radius: 45,
      strength: 1.5,
      returnSpeed: 0.11,
      smoothness: 0.88
    };

    var textDiv = document.createElement('div');
    textDiv.setAttribute('aria-label', text);
    var ts = textDiv.style;
    ts.position = 'relative'; ts.display = 'block'; ts.width = '100%'; ts.margin = '0'; ts.padding = '0';
    ts.whiteSpace = 'nowrap'; ts.textAlign = 'center'; ts.pointerEvents = 'none';
    ts.userSelect = 'none'; ts.webkitUserSelect = 'none';
    ts.fontFamily = cfg.font.fam; ts.fontStyle = cfg.font.fstyle; ts.fontWeight = String(cfg.font.wght);
    var vars = fontVariation(cfg.font);
    ts.fontVariationSettings = vars;
    ts.setProperty('--framer-font-variation-axes', vars);
    ts.lineHeight = String(cfg.lineHeight);
    ts.letterSpacing = cfg.letterSpacing + 'em';
    ts.color = color;
    textDiv.textContent = text;

    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    var cs = canvas.style;
    cs.display = 'block'; cs.position = 'absolute'; cs.left = '-120px'; cs.top = '-120px';
    cs.width = 'calc(100% + 240px)'; cs.height = 'calc(100% + 240px)';
    cs.pointerEvents = 'none'; cs.opacity = '1';

    root.textContent = '';
    root.appendChild(textDiv);
    root.appendChild(canvas);
    root.style.overflow = 'visible';
    root.style.touchAction = 'pan-y';

    var ctx = canvas.getContext('2d');
    var sizeW = 0, sizeH = 0, fontSize = 0, lineHeight = 1, dpr = 2, step = 2;
    var lastRootW = 0;
    var particles = [];
    var active = [];
    var sourceCanvas = null;
    var sourceReady = false;
    var particleSprite = null, eraserSprite = null, spriteKey = '';
    var pointer = { x: 0, y: 0, inside: false };
    var smoothed = { x: 0, y: 0, init: false };
    var activeCount = 0;
    var lastTs = 0;
    var settled = false;
    var lastTextOpacity = '1';
    var destroyed = false;
    var motionEnabled = !reduceMotion.matches;
    var raf = 0, running = false;
    var ro = null;
    var resizeTimer = 0;

    function makeSprite(size, fill, blur, shape) {
      var pad = Math.ceil(blur * 3) + 1;
      var css = Math.max(1, Math.ceil(size + pad * 2));
      var c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(css * dpr));
      c.height = c.width;
      var g = c.getContext('2d');
      if (!g) return { canvas: c, css: css };
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, css, css);
      if (blur > 0 && 'filter' in g) g.filter = 'blur(' + blur + 'px)';
      g.fillStyle = fill;
      var center = css / 2, half = size / 2;
      g.beginPath();
      if (shape === 'circle') g.arc(center, center, half, 0, Math.PI * 2);
      else if (typeof g.roundRect === 'function') g.roundRect(center - half, center - half, size, size, Math.min(half, size * 0.16));
      else g.rect(center - half, center - half, size, size);
      g.fill();
      if ('filter' in g) g.filter = 'none';
      return { canvas: c, css: css };
    }

    function buildSprites() {
      var soft = clamp(cfg.softness, 0, 2.5);
      var n = Math.max(1, step * cfg.coverage);
      var blur = Math.max(0.4, n * 0.16 * soft);
      var key = n.toFixed(2) + '|' + cfg.shape + '|' + blur.toFixed(2) + '|' + cfg.color + '|' + dpr;
      if (key === spriteKey && particleSprite && eraserSprite) return;
      particleSprite = makeSprite(n, cfg.color, blur, cfg.shape);
      var es = step;
      var eraseSize = Math.max(es * 1.9, n + Math.max(3, n * 0.6));
      var eraseBlur = Math.max(0.5, n * 0.16 * soft);
      eraserSprite = makeSprite(eraseSize, 'rgba(0,0,0,1)', eraseBlur, cfg.shape);
      spriteKey = key;
    }

    function baselineFor(txtDiv, fs, lh, h) {
      try {
        if (txtDiv && txtDiv.firstChild && txtDiv.firstChild.nodeType === 3) {
          var r = txtDiv.getBoundingClientRect();
          var sp = document.createElement('span');
          sp.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline;';
          txtDiv.appendChild(sp);
          var top = sp.getBoundingClientRect().top - r.top;
          txtDiv.removeChild(sp);
          if (isFinite(top)) return top;
        }
      } catch (e) {}
      var div = document.createElement('div');
      div.style.cssText = 'position:absolute;left:-99999px;top:0;white-space:pre;visibility:hidden;margin:0;padding:0;letter-spacing:' +
        cfg.letterSpacing + 'em;font-family:' + cfg.font.fam + ';font-style:' + cfg.font.fstyle + ';font-weight:' +
        cfg.font.wght + ';font-size:' + fs + 'px;line-height:' + lh + ';';
      div.style.fontVariationSettings = fontVariation(cfg.font);
      div.textContent = text;
      var mark = document.createElement('span');
      mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline;';
      div.appendChild(mark);
      var host = document.body || document.documentElement;
      host.appendChild(div);
      var dr = div.getBoundingClientRect(), mr = mark.getBoundingClientRect();
      var base = dr.height > 0 ? mr.top - dr.top : h * lh / 2;
      host.removeChild(div);
      return base;
    }

    function samplePoints(grid, data, w, h) {
      var pts = [];
      for (var gy = 0; gy < h; gy += grid) {
        var yEnd = Math.min(gy + grid, h);
        for (var gx = 0; gx < w; gx += grid) {
          var xEnd = Math.min(gx + grid, w);
          var found = false;
          for (var y = gy; y < yEnd && !found; y++) {
            var row = y * w;
            for (var x = gx; x < xEnd; x++) {
              if (data[(row + x) * 4 + 3] > 64) { pts.push({ x: x, y: y }); found = true; break; }
            }
          }
        }
      }
      return pts;
    }

    function rebuild(w, h, fs) {
      var lh = clamp(cfg.lineHeight, 0.7, 2.5);
      lineHeight = lh;
      sizeW = Math.max(1, Math.floor(w));
      sizeH = Math.max(1, Math.floor(h));
      var p = 2;
      dpr = p;
      canvas.width = Math.floor((sizeW + 240) * p);
      canvas.height = Math.floor((sizeH + 240) * p);
      var baseY = baselineFor(textDiv, fs, lh, sizeH);
      var temp = document.createElement('canvas');
      temp.width = sizeW; temp.height = sizeH;
      var tg = temp.getContext('2d', { willReadFrequently: true });
      if (!tg) return;
      tg.clearRect(0, 0, sizeW, sizeH);
      tg.fillStyle = '#000';
      setCanvasFont(tg, cfg.font, fs);
      tg.textAlign = 'center'; tg.textBaseline = 'alphabetic';
      if ('letterSpacing' in tg) tg.letterSpacing = (cfg.letterSpacing * fs) + 'px';
      tg.fillText(text, sizeW / 2, baseY);
      var pixels = tg.getImageData(0, 0, sizeW, sizeH).data;

      if (!sourceCanvas) sourceCanvas = document.createElement('canvas');
      sourceCanvas.width = Math.max(1, Math.floor(sizeW * p));
      sourceCanvas.height = Math.max(1, Math.floor(sizeH * p));
      var sg = sourceCanvas.getContext('2d');
      if (sg) {
        sg.setTransform(p, 0, 0, p, 0, 0);
        sg.clearRect(0, 0, sizeW, sizeH);
        setCanvasFont(sg, cfg.font, fs);
        if ('letterSpacing' in sg) sg.letterSpacing = (cfg.letterSpacing * fs) + 'px';
        sg.textAlign = 'center'; sg.textBaseline = 'alphabetic';
        sg.fillStyle = cfg.color;
        sg.fillText(text, sizeW / 2, baseY);
      }
      sourceReady = true;

      var grid = Math.max(2, 11 - clamp(cfg.density, 1, 10));
      var pts = samplePoints(grid, pixels, sizeW, sizeH);
      while (pts.length > 30000 && grid < 48) { grid += 1; pts = samplePoints(grid, pixels, sizeW, sizeH); }
      step = grid;
      var prevSeeds = [];
      for (var i = 0; i < particles.length; i++) prevSeeds.push(particles[i].seed);
      particles = pts.map(function (q, idx) {
        return { x: q.x, y: q.y, vx: 0, vy: 0, tx: q.x, ty: q.y, moving: false, seed: idx < prevSeeds.length ? prevSeeds[idx] : Math.random() };
      });
      activeCount = 0;
      spriteKey = '';
      settled = false;
      buildSprites();
    }

    function frame(ts, initial) {
      if (!ctx || !motionEnabled || destroyed) return;
      var stamp = (typeof ts === 'number' && isFinite(ts)) ? ts : nowMs();
      var c = lastTs ? (stamp - lastTs) / (1000 / 60) : 1;
      lastTs = stamp;
      if (!(c > 0) || !isFinite(c)) c = 1;
      c = c < 0.25 ? 0.25 : (c > 2.5 ? 2.5 : c);
      var inside = pointer.inside;
      if (!initial && !inside && activeCount === 0 && settled) return;
      buildSprites();

      var R = Math.max(1, cfg.radius);
      var F = cfg.strength * 4;
      var sm = clamp(cfg.smoothness, 0.5, 0.985);
      var ret = cfg.returnSpeed;
      var damp = Math.pow(sm, c);
      var spring = clamp(1.4 / Math.max(0.01, ret), 5, 130);
      var px = pointer.x, py = pointer.y;
      if (!smoothed.init) { smoothed.init = true; smoothed.x = px; smoothed.y = py; }
      if (inside) {
        var smEase = Math.min(1, 0.75 * c);
        smoothed.x += (px - smoothed.x) * smEase;
        smoothed.y += (py - smoothed.y) * smEase;
      } else { smoothed.x = px; smoothed.y = py; }
      var bx = smoothed.x, by = smoothed.y;

      var list = particles, out = active, w = 0;
      for (var i = 0; i < list.length; i++) {
        var q = list[i];
        var dx = q.x - bx, dy = q.y - by;
        var rad = R * (0.55 + 0.75 * q.seed);
        var near = inside && dx * dx + dy * dy < rad * rad;
        if (q.moving || near) {
          if (near) {
            var ex = (q.tx - q.x) * ret;
            var ey = (q.ty - q.y) * ret;
            var dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
            var fall = 1 - dist / rad;
            var force = fall * fall * F;
            var ux = dx / dist, uy = dy / dist;
            if (cfg.mode === 'attract') { ex -= ux * force; ey -= uy * force; }
            else if (cfg.mode === 'swirl') { ex += -uy * force; ey += ux * force; }
            else if (cfg.mode === 'liquid') { ex += ux * force * 0.8 - uy * force * 0.35; ey += uy * force * 0.8 + ux * force * 0.35; }
            else { ex += ux * force; ey += uy * force; }
            q.moving = true;
            q.vx = (q.vx + ex * c) * damp;
            q.vy = (q.vy + ey * c) * damp;
            q.x += q.vx * c;
            q.y += q.vy * c;
            out[w++] = q;
          } else {
            var k = 2 / (spring * (0.8 + 0.4 * q.seed));
            var kc = k * c;
            var denom = 1 / (1 + kc + 0.48 * kc * kc + 0.235 * kc * kc * kc);
            var ox = q.x - q.tx;
            var mvx = (q.vx + k * ox) * c;
            q.vx = (q.vx - k * mvx) * denom;
            q.x = q.tx + (ox + mvx) * denom;
            var oy = q.y - q.ty;
            var mvy = (q.vy + k * oy) * c;
            q.vy = (q.vy - k * mvy) * denom;
            q.y = q.ty + (oy + mvy) * denom;
            var rx = q.tx - q.x, ry = q.ty - q.y;
            if (rx * rx + ry * ry < 0.25 && q.vx * q.vx + q.vy * q.vy < 0.16) {
              q.x = q.tx; q.y = q.ty; q.vx = 0; q.vy = 0; q.moving = false;
            } else { out[w++] = q; }
          }
        }
      }
      activeCount = w;

      ctx.setTransform(dpr, 0, 0, dpr, 120 * dpr, 120 * dpr);
      ctx.clearRect(-120, -120, sizeW + 240, sizeH + 240);
      if (w > 0) {
        if (sourceCanvas && sourceReady) ctx.drawImage(sourceCanvas, 0, 0, sizeW, sizeH);
        var thresh = step * 0.55, threshSq = thresh * thresh;
        if (eraserSprite) {
          var eh = eraserSprite.css / 2;
          ctx.globalCompositeOperation = 'destination-out';
          for (var e = 0; e < w; e++) {
            var ep = out[e], edx = ep.x - ep.tx, edy = ep.y - ep.ty;
            if (edx * edx + edy * edy < threshSq) continue;
            ctx.drawImage(eraserSprite.canvas, ep.tx - eh, ep.ty - eh, eraserSprite.css, eraserSprite.css);
          }
          ctx.globalCompositeOperation = 'source-over';
        }
        if (particleSprite) {
          var ph = particleSprite.css / 2;
          for (var d = 0; d < w; d++) {
            var pp = out[d], pdx = pp.x - pp.tx, pdy = pp.y - pp.ty;
            if (pdx * pdx + pdy * pdy < threshSq) continue;
            ctx.drawImage(particleSprite.canvas, pp.x - ph, pp.y - ph, particleSprite.css, particleSprite.css);
          }
        }
      }
      var op = (w > 0 && sourceReady) ? '0' : '1';
      if (op !== lastTextOpacity) { lastTextOpacity = op; textDiv.style.opacity = op; }
      settled = !inside && w === 0;
    }

    function doResize(force) {
      if (destroyed) return;
      var w = Math.max(1, root.clientWidth);
      if (w < 2) { sizeW = 0; particles = []; activeCount = 0; return; }
      if (!force && w === lastRootW && sizeW > 0) return;
      lastRootW = w;
      var measured = measureParticleText(text, cfg.font, cfg.letterSpacing);
      var fs = clamp(w / measured * 100, 6, 4000);
      var lh = clamp(cfg.lineHeight, 0.7, 2.5);
      var h = Math.max(1, Math.round(fs * lh));
      fontSize = fs;
      textDiv.style.fontSize = fs + 'px';
      textDiv.style.lineHeight = String(lh);
      textDiv.style.letterSpacing = cfg.letterSpacing + 'em';
      root.style.height = h + 'px';
      rebuild(w, h, fs);
      if (motionEnabled) {
        frame(nowMs(), true);
      } else {
        activeCount = 0;
        settled = true;
        if (lastTextOpacity !== '1') { lastTextOpacity = '1'; textDiv.style.opacity = '1'; }
      }
    }

    function onPointerMove(e) {
      if (!motionEnabled) return;
      var r = root.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.inside = true;
    }
    function onPointerLeave() { pointer.inside = false; }

    function loop(ts) {
      raf = 0;
      if (!running || destroyed) return;
      frame(ts, false);
      if (running && !destroyed) raf = requestAnimationFrame(loop);
    }
    function startLoop() {
      if (!running || raf || destroyed) return;
      raf = requestAnimationFrame(loop);
    }
    function stopLoop() {
      running = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    function onWindowResize() { doResize(false); }
    function onVisibility() {
      if (document.hidden) {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      } else if (motionEnabled) {
        lastTs = 0;
        startLoop();
      }
    }
    function applyMotion() {
      if (destroyed) return;
      var enable = !reduceMotion.matches;
      if (enable === motionEnabled) { if (enable) startLoop(); return; }
      motionEnabled = enable;
      if (enable) {
        canvas.style.display = 'block';
        smoothed.init = false;
        pointer.inside = false;
        settled = false;
        if (sizeW > 0) rebuild(sizeW, sizeH, fontSize);
        running = true;
        lastTs = 0;
        if (sizeW > 0) frame(nowMs(), true);
        startLoop();
      } else {
        stopLoop();
        canvas.style.display = 'none';
        pointer.inside = false;
        activeCount = 0;
        settled = true;
        smoothed.init = false;
        if (lastTextOpacity !== '1') { lastTextOpacity = '1'; textDiv.style.opacity = '1'; }
      }
    }

    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave, { passive: true });

    if (!motionEnabled) {
      running = false;
      canvas.style.display = 'none';
    } else {
      running = true;
    }

    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(function () { doResize(false); });
      ro.observe(root);
    } else {
      window.addEventListener('resize', onWindowResize);
    }
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', applyMotion);
    else if (reduceMotion.addListener) reduceMotion.addListener(applyMotion);
    document.addEventListener('visibilitychange', onVisibility);

    doResize(true);
    if (motionEnabled) startLoop();

    var fonts = document.fonts;
    if (fonts && fonts.ready && fonts.ready.then) {
      fonts.ready.then(function () {
        if (destroyed) return;
        doResize(true);
        startLoop();
      }).catch(function () {});
    }

    var api = {
      root: root,
      destroy: function () {
        if (destroyed) return;
        destroyed = true;
        stopLoop();
        if (ro) ro.disconnect();
        else window.removeEventListener('resize', onWindowResize);
        root.removeEventListener('pointermove', onPointerMove);
        root.removeEventListener('pointerleave', onPointerLeave);
        document.removeEventListener('visibilitychange', onVisibility);
        if (reduceMotion.removeEventListener) reduceMotion.removeEventListener('change', applyMotion);
        else if (reduceMotion.removeListener) reduceMotion.removeListener(applyMotion);
        root.__particle = null;
        var idx = particleInstances.indexOf(api);
        if (idx >= 0) particleInstances.splice(idx, 1);
      }
    };
    root.__particle = api;
    particleInstances.push(api);
    return api;
  }

  function initParticles() {
    $$('[data-particle]').forEach(function (root) { initParticle(root); });
  }
  /* ------------------------------------------------------------------
     Custom cursor — fine pointers only. A white difference-blended dot
     that follows the pointer with interpolation and expands on targets.
     ------------------------------------------------------------------ */
  function initCursor() {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return null;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    var el = document.createElement('div');
    el.className = 'cursor';
    el.setAttribute('aria-hidden', 'true');
    var dot = document.createElement('span');
    dot.className = 'cursor__dot';
    el.appendChild(dot);
    document.body.appendChild(el);

    var HOVER_SELECTOR = 'a, button, .hero-panel, .band, .post-card, .svc-card.is-prev, .svc-card.is-next, [role="button"]';
    var enabled = false, visible = false, large = false, hasPos = false;
    var curX = -100, curY = -100, targetX = -100, targetY = -100;
    var raf = 0, lastFrame = 0, destroyed = false;

    function setVisible(v) {
      if (visible === v) return;
      visible = v;
      el.classList.toggle('is-visible', v);
    }
    function setLarge(v) {
      if (large === v) return;
      large = v;
      el.classList.toggle('is-large', v);
    }
    function updateLarge(target) {
      var hit = false;
      try { hit = !!(target && target.closest && target.closest(HOVER_SELECTOR)); } catch (e) { hit = false; }
      setLarge(hit);
    }
    function stop() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      lastFrame = 0;
    }
    function tick(ts) {
      raf = 0;
      if (!enabled || destroyed) return;
      var dt = lastFrame ? Math.min(ts - lastFrame, 50) : 16.667;
      lastFrame = ts;
      if (reduceMotion.matches) {
        curX = targetX; curY = targetY;
      } else {
        var a = 1 - Math.pow(0.70, dt / 16.667);
        curX += (targetX - curX) * a;
        curY += (targetY - curY) * a;
        if (Math.abs(targetX - curX) < 0.05 && Math.abs(targetY - curY) < 0.05) { curX = targetX; curY = targetY; }
      }
      el.style.transform = 'translate3d(' + curX.toFixed(2) + 'px,' + curY.toFixed(2) + 'px,0)';
      if (curX !== targetX || curY !== targetY) raf = requestAnimationFrame(tick);
      else lastFrame = 0;
    }
    function start() {
      if (!enabled || raf || destroyed) return;
      raf = requestAnimationFrame(tick);
    }
    function enable() {
      if (destroyed) return;
      enabled = true;
      document.documentElement.classList.add('has-cursor');
      el.style.display = 'block';
      if (hasPos) { setVisible(true); start(); }
    }
    function disable() {
      enabled = false;
      stop();
      setVisible(false);
      setLarge(false);
      document.documentElement.classList.remove('has-cursor');
    }
    function onMove(e) {
      if (e.pointerType === 'touch') { disable(); return; }
      if (!fine.matches) return;
      if (!enabled) enable();
      if (!hasPos) { curX = targetX = e.clientX; curY = targetY = e.clientY; hasPos = true; }
      targetX = e.clientX; targetY = e.clientY;
      updateLarge(e.target);
      setVisible(true);
      start();
    }
    function onOver(e) { if (enabled) updateLarge(e.target); }
    function onLeave() { setVisible(false); }
    function onEnter() { if (enabled && hasPos) { setVisible(true); start(); } }
    function onBlur() { setVisible(false); }

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    window.addEventListener('blur', onBlur);
    if (fine.addEventListener) fine.addEventListener('change', function () { if (fine.matches) enable(); else disable(); });
    else if (fine.addListener) fine.addListener(function () { if (fine.matches) enable(); else disable(); });

    enable();

    var api = {
      el: el,
      destroy: function () {
        destroyed = true;
        disable();
        stop();
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerover', onOver);
        document.documentElement.removeEventListener('mouseleave', onLeave);
        document.documentElement.removeEventListener('mouseenter', onEnter);
        window.removeEventListener('blur', onBlur);
        if (el.parentNode) el.parentNode.removeChild(el);
        cursorApi = null;
      }
    };
    cursorApi = api;
    return api;
  }

  /* ------------------------------------------------------------------
     Mobile / desktop menu overlay
     ------------------------------------------------------------------ */
  function initMenu() {
    var btn = $('.menu-btn');
    var overlay = $('.menu-overlay');
    if (!btn || !overlay) return;
    var lastFocus = null;

    function setOpen(open) {
      overlay.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        lastFocus = document.activeElement;
        var first = $('a', overlay);
        if (first) first.focus({ preventScroll: true });
      } else if (lastFocus && lastFocus.focus) {
        lastFocus.focus({ preventScroll: true });
        lastFocus = null;
      }
    }
    overlay.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      setOpen(!overlay.classList.contains('is-open'));
    });
    $$('a', overlay).forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        setOpen(false);
        btn.focus({ preventScroll: true });
      }
    });
  }

  /* ------------------------------------------------------------------
     Word-by-word scroll highlight
     ------------------------------------------------------------------ */
  var wordBlocks = [];
  function splitWords() {
    var groups = [];
    $$('[data-words]').forEach(function (el) {
      var text = el.textContent.replace(/\s+/g, ' ').trim();
      var words = text.split(' ');
      el.textContent = '';
      var frag = document.createDocumentFragment();
      words.forEach(function (w, i) {
        var s = document.createElement('span');
        s.className = 'w';
        s.textContent = w;
        frag.appendChild(s);
        if (i < words.length - 1) frag.appendChild(document.createTextNode(' '));
      });
      el.appendChild(frag);
      var parent = el.parentElement || document.body;
      var group = null;
      for (var g = 0; g < groups.length; g++) { if (groups[g].parent === parent) { group = groups[g]; break; } }
      if (!group) { group = { parent: parent, els: [], words: [] }; groups.push(group); }
      group.els.push(el);
      group.words = group.words.concat($$('.w', el));
    });
    wordBlocks = groups;
  }
  function updateWords() {
    if (!wordBlocks.length) return;
    var vh = window.innerHeight;
    wordBlocks.forEach(function (b) {
      var r = b.els[0].getBoundingClientRect();
      var rEnd = b.els[b.els.length - 1].getBoundingClientRect();
      if (rEnd.bottom < -100 || r.top > vh + 100) return;
      var total = Math.max(1, rEnd.bottom - r.top);
      var p = clamp((vh * 0.85 - r.top) / (total + 430), 0, 1);
      var count = Math.round(p * b.words.length);
      b.words.forEach(function (w, i) { w.classList.toggle('on', i < count); });
    });
  }

  /* ------------------------------------------------------------------
     Intro text block, about lead and founder row — fade up 40px on view
     ------------------------------------------------------------------ */
  function initIntroReveal() {
    var targets = [
      { sel: '.intro-text', threshold: 0.5 },
      { sel: '.about-lead', threshold: 0.5 },
      { sel: '.founder', threshold: 0.75 }
    ];
    var items = [];
    targets.forEach(function (t) {
      $$(t.sel).forEach(function (el) { items.push({ el: el, threshold: t.threshold }); });
    });
    if (!items.length) return;
    items.forEach(function (it) { it.el.classList.add('io-reveal'); });
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      items.forEach(function (it) { it.el.classList.add('is-visible'); });
      return;
    }
    var byThreshold = {};
    items.forEach(function (it) { (byThreshold[it.threshold] = byThreshold[it.threshold] || []).push(it.el); });
    Object.keys(byThreshold).forEach(function (th) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        });
      }, { threshold: parseFloat(th) });
      byThreshold[th].forEach(function (el) { io.observe(el); });
    });
    var onMotionChange = function () { if (reduceMotion.matches) items.forEach(function (it) { it.el.classList.add('is-visible'); }); };
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onMotionChange);
    else if (reduceMotion.addListener) reduceMotion.addListener(onMotionChange);
  }

  /* ------------------------------------------------------------------
     Hero carousel
     ------------------------------------------------------------------ */
  function initHero() {
    var hero = $('.hero');
    if (!hero) return;
    var slides = $$('.hero-slide', hero);
    if (!slides.length) return;
    var inners = slides.map(function (s) { return $('.hero-slide-inner', s) || s; });
    var fill = $('.hero-progress-fill', hero);
    var counter = $('.hero-counter', hero);
    var prev = $('[data-hero-prev]', hero);
    var next = $('[data-hero-next]', hero);
    var index = slides.findIndex(function (s) { return s.classList.contains('is-active'); });
    if (index < 0) index = 0;

    var SLIDE_MS = 2500;
    var CYCLE_MS = 10000;
    var OUT_MS = 600;
    var OUT_MOVE_MS = 430;
    var IN_DELAY = 670;
    var IN_MS = 520;
    var elapsed = 0, lastTs = 0, raf = 0, trans = null;

    function pad2(n) { return String(n).padStart(2, '0'); }
    function setCounter(i) {
      if (counter) counter.textContent = pad2(i + 1) + '/' + pad2(slides.length);
    }
    function progressFraction() {
      return clamp((index * SLIDE_MS + elapsed) / Math.max(CYCLE_MS, slides.length * SLIDE_MS), 0, 1);
    }
    function updateProgress() {
      if (fill) fill.style.width = (progressFraction() * 100).toFixed(3) + '%';
    }
    function setSlideVisual(i, op, ty) {
      inners[i].style.opacity = op;
      inners[i].style.transform = ty === 0 ? 'none' : 'translateY(' + ty + 'px)';
    }
    function snapState(activeIndex) {
      index = activeIndex;
      trans = null;
      slides.forEach(function (s, i) {
        var on = i === index;
        s.classList.toggle('is-active', on);
        s.classList.remove('is-leaving');
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
        setSlideVisual(i, on ? '1' : '0', on ? 0 : 8);
      });
    }
    function finishTrans() {
      if (!trans) return;
      var oldI = trans.from, newI = trans.to;
      trans = null;
      var oldSlide = slides[oldI];
      if (oldSlide) {
        oldSlide.classList.remove('is-leaving', 'is-active');
        oldSlide.setAttribute('aria-hidden', 'true');
        setSlideVisual(oldI, '0', 8);
      }
      var newSlide = slides[newI];
      if (newSlide) {
        newSlide.classList.add('is-active');
        newSlide.classList.remove('is-leaving');
        newSlide.setAttribute('aria-hidden', 'false');
        setSlideVisual(newI, '1', 0);
      }
    }
    function startSlide(n, auto) {
      n = ((n % slides.length) + slides.length) % slides.length;
      var oldIndex = index;
      if (trans) finishTrans();
      if (!auto) elapsed = 0;
      index = n;
      setCounter(index);
      updateProgress();
      if (reduceMotion.matches || oldIndex === index) { snapState(index); return; }
      slides.forEach(function (s, i) {
        if (i !== oldIndex && i !== index) {
          s.classList.remove('is-active', 'is-leaving');
          s.setAttribute('aria-hidden', 'true');
          setSlideVisual(i, '0', 8);
        }
      });
      var oldSlide = slides[oldIndex], newSlide = slides[index];
      oldSlide.classList.remove('is-active');
      oldSlide.classList.add('is-leaving');
      oldSlide.setAttribute('aria-hidden', 'true');
      newSlide.classList.remove('is-leaving');
      newSlide.classList.add('is-active');
      newSlide.setAttribute('aria-hidden', 'false');
      setSlideVisual(oldIndex, '1', 0);
      setSlideVisual(index, '0', 8);
      trans = { from: oldIndex, to: index, start: nowMs() };
    }
    function updateTrans(ts) {
      if (!trans) return;
      var t = Math.max(0, ts - trans.start);
      var oldInner = inners[trans.from], newInner = inners[trans.to];
      if (t < OUT_MS) {
        var p = clamp(t / OUT_MS, 0, 1);
        oldInner.style.opacity = String(Math.pow(1 - p, 3));
        var pm = clamp(t / OUT_MOVE_MS, 0, 1);
        oldInner.style.transform = 'translateY(' + (-8 * (1 - Math.pow(1 - pm, 2))).toFixed(2) + 'px)';
      } else {
        oldInner.style.opacity = '0';
        oldInner.style.transform = 'translateY(-8px)';
      }
      var it = t - IN_DELAY;
      if (it >= 0) {
        var q = clamp(it / IN_MS, 0, 1);
        var e = 1 - Math.pow(1 - q, 3);
        newInner.style.opacity = String(q >= 1 ? 1 : e);
        newInner.style.transform = q >= 1 ? 'none' : 'translateY(' + (8 * (1 - e)).toFixed(2) + 'px)';
      }
      if (t >= IN_DELAY + IN_MS) finishTrans();
    }
    function tick(ts) {
      raf = 0;
      var now = (typeof ts === 'number' && isFinite(ts)) ? ts : nowMs();
      if (document.hidden || reduceMotion.matches) {
        lastTs = 0;
      } else {
        if (!lastTs) lastTs = now;
        var dt = clamp(now - lastTs, 0, 100);
        lastTs = now;
        elapsed += dt;
        while (elapsed >= SLIDE_MS) {
          elapsed -= SLIDE_MS;
          startSlide(index + 1, true);
        }
        if (fill) fill.style.width = (progressFraction() * 100).toFixed(3) + '%';
        updateTrans(now);
      }
      raf = requestAnimationFrame(tick);
    }
    function onReduceChange() {
      if (reduceMotion.matches) {
        if (trans) finishTrans();
        elapsed = 0;
        updateProgress();
        snapState(index);
      } else {
        lastTs = 0;
        if (!raf) raf = requestAnimationFrame(tick);
      }
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) lastTs = 0; });

    if (prev) prev.addEventListener('click', function () { startSlide(index - 1, false); });
    if (next) next.addEventListener('click', function () { startSlide(index + 1, false); });
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onReduceChange);
    else if (reduceMotion.addListener) reduceMotion.addListener(onReduceChange);

    snapState(index);
    setCounter(index);
    updateProgress();
    raf = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------
     Accordions (process + FAQ)
     ------------------------------------------------------------------ */
  function initAccordion(rootSel, itemSel, triggerSel, opts) {
    var roots = $$(rootSel);
    if (!roots.length) return;
    roots.forEach(function (root) {
      var items = $$(itemSel, root);
      function setOpen(item, open) {
        item.classList.toggle('is-open', open);
        var t = $(triggerSel, item);
        if (t) t.setAttribute('aria-expanded', String(open));
      }
      function openOnly(item) {
        items.forEach(function (other) { if (other !== item) setOpen(other, false); });
        setOpen(item, true);
      }
      items.forEach(function (item) {
        var trigger = $(triggerSel, item);
        if (!trigger) return;
        trigger.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          if (opts.alwaysOne) {
            if (isOpen) return;
            openOnly(item);
          } else {
            items.forEach(function (other) {
              if (other !== item) setOpen(other, false);
            });
            setOpen(item, !isOpen);
          }
        });
        if (opts.hover) {
          item.addEventListener('mouseenter', function () {
            if (!item.classList.contains('is-open')) openOnly(item);
          });
          item.addEventListener('focusin', function () {
            if (!item.classList.contains('is-open')) openOnly(item);
          });
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     Services carousel (desktop / tablet). Phone uses a stacked list.
     ------------------------------------------------------------------ */
  function initServices() {
    var stage = $('.svc-stage');
    if (!stage) return;
    var cards = $$('.svc-card', stage);
    if (cards.length < 2) return;
    var prev = $('.svc-prev', stage);
    var next = $('.svc-next', stage);
    var active = 0;

    function layout() {
      cards.forEach(function (card, i) {
        var rel = (i - active + cards.length) % cards.length;
        card.classList.remove('is-active', 'is-prev', 'is-next', 'is-far');
        if (rel === 0) card.classList.add('is-active');
        else if (rel === 1) card.classList.add('is-next');
        else if (rel === cards.length - 1) card.classList.add('is-prev');
        else card.classList.add('is-far');
        card.setAttribute('aria-hidden', rel === 0 ? 'false' : 'true');
      });
    }
    function go(n) { active = (n + cards.length) % cards.length; layout(); }
    if (prev) prev.addEventListener('click', function () { go(active - 1); });
    if (next) next.addEventListener('click', function () { go(active + 1); });

    // Drag-to-slide functionality
    var dragStartX = 0, dragCurrentX = 0, dragDelta = 0;
    var isDragging = false;
    var dragThreshold = 40; // pixels
    var dragVelocity = 0;
    var lastDragTime = 0;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Mouse events
    stage.addEventListener('mousedown', function (e) {
      if (reduced.matches) return;
      // Check if click is on the stage/controls (not on links/buttons inside cards)
      var target = e.target;
      if (target.closest('.svc-arrow') || target.closest('a') || target.closest('button')) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragCurrentX = dragStartX;
      dragDelta = 0;
      dragVelocity = 0;
      lastDragTime = Date.now();
      stage.classList.add('is-dragging');
      // Prevent text selection while dragging
      stage.addEventListener('selectstart', function (e) { e.preventDefault(); }, false);
    });

    stage.addEventListener('mousemove', function (e) {
      if (!isDragging) return;
      dragCurrentX = e.clientX;
      dragDelta = dragCurrentX - dragStartX;
      var now = Date.now();
      var dt = now - lastDragTime;
      if (dt > 0) {
        dragVelocity = (dragCurrentX - dragStartX) / dt;
      }
      lastDragTime = now;
      // Update layout based on drag distance
      // Horizontal drag: negative = drag left, positive = drag right
      // Drag left (negative delta) -> next service
      // Drag right (positive delta) -> previous service
      var rel = (active - cards.length) % cards.length; // placeholder
      // Simple: just track delta, decide on release
    });

    stage.addEventListener('mouseup', function (e) {
      if (!isDragging) return;
      isDragging = false;
      stage.classList.remove('is-dragging');
      stage.removeEventListener('selectstart', function (e) { e.preventDefault(); }, false);

      // Determine direction and distance
      var dragRight = dragDelta > 0; // positive = drag right = previous service
      var dragLeft = dragDelta < 0;  // negative = drag left = next service
      var absDelta = Math.abs(dragDelta);

      if (absDelta > dragThreshold) {
        // Sufficient drag - change service
        if (dragLeft) go(active + 1); // drag left = next
        else if (dragRight) go(active - 1); // drag right = previous
      }

      // Reset drag state
      dragStartX = 0;
      dragCurrentX = 0;
      dragDelta = 0;
      dragVelocity = 0;
    });

    // Touch events for mobile
    stage.addEventListener('touchstart', function (e) {
      if (reduced.matches) return;
      var touch = e.touches[0];
      isDragging = true;
      dragStartX = touch.clientX;
      dragCurrentX = dragStartX;
      dragDelta = 0;
      dragVelocity = 0;
      lastDragTime = Date.now();
      stage.classList.add('is-dragging');
      stage.addEventListener('selectstart', function (e) { e.preventDefault(); }, false);
    }, { passive: false });

    stage.addEventListener('touchmove', function (e) {
      if (!isDragging) return;
      e.preventDefault(); // Prevent scrolling while dragging
      var touch = e.touches[0];
      dragCurrentX = touch.clientX;
      dragDelta = dragCurrentX - dragStartX;
      var now = Date.now();
      var dt = now - lastDragTime;
      if (dt > 0) {
        dragVelocity = (dragCurrentX - dragStartX) / dt;
      }
      lastDragTime = now;
    });

    stage.addEventListener('touchend', function (e) {
      if (!isDragging) return;
      isDragging = false;
      stage.classList.remove('is-dragging');
      stage.removeEventListener('selectstart', function (e) { e.preventDefault(); }, false);

      var absDelta = Math.abs(dragDelta);
      if (absDelta > dragThreshold) {
        if (dragDelta < 0) go(active + 1); // drag left = next
        else if (dragDelta > 0) go(active - 1); // drag right = previous
      }

      dragStartX = 0;
      dragCurrentX = 0;
      dragDelta = 0;
      dragVelocity = 0;
    });

    // Click prevention: ignore clicks during/after drag
    var clickBlocked = false;
    stage.addEventListener('click', function (e) {
      if (clickBlocked) { e.stopImmediatePropagation(); e.preventDefault(); return; }
      clickBlocked = false;
    });
    // Block clicks for a short time after drag ends
    stage.addEventListener('mouseup', function () { clickBlocked = true; setTimeout(function () { clickBlocked = false; }, 300); });
    stage.addEventListener('touchend', function () { clickBlocked = true; setTimeout(function () { clickBlocked = false; }, 300); });

    layout();
  }

  /* ------------------------------------------------------------------
     Testimonials — pinned card stack driven by scroll
     ------------------------------------------------------------------ */
  var testi = null;
  function initTestimonials() {
    var section = $('.testimonials');
    if (!section) return;
    var cards = $$('.testi-card', section);
    var labels = $$('.testi-labels li', section);
    if (!cards.length) return;
    testi = { section: section, cards: cards, labels: labels, current: -1 };
    updateTestimonials();
  }
  function updateTestimonials() {
    if (!testi) return;
    var cards = testi.cards;
    var n = cards.length;
    var sec = testi.section;
    if (reduceMotion.matches) {
      cards.forEach(function (c) { c.style.transform = ''; c.style.opacity = ''; c.style.zIndex = ''; });
      return;
    }
    var rect = sec.getBoundingClientRect();
    var vh = window.innerHeight;
    var total = sec.offsetHeight - vh;
    var scrolled = clamp(-rect.top, 0, total);
    var p = total > 0 ? scrolled / total : 1;
    var t = p * (n - 1);
    var act = clamp(Math.round(t), 0, n - 1);
    if (act !== testi.current) {
      testi.current = act;
      if (testi.labels.length) testi.labels.forEach(function (l, i) { l.classList.toggle('is-active', i === act); });
      cards.forEach(function (c, i) { c.classList.toggle('is-active', i === act); });
    }
    // Deck geometry: the current card rests at the deck origin; the next cards
    // peek out below it (smaller, slightly lower) until they are promoted.
    var stackY = [0, 24, 57, 86];
    cards.forEach(function (card, i) {
      var transform, z, opacity = 1;
      if (t <= i) {
        var j = i - t;
        var jj = Math.floor(j);
        var frac = j - jj;
        var y = stackY[jj] + (stackY[Math.min(jj + 1, stackY.length - 1)] - stackY[jj]) * frac;
        var scale = 1 - 0.045 * j;
        var rot = j > 0 ? (i === 1 ? 1.1 : -1.2) * Math.min(j, 1) : 0;
        transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + scale.toFixed(4) + ')';
        z = 20 - i;
      } else {
        var s = clamp(t - i, 0, 1);
        var e = easeOut(s);
        var dir = i % 2 === 0 ? 1 : -1;
        transform = 'translate3d(' + (45 * dir * e).toFixed(2) + 'px,' + (-105 * e).toFixed(2) + '%,0) rotate(' + (8 * dir * e).toFixed(2) + 'deg) scale(' + (1 - 0.03 * e).toFixed(4) + ')';
        z = 40 + i;
        opacity = 1 - 0.92 * e * e;
      }
      card.style.transform = transform;
      card.style.zIndex = String(z);
      card.style.opacity = String(opacity);
    });
  }

  /* ------------------------------------------------------------------
     Count-up numbers
     ------------------------------------------------------------------ */
  function initCounters() {
    var nums = $$('[data-count]');
    if (!nums.length) return;
    if (!('IntersectionObserver' in window)) {
      nums.forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });
      return;
    }
    function fmt(v) { return Math.round(v).toLocaleString('en-US'); }
    function run(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduceMotion.matches) { el.textContent = fmt(target) + suffix; return; }
      var start = null;
      var dur = 1700;
      function tick(ts) {
        if (!start) start = ts;
        var p = clamp((ts - start) / dur, 0, 1);
        el.textContent = fmt(target * easeOut(p)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { io.unobserve(en.target); run(en.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { el.textContent = '0' + (el.getAttribute('data-suffix') || ''); io.observe(el); });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     Custom select (accessible listbox pattern)
     ------------------------------------------------------------------ */
  function initSelects(onChange) {
    $$('[data-select]').forEach(function (root) {
      var btn = $('.select-btn', root);
      var list = $('.select-list', root);
      var opts = $$('button', list);
      var valueEl = $('.select-value', btn);
      var open = false;

      function setOpen(state) {
        open = state;
        root.classList.toggle('is-open', state);
        btn.setAttribute('aria-expanded', String(state));
      }
      function close(focusBtn) {
        setOpen(false);
        if (focusBtn) btn.focus();
      }
      btn.addEventListener('click', function () { setOpen(!open); if (open) { var sel = opts.find(function (o) { return o.getAttribute('aria-selected') === 'true'; }) || opts[0]; if (sel) sel.focus(); } });
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          if (!open) { setOpen(true); if (opts[0]) opts[0].focus(); }
        }
      });
      opts.forEach(function (opt, i) {
        opt.addEventListener('click', function () {
          opts.forEach(function (o) { o.setAttribute('aria-selected', 'false'); });
          opt.setAttribute('aria-selected', 'true');
          valueEl.textContent = opt.textContent;
          root.setAttribute('data-value', opt.getAttribute('data-value'));
          close(true);
          if (onChange) onChange(opt.getAttribute('data-value'));
        });
        opt.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') { close(true); }
          if (e.key === 'ArrowDown') { e.preventDefault(); (opts[i + 1] || opts[0]).focus(); }
          if (e.key === 'ArrowUp') { e.preventDefault(); (opts[i - 1] || opts[opts.length - 1]).focus(); }
          if (e.key === 'Home') { e.preventDefault(); opts[0].focus(); }
          if (e.key === 'End') { e.preventDefault(); opts[opts.length - 1].focus(); }
        });
      });
      document.addEventListener('click', function (e) { if (open && !root.contains(e.target)) close(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) close(true); });
    });
  }

  /* ------------------------------------------------------------------
     Listing filters (work / blog)
     ------------------------------------------------------------------ */
  function initListing() {
    var page = $('[data-listing]');
    if (!page) return;
    var kind = page.getAttribute('data-listing'); // 'work' | 'blog'
    var items = $$(kind === 'work' ? '[data-work]' : '[data-post]', page);
    var input = $('.search-box input');
    var countEl = $('.listing-count');
    var empty = $('.empty-state');
    var state = { q: '', cat: 'all' };

    function apply() {
      var visible = 0;
      var q = state.q.trim().toLowerCase();
      items.forEach(function (item) {
        var cat = item.getAttribute('data-category') || '';
        var text = (item.getAttribute('data-search') || item.textContent || '').toLowerCase();
        var okCat = state.cat === 'all' || cat === state.cat;
        var okQ = !q || text.indexOf(q) !== -1;
        var show = okCat && okQ;
        item.hidden = !show;
        if (show) visible++;
      });
      if (countEl) countEl.textContent = '(' + String(visible).padStart(2, '0') + ')';
      if (empty) {
        empty.hidden = visible !== 0;
        var nameEl = $('[data-empty-term]', empty);
        if (nameEl) nameEl.textContent = state.q ? '“' + state.q.trim() + '”' : '';
      }
    }
    if (input) {
      input.addEventListener('input', function () { state.q = input.value; apply(); });
      var form = input.closest('form');
      if (form) form.addEventListener('submit', function (e) { e.preventDefault(); });
    }
    var initial = page.getAttribute('data-filter') || 'all';
    if (initial !== 'all') {
      state.cat = initial;
      var root = $('[data-select]');
      if (root) {
        root.setAttribute('data-value', initial);
        var valueEl = $('.select-value', root);
        var match = $$('.select-list button', root).find(function (b) { return b.getAttribute('data-value') === initial; });
        if (match) {
          if (valueEl) valueEl.textContent = match.textContent;
          $$('.select-list button', root).forEach(function (b) { b.setAttribute('aria-selected', String(b === match)); });
        }
      }
    }
    initSelects(function (val) { state.cat = val; apply(); });
    apply();
  }

  /* ------------------------------------------------------------------
     Newsletter (footer)
     ------------------------------------------------------------------ */
  function initNewsletter() {
    $$('.newsletter').forEach(function (form) {
      var input = $('input[type="email"]', form);
      var msg = $('.form-msg', form);
      // Track active timeout for click prevention
      var shakeTimeout = null;

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var value = (input.value || '').trim();

        // Remove any previous error classes and reset msg
        form.classList.remove('is-error');
        msg.textContent = '';
        msg.className = 'form-msg';

        if (!value) {
          // Empty email: shake the input, focus it after, prevent repeated clicks
          if (shakeTimeout) clearTimeout(shakeTimeout);
          input.classList.add('newsletter-input-shake');
          // Force reflow for animation to start
          void input.offsetWidth;
          shakeTimeout = setTimeout(function () {
            input.classList.remove('newsletter-input-shake');
            input.style.transform = '';
            input.focus();
          }, 400);
          return;
        }

        var valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

        if (!valid) {
          // Invalid email format: same subtle shake, no error message
          if (shakeTimeout) clearTimeout(shakeTimeout);
          input.classList.add('newsletter-input-shake');
          void input.offsetWidth;
          shakeTimeout = setTimeout(function () {
            input.classList.remove('newsletter-input-shake');
            input.style.transform = '';
            input.focus();
          }, 400);
          return;
        }

        // Valid email: continue with existing subscription functionality
        msg.textContent = 'Thanks — taking you to your confirmation…';
        msg.className = 'form-msg is-ok';
        input.setAttribute('aria-invalid', 'false');
        var btn = $('button[type="submit"]', form);
        if (btn) { btn.disabled = true; btn.textContent = 'Subscribing…'; }
        window.setTimeout(function () {
          window.location.href = 'subscribe-confirmation.html?email=' + encodeURIComponent(value);
        }, 500);
      });

      // Cancel shake animation on any input activity
      input.addEventListener('input', function () {
        if (form.classList.contains('is-error')) {
          form.classList.remove('is-error');
        }
        msg.textContent = '';
        msg.className = 'form-msg';
        if (shakeTimeout) {
          clearTimeout(shakeTimeout);
          shakeTimeout = null;
          input.classList.remove('newsletter-input-shake');
          input.style.transform = '';
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     Contact form — validation, loading, success
     ------------------------------------------------------------------ */
  function initContactForm() {
    var form = $('.contact-form');
    if (!form) return;
    var submit = $('.btn-submit', form);
    var msg = $('.form-msg', form);
    var fields = {
      name: $('[name="name"]', form),
      email: $('[name="email"]', form),
      phone: $('[name="phone"]', form),
      projectType: $('[name="projectType"]', form),
      message: $('[name="message"]', form)
    };

    function setError(field, text) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.toggle('has-error', !!text);
      var err = $('.field-error', wrap);
      if (err) err.textContent = text || '';
      field.setAttribute('aria-invalid', text ? 'true' : 'false');
    }
    function validate() {
      var errors = {};
      var name = fields.name.value.trim();
      var email = fields.email.value.trim();
      var phone = fields.phone.value.trim();
      var message = fields.message.value.trim();
      if (!name) errors.name = 'Please tell us your name.';
      if (!email) errors.email = 'Please add your email address.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'That email address does not look right.';
      if (phone && !/^[+()\-\s\d.]{7,20}$/.test(phone)) errors.phone = 'Please check the phone number.';
      if (!fields.projectType.value) errors.projectType = 'Please pick a project type.';
      if (!message) errors.message = 'Tell us a little about your project.';
      else if (message.length < 10) errors.message = 'Please add a little more detail (10+ characters).';
      return errors;
    }
    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      if (!f) return;
      f.addEventListener('input', function () { if (f.closest('.field').classList.contains('has-error')) setError(f, ''); });
      f.addEventListener('change', function () { if (f.closest('.field').classList.contains('has-error')) setError(f, ''); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errors = validate();
      var firstBad = null;
      Object.keys(fields).forEach(function (key) {
        var f = fields[key];
        if (!f) return;
        setError(f, errors[key] || '');
        if (errors[key] && !firstBad) firstBad = f;
      });
      if (firstBad) {
        msg.textContent = 'Please fix the highlighted fields and try again.';
        msg.className = 'form-msg is-error';
        firstBad.focus();
        return;
      }
      msg.textContent = '';
      msg.className = 'form-msg';
      if (submit) { submit.disabled = true; submit.textContent = 'Sending…'; submit.setAttribute('aria-busy', 'true'); }
      // Static site: simulate the request so loading + success states are visible.
      window.setTimeout(function () {
        if (submit) { submit.disabled = false; submit.removeAttribute('aria-busy'); submit.textContent = 'Submit'; }
        var name = fields.name.value.trim().split(' ')[0] || 'there';
        var success = document.createElement('div');
        success.className = 'form-success';
        success.setAttribute('role', 'status');
        success.setAttribute('tabindex', '-1');
        success.innerHTML =
          '<div class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>' +
          '<h3>Thank you, ' + escapeHtml(name) + '.</h3>' +
          '<p>Your message is on its way. We will be in touch within 24 hours at <strong>' + escapeHtml(fields.email.value.trim()) + '</strong>.</p>' +
          '<button type="button" class="btn btn-outline-dark">Send another message</button>';
        form.reset();
        form.replaceWith(success);
        success.focus({ preventScroll: true });
        $('button', success).addEventListener('click', function () {
          success.replaceWith(form);
          form.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
          fields.name.focus({ preventScroll: true });
        });
      }, 1100);
    });
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  }

  /* ------------------------------------------------------------------
     Motion layer — matches the reference interaction set:
     rolling-text hovers, word reveals, enter reveals, and the
     scroll-linked hero / band / CTA effects.
     ------------------------------------------------------------------ */
  var motion = { bands: [], heroBg: null, cta: null, ctaWordL: null, ctaWordR: null, ctaMedia: null, on: false };
  var enterIO = null;

  function observeEnter(els, cb) {
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { if (cb) cb(el); else el.classList.add('is-visible'); }); return; }
    if (!enterIO) {
      enterIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          enterIO.unobserve(en.target);
          if (en.target.__enterCb) en.target.__enterCb(en.target);
          else en.target.classList.add('is-visible');
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    }
    els.forEach(function (el) { if (cb) el.__enterCb = cb; enterIO.observe(el); });
  }

  /* Rolling text hovers: per-letter for the menu, whole-label for links/buttons. */
  function initRoll() {
    // Menu overlay links: hidden accessible label + per-letter rolling glyphs.
    $$('.menu-overlay nav a').forEach(function (el) {
      if (el.querySelector('.roll-line')) return;
      var text = el.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      el.textContent = '';
      var sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = text;
      var line = document.createElement('span');
      line.className = 'roll-line';
      line.setAttribute('aria-hidden', 'true');
      Array.from(text).forEach(function (ch, i) {
        var box = document.createElement('span');
        box.className = 'roll-char';
        box.style.setProperty('--ci', String(i));
        var inner = document.createElement('span');
        inner.className = 'roll-char__in';
        inner.textContent = ch;
        box.appendChild(inner);
        line.appendChild(box);
      });
      el.appendChild(sr);
      el.appendChild(line);
    });

    var sels = '.site-nav > a, .footer-links > a, .footer-socials a, a.btn, button.btn, .newsletter button';
    $$(sels).forEach(function (el) {
      if (el.querySelector('.roll')) return;
      var onlyText = Array.prototype.every.call(el.childNodes, function (n) { return n.nodeType === 3; });
      var text = el.textContent.replace(/\s+/g, ' ').trim();
      if (!onlyText || !text) return;
      var roll = document.createElement('span');
      roll.className = 'roll';
      for (var k = 0; k < 2; k++) {
        var s = document.createElement('span');
        s.className = 'roll__i';
        if (k) s.setAttribute('aria-hidden', 'true');
        s.textContent = text;
        roll.appendChild(s);
      }
      el.textContent = '';
      el.appendChild(roll);
    });
  }

  /* Word-by-word heading reveal. Keeps the real text (selectable, readable). */
  function splitHeading(el) {
    var i = 0;
    var frag = document.createDocumentFragment();
    function words(str) {
      str.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span');
        w.className = 'word';
        var t = document.createElement('span');
        t.className = 'wi';
        t.textContent = part;
        t.style.setProperty('--wi', i++);
        w.appendChild(t);
        frag.appendChild(w);
      });
    }
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType === 3) words(node.textContent);
      else if (node.nodeType === 1 && node.tagName === 'BR') frag.appendChild(document.createElement('br'));
      else if (node.nodeType === 1) words(node.textContent);
    });
    el.textContent = '';
    el.appendChild(frag);
  }

  function initMotion() {
    motion.on = !reduceMotion.matches && document.documentElement.classList.contains('js-anim');
    initRoll();
    if (!motion.on) return;

    // Headings revealed word by word
    $$('.process-title, .faq-lead h2, .home-blog h2, .services-head h2, .more-posts h2, .next-head h2').forEach(function (el) {
      if (el.classList.contains('wr')) return;
      el.classList.remove('reveal', 'is-visible');
      el.classList.add('wr');
      splitHeading(el);
      observeEnter([el], function (t) { t.classList.add('is-in'); });
    });

    // Services: card copy + image reveal when the section enters
    $$('.svc-card').forEach(function (card) {
      $$('.svc-copy > *, .svc-chip', card).forEach(function (el, i) {
        el.classList.add('svc-reveal');
        el.style.transitionDelay = (0.06 + (i % 6) * 0.07).toFixed(2) + 's';
      });
    });
    var svc = $('.services');
    if (svc) observeEnter([svc], function (t) { t.classList.add('is-in'); });

    // Project bands
    motion.bands = $$('.band').map(function (b) {
      return { el: b, marquee: $('.band-marquee .marquee__track', b) };
    });

    // Band image hover expansion
    // Initialize band hover behavior — each band expands on mouseenter/focus
    motion.bandHovers = [];
    var bandEls = document.querySelectorAll('.band');
    bandEls.forEach(function (el) {
      var media = el.querySelector('.band-media img');
      var info = el.querySelector('.band-info');
      var overlay = el.querySelector('.view-more-overlay');
      if (!media || !info) return;

      var api = {
        el: el,
        media: media,
        info: info,
        overlay: overlay,
        isHovering: false
      };

      api.enter = function () {
        if (api.isHovering) return;
        api.isHovering = true;
        api.el.classList.add('is-expanded');
      };

      api.leave = function () {
        if (!api.isHovering) return;
        api.isHovering = false;
        api.el.classList.remove('is-expanded');
      };

      el.addEventListener('mouseenter', function () { api.enter(); });
      el.addEventListener('mouseleave', function () { api.leave(); });
      el.addEventListener('focusin', function () { api.enter(); });
      el.addEventListener('focusout', function () { api.leave(); });

      motion.bandHovers.push(api);
    });

    // Hero background parallax
    motion.heroBg = $('.hero .hero-bg');

    // CTA
    var cta = $('.cta');
    if (cta) {
      motion.cta = cta;
      motion.ctaWordL = $('.cta-word--l', cta);
      motion.ctaWordR = $('.cta-word--r', cta);
      motion.ctaMedia = $('.cta-media', cta);
    }

    // Footer pieces rise in when they enter the viewport
    var fEls = $$('.site-footer .footer-stay, .site-footer .footer-sub, .site-footer .newsletter, .site-footer .footer-links, .site-footer .footer-socials, .site-footer .footer-phone, .site-footer .footer-email, .site-footer .footer-logo-wrap');
    fEls.forEach(function (el) { el.classList.add('f-rev'); });
    if ('IntersectionObserver' in window) {
      var fIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          fIO.unobserve(en.target);
          en.target.classList.add('is-visible');
        });
      }, { threshold: 0.05, rootMargin: '0px' });
      fEls.forEach(function (el) { fIO.observe(el); });
    } else {
      fEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  function updateHeroParallax() {
    if (!motion.on || !motion.heroBg) return;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    motion.heroBg.style.transform = 'translate3d(0,' + Math.min(y * 0.3, 600).toFixed(2) + 'px,0)';
  }

  function updateBands() {
    if (!motion.on || !motion.bands.length) return;
    var h = window.innerHeight;
    motion.bands.forEach(function (b) {
      var el = b.el;
      var r = el.getBoundingClientRect();
      if (r.height === 0 || r.top > h + 120 || r.bottom < -120) return;
      if (!el.classList.contains('is-in') && r.top < h - 20) el.classList.add('is-in');
      if (!el.classList.contains('is-info') && r.top <= h * 0.32 && r.bottom > 0) el.classList.add('is-info');
      if (b.marquee) {
        var p = clamp((h - r.top) / (h * 1.8), 0, 1);
        b.marquee.style.transform = 'translate3d(' + (-500 * p).toFixed(2) + 'px,0,0)';
      }
    });
  }

  function fitCtaWords() {
    $$('.cta-word').forEach(function (box) {
      var span = box.firstElementChild;
      if (!span) return;
      var target = box.clientWidth;
      if (!target) return;
      span.style.fontSize = '100px';
      var w = span.getBoundingClientRect().width;
      if (!w) return;
      span.style.fontSize = (100 * target / w).toFixed(2) + 'px';
    });
  }

  function updateCta() {
    if (!motion.cta) return;
    var r = motion.cta.getBoundingClientRect();
    var h = window.innerHeight;
    var secH = r.height || h;
    if (motion.on) {
      var maxD = 500 * (window.innerWidth / 1440);
      var d = clamp(r.top, 0, secH) / secH * maxD;
      if (motion.ctaWordL) motion.ctaWordL.style.transform = 'translate3d(' + (-d).toFixed(2) + 'px,0,0)';
      if (motion.ctaWordR) motion.ctaWordR.style.transform = 'translate3d(' + d.toFixed(2) + 'px,0,0)';
    }
    if (r.bottom < -100 || r.top > h + 200) return;
    if (motion.on && motion.ctaMedia) {
      var p = clamp((h - r.top) / (h + r.height), 0, 1);
      var ty = -75 + 150 * p;
      motion.ctaMedia.style.transform = 'translate(-50%, -50%) translate3d(0,' + ty.toFixed(2) + 'px,0)';
    }
  }

  /* ------------------------------------------------------------------
     Scroll loop
     ------------------------------------------------------------------ */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateWords();
      updateTestimonials();
      updateHeroParallax();
      updateBands();
      updateCta();
      ticking = false;
    });
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function boot() {
    document.documentElement.classList.remove('no-js');
    if (!reduceMotion.matches) document.documentElement.classList.add('js-anim');
    initMenu();
    splitWords();
    initHero();
    initParticles();
    initCursor();
    initAccordion('.process', '.process-item', '.process-trigger', { alwaysOne: true, hover: true });
    initAccordion('.faq', '.acc-item', '.acc-trigger', { alwaysOne: false });
    initServices();
    initTestimonials();
    initCounters();
    initMotion();
    fitCtaWords();
    window.addEventListener('resize', fitCtaWords);
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(fitCtaWords).catch(function () {});
    }
    
    initReveal();
    initIntroReveal();
    initListing();
    initNewsletter();
    initContactForm();
    updateWords();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onScroll);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
