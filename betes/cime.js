/* Monde « cime » : monstres et obstacles des trois routes, dans les deux habillages.
   Chaque draw ne lit que ses arguments. Unités des monstres : 100 = u. */
(function () {
  'use strict';
  var TAU = Math.PI * 2;
  var FL = false, CA = {};

  /* Couleur éclaircie quand le monstre vient d'être touché. */
  function K(h) {
    if (!FL) return h;
    var v = CA[h];
    if (!v) {
      var n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
      v = CA[h] = 'rgb(' + Math.round(r + (255 - r) * 0.6) + ',' + Math.round(g + (255 - g) * 0.6) + ',' + Math.round(b + (255 - b) * 0.6) + ')';
    }
    return v;
  }
  function num(v, d) { return typeof v === 'number' && v === v ? v : d; }
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function fr(v) { return v - Math.floor(v); }
  function rnd(i) { return fr(Math.sin(i * 12.9898 + 4.1) * 43758.5453); }

  function poly(c, fill, a) {
    c.beginPath(); c.moveTo(a[0], a[1]);
    for (var i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function ell(c, fill, x, y, rx, ry, rot) {
    c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU);
    c.fillStyle = fill; c.fill();
  }
  function line(c, col, lw, a) {
    c.beginPath(); c.moveTo(a[0], a[1]);
    for (var i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    c.strokeStyle = col; c.lineWidth = lw; c.stroke();
  }
  /* Plusieurs segments disjoints en un seul tracé : a = [x0,y0,x1,y1, ...]. */
  function segs(c, col, lw, a) {
    c.beginPath();
    for (var i = 0; i < a.length; i += 4) { c.moveTo(a[i], a[i + 1]); c.lineTo(a[i + 2], a[i + 3]); }
    c.strokeStyle = col; c.lineWidth = lw; c.stroke();
  }
  function star(c, fill, x, y, R, r, rot) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var q = rot + i * TAU / 10, d = i % 2 ? r : R;
      c.lineTo(x + Math.sin(q) * d, y - Math.cos(q) * d);
    }
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function begin(c, u, st) {
    FL = !!st.flash;
    c.save(); c.scale(u / 100, u / 100);
    c.lineCap = 'round'; c.lineJoin = 'round';
  }
  function end(c) { c.restore(); FL = false; }

  /* ================= NOËL ================= */

  /* Route 1 — Le Cairn-qui-marche (armored) */
  var PEB = [[0, -20, 15], [-31, -18, 13], [31, -20, 13], [-33, -44, 12], [33, -45, 12],
             [0, -50, 12], [-24, -68, 11], [24, -69, 11], [-15, -93, 9], [15, -94, 9]];
  var PEB_ORDER = [5, 0, 3, 8, 2, 6, 4, 9, 1, 7]; /* du premier tombé au dernier */
  function cairn(c, u, t, st) {
    begin(c, u, st);
    var bare = st.mode === 'bare', a = bare ? 0 : cl(num(st.a, 1)), hp = cl(num(st.hp, 1));
    var sw = Math.sin(t * 2.2), i;
    var core = bare ? '#3a3462' : '#454d70';
    if (u < 22) {
      ell(c, K(bare ? core : '#97a3c2'), 0, -30, bare ? 30 : 40, 28);
      ell(c, K(bare ? core : '#97a3c2'), 0, -70, bare ? 22 : 30, 22);
      ell(c, K(bare ? core : '#a8b3cf'), 0, -98, bare ? 15 : 19, 14);
      if (!bare) ell(c, '#eef3ff', 0, -108, 15, 6);
      if (bare) segs(c, '#b79cff', 6, [-8, -72, -7, -72, 8, -72, 9, -72]);
      star(c, K('#b9a95e'), 0, -118, 13, 6, 0.2);
      end(c); return;
    }
    ell(c, K('#262b45'), -15, -5 - Math.max(0, sw) * 4, 13, 7);
    ell(c, K('#262b45'), 15, -5 - Math.max(0, -sw) * 4, 13, 7);
    c.rotate(sw * 0.025);
    ell(c, K(core), 0, -30, 30, 25);
    ell(c, K(bare ? '#443c70' : '#4d5578'), 1, -68, 23, 19);
    ell(c, K(core), -1, -97, 16, 13);
    if (bare) {
      /* à nu : veines violettes et reflets */
      line(c, K('#8f6bff'), 2.4, [-14, -50, -5, -40, -12, -28, -3, -16]);
      line(c, K('#8f6bff'), 2.4, [12, -86, 6, -78, 14, -66]);
      line(c, K('#6a5fa8'), 2, [-20, -36, -10, -46, 6, -48]);
    }
    if (hp < 0.66) line(c, K('#b79cff'), 2, [10, -44, 18, -32, 12, -20, 20, -10]);
    if (hp < 0.4) line(c, K('#b79cff'), 2, [-10, -104, -3, -96, -9, -88, 2, -80]);
    /* galets tombés au sol */
    if (!bare && a < 0.75) { ell(c, K('#7e89aa'), -40, -4, 7, 5); }
    if (a < 0.4) { ell(c, K('#7e89aa'), 39, -3, 8, 5); ell(c, K('#8c97b6'), 28, -2, 5, 4); }
    /* carapace : les galets extérieurs, qui tombent un à un */
    var keep = Math.ceil(a * 10 - 0.001);
    for (i = 0; i < 10; i++) {
      if (PEB_ORDER.indexOf(i) < 10 - keep) continue;
      var p = PEB[i], r = p[2];
      ell(c, K(i % 2 ? '#8e9abb' : '#a3aecb'), p[0], p[1], r, r * 0.82, (i - 4) * 0.2);
      ell(c, K('#f0f4ff'), p[0] - 1, p[1] - r * 0.45, r * 0.78, r * 0.36, (i - 4) * 0.2);
    }
    /* regard */
    var er = bare ? 4.6 : 3;
    ell(c, bare ? '#e6dcff' : '#cfc2ff', -8, -72, er, er * (bare ? 1 : 0.7));
    ell(c, bare ? '#e6dcff' : '#cfc2ff', 9, -72, er, er * (bare ? 1 : 0.7));
    /* étoile ternie */
    star(c, K(hp < 0.4 ? '#77756c' : '#a99a58'), hp < 0.4 ? 5 : 0, -117, 12, 5.4, hp < 0.4 ? 0.7 : 0.15 + sw * 0.05);
    if (hp >= 0.4) ell(c, K('#d9cf9a'), -2, -119, 2.4, 2.4);
    end(c);
  }

  /* Route 1 — Cairn écroulé (bar, late) */
  function cairnEcroule(c, w, h, t, st) {
    var a = cl(num(st.a, 1)), H = 1.5 * h, i;
    c.save();
    if (st.hit) c.globalAlpha = 0.55;
    c.beginPath(); c.rect(-w / 2 - h, -H * 2.6, w + 2 * h, H * 2.6 + h * 0.25); c.clip();
    var sink = (1 - a) * H * 1.05;
    c.translate(0, sink);
    var n = Math.max(5, Math.min(16, Math.round(w / (h * 1.5)))), step = w / n;
    /* rang du fond */
    for (i = 0; i < n; i += 2) {
      var bx = -w / 2 + (i + 1) * step, br = step * (0.62 + rnd(i) * 0.2);
      ell(c, '#5b6486', bx, -H * 0.72, br, Math.min(H * 0.55, br * 0.8));
    }
    /* rang de devant */
    for (i = 0; i < n; i++) {
      var x = -w / 2 + (i + 0.5) * step, rx = step * (0.56 + rnd(i + 20) * 0.16), ry = H * (0.42 + rnd(i + 40) * 0.2);
      ell(c, i % 3 ? '#8792b4' : '#9ba6c5', x, -ry * 0.9, rx, ry, (rnd(i + 7) - 0.5) * 0.4);
      if (i % 2 === 0) ell(c, '#eef3ff', x, -ry * 1.5, rx * 0.72, ry * 0.3);
    }
    /* la lanterne : allumée tant que le cairn sort, éteinte quand il est là */
    var lit = a < 1, ls = Math.max(2.5, h * 0.42), ly = -H * 1.28, lx = step * 0.25;
    if (lit) {
      var fl = 0.75 + 0.25 * Math.sin(t * 11);
      c.globalAlpha = (st.hit ? 0.55 : 1) * 0.22 * fl; ell(c, '#ffd98a', lx, ly - ls, ls * 3.4, ls * 3.4);
      c.globalAlpha = (st.hit ? 0.55 : 1) * 0.35 * fl; ell(c, '#ffe9b0', lx, ly - ls, ls * 2, ls * 2);
      c.globalAlpha = st.hit ? 0.55 : 1;
    }
    poly(c, '#2a2f4a', [lx - ls, ly, lx - ls * 0.8, ly - ls * 1.9, lx, ly - ls * 2.6, lx + ls * 0.8, ly - ls * 1.9, lx + ls, ly]);
    c.fillStyle = lit ? '#ffe08a' : '#4a5070';
    c.fillRect(lx - ls * 0.5, ly - ls * 1.7, ls, ls * 1.3);
    c.restore();
  }

  /* Route 2 — Le Sapin-carillon (bell) */
  function bell(c, x, y, ang, s, col, cracked) {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.beginPath();
    c.moveTo(-s * 0.62, s * 1.7);
    c.quadraticCurveTo(-s * 0.5, s * 0.4, 0, s * 0.4);
    c.quadraticCurveTo(s * 0.5, s * 0.4, s * 0.62, s * 1.7);
    c.closePath(); c.fillStyle = col; c.fill();
    ell(c, K('#2b2636'), 0, s * 1.8, s * 0.24, s * 0.24);
    if (cracked) line(c, K('#2b2636'), s * 0.14, [0, s * 0.6, s * 0.18, s * 1.0, -s * 0.05, s * 1.3]);
    c.restore();
  }
  var BEL = [[-38, -16, 7], [38, -16, 7], [-29, -50, 6.4], [29, -50, 6.4], [-19, -82, 5.6], [19, -82, 5.6]];
  var BEL_ORDER = [3, 0, 5, 2, 1, 4];
  function carillon(c, u, t, st) {
    begin(c, u, st);
    var ring = st.mode === 'ring', a = ring ? cl(num(st.a, 0.5)) : 0, hp = cl(num(st.hp, 1)), i;
    var sw = Math.sin(t * 1.7);
    if (ring) {
      /* ondes de la sonnerie */
      c.strokeStyle = '#c9d6ff';
      for (i = 0; i < 3; i++) {
        var ph = fr(t * 1.4 + i / 3);
        c.globalAlpha = (1 - ph) * 0.75; c.lineWidth = 4 - ph * 2;
        c.beginPath(); c.arc(0, -70, 34 + ph * 46, 0, TAU); c.stroke();
      }
      c.globalAlpha = 1;
      c.translate(Math.sin(t * 46) * 1.8, 0);
    }
    if (u < 22) {
      poly(c, K('#7a849d'), [-40, -8, 0, -124, 40, -8]);
      c.fillStyle = K('#3d3a44'); c.fillRect(-7, -10, 14, 10);
      var ba = ring ? Math.sin(t * 24) * 0.8 : sw * 0.2;
      bell(c, -26, -40, ba, 11, K('#d6bf6c'), false);
      bell(c, 24, -66, -ba, 11, K('#d6bf6c'), false);
      end(c); return;
    }
    c.fillStyle = K('#3d3a44'); c.fillRect(-6, -16, 12, 16);
    c.rotate(ring ? 0 : sw * 0.02);
    var top = hp < 0.4 ? [10, -108] : [0, -124];
    poly(c, K('#666f88'), [-42, -16, -22, -42, 0, -66, 22, -42, 42, -16, 14, -22, 0, -14, -14, -22]);
    poly(c, K('#78829b'), [-33, -50, -16, -72, 0, -96, 16, -72, 33, -50, 11, -55, 0, -48, -11, -55]);
    poly(c, K('#8a94ab'), [-23, -82, top[0], top[1], 23, -82, 8, -86, 0, -80, -8, -86]);
    /* givre terne sur les arêtes */
    segs(c, K('#b9c2d6'), 2.2, [-20, -43, -3, -62, -15, -73, -2, -92, -10, -98, top[0] - 2, top[1] + 6]);
    if (hp < 0.66) poly(c, K('#3d3a44'), [22, -42, 34, -30, 26, -27, 18, -34]);
    /* visage */
    ell(c, '#e3e8ff', -8, -70, 3, ring ? 3.6 : 2);
    ell(c, '#e3e8ff', 8, -70, 3, ring ? 3.6 : 2);
    if (ring) ell(c, '#1b1830', 0, -58, 5 + a * 2, 3 + a * 6);
    else line(c, '#1b1830', 2, [-5, -58, 0, -56, 5, -58]);
    /* clochettes fêlées : elles tombent avec l'usure */
    var keep = hp > 0.66 ? 6 : hp > 0.33 ? 4 : 2;
    for (i = 0; i < 6; i++) {
      var b = BEL[i], on = BEL_ORDER.indexOf(i) >= 6 - keep;
      var ang = ring ? Math.sin(t * 24 + i * 1.7) * (0.6 + 0.5 * a) : Math.sin(t * 1.7 + i) * 0.22;
      if (on) bell(c, b[0], b[1], ang, b[2], K(i % 2 ? '#c9b266' : '#b39c58'), true);
      else line(c, K('#4b4656'), 1.4, [b[0], b[1], b[0] + Math.sin(ang) * 2, b[1] + b[2]]);
    }
    end(c);
  }

  /* Route 2 — Corniche soufflée (gust) */
  function chevrons(c, col, w, h, side, x0, t) {
    var s = Math.max(6, Math.min(w, h) * 0.035), i, a = [];
    for (i = 0; i < 3; i++) {
      var x = x0 + side * (i * s * 1.5 + fr(t * 1.5) * s);
      a.push(x - side * s, -s, x, 0, x, 0, x - side * s, s);
    }
    segs(c, col, Math.max(2, s * 0.35), a);
  }
  function corniche(c, w, h, t, st) {
    var side = st.side < 0 ? -1 : 1, src = -side, i, m = Math.min(w, h);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    if (st.mode === 'warn') {
      var a = cl(num(st.a, 0.5)), ex = src * (w / 2 - m * 0.07), g = Math.max(3, m * 0.022);
      c.globalAlpha = 0.35 + 0.65 * a;
      /* ficelle de grelots qui s'agite sur le bord d'où vient le vent */
      var pts = [], bells = [];
      for (i = 0; i <= 6; i++) {
        var y = -h * 0.26 + i * h * 0.52 / 6;
        var x = ex + Math.sin(t * (10 + 14 * a) + i * 1.3) * g * (0.5 + a * 1.4) - src * Math.sin(i / 6 * Math.PI) * g * 2;
        pts.push(x, y); bells.push(x, y);
      }
      line(c, '#c9d6ff', Math.max(1, g * 0.22), pts);
      for (i = 0; i < bells.length; i += 2) {
        ell(c, '#d8c478', bells[i] + side * g * 0.2, bells[i + 1] + g * 0.9, g, g);
      }
      c.beginPath();
      for (i = 0; i < bells.length; i += 2) {
        c.moveTo(bells[i] + side * g * 0.2 - g * 0.6, bells[i + 1] + g * 1.1);
        c.lineTo(bells[i] + side * g * 0.2 + g * 0.6, bells[i + 1] + g * 1.1);
      }
      c.strokeStyle = '#3a3350'; c.lineWidth = Math.max(1, g * 0.28); c.stroke();
      c.globalAlpha = (0.3 + 0.6 * a) * (0.6 + 0.4 * Math.sin(t * 9));
      chevrons(c, '#c9d6ff', w, h, side, ex + side * m * 0.07, t);
    } else {
      /* le souffle : neige emportée */
      var s1 = [], s2 = [];
      for (i = 0; i < 16; i++) {
        var yy = (rnd(i) - 0.5) * h * 0.92, len = w * (0.08 + rnd(i + 30) * 0.14);
        var xx = (fr(rnd(i + 60) + t * (0.7 + rnd(i + 90) * 0.6)) - 0.5) * (w + len * 2) * side;
        (i % 2 ? s1 : s2).push(xx, yy, xx - side * len, yy + Math.sin(t * 3 + i) * 3);
      }
      c.globalAlpha = 0.42; segs(c, '#ffffff', Math.max(1.5, m * 0.006), s1);
      c.globalAlpha = 0.28; segs(c, '#c9d6ff', Math.max(2.5, m * 0.011), s2);
      c.globalAlpha = 0.75; c.fillStyle = '#ffffff'; c.beginPath();
      for (i = 0; i < 18; i++) {
        var fx = (fr(rnd(i + 120) + t * (0.9 + rnd(i + 150) * 0.8)) - 0.5) * w * 1.1 * side;
        var fy = (rnd(i + 180) - 0.5) * h + Math.sin(t * 4 + i) * h * 0.012, r = m * (0.004 + rnd(i + 200) * 0.006);
        c.moveTo(fx + r, fy); c.arc(fx, fy, Math.max(1.2, r), 0, TAU);
      }
      c.fill();
      /* deux grelots arrachés */
      for (i = 0; i < 2; i++) {
        var gx = (fr(0.3 + i * 0.5 + t * 0.8) - 0.5) * w * 1.1 * side, gy = (i ? 0.22 : -0.3) * h + Math.sin(t * 5 + i * 2) * h * 0.02;
        c.globalAlpha = 0.8; ell(c, '#d8c478', gx, gy, m * 0.014, m * 0.014);
      }
    }
    c.restore();
  }

  /* Route 3 — Le Veilleur éteint (leap) */
  var VEIL = [0, -130, 9, -106, 5, -104, 19, -80, 10, -78, 28, -52, 16, -50, 36, -20, 9, -18, 13, 0,
              -13, 0, -9, -18, -36, -20, -16, -50, -28, -52, -10, -78, -19, -80, -5, -104, -9, -106];
  var VEIL_HURT = [5, -116, 9, -106, 5, -104, 19, -80, 10, -78, 14, -62, 12, -50, 36, -20, 9, -18, 13, 0,
                   -13, 0, -9, -18, -36, -20, -16, -50, -28, -52, -10, -78, -19, -80, -5, -104, -9, -106, -3, -122];
  function veilleur(c, u, t, st) {
    begin(c, u, st);
    var leap = st.mode === 'leap', hp = cl(num(st.hp, 1)), dir = num(st.dir, 0), i;
    var shape = hp < 0.5 ? VEIL_HURT : VEIL;
    if (leap) {
      /* traînée : silhouettes fantômes en arrière (plus haut à l'écran) */
      for (i = 3; i >= 1; i--) {
        c.save(); c.globalAlpha = 0.3 - i * 0.07;
        c.translate(-dir * i * 6, -i * 15); c.scale(1 - i * 0.07, 1 - i * 0.07);
        poly(c, '#5a3fc0', shape); c.restore();
      }
      c.globalAlpha = 1;
      /* penché en avant : la cime bascule vers la troupe */
      c.transform(1.08, 0, (dir || 0.6) * -0.2, 0.9, 0, 0);
    } else {
      c.translate(Math.sin(t * 31) * 0.5, 0);
    }
    poly(c, K('#0b0d1c'), shape);
    if (u >= 22) {
      segs(c, K('#34306a'), 2.2, [-14, -80, 0, -100, 0, -100, 14, -80, -22, -52, 0, -76, 0, -76, 22, -52, -28, -22, 0, -48, 0, -48, 28, -22]);
      if (hp < 0.75) line(c, K('#8f6bff'), 2, [-6, -60, 2, -48, -4, -36, 4, -24]);
      if (hp < 0.4) line(c, K('#8f6bff'), 2, [10, -44, 16, -32, 9, -24]);
      if (hp < 0.25) line(c, K('#8f6bff'), 2, [-16, -30, -22, -22]);
    }
    /* deux points pâles pour regard */
    if (leap) {
      c.globalAlpha = 0.4; ell(c, '#8f6bff', -7, -88, 8, 8); ell(c, '#8f6bff', 7, -88, 8, 8);
      c.globalAlpha = 1;
      ell(c, '#ffffff', -7, -88, 4, 4); ell(c, '#ffffff', 7, -88, 4, 4);
      if (u >= 22) segs(c, '#c9d6ff', 1.6, [-7, -92, -7 + dir * 3, -106, 7, -92, 7 + dir * 3, -106]);
    } else {
      var bl = u < 22 ? 3.4 : 1.7 + 0.4 * Math.sin(t * 2);
      ell(c, '#e8ecff', -7, -88, u < 22 ? 4 : 3.4, bl); ell(c, '#e8ecff', 7, -88, u < 22 ? 4 : 3.4, bl);
    }
    end(c);
  }

  /* Route 3 — Crevasse (bar) */
  function crevasse(c, w, h, t, st) {
    var i, n = Math.max(4, Math.min(14, Math.round(w / (h * 2.2)))), step = w / n;
    var up = [], lo = [], iu = [], il = [];
    for (i = 0; i <= n; i++) {
      var x = -w / 2 + i * step, e = (i === 0 || i === n) ? 0.15 : 1;
      var yu = -h * (0.55 + rnd(i) * 0.5) * e, yl = h * (0.12 + rnd(i + 9) * 0.22) * e;
      up.push(x, yu); lo.unshift(x, yl);
      iu.push(x * 0.97, yu * 0.55 + yl * 0.2); il.unshift(x * 0.97, yl * 0.5 + yu * 0.05);
    }
    lo = swapPairs(lo); il = swapPairs(il);
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    if (st.hit) c.globalAlpha = 0.55;
    var ga = c.globalAlpha, pulse = 0.6 + 0.4 * Math.sin(t * 3);
    /* lueur violette qui monte */
    c.globalAlpha = ga * 0.16 * pulse;
    for (i = 1; i < n; i += 2) {
      var gx = -w / 2 + i * step;
      poly(c, '#8f6bff', [gx - step * 0.5, 0, gx - step * 0.15, -h * 1.6, gx + step * 0.15, -h * 1.6, gx + step * 0.5, 0]);
    }
    c.globalAlpha = ga;
    poly(c, '#120a2c', up.concat(lo));
    c.globalAlpha = ga * (0.55 + 0.45 * pulse);
    poly(c, '#6c45e6', iu.concat(il));
    c.globalAlpha = ga;
    line(c, '#c7b6ff', Math.max(1, h * 0.09), il);
    /* lèvres de neige et éclats de glace */
    line(c, '#f2f5ff', Math.max(1.5, h * 0.18), up);
    for (i = 1; i < n; i++) {
      var sx = -w / 2 + i * step, sy = up[i * 2 + 1], sh = h * (0.5 + rnd(i + 30) * 0.6);
      poly(c, i % 2 ? '#dfe6ff' : '#b9c4ee', [sx - step * 0.16, sy, sx + (rnd(i + 50) - 0.5) * step * 0.2, sy - sh, sx + step * 0.16, sy]);
    }
    c.restore();
  }
  function swapPairs(a) { /* a a été rempli à l'envers par paires (y,x) : remet (x,y) */
    var o = [];
    for (var i = 0; i < a.length; i += 2) o.push(a[i], a[i + 1]);
    return o;
  }

  /* ================= ZOMBIES ================= */

  /* Route 1 — Le Désincarcéré (armored) */
  var HOLES = [[-28, -44], [-8, -36], [-34, -62], [2, -52], [-20, -30], [-6, -84]];
  function desincarcere(c, u, t, st) {
    begin(c, u, st);
    var bare = st.mode === 'bare', a = bare ? 0 : cl(num(st.a, 1)), hp = cl(num(st.hp, 1));
    var sw = Math.sin(t * 2.6), i;
    var skin = '#93a08c', skinD = '#6b7766', rag = '#4b4338', door = '#c7a245', doorD = '#8a6c2a', stain = '#5b2a1c';
    if (u < 22) {
      c.fillStyle = K(rag); c.fillRect(-22, -36, 18, 36); c.fillRect(6, -36, 18, 36);
      poly(c, K(skin), [-36, -34, -42, -80, -22, -102, 22, -102, 42, -80, 36, -34]);
      ell(c, K(skin), 2, -112, 14, 13);
      if (!bare) poly(c, K(door), [-48, -20, -48, -92, -30, -104, 14, -100, 16, -20]);
      else ell(c, K(stain), -8, -66, 16, 18);
      end(c); return;
    }
    /* jambes */
    c.fillStyle = K(rag);
    c.fillRect(-24, -38 - Math.max(0, sw) * 4, 18, 38); c.fillRect(6, -38 - Math.max(0, -sw) * 4, 18, 38);
    c.rotate(sw * 0.02);
    /* bras libre */
    line(c, K(skinD), 15, [38, -86, 46, -62, 42, -40]);
    ell(c, K(skin), 42, -36, 9, 9);
    /* torse et tête */
    poly(c, K(skin), [-34, -34, -41, -78, -24, -101, 22, -101, 41, -78, 35, -34]);
    poly(c, K(rag), [-34, -34, -36, -50, -10, -44, 14, -52, 36, -46, 35, -34]);
    ell(c, K(skin), 3, -110, 14, 13, 0.15);
    poly(c, K('#2a1712'), [-5, -106, 12, -105, 9, -98, -3, -99]);
    ell(c, '#f0e6b8', -3, -113, 2.4, 2.4); ell(c, '#f0e6b8', 9, -112, 2.4, 2.4);
    /* usure : taches brunes */
    if (hp < 0.66) { ell(c, K(stain), 22, -74, 9, 7, 0.4); ell(c, K(stain), 12, -122, 6, 4); }
    if (hp < 0.33) { ell(c, K(stain), 26, -52, 8, 10); line(c, K(stain), 3, [22, -68, 24, -52, 20, -40]); }
    if (bare) {
      /* à nu : poitrine ouverte, moignon hérissé de tôle */
      ell(c, K(stain), -10, -70, 17, 20);
      segs(c, K('#d9cdb0'), 2.4, [-20, -78, -2, -78, -22, -70, 0, -70, -20, -62, -2, -62]);
      line(c, K(skinD), 15, [-38, -86, -46, -66]);
      poly(c, K(door), [-54, -66, -40, -70, -36, -52, -48, -38, -46, -54]);
      line(c, K(stain), 3, [-52, -64, -40, -66]);
    } else {
      /* la portière : elle se crible, se vrille, puis pend */
      var dmg = 1 - a;
      c.save();
      c.translate(12, -62); c.rotate(dmg > 0.45 ? (dmg - 0.45) * 0.55 : 0); c.translate(-12, 62);
      poly(c, K(door), dmg > 0.7
        ? [-48, -30, -48, -92, -30, -104, 14, -100, 16, -20, -24, -20, -30, -34, -40, -24]
        : [-48, -20, -48, -92, -30, -104, 14, -100, 16, -20]);
      poly(c, K(doorD), [-48, -20, -48, -30, 16, -30, 16, -20]);
      poly(c, K('#1c2028'), [-42, -70, -42, -89, -30, -98, 8, -95, 8, -70]);
      if (dmg < 0.3) line(c, K('#aebccc'), 1.6, [-38, -74, -26, -92, -20, -76, -6, -90]);
      else segs(c, K('#aebccc'), 1.6, [-42, -78, -36, -74, -30, -98, -27, -90, 8, -84, 2, -80]);
      c.fillStyle = K('#3a3020'); c.fillRect(-40, -62, 12, 4);
      var nh = Math.min(6, Math.floor(dmg * 7));
      for (i = 0; i < nh; i++) ell(c, K('#241b10'), HOLES[i][0], HOLES[i][1], 3.6, 3.2);
      if (dmg > 0.25) line(c, K('#6e561f'), 2, [-44, -52, -30, -46, -36, -38, -22, -34]);
      /* le bras soudé à la tôle */
      ell(c, K(skinD), 14, -62, 9, 14);
      segs(c, K(skin), 4.5, [8, -72, -1, -74, 8, -66, -3, -67, 8, -60, -1, -60]);
      c.restore();
    }
    end(c);
  }

  /* Route 1 — Car en travers (bar, late) */
  function carEnTravers(c, w, h, t, st) {
    var a = cl(num(st.a, 1)), H = 1.5 * h, i, base = st.hit ? 0.55 : 1;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    var vis = cl(a * 1.25);
    if (vis <= 0.02) { c.restore(); return; }
    /* il bascule : d'abord dressé dans la brume, puis couché en travers */
    c.globalAlpha = base * vis;
    var tip = (1 - a);
    c.transform(1, 0, -tip * 0.5, 1 + tip * 0.9, 0, 0);
    var x0 = -w / 2, r = Math.min(H * 0.3, w * 0.05);
    c.beginPath();
    c.moveTo(x0, 0); c.lineTo(x0, -H + r); c.quadraticCurveTo(x0, -H, x0 + r, -H);
    c.lineTo(-x0 - r * 2, -H); c.quadraticCurveTo(-x0, -H, -x0, -H + r * 2); c.lineTo(-x0, 0); c.closePath();
    c.fillStyle = '#a79c84'; c.fill();
    c.fillStyle = '#7b4630'; c.fillRect(x0, -H * 0.3, w, H * 0.14);
    c.fillStyle = '#6f6757'; c.fillRect(x0, -H * 0.1, w, H * 0.1);
    /* roues en l'air : le car est sur le flanc */
    ell(c, '#1d1c1f', x0 + w * 0.2, -H, Math.min(H * 0.55, w * 0.07), H * 0.3);
    ell(c, '#1d1c1f', x0 + w * 0.78, -H, Math.min(H * 0.55, w * 0.07), H * 0.3);
    var n = Math.max(3, Math.min(11, Math.floor(w / (h * 2.4)))), step = (w * 0.94) / n, reach = cl((a - 0.45) / 0.55);
    for (i = 0; i < n; i++) {
      var wx = x0 + w * 0.03 + i * step;
      c.fillStyle = i % 4 === 1 ? '#3a2018' : '#14161b';
      c.fillRect(wx + step * 0.1, -H * 0.86, step * 0.8, H * 0.46);
    }
    /* les bras passent par les vitres */
    if (reach > 0) {
      for (i = 0; i < n; i += 2) {
        var ax = x0 + w * 0.03 + (i + 0.5) * step, wv = Math.sin(t * 3 + i * 1.9);
        var len = H * (0.7 + rnd(i) * 0.5) * reach, ex = ax + wv * step * 0.3, ey = -H * 0.62 - len;
        var lw = Math.max(1.5, H * 0.16);
        line(c, '#8b9784', lw, [ax, -H * 0.62, ax + wv * step * 0.12, -H * 0.62 - len * 0.55, ex, ey]);
        segs(c, '#a3ae9a', lw * 0.5, [ex, ey, ex - lw, ey - lw * 1.3, ex, ey, ex, ey - lw * 1.6, ex, ey, ex + lw, ey - lw * 1.3]);
      }
    }
    c.restore();
    /* brume d'où il sort */
    if (a < 1) {
      c.save(); c.globalAlpha = base * 0.3 * (1 - a) * Math.min(1, a * 6 + 0.25);
      for (i = 0; i < 4; i++) ell(c, '#b9b3a6', (i - 1.5) * w * 0.27 + Math.sin(t + i) * w * 0.03, -H * 0.45, w * 0.2, H * 0.75);
      c.restore();
    }
  }

  /* Route 2 — Le Pendu du câble (bell) */
  function pendu(c, u, t, st) {
    begin(c, u, st);
    var ring = st.mode === 'ring', a = ring ? cl(num(st.a, 0.5)) : 0, hp = cl(num(st.hp, 1)), i;
    var skin = '#a3aba0', skinD = '#77827a', rag = '#55606e', blood = '#7a1f1c';
    var swing = ring ? Math.sin(t * 40) * 0.006 : Math.sin(t * 1.5) * 0.028;
    c.translate(0, -700); c.rotate(swing); c.translate(0, 700);
    /* le filin monte hors du cadre */
    line(c, '#15171c', u < 22 ? 5 : 2.6, [0, -90, 0, -700]);
    if (u < 22) {
      line(c, K(skin), 9, [-7, -50, -8, -4]); line(c, K(skin), 9, [7, -50, 8, -4]);
      poly(c, K(rag), [-14, -92, 14, -92, 11, -46, -11, -46]);
      if (ring) { segs(c, K(skin), 9, [-13, -88, -36, -106, 13, -88, 36, -106]); ell(c, K(skin), 0, -106, 12, 13); ell(c, '#4a0d0d', 0, -103, 7, 8); }
      else { segs(c, K(skin), 9, [-15, -88, -19, -40, 15, -88, 19, -40]); ell(c, K(skin), 4, -104, 11, 12); }
      end(c); return;
    }
    if (ring) {
      /* le hurlement */
      c.strokeStyle = '#e9d6cf';
      for (i = 0; i < 3; i++) {
        var ph = fr(t * 1.6 + i / 3), rr = 16 + ph * 44;
        c.globalAlpha = (1 - ph) * 0.8; c.lineWidth = 3.6 - ph * 1.8;
        c.beginPath(); c.arc(0, -100, rr, -0.75, 0.75); c.stroke();
        c.beginPath(); c.arc(0, -100, rr, Math.PI - 0.75, Math.PI + 0.75); c.stroke();
      }
      c.globalAlpha = 1;
    }
    /* jambes qui traînent */
    var k = Math.sin(t * 1.5 + 1) * 3;
    line(c, K(skinD), 6.5, [-5, -48, -8 + k, -24, -6 + k * 1.6, -4]);
    if (hp >= 0.33) line(c, K(skinD), 6.5, [5, -48, 9 + k, -26, 7 + k * 1.6, -2]);
    else { line(c, K(skinD), 6.5, [5, -48, 9 + k, -30]); ell(c, K(blood), 9 + k, -28, 4.5, 3.5); }
    /* torse maigre, harnais */
    poly(c, K(rag), [-12, -90, 12, -90, 9, -46, -9, -46]);
    poly(c, K(skin), [-6, -90, 6, -90, 3, -72, -3, -72]);
    segs(c, K('#1d1f25'), 3.4, [-12, -84, 11, -62, 12, -84, -11, -62]);
    if (hp < 0.66) { ell(c, K(blood), -4, -56, 6, 7); line(c, K(blood), 2.4, [-4, -52, -5, -40]); }
    if (hp < 0.33) ell(c, K(blood), 6, -76, 5, 6);
    /* bras trop longs */
    if (ring) {
      var q = Math.sin(t * 30) * 2;
      line(c, K(skin), 5.5, [-12, -87, -30, -76 + q, -40, -106 - a * 6]);
      line(c, K(skin), 5.5, [12, -87, 30, -76 - q, 40, -106 - a * 6]);
      segs(c, K(skin), 2.4, [-40, -108, -46, -116, -40, -108, -40, -118, -40, -108, -35, -116, 40, -108, 46, -116, 40, -108, 40, -118, 40, -108, 35, -116]);
    } else {
      line(c, K(skin), 5.5, [-12, -87, -17, -58, -15 - k, -28]);
      line(c, K(skin), 5.5, [12, -87, 17, -58, 16 - k, -28]);
      segs(c, K(skin), 2.4, [-15 - k, -28, -18 - k, -18, -15 - k, -28, -14 - k, -17, 16 - k, -28, 14 - k, -18, 16 - k, -28, 19 - k, -17]);
    }
    /* tête */
    if (ring) {
      ell(c, K(skin), 0, -104, 10, 12);
      ell(c, '#3b0a0a', 0, -100, 5.5 + a, 4 + a * 5.5);
      ell(c, '#ffffff', -4.5, -110, 2.2, 2.2); ell(c, '#ffffff', 4.5, -110, 2.2, 2.2);
    } else {
      ell(c, K(skin), 5, -101, 9.5, 11.5, 0.5);
      line(c, '#2a1010', 2.2, [4, -95, 10, -96]);
      ell(c, '#e9e2c8', 3, -104, 1.8, 1.8); ell(c, '#e9e2c8', 10, -102, 1.8, 1.8);
    }
    end(c);
  }

  /* Route 2 — Rafale du col (gust) */
  function rafale(c, w, h, t, st) {
    var side = st.side < 0 ? -1 : 1, src = -side, i, m = Math.min(w, h);
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    if (st.mode === 'warn') {
      var a = cl(num(st.a, 0.5)), ex = src * w / 2;
      c.globalAlpha = 0.35 + 0.6 * a;
      /* les câbles se mettent à siffler du côté d'où vient le vent */
      for (i = 0; i < 3; i++) {
        var y0 = -h * 0.36 + i * h * 0.3, amp = m * 0.012 * (0.3 + a * 1.6), pts = [];
        for (var j = 0; j <= 6; j++) {
          var f = j / 6;
          pts.push(ex + side * f * w * 0.3, y0 + Math.sin(f * Math.PI) * h * 0.035 + Math.sin(t * (30 + i * 7) + j * 2.1) * amp * Math.sin(f * Math.PI));
        }
        line(c, '#0d0e11', Math.max(3, m * 0.012), pts);
        line(c, '#b4c0dc', Math.max(1.2, m * 0.005), pts);
      }
      c.globalAlpha = (0.3 + 0.6 * a) * (0.6 + 0.4 * Math.sin(t * 9));
      chevrons(c, '#ff6a5c', w, h, side, ex + side * m * 0.1, t);
    } else {
      /* le souffle : cendres et papiers */
      var s1 = [];
      for (i = 0; i < 14; i++) {
        var yy = (rnd(i + 3) - 0.5) * h * 0.92, len = w * (0.08 + rnd(i + 33) * 0.14);
        var xx = (fr(rnd(i + 63) + t * (0.7 + rnd(i + 93) * 0.6)) - 0.5) * (w + len * 2) * side;
        s1.push(xx, yy, xx - side * len, yy);
      }
      c.globalAlpha = 0.38; segs(c, '#c8c2b6', Math.max(1.5, m * 0.007), s1);
      c.globalAlpha = 0.7; c.fillStyle = '#a39c92'; c.beginPath();
      for (i = 0; i < 16; i++) {
        var fx = (fr(rnd(i + 123) + t * (0.9 + rnd(i + 153) * 0.8)) - 0.5) * w * 1.1 * side;
        var fy = (rnd(i + 183) - 0.5) * h + Math.sin(t * 4 + i) * h * 0.012, r = Math.max(1.2, m * (0.004 + rnd(i + 203) * 0.006));
        c.moveTo(fx + r, fy); c.arc(fx, fy, r, 0, TAU);
      }
      c.fill();
      c.globalAlpha = 0.85;
      for (i = 0; i < 5; i++) {
        var px = (fr(rnd(i + 300) + t * (0.6 + rnd(i + 310) * 0.5)) - 0.5) * w * 1.15 * side;
        var py = (rnd(i + 320) - 0.5) * h * 0.8 + Math.sin(t * 3 + i * 2) * h * 0.03, s = m * 0.022, q = t * (3 + i) + i;
        var cx = Math.cos(q) * s, sx = Math.sin(q) * s;
        poly(c, i % 2 ? '#e4dfd2' : '#cfc9ba', [px - cx, py - sx * 0.6, px + sx * 0.7, py - cx * 0.6, px + cx, py + sx * 0.6, px - sx * 0.7, py + cx * 0.6]);
      }
    }
    c.restore();
  }

  /* Route 3 — Le Recousu (leap) */
  var REC = [-36, -34, -44, -82, -27, -106, 24, -108, 44, -84, 38, -34];
  function recousu(c, u, t, st) {
    begin(c, u, st);
    var leap = st.mode === 'leap', hp = cl(num(st.hp, 1)), dir = num(st.dir, 0), i;
    var A = '#a59f8f', B = '#7c8f78', C = '#a8544c', dark = '#3a2a2a', blood = '#a81616', thread = '#120e0d';
    if (leap) {
      for (i = 3; i >= 1; i--) {
        c.save(); c.globalAlpha = 0.3 - i * 0.07;
        c.translate(-dir * i * 6, -i * 14); c.scale(1 - i * 0.06, 1 - i * 0.06);
        poly(c, '#b01818', REC); c.restore();
      }
      c.globalAlpha = 1;
      c.transform(1.06, 0, (dir || 0.6) * -0.16, 0.92, 0, 0);
    } else {
      c.translate(Math.sin(t * 33) * 0.5, 0);
    }
    if (u < 22) {
      c.fillStyle = K(dark); c.fillRect(-26, -36, 20, 36); c.fillRect(6, -36, 20, 36);
      poly(c, K(A), REC);
      poly(c, K(C), [2, -108, 24, -108, 44, -84, 38, -34, 6, -34]);
      ell(c, K(A), 4, -116, 14, 13); ell(c, K(B), -32, -106, 10, 10);
      line(c, thread, 7, [2, -108, 6, -34]);
      end(c); return;
    }
    /* jambes dépareillées */
    c.fillStyle = K(B); c.fillRect(-28, -38, 20, 38);
    c.fillStyle = K(A); c.fillRect(8, -38, 20, 38);
    c.fillStyle = K(dark); c.fillRect(-30, -8, 24, 8); c.fillRect(6, -8, 24, 8);
    /* bras : deux gros, un troisième greffé au flanc */
    var lift = leap ? 1 : 0, tw = Math.sin(t * 7) * 3;
    line(c, K(B), 15, [-42, -84, -52 - lift * 2, -62 - lift * 30, -46, -40 - lift * 62]);
    line(c, K(A), 15, [42, -86, 52 + lift * 2, -64 - lift * 30, 47, -42 - lift * 62]);
    if (hp >= 0.33) line(c, K(C), 7, [38, -58, 52, -56 + tw, 58, -68 + tw]);
    else ell(c, K(blood), 40, -58, 6, 6);
    /* torse : trois corps cousus */
    poly(c, K(A), REC);
    poly(c, K(B), [-27, -106, -2, -107, 2, -64, -42, -70, -44, -82]);
    poly(c, K(C), [2, -64, 42, -62, 38, -34, -36, -34, -40, -58]);
    /* coutures qui lâchent avec l'usure */
    var gap = hp < 0.66 ? (hp < 0.33 ? 6 : 3.5) : 0;
    if (gap) { line(c, K(blood), gap, [-2, -107, 2, -64]); line(c, K(blood), gap, [-42, -68, 2, -64, 42, -62]); }
    line(c, thread, 1.6, [-2, -107, 2, -64]); line(c, thread, 1.6, [-42, -68, 2, -64, 42, -62]);
    segs(c, thread, 1.8, [-6, -98, 4, -96, -6, -88, 4, -86, -5, -78, 5, -76, -4, -68, 6, -70,
      -32, -72, -30, -62, -20, -71, -18, -61, -8, -70, -7, -60, 12, -68, 13, -58, 24, -67, 25, -57, 35, -66, 36, -57]);
    if (hp < 0.5) { ell(c, K(blood), 20, -88, 8, 6); line(c, K(blood), 2.6, [20, -84, 22, -70]); }
    /* têtes : la grande, et la petite qui pend à l'épaule */
    if (hp >= 0.33) {
      ell(c, K(B), -33, -108 + Math.sin(t * 2) * 1.5, 9, 9.5, -0.4);
      segs(c, thread, 1.8, [-37, -110, -34, -108, -30, -109, -27, -107]);
    } else ell(c, K(blood), -32, -104, 7, 5);
    ell(c, K(A), 5, -116, 13, 12.5);
    line(c, thread, 1.6, [-6, -120, 16, -114]);
    segs(c, thread, 1.6, [0, -122, -1, -115, 8, -120, 7, -113]);
    ell(c, '#fff2c4', 0, -114, 2.6, leap ? 3 : 2); ell(c, '#fff2c4', 11, -111, 2.6, leap ? 3 : 2);
    if (leap) ell(c, '#3b0808', 6, -107, 5.5, 4.5);
    else line(c, '#3b0808', 2.2, [1, -107, 11, -106]);
    end(c);
  }

  /* Route 3 — Fosse ouverte (bar) */
  function fosse(c, w, h, t, st) {
    var i, n = Math.max(3, Math.min(10, Math.round(w / (h * 2.6)))), step = w / n, H = 1.5 * h;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    if (st.hit) c.globalAlpha = 0.55;
    /* terre retournée, puis le trou plein jusqu'au bord */
    var rim = [], pit = [], k;
    for (i = 0; i <= n * 2; i++) {
      var x = -w / 2 + i * step / 2, e = Math.sin(i / (n * 2) * Math.PI), ee = Math.pow(e, 0.35);
      rim.push(x, -h * (0.75 + rnd(i) * 0.3) * ee); pit.push(x * 0.985, -h * 0.5 * ee);
    }
    for (i = n * 2; i >= 0; i--) {
      k = -w / 2 + i * step / 2; var e2 = Math.pow(Math.sin(i / (n * 2) * Math.PI), 0.35);
      rim.push(k, h * (0.3 + rnd(i + 40) * 0.12) * e2); pit.push(k * 0.985, h * 0.16 * e2);
    }
    poly(c, '#4a362b', rim);
    poly(c, '#1c0707', pit);
    for (i = 0; i < n; i++) {
      var lx = -w / 2 + (i + 0.5) * step, tone = i % 3;
      ell(c, tone === 0 ? '#8a2420' : tone === 1 ? '#8f9686' : '#6b3a36', lx + (rnd(i + 5) - 0.5) * step * 0.3, -h * 0.2, step * 0.36, h * 0.3, (rnd(i + 8) - 0.5) * 0.5);
    }
    line(c, '#b01a1a', Math.max(1, h * 0.1), [-w * 0.46, h * 0.12, -w * 0.2, h * 0.2, w * 0.15, h * 0.17, w * 0.46, h * 0.1]);
    /* les mains qui sortent */
    for (i = 0; i < n; i++) {
      var ax = -w / 2 + (i + 0.5) * step + (rnd(i + 60) - 0.5) * step * 0.4, wv = Math.sin(t * 2.6 + i * 2.3);
      var len = H * (0.62 + rnd(i + 70) * 0.38), ex = ax + wv * step * 0.16, ey = -h * 0.2 - len;
      var lw = Math.max(1.5, h * 0.2);
      line(c, i % 2 ? '#9aa391' : '#b06a60', lw, [ax, -h * 0.2, ax - wv * step * 0.06, -h * 0.2 - len * 0.5, ex, ey]);
      segs(c, i % 2 ? '#b4bcab' : '#c98a80', lw * 0.5, [ex, ey, ex - lw * 1.1, ey - lw * 1.2, ex, ey, ex - lw * 0.3, ey - lw * 1.7, ex, ey, ex + lw * 0.5, ey - lw * 1.6, ex, ey, ex + lw * 1.2, ey - lw * 1]);
    }
    c.restore();
  }

  (window.WORLD_FX = window.WORLD_FX || {}).cime = {
    noel: [
      {mon: {name: 'Le Cairn-qui-marche', hint: 'Fais tomber ses galets, puis éteins-le', draw: cairn},
       obs: {name: 'Cairn écroulé', draw: cairnEcroule}},
      {mon: {name: 'Le Sapin-carillon', hint: 'Éteins-le vite : son carillon les presse', draw: carillon},
       obs: {name: 'Corniche soufflée', draw: corniche}},
      {mon: {name: 'Le Veilleur éteint', hint: 'Ne cesse pas le tir, sinon il bondit', draw: veilleur},
       obs: {name: 'Crevasse', draw: crevasse}}
    ],
    zombies: [
      {mon: {name: 'Le Désincarcéré', hint: 'Arrache sa portière, puis abats-le', draw: desincarcere},
       obs: {name: 'Car en travers', draw: carEnTravers}},
      {mon: {name: 'Le Pendu du câble', hint: 'Fais-le taire : son cri les affole', draw: pendu},
       obs: {name: 'Rafale du col', draw: rafale}},
      {mon: {name: 'Le Recousu', hint: 'Tire sans relâche, sinon il charge', draw: recousu},
       obs: {name: 'Fosse ouverte', draw: fosse}}
    ]
  };
})();
