/* Monde « foret » : monstres et obstacles des trois routes, dans les deux habillages.
   Chaque draw ne lit que ses arguments. */
(function () {
  var TAU = Math.PI * 2;
  var cache = {};

  function light(hex) {
    var v = cache[hex];
    if (v) return v;
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (255 - r) * 0.55); g = Math.round(g + (255 - g) * 0.55); b = Math.round(b + (255 - b) * 0.55);
    v = 'rgb(' + r + ',' + g + ',' + b + ')';
    cache[hex] = v;
    return v;
  }
  function same(hex) { return hex; }
  function tone(st) { return st && st.flash ? light : same; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function num(v, d) { return typeof v === 'number' && v === v ? v : d; }

  function poly(c, f, p) {
    c.fillStyle = f; c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath(); c.fill();
  }
  function ell(c, f, x, y, rx, ry, rot) {
    c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill();
  }
  function line(c, s, lw, p) {
    c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.stroke();
  }
  // plusieurs segments séparés en un seul tracé : [x1,y1,x2,y2, x1,y1,x2,y2…]
  function segs(c, s, lw, p) {
    c.strokeStyle = s; c.lineWidth = lw; c.beginPath();
    for (var i = 0; i < p.length; i += 4) { c.moveTo(p[i], p[i + 1]); c.lineTo(p[i + 2], p[i + 3]); }
    c.stroke();
  }
  // plusieurs disques en un seul tracé : [x,y,r, x,y,r…]
  function dots(c, f, p) {
    c.fillStyle = f; c.beginPath();
    for (var i = 0; i < p.length; i += 3) { c.moveTo(p[i] + p[i + 2], p[i + 1]); c.arc(p[i], p[i + 1], Math.abs(p[i + 2]), 0, TAU); }
    c.fill();
  }

  /* ================= NOËL ================= */

  // Route 1 : Le Fagot (split)
  function fagot(c, u, t, st) {
    var k = tone(st), hp = clamp(num(st.hp, 1), 0, 1);
    var b = Math.abs(Math.sin(t * 5)) * 0.13 * u, r = 0.37 * u, cy = -r - 0.03 * u - b;
    var rot = Math.sin(t * 5) * 0.45, i, a;
    c.save();
    c.lineCap = 'round';
    if (u < 22) {
      ell(c, k('#6b4526'), 0, cy, r, r * 0.92);
      line(c, k('#efe2c4'), Math.max(1, 0.1 * u), [-r * 0.9, cy + r * 0.25, r * 0.9, cy + r * 0.25]);
      dots(c, k('#f0a030'), [-0.13 * u, cy - 0.08 * u, 0.06 * u, 0.13 * u, cy - 0.08 * u, 0.06 * u]);
      c.restore(); return;
    }
    // brindilles qui dépassent
    var n = 5 + Math.round(4 * hp), tw = [];
    for (i = 0; i < n; i++) {
      a = rot + i * TAU / n + 0.3;
      var len = r * (1.12 + 0.16 * ((i * 7) % 3));
      tw.push(Math.cos(a) * r * 0.5, cy + Math.sin(a) * r * 0.5, Math.cos(a) * len, cy + Math.sin(a) * len * 0.95);
    }
    segs(c, k('#4a2f1c'), 0.055 * u, tw);
    // masse
    ell(c, k('#553519'), 0, cy, r, r * 0.94);
    // bouts de bûchettes
    var ends = [0, cy + 0.02 * u, 0.12 * u], rings = [0, cy + 0.02 * u, 0.05 * u];
    for (i = 0; i < 6; i++) {
      a = rot + i * TAU / 6;
      var ex = Math.cos(a) * r * 0.62, ey = cy + Math.sin(a) * r * 0.6;
      ends.push(ex, ey, 0.105 * u); rings.push(ex, ey, 0.04 * u);
    }
    dots(c, k('#b98450'), ends);
    dots(c, k('#8a5a30'), rings);
    // ficelles
    c.strokeStyle = k('#f1e6cb'); c.lineWidth = 0.06 * u; c.beginPath();
    c.ellipse(0, cy - r * 0.02, r * 1.01, r * 0.3, 0, 0.08, Math.PI - 0.08);
    if (hp > 0.5) { c.moveTo(r * 0.98, cy - r * 0.38); c.ellipse(0, cy - r * 0.42, r * 0.9, r * 0.26, 0, 0.1, Math.PI - 0.1); }
    c.stroke();
    if (hp <= 0.5) {
      // ficelle rompue qui pend
      line(c, k('#f1e6cb'), 0.045 * u, [r * 0.86, cy - r * 0.35, r * 1.12, cy - r * 0.1 + Math.sin(t * 7) * 0.04 * u, r * 1.02, cy + r * 0.35]);
      segs(c, k('#4a2f1c'), 0.045 * u, [-r * 1.25, cy + r * 0.9, -r * 0.95, cy + r * 1.02, r * 1.1, cy + r * 0.95, r * 1.32, cy + r * 0.8]);
    }
    // nœud
    dots(c, k('#d9c9a2'), [r * 0.55, cy + r * 0.27, 0.05 * u]);
    // yeux d'ambre dans le noir du fagot
    var bl = (t * 0.7) % 3 < 0.12 ? 0.2 : 1;
    ell(c, '#1c110a', -0.125 * u, cy - 0.09 * u, 0.085 * u, 0.075 * u);
    ell(c, '#1c110a', 0.125 * u, cy - 0.09 * u, 0.085 * u, 0.075 * u);
    c.fillStyle = k('#f0a030'); c.beginPath();
    c.ellipse(-0.125 * u, cy - 0.09 * u, 0.05 * u, 0.05 * u * bl, 0, 0, TAU);
    c.ellipse(0.125 * u, cy - 0.09 * u, 0.05 * u, 0.05 * u * bl, 0, 0, TAU);
    c.fill();
    c.restore();
  }

  // Route 1 : souche à racines (bar)
  function souche(c, w, h, t, st) {
    var hw = w / 2, i;
    c.save();
    if (st && st.hit) c.globalAlpha = 0.5;
    c.lineCap = 'round'; c.lineJoin = 'round';
    var n = clamp(Math.round(w / (1.3 * h)), 4, 26), top = [-hw, 0];
    for (i = 0; i <= n; i++) {
      var x = -hw + w * i / n, e = Math.min(1, Math.min(i, n - i) / 1.5);
      top.push(x, -(0.28 * h + 0.3 * h * Math.abs(Math.sin(i * 1.9 + 0.4))) * (0.35 + 0.65 * e));
    }
    top.push(hw, 0);
    poly(c, '#5a3d28', top);
    line(c, '#f6f0e2', Math.max(1, 0.2 * h), top.slice(2, top.length - 2));
    // la souche
    var sw = Math.min(w * 0.3, 4.4 * h), sh = 1.2 * h;
    poly(c, '#7a5233', [-sw * 0.62, 0, -sw * 0.48, -sh * 0.4, -sw * 0.46, -sh, sw * 0.46, -sh, sw * 0.48, -sh * 0.4, sw * 0.62, 0]);
    poly(c, '#5c3b22', [sw * 0.14, 0, sw * 0.16, -sh, sw * 0.46, -sh, sw * 0.48, -sh * 0.4, sw * 0.62, 0]);
    if (w >= 60) segs(c, '#4a2f1c', Math.max(1, 0.07 * h), [-sw * 0.28, -sh * 0.15, -sw * 0.26, -sh * 0.8, -sw * 0.06, -sh * 0.3, -sw * 0.05, -sh * 0.85, sw * 0.32, -sh * 0.2, sw * 0.31, -sh * 0.75]);
    ell(c, '#e2c08e', 0, -sh, sw * 0.46, 0.3 * h);
    if (w >= 60) {
      c.strokeStyle = '#b98a52'; c.lineWidth = Math.max(1, 0.06 * h); c.beginPath();
      c.ellipse(0, -sh, sw * 0.28, 0.18 * h, 0, 0, TAU); c.moveTo(sw * 0.1, -sh); c.ellipse(0, -sh, sw * 0.1, 0.07 * h, 0, 0, TAU);
      c.stroke();
    }
    // neige sur le dessus
    c.fillStyle = '#f6f0e2'; c.beginPath();
    c.ellipse(-sw * 0.14, -sh - 0.06 * h, sw * 0.32, 0.22 * h, 0, Math.PI, TAU); c.ellipse(-sw * 0.14, -sh - 0.06 * h, sw * 0.32, 0.1 * h, 0, 0, Math.PI);
    c.fill();
    // hache plantée, sans personne autour
    if (w >= 60) {
      line(c, '#8a5a30', Math.max(1.5, 0.14 * h), [sw * 0.16, -sh - 0.02 * h, sw * 0.5, -sh - 0.85 * h]);
      poly(c, '#aab4bd', [sw * 0.06, -sh - 0.3 * h, sw * 0.3, -sh - 0.42 * h, sw * 0.24, -sh + 0.02 * h, sw * 0.1, -sh + 0.03 * h]);
    }
    c.restore();
  }

  // Route 2 : Le Chuchoteur (thrower)
  function flame(c, f, x, y, wd, ht, lean) {
    c.fillStyle = f; c.beginPath();
    c.moveTo(x, y + ht * 0.14);
    c.bezierCurveTo(x - wd * 1.35, y + ht * 0.12, x - wd * 1.15, y - ht * 0.5, x + lean, y - ht);
    c.bezierCurveTo(x + wd * 1.15, y - ht * 0.5, x + wd * 1.35, y + ht * 0.12, x, y + ht * 0.14);
    c.fill();
  }
  function chuchoteur(c, u, t, st) {
    var k = tone(st), hp = clamp(num(st.hp, 1), 0, 1), mode = st.mode || 'walk';
    var a = mode === 'aim' ? clamp(num(st.a, 0), 0, 1) : 0, d = st.dir < 0 ? -1 : 1;
    var ch = mode === 'charge';
    var sz = (0.72 + 0.28 * hp) * (1 + 0.16 * a);
    var by = -0.5 * u + Math.sin(t * 2.3) * 0.05 * u - (ch ? 0.04 * u : 0);
    var H = (ch ? 0.78 : 0.68) * u * sz, W = (ch ? 0.24 : 0.3) * u * sz;
    var fl = Math.sin(t * 9) * 0.05 * u + (ch ? -d * 0.1 * u : 0);
    var outer = ch ? '#2f6f9c' : '#3f86b0', mid = ch ? '#c9ecfb' : '#a8def5';
    var core = a > 0.45 ? '#ffe2a0' : '#f4fcff';
    c.save();
    if (u < 22) {
      flame(c, k(outer), 0, by, W, H, fl);
      flame(c, k(core), 0, by + 0.02 * u, W * 0.55, H * 0.6, fl * 0.5);
      dots(c, '#1d3d5c', [-0.08 * u, by - H * 0.2, 0.045 * u, 0.08 * u, by - H * 0.2, 0.045 * u]);
      c.restore(); return;
    }
    c.lineCap = 'round';
    // traîne de braises pâles jusqu'au sol
    dots(c, k('#7fbfe0'), [
      Math.sin(t * 3) * 0.04 * u, by + 0.2 * u, 0.07 * u * sz,
      Math.sin(t * 3 + 1) * 0.05 * u, by + 0.32 * u, 0.05 * u * sz,
      Math.sin(t * 3 + 2) * 0.05 * u, by + 0.42 * u, 0.03 * u * sz]);
    if (ch) segs(c, k('#a8def5'), 0.03 * u, [-0.3 * u, by - H * 0.9, -0.3 * u, by - H * 0.45, 0.31 * u, by - H * 0.75, 0.31 * u, by - H * 0.35]);
    flame(c, k(outer), 0, by, W * 1.18, H * 1.06, fl * 1.2);
    flame(c, k(mid), 0, by - 0.005 * u, W * 0.95, H * 0.9, fl);
    if (hp < 0.5) {
      // la flamme se troue et perd des étincelles
      dots(c, k(outer), [-W * 0.55, by - H * 0.42, 0.05 * u, W * 0.5, by - H * 0.12, 0.04 * u]);
      dots(c, k('#a8def5'), [-W * 1.3, by - H * 0.2 + ((t * 30) % 12) * 0.01 * u, 0.022 * u, W * 1.25, by - H * 0.55 + ((t * 24) % 12) * 0.012 * u, 0.02 * u]);
    }
    flame(c, k(core), 0, by + 0.02 * u, W * (0.5 + 0.1 * a) * (0.6 + 0.4 * hp), H * (0.5 + 0.08 * a), fl * 0.5);
    // visage creux
    var ey = by - H * 0.2, ex = 0.1 * u * sz;
    if (ch) {
      poly(c, '#16324d', [-ex - 0.07 * u, ey - 0.06 * u, -ex + 0.06 * u, ey + 0.015 * u, -ex + 0.04 * u, ey + 0.06 * u, -ex - 0.06 * u, ey + 0.02 * u]);
      poly(c, '#16324d', [ex + 0.07 * u, ey - 0.06 * u, ex - 0.06 * u, ey + 0.015 * u, ex - 0.04 * u, ey + 0.06 * u, ex + 0.06 * u, ey + 0.02 * u]);
      ell(c, '#16324d', 0, ey + 0.17 * u, 0.075 * u, 0.1 * u);
    } else {
      ell(c, '#1d3d5c', -ex, ey, 0.045 * u, 0.07 * u, 0.2);
      ell(c, '#1d3d5c', ex, ey, 0.045 * u, 0.07 * u, -0.2);
      ell(c, '#1d3d5c', 0, ey + 0.14 * u, (0.03 + 0.035 * a) * u, (0.035 + 0.05 * a) * u);
    }
    if (a > 0) {
      // l'appel : un doigt de lumière qui fait signe, et la voix qui porte
      var hx = d * (0.26 + 0.14 * a) * u, hy = by - H * 0.1 - 0.12 * a * u + Math.sin(t * 8) * 0.03 * u;
      c.strokeStyle = k(mid); c.lineWidth = 0.05 * u; c.beginPath();
      c.moveTo(d * W * 0.7, by - 0.02 * u);
      c.quadraticCurveTo(d * (W + 0.1 * u), by + 0.06 * u, hx, hy);
      c.quadraticCurveTo(hx + d * 0.04 * u, hy - 0.1 * u, hx - d * 0.05 * u, hy - 0.08 * u);
      c.stroke();
      c.strokeStyle = k('#ffe2a0'); c.lineWidth = 0.025 * u; c.beginPath();
      for (var i = 0; i < 3; i++) {
        var rr = (0.12 + 0.1 * i + 0.1 * ((t * 1.5 + i * 0.33) % 1)) * u * (0.5 + 0.5 * a);
        c.moveTo(Math.cos(0.5) * rr, ey + 0.14 * u + Math.sin(0.5) * rr);
        c.arc(0, ey + 0.14 * u, rr, 0.5, Math.PI - 0.5);
      }
      c.stroke();
    }
    c.restore();
  }

  // Route 2 : rideau de brume (row)
  function brume(c, w, h, t, st) {
    var hw = w / 2, i, x, side = st && st.side < 0 ? -1 : 1;
    var al = st && st.hit ? 0.5 : 1;
    var n = clamp(Math.round(w / (1.5 * h)), 1, 16), step = w / n;
    var r = Math.min(Math.max(step * 0.75, 0.95 * h), Math.max(hw, 0.6 * h), 1.25 * h);
    c.save();
    // voile du fond
    c.globalAlpha = 0.9 * al; c.fillStyle = '#b9cbd9'; c.beginPath();
    c.rect(-hw, -2.75 * h, w, 2.75 * h);
    for (i = 0; i < n; i++) {
      x = clamp(-hw + step * (i + 0.5) + Math.sin(t * 0.5 + i) * 0.2 * h, -hw + r * 0.85, hw - r * 0.85);
      if (hw < r * 0.85) x = 0;
      var y = -2.75 * h + Math.sin(i * 1.7 + t * 0.6) * 0.25 * h;
      c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU);
    }
    c.fill();
    // visages devinés : des creux qui s'ouvrent et se referment
    if (w > 3 * h && h >= 5) {
      c.fillStyle = '#7f98ad'; c.beginPath();
      var m = Math.min(4, Math.floor(n / 3) + 1);
      for (i = 0; i < m; i++) {
        var fx = -hw + w * (i + 0.5) / m + Math.sin(t * 0.4 + i * 2) * 0.5 * h, fy = -2.6 * h + Math.sin(i * 2.3) * 0.35 * h;
        fx = clamp(fx, -hw + 0.8 * h, hw - 0.8 * h);
        var op = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.7 + i * 1.3));
        c.moveTo(fx - 0.14 * h, fy); c.ellipse(fx - 0.34 * h, fy, 0.2 * h, 0.3 * h * op, 0.25, 0, TAU);
        c.moveTo(fx + 0.54 * h, fy); c.ellipse(fx + 0.34 * h, fy, 0.2 * h, 0.3 * h * op, -0.25, 0, TAU);
        c.moveTo(fx + 0.16 * h, fy + 0.8 * h); c.ellipse(fx, fy + 0.8 * h, 0.16 * h, 0.3 * h * op, 0, 0, TAU);
      }
      c.fill();
    }
    // voile de devant
    c.globalAlpha = 0.88 * al; c.fillStyle = '#f2f6fa'; c.beginPath();
    c.rect(-hw, -1.25 * h, w, 1.25 * h);
    var r2 = r * 0.78;
    for (i = 0; i <= n; i++) {
      x = clamp(-hw + step * i - Math.sin(t * 0.45 + i * 1.3) * 0.25 * h, -hw + r2 * 0.85, hw - r2 * 0.85);
      if (hw < r2 * 0.85) x = 0;
      var y2 = -1.25 * h + Math.sin(i * 2.1 - t * 0.5) * 0.2 * h;
      c.moveTo(x + r2, y2); c.arc(x, y2, r2, 0, TAU);
    }
    c.fill();
    // effilochage du côté du couloir resté clair
    c.globalAlpha = 0.7 * al;
    var ex = -side * hw;
    c.strokeStyle = '#f2f6fa'; c.lineWidth = Math.max(1, 0.22 * h); c.lineCap = 'round'; c.beginPath();
    for (i = 0; i < 3; i++) {
      var wy = -(0.5 + 1.1 * i) * h, wl = (0.9 - 0.2 * i) * h * (0.7 + 0.3 * Math.sin(t * 1.2 + i));
      c.moveTo(ex + side * 0.6 * h, wy); c.quadraticCurveTo(ex + side * 0.1 * h, wy - 0.3 * h, ex + side * (0.6 * h - wl), wy - 0.1 * h);
    }
    if (w > 1.4 * h) c.stroke();
    c.restore();
  }

  // Route 3 : Le Creux (brood)
  function creux(c, u, t, st) {
    var k = tone(st), hp = clamp(num(st.hp, 1), 0, 1);
    var stage = hp > 0.66 ? 0 : hp > 0.33 ? 1 : 2;
    var sw = Math.sin(t * 1.4) * 0.015 * u, i;
    var bark = k('#57445a'), barkL = k('#7b667c'), dark = '#120b16';
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    var topPts = stage === 2
      ? [-0.33, -0.98, -0.3, -1.12, -0.2, -1.0, -0.1, -0.92, 0.0, -0.84, 0.1, -0.95, 0.2, -1.18, 0.3, -1.02]
      : [-0.33, -1.0, -0.3, -1.22, -0.19, -1.08, -0.06, -1.28, 0.07, -1.12, 0.2, -1.25, 0.3, -1.04];
    var body = [-0.38 * u, 0, -0.3 * u, -0.5 * u];
    for (i = 0; i < topPts.length; i += 2) body.push(topPts[i] * u + sw, topPts[i + 1] * u);
    body.push(0.3 * u, -0.5 * u, 0.38 * u, 0);
    if (u < 22) {
      poly(c, bark, body);
      ell(c, dark, 0, -0.45 * u, (0.09 + 0.05 * stage) * u, (0.14 + 0.08 * stage) * u);
      dots(c, k('#f0a030'), [-0.13 * u, -0.85 * u, 0.065 * u, 0.13 * u, -0.85 * u, 0.065 * u]);
      c.restore(); return;
    }
    // racines-pattes
    var st1 = Math.sin(t * 2) * 0.04 * u;
    c.strokeStyle = bark; c.lineWidth = 0.1 * u; c.beginPath();
    c.moveTo(-0.26 * u, -0.12 * u); c.quadraticCurveTo(-0.36 * u, -0.1 * u - st1, -0.44 * u, -0.01 * u);
    c.moveTo(0.26 * u, -0.12 * u); c.quadraticCurveTo(0.36 * u, -0.1 * u + st1, 0.44 * u, -0.01 * u);
    c.moveTo(-0.1 * u, -0.08 * u); c.quadraticCurveTo(-0.14 * u, -0.04 * u + st1, -0.2 * u, 0);
    c.moveTo(0.1 * u, -0.08 * u); c.quadraticCurveTo(0.14 * u, -0.04 * u - st1, 0.2 * u, 0);
    c.stroke();
    // branches-bras
    var bs = Math.sin(t * 1.4 + 1) * 0.03 * u;
    c.lineWidth = 0.06 * u; c.beginPath();
    c.moveTo(-0.3 * u, -0.72 * u); c.lineTo(-0.42 * u, -0.9 * u + bs); c.lineTo(-0.44 * u, -1.08 * u + bs);
    c.moveTo(-0.42 * u, -0.9 * u + bs); c.lineTo(-0.46 * u, -0.84 * u + bs);
    c.moveTo(0.3 * u, -0.66 * u); c.lineTo(0.42 * u, -0.82 * u - bs);
    if (stage < 2) { c.lineTo(0.45 * u, -1.0 * u - bs); c.moveTo(0.42 * u, -0.82 * u - bs); c.lineTo(0.46 * u, -0.74 * u - bs); }
    c.stroke();
    poly(c, bark, body);
    // écorce : deux plaques plus claires
    poly(c, barkL, [-0.3 * u, -0.48 * u, -0.31 * u + sw, -0.98 * u, -0.22 * u + sw, -0.96 * u, -0.2 * u, -0.3 * u, -0.27 * u, -0.1 * u]);
    poly(c, barkL, [0.2 * u, -0.06 * u, 0.22 * u, -0.55 * u, 0.29 * u, -0.5 * u, 0.33 * u, -0.06 * u]);
    segs(c, dark, 0.02 * u, [-0.1 * u, -0.2 * u, -0.12 * u, -0.05 * u, 0.12 * u, -0.28 * u, 0.1 * u, -0.1 * u, 0.24 * u, -0.95 * u + 0, 0.25 * u, -0.72 * u]);
    // le creux, qui cède par paliers
    if (stage === 0) {
      ell(c, dark, 0, -0.47 * u, 0.1 * u, 0.15 * u);
    } else if (stage === 1) {
      poly(c, dark, [0, -0.2 * u, -0.13 * u, -0.34 * u, -0.15 * u, -0.56 * u, -0.07 * u, -0.66 * u, -0.03 * u, -0.8 * u + 0, 0.03 * u, -0.68 * u, 0.12 * u, -0.6 * u, 0.15 * u, -0.38 * u]);
      segs(c, k('#f0a030'), 0.03 * u, [-0.15 * u, -0.5 * u, -0.16 * u, -0.36 * u, 0.13 * u, -0.42 * u, 0.14 * u, -0.26 * u - 0.03 * u * Math.abs(Math.sin(t))]);
    } else {
      poly(c, dark, [-0.02 * u, -0.08 * u, -0.2 * u, -0.26 * u, -0.22 * u, -0.6 * u, -0.12 * u, -0.74 * u, -0.08 * u, -0.9 * u, 0.0 * u, -0.82 * u, 0.1 * u, -0.92 * u, 0.13 * u, -0.72 * u, 0.22 * u, -0.56 * u, 0.2 * u, -0.22 * u]);
      segs(c, k('#f0a030'), 0.03 * u, [-0.22 * u, -0.52 * u, -0.24 * u, -0.34 * u, 0.21 * u, -0.4 * u, 0.22 * u, -0.2 * u, -0.3 * u, -0.9 * u, -0.31 * u, -0.78 * u]);
      // les corbeaux de suie attendent dans le noir
      var cy0 = -0.4 * u;
      dots(c, '#e9e4d6', [-0.1 * u, cy0, 0.016 * u, -0.05 * u, cy0, 0.016 * u, 0.06 * u, cy0 - 0.16 * u, 0.016 * u, 0.11 * u, cy0 - 0.16 * u, 0.016 * u, -0.02 * u, cy0 + 0.14 * u, 0.016 * u, 0.03 * u, cy0 + 0.14 * u, 0.016 * u]);
    }
    // corbeau perché dès que l'écorce a cédé
    if (stage >= 1) {
      var px = -0.43 * u, py = -1.1 * u + bs;
      ell(c, '#17121a', px, py - 0.06 * u, 0.06 * u, 0.075 * u, 0.3);
      poly(c, '#17121a', [px + 0.02 * u, py - 0.13 * u, px + 0.11 * u, py - 0.1 * u, px + 0.03 * u, py - 0.07 * u]);
    }
    // deux yeux d'ambre
    var bl = (t * 0.5) % 4 < 0.15 ? 0.15 : 1, eyY = -0.86 * u + (stage === 2 ? 0.0 : 0);
    var dim = stage === 2 && Math.sin(t * 13) > 0.2;
    ell(c, dark, -0.15 * u + sw, eyY, 0.085 * u, 0.07 * u);
    ell(c, dark, 0.15 * u + sw, eyY - (stage === 2 ? 0.08 * u : 0), 0.085 * u, 0.07 * u);
    ell(c, k(dim ? '#8a5a1e' : '#f0a030'), -0.15 * u + sw, eyY, 0.06 * u, 0.048 * u * bl);
    ell(c, k('#f0a030'), 0.15 * u + sw, eyY - (stage === 2 ? 0.08 * u : 0), 0.06 * u, 0.048 * u * bl);
    if (bl === 1) dots(c, '#ffe2a0', [-0.15 * u + sw, eyY, dim ? 0.001 : 0.022 * u, 0.15 * u + sw, eyY - (stage === 2 ? 0.08 * u : 0), 0.022 * u]);
    c.restore();
  }

  // profil commun des racines qui sortent du sol
  function rootTop(w, h, H, n) {
    var p = [], hw = w / 2;
    for (var i = 0; i <= n; i++) {
      var f = i / n, e = Math.min(1, Math.min(f, 1 - f) * 7);
      var y = -H * (0.42 + 0.58 * Math.abs(Math.sin(f * Math.PI * 2.5 + 0.6))) * Math.sqrt(e);
      p.push(-hw + w * f, y);
    }
    return p;
  }
  function crackLine(w, h) {
    var p = [], n = clamp(Math.round(w / (1.2 * h)), 4, 22);
    for (var i = 0; i <= n; i++) p.push(-w / 2 + w * i / n, (i % 2 ? -0.07 : 0.07) * h);
    return p;
  }

  // Route 3 : racine qui se lève (bar, late)
  function racineLeve(c, w, h, t, st) {
    var a = clamp(num(st && st.a, 1), 0, 1), e = a * a * (3 - 2 * a), i;
    var H = 1.5 * h * e, hw = w / 2;
    c.save();
    if (st && st.hit) c.globalAlpha = 0.5;
    c.lineCap = 'round'; c.lineJoin = 'round';
    // le sol se fend d'abord
    line(c, '#17101a', Math.max(1, 0.16 * h), crackLine(w, h));
    if (a < 0.98) {
      var cl = [], tr = Math.sin(t * 40) * 0.05 * h;
      for (i = 0; i < 7; i++) {
        var cx = -hw * 0.9 + w * 0.9 * i / 6, up = a > 0.03 ? ((t * 2.2 + i * 0.37) % 1) : 0;
        cl.push(cx + Math.sin(i * 3) * 0.4 * h, -H * 0.5 - up * 1.1 * h * (a > 0.03 ? 1 : 0) - 0.12 * h + (i % 2 ? tr : -tr), 0.13 * h);
      }
      dots(c, '#7b667c', cl);
    }
    if (H > 0.04 * h) {
      var n = clamp(Math.round(w / (0.5 * h)), 10, 48), top = rootTop(w, h, H, n);
      poly(c, '#57445a', [-hw, 0].concat(top, [hw, 0]));
      // arête plus claire
      var hi = [];
      for (i = 2; i < top.length - 2; i += 2) hi.push(top[i], top[i + 1] * 0.72);
      line(c, '#8f7a93', Math.max(1, 0.13 * h * e), hi);
      // résine qui luit par paires, comme des yeux
      var bl = (t * 0.6) % 3 < 0.14 ? 0.15 : 1, m = w > 200 ? 3 : w > 70 ? 2 : 1;
      c.fillStyle = '#f0a030'; c.beginPath();
      for (i = 0; i < m; i++) {
        var f = m === 1 ? 0.5 : 0.16 + 0.64 * i / (m - 1) + (i === 1 && m === 3 ? 0.04 : 0);
        var px = -hw + w * f, py = -H * 0.45, g = Math.min(0.5 * h, w * 0.06);
        c.moveTo(px - g * 0.5, py); c.ellipse(px - g, py, 0.24 * h * e, 0.15 * h * e * bl, 0.15, 0, TAU);
        c.moveTo(px + g * 1.5, py); c.ellipse(px + g, py, 0.24 * h * e, 0.15 * h * e * bl, -0.15, 0, TAU);
      }
      c.fill();
      // radicelles qui tâtonnent
      if (w > 70) {
        c.strokeStyle = '#6b566e'; c.lineWidth = Math.max(1, 0.1 * h); c.beginPath();
        for (i = 0; i < 4; i++) {
          var j = Math.round(n * (0.14 + 0.24 * i)) * 2, rx = top[j], ry = top[j + 1], wv = Math.sin(t * 3 + i * 2) * 0.3 * h;
          c.moveTo(rx, ry + 0.1 * h); c.quadraticCurveTo(rx + wv, ry - 0.4 * h * e, rx + wv * 1.6 + 0.2 * h, ry - 0.62 * h * e);
        }
        c.stroke();
      }
    }
    c.restore();
  }

  /* ================= ZOMBIES ================= */

  // Route 1 : Le Campeur (split)
  function campeur(c, u, t, st) {
    var k = tone(st), hp = clamp(num(st.hp, 1), 0, 1);
    var cr = Math.sin(t * 6), hx = cr * 0.02 * u, hy = -0.2 * u + Math.abs(cr) * 0.015 * u;
    var bag = k('#b06a26'), bagD = k('#7d4718');
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    function hump(f, s, top) {
      c.fillStyle = f; c.beginPath(); c.moveTo(-0.43 * u * s, 0);
      c.bezierCurveTo(-0.44 * u * s, -top * 0.75, -0.24 * u * s, -top, 0, -top);
      c.bezierCurveTo(0.24 * u * s, -top, 0.44 * u * s, -top * 0.75, 0.43 * u * s, 0);
      c.closePath(); c.fill();
    }
    var top = (0.74 + Math.sin(t * 3) * 0.02) * u;
    if (u < 22) {
      hump(bag, 1, top);
      ell(c, k('#aab79a'), 0, hy, 0.17 * u, 0.17 * u);
      dots(c, '#1a1410', [-0.07 * u, hy - 0.02 * u, 0.04 * u, 0.07 * u, hy - 0.02 * u, 0.04 * u]);
      c.restore(); return;
    }
    hump(bag, 1, top);
    // bosses qui remuent sous la toile : ils sont plusieurs là-dedans
    var bx = Math.sin(t * 2.2) * 0.16 * u;
    ell(c, k('#c98236'), bx, -0.56 * u, 0.1 * u, 0.07 * u);
    ell(c, k('#c98236'), -bx * 0.8 + 0.05 * u, -0.42 * u + Math.sin(t * 3.1) * 0.02 * u, 0.08 * u, 0.06 * u);
    // piqûres du duvet
    c.strokeStyle = bagD; c.lineWidth = 0.022 * u; c.beginPath();
    c.moveTo(-0.3 * u, -0.6 * u); c.quadraticCurveTo(0, -0.74 * u, 0.3 * u, -0.6 * u);
    c.moveTo(-0.38 * u, -0.42 * u); c.quadraticCurveTo(0, -0.6 * u, 0.38 * u, -0.42 * u);
    c.stroke();
    // fermeture éclair
    c.strokeStyle = k('#d8d2c0'); c.lineWidth = 0.025 * u; c.setLineDash([0.035 * u, 0.03 * u]); c.beginPath();
    c.moveTo(0.03 * u, -top); c.lineTo(-0.02 * u, -0.42 * u); c.stroke(); c.setLineDash([]);
    // déchirures
    if (hp < 0.66) {
      poly(c, '#4a0f16', [0.16 * u, -0.62 * u, 0.3 * u, -0.5 * u, 0.26 * u, -0.34 * u, 0.2 * u, -0.46 * u]);
      line(c, k('#aab79a'), 0.035 * u, [0.23 * u, -0.46 * u, 0.3 * u, -0.56 * u + Math.sin(t * 5) * 0.03 * u]);
      dots(c, k('#aab79a'), [0.3 * u, -0.57 * u + Math.sin(t * 5) * 0.03 * u, 0.03 * u]);
    }
    if (hp < 0.33) {
      poly(c, '#4a0f16', [-0.34 * u, -0.5 * u, -0.2 * u, -0.64 * u, -0.14 * u, -0.5 * u, -0.26 * u, -0.36 * u]);
      dots(c, '#7a1c2a', [-0.3 * u, -0.3 * u, 0.035 * u, -0.36 * u, -0.2 * u, 0.025 * u, 0.33 * u, -0.26 * u, 0.03 * u]);
      dots(c, '#e6dcc0', [-0.26 * u, -0.5 * u, 0.014 * u, -0.21 * u, -0.5 * u, 0.014 * u]);
    }
    // capuche
    ell(c, bagD, 0, -0.22 * u, 0.27 * u, 0.25 * u);
    ell(c, '#1d130c', hx, -0.2 * u, 0.215 * u, 0.2 * u);
    // bras qui tirent le sac
    var la = cr * 0.07 * u;
    c.strokeStyle = k('#9aa88a'); c.lineWidth = 0.075 * u; c.beginPath();
    c.moveTo(-0.2 * u, -0.14 * u); c.lineTo(-0.34 * u, -0.1 * u - Math.max(0, la)); c.lineTo(-0.38 * u, -0.02 * u - Math.max(0, la) * 0.3);
    c.moveTo(0.2 * u, -0.14 * u); c.lineTo(0.34 * u, -0.1 * u - Math.max(0, -la)); c.lineTo(0.38 * u, -0.02 * u - Math.max(0, -la) * 0.3);
    c.stroke();
    // tête
    ell(c, k('#aab79a'), hx, hy, 0.165 * u, 0.17 * u);
    ell(c, '#1a1410', hx - 0.07 * u, hy - 0.03 * u, 0.045 * u, 0.04 * u);
    ell(c, '#1a1410', hx + 0.07 * u, hy - 0.03 * u, 0.045 * u, 0.04 * u);
    dots(c, k('#e8d48a'), [hx - 0.065 * u, hy - 0.028 * u, 0.014 * u, hx + 0.075 * u, hy - 0.028 * u, 0.014 * u]);
    ell(c, '#3a0c12', hx, hy + 0.085 * u, 0.065 * u, (0.035 + 0.015 * Math.abs(cr)) * u);
    if (hp < 0.8) line(c, '#7a1c2a', 0.025 * u, [hx + 0.03 * u, hy + 0.11 * u, hx + 0.04 * u, hy + 0.19 * u]);
    c.restore();
  }

  // Route 1 : tente effondrée (bar)
  function tente(c, w, h, t, st) {
    var hw = w / 2, lw = Math.max(1, 0.07 * h);
    c.save();
    if (st && st.hit) c.globalAlpha = 0.5;
    c.lineCap = 'round'; c.lineJoin = 'round';
    var br = Math.sin(t * 2.1) * 0.06 * h;
    var p1 = -0.3 * w, p2 = 0.04 * w, p3 = 0.33 * w;
    // piquets tordus et haubans
    segs(c, '#9aa0a4', Math.max(1, 0.1 * h), [p1, -1.2 * h, p1 - 0.5 * h, -1.75 * h, p3, -1.3 * h, p3 + 0.45 * h, -1.8 * h]);
    if (w >= 60) segs(c, '#c9c2a8', lw * 0.6, [p1 - 0.45 * h, -1.65 * h, -hw, 0, p3 + 0.4 * h, -1.7 * h, hw, 0]);
    // toile
    poly(c, '#6f7350', [-hw, 0, -0.42 * w, -0.5 * h, p1, -1.35 * h, -0.14 * w, -0.5 * h + br, p2, -0.95 * h + br, 0.2 * w, -0.42 * h, p3, -1.45 * h, 0.44 * w, -0.4 * h, hw, 0]);
    // pans dans l'ombre
    poly(c, '#50553a', [p1, -1.35 * h, -0.14 * w, -0.5 * h + br, -0.2 * w, 0, p1 + 0.03 * w, 0]);
    poly(c, '#50553a', [p3, -1.45 * h, 0.44 * w, -0.4 * h, hw, 0, p3 + 0.04 * w, 0]);
    poly(c, '#8a8e66', [p2, -0.95 * h + br, 0.2 * w, -0.42 * h, 0.16 * w, 0, p2 - 0.05 * w, 0]);
    if (w >= 60) {
      // plis, ouverture déchirée, tache
      segs(c, '#3e422c', lw, [-0.42 * w, -0.5 * h, -0.38 * w, 0, -0.14 * w, -0.5 * h + br, -0.1 * w, 0, 0.2 * w, -0.42 * h, 0.24 * w, 0]);
      poly(c, '#1c1d14', [p2 - 0.04 * w, 0, p2 - 0.01 * w, -0.72 * h + br, p2 + 0.035 * w, 0]);
      ell(c, '#5a141c', 0.27 * w, -0.3 * h, 0.035 * w, 0.22 * h, 0.3);
      dots(c, '#5a141c', [0.31 * w, -0.08 * h, 0.07 * h, -0.02 * w, -0.1 * h, 0.06 * h]);
      // duvet orange qui dépasse
      poly(c, '#b06a26', [-0.24 * w, 0, -0.22 * w, -0.3 * h, -0.17 * w, -0.34 * h, -0.14 * w, 0]);
      // deux lueurs au fond de l'ouverture, parfois
      if (Math.sin(t * 0.9) > 0.55) dots(c, '#e8d48a', [p2 - 0.012 * w, -0.3 * h, 0.05 * h, p2 + 0.008 * w, -0.3 * h, 0.05 * h]);
    }
    c.restore();
  }

  // Route 2 : Le Scieur (thrower)
  function sawBlade(c, x, y, r, rot, col, colD) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 20; i++) {
      var a = rot + i * TAU / 20, rr = i % 2 ? r : r * 0.78;
      if (i) c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); else c.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    c.closePath(); c.fill();
    c.fillStyle = colD; c.beginPath(); c.arc(x, y, r * 0.2, 0, TAU);
    c.moveTo(x, y); c.arc(x, y, r * 0.7, rot, rot + 0.9); c.closePath(); c.fill();
  }
  function scieur(c, u, t, st) {
    var k = tone(st), hp = clamp(num(st.hp, 1), 0, 1), mode = st.mode || 'walk';
    var a = mode === 'aim' ? clamp(num(st.a, 0), 0, 1) : 0, ch = mode === 'charge';
    var d = st.dir < 0 ? -1 : 1;
    var sp = ch ? 9 : mode === 'aim' ? 0 : 3.2, wk = Math.sin(t * sp);
    var skin = k('#9aa58c'), shirt = k('#4f5850'), apron = k('#7a4a26'), steel = k('#b9bcc0');
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (u < 22) {
      poly(c, shirt, [-0.3 * u, -1.0 * u, 0.3 * u, -1.0 * u, 0.2 * u, 0, -0.2 * u, 0]);
      poly(c, apron, [-0.17 * u, -0.88 * u, 0.17 * u, -0.88 * u, 0.2 * u, -0.25 * u, -0.2 * u, -0.25 * u]);
      ell(c, skin, 0, -1.13 * u, 0.14 * u, 0.14 * u);
      var bx0 = ch ? 99 : 0.3 * u * d, by0 = (-1.02 - 0.22 * a) * u;
      if (!ch) dots(c, steel, [bx0, by0, 0.17 * u]);
      c.restore(); return;
    }
    // jambes
    var l1 = Math.max(0, wk) * 0.06 * u, l2 = Math.max(0, -wk) * 0.06 * u;
    poly(c, '#26262b', [-0.2 * u, -0.5 * u, -0.04 * u, -0.5 * u, -0.05 * u, -l1, -0.21 * u, -l1]);
    poly(c, '#26262b', [0.04 * u, -0.5 * u, 0.2 * u, -0.5 * u, 0.21 * u, -l2, 0.05 * u, -l2]);
    // le haut du corps se penche : en arrière pour armer, en avant pour charger
    c.translate(0, -0.48 * u);
    c.rotate(-d * 0.14 * a + (ch ? wk * 0.05 : wk * 0.03));
    if (ch) c.translate(0, 0.05 * u);
    c.translate(0, 0.48 * u);
    var sx = d * 0.31 * u, sy = -0.99 * u; // épaule à la lame
    // lame plantée dans l'épaule (en marche)
    if (mode === 'walk') sawBlade(c, sx + d * 0.05 * u, sy + 0.0 * u, 0.2 * u, 0.3, steel, k('#6e1420'));
    // bras opposé
    var ox = -d * 0.33 * u, lost = hp < 0.25;
    c.strokeStyle = skin; c.lineWidth = 0.1 * u; c.beginPath();
    if (lost) { c.moveTo(ox, sy + 0.04 * u); c.lineTo(ox - d * 0.04 * u, sy + 0.2 * u); }
    else if (ch) { c.moveTo(ox, sy + 0.04 * u); c.lineTo(ox - d * 0.1 * u, sy + 0.26 * u + wk * 0.03 * u); c.lineTo(ox - d * 0.06 * u, sy + 0.02 * u); }
    else { c.moveTo(ox, sy + 0.04 * u); c.lineTo(ox - d * 0.07 * u, sy + 0.3 * u); c.lineTo(ox - d * 0.05 * u, sy + 0.52 * u - wk * 0.03 * u); }
    c.stroke();
    if (lost) dots(c, '#7a1c2a', [ox - d * 0.04 * u, sy + 0.22 * u, 0.055 * u]);
    // torse
    poly(c, shirt, [-0.34 * u, -1.02 * u, 0.34 * u, -1.02 * u, 0.23 * u, -0.44 * u, -0.23 * u, -0.44 * u]);
    // tablier de cuir
    poly(c, apron, [-0.19 * u, -0.93 * u, 0.19 * u, -0.93 * u, 0.25 * u, -0.24 * u, -0.25 * u, -0.24 * u]);
    segs(c, k('#553218'), 0.03 * u, [-0.17 * u, -0.93 * u, -0.1 * u, -1.04 * u, 0.17 * u, -0.93 * u, 0.1 * u, -1.04 * u, -0.22 * u, -0.56 * u, 0.22 * u, -0.56 * u]);
    // sang sur le tablier, de plus en plus
    ell(c, '#6e1420', -0.05 * u, -0.42 * u, 0.1 * u, 0.13 * u, 0.3);
    if (hp < 0.6) { ell(c, '#6e1420', 0.08 * u, -0.72 * u, 0.08 * u, 0.1 * u, -0.4); segs(c, '#6e1420', 0.03 * u, [0.08 * u, -0.66 * u, 0.09 * u, -0.46 * u, -0.1 * u, -0.34 * u, -0.1 * u, -0.26 * u]); }
    // plaie d'épaule quand la lame n'y est plus
    if (mode !== 'walk') { ell(c, '#3a0c12', sx - d * 0.04 * u, sy + 0.02 * u, 0.07 * u, 0.045 * u, d * 0.5); line(c, '#7a1c2a', 0.03 * u, [sx - d * 0.04 * u, sy + 0.04 * u, sx - d * 0.03 * u, sy + 0.24 * u]); }
    // tête, casque antibruit orange
    var hx = 0, hy = -1.15 * u;
    ell(c, skin, hx, hy, 0.14 * u, 0.15 * u);
    c.strokeStyle = k('#c9781e'); c.lineWidth = 0.035 * u; c.beginPath(); c.arc(hx, hy, 0.155 * u, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    ell(c, k('#f0a030'), hx - 0.15 * u, hy + 0.01 * u, 0.04 * u, 0.07 * u);
    if (hp >= 0.5) ell(c, k('#f0a030'), hx + 0.15 * u, hy + 0.01 * u, 0.04 * u, 0.07 * u);
    else line(c, '#6e1420', 0.03 * u, [hx + 0.02 * u, hy - 0.14 * u, hx + 0.12 * u, hy - 0.02 * u]);
    dots(c, '#17100e', [hx - 0.055 * u, hy - 0.02 * u, 0.035 * u, hx + 0.055 * u, hy - 0.02 * u, 0.035 * u]);
    dots(c, ch || a > 0.5 ? '#ff5a3a' : k('#e8d48a'), [hx - 0.055 * u, hy - 0.02 * u, 0.013 * u, hx + 0.055 * u, hy - 0.02 * u, 0.013 * u]);
    ell(c, '#3a0c12', hx, hy + 0.08 * u, (ch ? 0.065 : 0.05) * u, (ch ? 0.055 : 0.02 + 0.025 * a) * u);
    // bras à la lame
    c.strokeStyle = skin; c.lineWidth = 0.1 * u; c.beginPath();
    var hxp, hyp;
    if (mode === 'walk') {
      hxp = sx + d * 0.08 * u; hyp = sy + 0.5 * u + wk * 0.03 * u;
      c.moveTo(sx, sy + 0.04 * u); c.lineTo(sx + d * 0.09 * u, sy + 0.28 * u); c.lineTo(hxp, hyp);
    } else if (mode === 'aim') {
      // la main va chercher la lame puis la lève au-dessus de la tête
      hxp = sx + d * (0.02 + 0.1 * a) * u; hyp = sy - (0.08 + 0.3 * a) * u;
      c.moveTo(sx, sy + 0.04 * u); c.lineTo(sx + d * (0.14 - 0.02 * a) * u, sy + (0.12 - 0.26 * a) * u); c.lineTo(hxp, hyp);
    } else {
      hxp = sx + d * 0.12 * u; hyp = sy + 0.22 * u - wk * 0.03 * u;
      c.moveTo(sx, sy + 0.04 * u); c.lineTo(sx + d * 0.13 * u, sy + 0.24 * u - wk * 0.03 * u); c.lineTo(sx + d * 0.1 * u, sy - 0.02 * u);
    }
    c.stroke();
    if (mode === 'aim') {
      sawBlade(c, hxp, hyp - 0.1 * u, 0.2 * u, t * (4 + 22 * a), steel, k('#6e1420'));
      if (a > 0.6) { c.strokeStyle = '#f0a030'; c.lineWidth = 0.025 * u; c.beginPath(); c.arc(hxp, hyp - 0.1 * u, 0.245 * u, t * 9, t * 9 + 1.6); c.stroke(); }
    }
    c.restore();
  }

  // Route 2 : scie à ruban (row)
  function scieRuban(c, w, h, t, st) {
    var hw = w / 2, i, side = st && st.side < 0 ? -1 : 1;
    c.save();
    if (st && st.hit) c.globalAlpha = 0.5;
    c.lineJoin = 'miter';
    // bâti : montants et traverse
    var n = clamp(Math.round(w / (3.4 * h)), 1, 10), pw = Math.min(0.5 * h, w * 0.2);
    c.fillStyle = '#34363c'; c.beginPath();
    for (i = 0; i <= n; i++) { var px = -hw + (w - pw) * i / n; c.rect(px, -3.9 * h, pw, 3.9 * h); }
    c.rect(-hw, -4 * h, w, 0.38 * h);
    c.fill();
    // établi, sciure rouillée
    c.fillStyle = '#4a3a30'; c.fillRect(-hw, -0.85 * h, w, 0.85 * h);
    c.fillStyle = '#8a5a34'; c.fillRect(-hw, -0.95 * h, w, 0.22 * h);
    // bandes de danger sur la traverse
    if (h >= 5) {
      var sn = clamp(Math.round(w / (1.2 * h)), 1, 30), sp = [];
      for (i = 0; i < sn; i++) { var x0 = -hw + w * i / sn; sp.push(x0 + 0.15 * h, -3.66 * h, Math.min(x0 + 0.55 * h, hw), -3.96 * h); }
      segs(c, '#f0a030', Math.max(1, 0.16 * h), sp);
    }
    // deux rubans dentés qui vont et viennent en sens contraires
    var tw = 0.5 * h, m = clamp(Math.ceil(w / tw), 2, 70);
    tw = w / m;
    function band(y, dirn, col) {
      var ph = ((t * 5 * dirn) % 1 + 1) % 1, th = 0.34 * h, bh = 0.3 * h;
      c.fillStyle = col; c.beginPath(); c.moveTo(-hw, y + bh); c.lineTo(-hw, y);
      for (var j = 0; j < m; j++) {
        var xa = -hw + tw * j, xp = xa + tw * ph;
        c.lineTo(xp, y); c.lineTo(xp + tw * (dirn > 0 ? 0.75 : 0.25), y - th); c.lineTo(Math.min(xp + tw * 0.999, hw), y);
      }
      c.lineTo(hw, y); c.lineTo(hw, y + bh); c.closePath(); c.fill();
    }
    band(-2.75 * h, 1, '#c5c9cd');
    band(-1.55 * h, -1, '#a9adb2');
    // sang séché sur les rubans
    if (h >= 4) {
      var bl = [], bn = clamp(Math.round(w / (4 * h)), 1, 6);
      for (i = 0; i < bn; i++) { var bx = -hw + w * (i + 0.35 + 0.3 * Math.sin(i * 5)) / bn; bl.push(bx, -2.6 * h, bx + Math.min(1.1 * h, w * 0.3), -2.6 * h, bx + 0.3 * h, -1.4 * h, bx + Math.min(0.9 * h, w * 0.3), -1.4 * h, bx + 0.1 * h, -2.5 * h, bx + 0.1 * h, -2.05 * h); }
      segs(c, '#7a1c2a', Math.max(1, 0.2 * h), bl);
    }
    // volant du côté du passage
    var r = Math.min(1.45 * h, w * 0.46), wx = -side * (hw - r * 1.02), wy = -2.15 * h, rot = t * 7 * side;
    if (w > 1.6 * h) {
      c.fillStyle = '#23252a'; c.beginPath(); c.arc(wx, wy, r, 0, TAU); c.fill();
      c.fillStyle = '#5b5f66'; c.beginPath(); c.arc(wx, wy, r * 0.8, 0, TAU); c.fill();
      var spk = [];
      for (i = 0; i < 3; i++) spk.push(wx + Math.cos(rot + i * TAU / 6) * r * 0.78, wy + Math.sin(rot + i * TAU / 6) * r * 0.78, wx - Math.cos(rot + i * TAU / 6) * r * 0.78, wy - Math.sin(rot + i * TAU / 6) * r * 0.78);
      segs(c, '#23252a', Math.max(1, r * 0.14), spk);
      c.fillStyle = '#f0a030'; c.beginPath(); c.arc(wx, wy, r * 0.2, 0, TAU); c.fill();
      c.fillStyle = '#7a1c2a'; c.beginPath(); c.moveTo(wx, wy); c.arc(wx, wy, r * 0.97, rot + 1, rot + 1.7); c.closePath(); c.fill();
    }
    c.restore();
  }

  // Route 3 : L'Enraciné (brood)
  function enracine(c, u, t, st) {
    var k = tone(st), hp = clamp(num(st.hp, 1), 0, 1);
    var stage = hp > 0.66 ? 0 : hp > 0.33 ? 1 : 2;
    var pu = 0.5 + 0.5 * Math.sin(t * 3), sw = Math.sin(t * 1.2) * 0.012 * u;
    var bark = k('#5c483a'), barkL = k('#7b6450'), skin = k('#b4ad98'), flesh = '#7a1c2a';
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    var body = [-0.4 * u, 0, -0.29 * u, -0.45 * u, -0.31 * u + sw, -0.84 * u, -0.22 * u + sw, -0.98 * u, -0.1 * u + sw, -0.86 * u, 0.1 * u + sw, -0.86 * u, 0.2 * u + sw, -1.0 * u, 0.31 * u + sw, -0.82 * u, 0.3 * u, -0.45 * u, 0.4 * u, 0];
    if (u < 22) {
      poly(c, bark, body);
      ell(c, skin, sw, -1.0 * u, 0.13 * u, 0.2 * u);
      ell(c, k(flesh), 0, -0.45 * u, (0.04 + 0.06 * stage) * u, (0.16 + 0.07 * stage) * u);
      c.restore(); return;
    }
    // bras-racines qui fouettent
    var w1 = Math.sin(t * 2.4) * 0.1 * u, w2 = Math.sin(t * 2.4 + 2) * 0.1 * u;
    c.strokeStyle = bark; c.lineWidth = 0.075 * u; c.beginPath();
    c.moveTo(-0.17 * u + sw, -0.98 * u); c.bezierCurveTo(-0.4 * u, -1.2 * u + w1, -0.5 * u, -0.8 * u, -0.42 * u, -0.5 * u + w1);
    if (stage < 2) { c.moveTo(0.17 * u + sw, -0.98 * u); c.bezierCurveTo(0.42 * u, -1.22 * u + w2, 0.5 * u, -0.85 * u, 0.42 * u, -0.56 * u + w2); }
    else { c.moveTo(0.17 * u + sw, -0.98 * u); c.lineTo(0.34 * u, -1.1 * u + w2 * 0.4); }
    c.stroke();
    segs(c, bark, 0.035 * u, [-0.42 * u, -0.5 * u + w1, -0.36 * u, -0.38 * u + w1, -0.42 * u, -0.5 * u + w1, -0.47 * u, -0.4 * u + w1]);
    // racines au sol
    c.lineWidth = 0.09 * u; c.beginPath();
    c.moveTo(-0.3 * u, -0.1 * u); c.quadraticCurveTo(-0.4 * u, -0.08 * u, -0.45 * u, -0.01 * u);
    c.moveTo(0.3 * u, -0.1 * u); c.quadraticCurveTo(0.4 * u, -0.08 * u, 0.45 * u, -0.01 * u);
    c.stroke();
    // torse et tête, derrière le col d'écorce
    poly(c, skin, [-0.17 * u + sw, -1.0 * u, 0.17 * u + sw, -1.0 * u, 0.12 * u + sw, -0.8 * u, -0.12 * u + sw, -0.8 * u]);
    var hx = sw + 0.03 * u + Math.sin(t * 1.2) * 0.02 * u, hy = -1.13 * u;
    ell(c, skin, hx, hy, 0.115 * u, 0.13 * u, 0.25);
    if (stage === 2) poly(c, '#3a0c12', [hx - 0.02 * u, hy - 0.14 * u, hx + 0.13 * u, hy - 0.1 * u, hx + 0.12 * u, hy + 0.0 * u, hx + 0.04 * u, hy - 0.05 * u]);
    dots(c, '#17100e', stage === 2 ? [hx - 0.045 * u, hy - 0.0 * u, 0.03 * u] : [hx - 0.045 * u, hy - 0.0 * u, 0.03 * u, hx + 0.055 * u, hy + 0.01 * u, 0.03 * u]);
    ell(c, '#3a0c12', hx + 0.01 * u, hy + 0.075 * u, 0.04 * u, (0.02 + 0.02 * pu) * u);
    segs(c, k('#7d7767'), 0.018 * u, [-0.1 * u + sw, -0.94 * u, 0.1 * u + sw, -0.94 * u, -0.09 * u + sw, -0.89 * u, 0.09 * u + sw, -0.89 * u]);
    // tronc
    poly(c, bark, body);
    poly(c, barkL, [-0.29 * u, -0.45 * u, -0.3 * u + sw, -0.82 * u, -0.22 * u + sw, -0.9 * u, -0.2 * u, -0.4 * u, -0.3 * u, -0.05 * u, -0.38 * u, 0]);
    poly(c, k('#43342a'), [0.3 * u, -0.45 * u, 0.31 * u + sw, -0.82 * u, 0.24 * u + sw, -0.9 * u, 0.22 * u, -0.4 * u, 0.3 * u, -0.05 * u, 0.4 * u, 0]);
    segs(c, k('#2a201a'), 0.02 * u, [-0.13 * u, -0.8 * u, -0.14 * u, -0.6 * u, 0.13 * u, -0.8 * u, 0.12 * u, -0.64 * u, -0.12 * u, -0.26 * u, -0.15 * u, -0.06 * u, 0.13 * u, -0.24 * u, 0.16 * u, -0.05 * u]);
    // veines qui battent
    segs(c, pu > 0.6 ? '#b3202e' : flesh, 0.022 * u, [-0.24 * u, -0.7 * u, -0.2 * u, -0.5 * u, -0.2 * u, -0.5 * u, -0.26 * u, -0.25 * u, 0.24 * u, -0.74 * u, 0.2 * u, -0.5 * u, 0.2 * u, -0.5 * u, 0.27 * u, -0.2 * u, 0.2 * u, -0.5 * u, 0.13 * u, -0.38 * u]);
    // le tronc cède par paliers
    if (stage === 0) {
      line(c, '#17100e', 0.03 * u, [0.01 * u, -0.78 * u, -0.02 * u, -0.6 * u, 0.02 * u, -0.45 * u, -0.01 * u, -0.28 * u]);
    } else if (stage === 1) {
      poly(c, k(flesh), [0, -0.82 * u, -0.09 * u, -0.6 * u, -0.07 * u, -0.34 * u, 0, -0.14 * u, 0.08 * u, -0.36 * u, 0.09 * u, -0.62 * u]);
      poly(c, '#3a0c12', [0, -0.72 * u, -0.04 * u, -0.56 * u, -0.03 * u, -0.38 * u, 0, -0.24 * u, 0.035 * u, -0.4 * u, 0.04 * u, -0.58 * u]);
      segs(c, '#d9d0b8', 0.02 * u, [-0.085 * u, -0.6 * u, -0.03 * u, -0.56 * u, 0.085 * u, -0.56 * u, 0.03 * u, -0.52 * u, -0.07 * u, -0.44 * u, -0.02 * u, -0.41 * u, 0.075 * u, -0.4 * u, 0.02 * u, -0.37 * u]);
    } else {
      poly(c, k(flesh), [0, -0.84 * u, -0.2 * u, -0.64 * u, -0.22 * u, -0.3 * u, -0.08 * u, -0.06 * u, 0.1 * u, -0.06 * u, 0.22 * u, -0.32 * u, 0.2 * u, -0.66 * u]);
      poly(c, '#22070b', [0, -0.76 * u, -0.14 * u, -0.6 * u, -0.15 * u, -0.32 * u, -0.05 * u, -0.14 * u, 0.07 * u, -0.14 * u, 0.15 * u, -0.34 * u, 0.14 * u, -0.62 * u]);
      // côtes en travers et ce qui grouille au fond
      segs(c, '#d9d0b8', 0.022 * u, [-0.2 * u, -0.6 * u, -0.08 * u, -0.56 * u, 0.2 * u, -0.6 * u, 0.08 * u, -0.56 * u, -0.21 * u, -0.46 * u, -0.1 * u, -0.43 * u, 0.21 * u, -0.46 * u, 0.1 * u, -0.43 * u]);
      var g = Math.sin(t * 5) * 0.012 * u;
      dots(c, skin, [-0.06 * u, -0.34 * u + g, 0.045 * u, 0.05 * u, -0.27 * u - g, 0.04 * u, 0.0 * u, -0.5 * u + g, 0.035 * u]);
      dots(c, '#17100e', [-0.075 * u, -0.345 * u + g, 0.011 * u, -0.045 * u, -0.345 * u + g, 0.011 * u, 0.037 * u, -0.275 * u - g, 0.01 * u, 0.063 * u, -0.275 * u - g, 0.01 * u]);
      segs(c, flesh, 0.03 * u, [-0.06 * u, -0.07 * u, -0.07 * u, -0.01 * u, 0.06 * u, -0.07 * u, 0.08 * u, -0.01 * u]);
    }
    c.restore();
  }

  // Route 3 : racine gorgée (bar, late)
  function racineGorgee(c, w, h, t, st) {
    var a = clamp(num(st && st.a, 1), 0, 1), e = a * a * (3 - 2 * a), i;
    var pu = Math.sin(t * 4.5), H = 1.5 * h * e * (1 + 0.07 * pu), hw = w / 2;
    c.save();
    if (st && st.hit) c.globalAlpha = 0.5;
    c.lineCap = 'round'; c.lineJoin = 'round';
    // le sol suinte avant qu'elle sorte
    line(c, '#2a070c', Math.max(1, 0.2 * h), crackLine(w, h));
    var pd = [], pn = w > 200 ? 5 : 3;
    for (i = 0; i < pn; i++) pd.push(-hw * 0.8 + w * 0.8 * i / (pn - 1), 0.05 * h, (0.14 + 0.1 * a + 0.05 * (i % 2)) * h * (1 + 0.15 * pu));
    dots(c, '#7a1c2a', pd);
    if (H > 0.04 * h) {
      var n = clamp(Math.round(w / (0.5 * h)), 10, 48), top = rootTop(w, h, H, n);
      poly(c, '#57121d', [-hw, 0].concat(top, [hw, 0]));
      // ventre luisant
      var hi = [], lo = [];
      for (i = 2; i < top.length - 2; i += 2) { hi.push(top[i], top[i + 1] * 0.74); lo.push(top[i], top[i + 1] * 0.3); }
      line(c, pu > 0.3 ? '#b3283a' : '#96222f', Math.max(1, 0.2 * h * e), hi);
      line(c, '#2e0a10', Math.max(1, 0.09 * h * e), lo);
      // veines
      if (w > 70) {
        var vn = clamp(Math.round(w / (2.2 * h)), 2, 12), v = [];
        for (i = 0; i < vn; i++) {
          var j = Math.round(n * (i + 0.5) / vn) * 2, vx = top[j], vy = top[j + 1];
          v.push(vx, vy * 0.95, vx + 0.3 * h, vy * 0.55, vx + 0.3 * h, vy * 0.55, vx - 0.1 * h, vy * 0.15);
        }
        segs(c, '#2e0a10', Math.max(1, 0.07 * h), v);
        // pustules pâles, et ce qui goutte
        var ps = [], dr = [];
        for (i = 0; i < Math.min(vn, 6); i++) {
          var j2 = Math.round(n * (i + 0.25) / Math.min(vn, 6)) * 2;
          ps.push(top[j2], top[j2 + 1] * 0.55, 0.12 * h * e);
          var fall = ((t * 0.9 + i * 0.31) % 1);
          dr.push(top[j2] + 0.4 * h, top[j2 + 1] * 0.2 * (1 - fall), 0.06 * h * e);
        }
        dots(c, '#c9a070', ps);
        dots(c, '#b3283a', dr);
      }
      // une main dépasse
      if (w > 120 && a > 0.7) {
        var mx = -hw + w * 0.62, my = -H * 0.9, gr = Math.sin(t * 2.5) * 0.12 * h;
        segs(c, '#b4ad98', Math.max(1, 0.13 * h), [mx, my + 0.3 * h, mx + 0.1 * h, my - 0.25 * h, mx + 0.1 * h, my - 0.25 * h, mx - 0.12 * h + gr, my - 0.5 * h, mx + 0.1 * h, my - 0.25 * h, mx + 0.1 * h + gr, my - 0.58 * h, mx + 0.1 * h, my - 0.25 * h, mx + 0.32 * h + gr, my - 0.48 * h]);
      }
    }
    c.restore();
  }

  (window.WORLD_FX = window.WORLD_FX || {}).foret = {
    noel: [
      {
        mon: { name: 'Le Fagot', hint: 'Vise-le de loin : il éclate en trois', draw: fagot },
        obs: { name: 'Souche à racines', draw: souche }
      },
      {
        mon: { name: 'Le Chuchoteur', hint: 'Éteins-le avant qu’il appelle un lutin', draw: chuchoteur },
        obs: { name: 'Rideau de brume', draw: brume }
      },
      {
        mon: { name: 'Le Creux', hint: 'Tiens bon : il lâche ses corbeaux 3 fois', draw: creux },
        obs: { name: 'Racine qui se lève', draw: racineLeve }
      }
    ],
    zombies: [
      {
        mon: { name: 'Le Campeur', hint: 'Crève le sac de loin : ils sont trois', draw: campeur },
        obs: { name: 'Tente effondrée', draw: tente }
      },
      {
        mon: { name: 'Le Scieur', hint: 'Abats-le avant qu’il lance sa lame', draw: scieur },
        obs: { name: 'Scie à ruban', draw: scieRuban }
      },
      {
        mon: { name: 'L’Enraciné', hint: 'Garde des balles : il se vide 3 fois', draw: enracine },
        obs: { name: 'Racine gorgée', draw: racineGorgee }
      }
    ]
  };
})();
