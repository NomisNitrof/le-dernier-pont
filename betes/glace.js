/* Monde « glace » : monstres et obstacles des trois routes, dans les deux habillages.
   Les fonctions draw ne lisent que leurs arguments. */
(function () {
  var TAU = Math.PI * 2;
  var CACHE = {};

  // éclaircit une couleur #rrggbb vers le blanc (mis en cache)
  function lite(hex, k) {
    var key = hex + k, v = CACHE[key];
    if (v) return v;
    var n = parseInt(hex.slice(1), 16);
    var r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (255 - r) * k); g = Math.round(g + (255 - g) * k); b = Math.round(b + (255 - b) * k);
    v = 'rgb(' + r + ',' + g + ',' + b + ')';
    CACHE[key] = v;
    return v;
  }
  function same(h) { return h; }
  function pale(h) { return lite(h, 0.6); }
  function tint(flash) { return flash ? pale : same; }

  function rnd(i) { var s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function poly(c, p, f) {
    c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath(); c.fillStyle = f; c.fill();
  }
  function line(c, p, s, lw) {
    c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.strokeStyle = s; c.lineWidth = lw; c.stroke();
  }
  function ell(c, x, y, rx, ry, f) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fillStyle = f; c.fill();
  }
  // ajoute au tracé courant
  function addEll(c, x, y, rx, ry) { c.moveTo(x + rx, y); c.ellipse(x, y, rx, ry, 0, 0, TAU); }
  function addTri(c, x1, y1, x2, y2, x3, y3) { c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); }

  /* ---------- bloc de glace commun (comportement icezig) ----------
     a : ce qui reste du bloc (1 intact, 0 cède). hw demi-largeur, top (négatif) hauteur. */
  function iceBlock(c, a, flash, hw, top, t) {
    var k = 1 - a;
    c.globalAlpha = 0.42 + 0.2 * a;
    poly(c, [-hw, 0, -hw * 1.06, top * 0.55, -hw * 0.68, top, hw * 0.5, top * 1.04, hw * 1.06, top * 0.62, hw, 0],
      flash ? '#ffffff' : '#bfe6f5');
    c.globalAlpha = 0.5;
    poly(c, [-hw, 0, -hw * 1.06, top * 0.55, -hw * 0.68, top, -hw * 0.42, top * 0.52, -hw * 0.6, 0], '#eefaff');
    c.globalAlpha = 1;
    c.lineJoin = 'round';
    c.beginPath();
    c.moveTo(-hw, 0); c.lineTo(-hw * 1.06, top * 0.55); c.lineTo(-hw * 0.68, top); c.lineTo(hw * 0.5, top * 1.04);
    c.lineTo(hw * 1.06, top * 0.62); c.lineTo(hw, 0);
    c.strokeStyle = '#f6fdff'; c.lineWidth = 0.022; c.stroke();
    // fissures en étoile qui s'allongent quand le bloc cède
    var n = Math.round(k * 7);
    if (n > 0) {
      var cx = hw * 0.1, cy = top * 0.48, len = (0.3 + 0.55 * k);
      c.beginPath();
      for (var i = 0; i < n; i++) {
        var ang = i * 2.4 + 0.5, dx = Math.cos(ang) * hw * len, dy = Math.sin(ang) * top * 0.5 * len;
        var j = (rnd(i) - 0.5) * 0.12;
        c.moveTo(cx, cy);
        c.lineTo(cx + dx * 0.4 - dy * j, cy + dy * 0.4 + dx * j);
        c.lineTo(cx + dx * 0.7 + dy * j, cy + dy * 0.7 - dx * j);
        c.lineTo(cx + dx, cy + dy);
      }
      c.strokeStyle = '#ffffff'; c.lineWidth = 0.014 + 0.022 * k; c.stroke();
    }
    // éclats qui sautent juste avant la rupture
    if (a < 0.45) {
      var e = (0.45 - a) / 0.45, w2 = 0.05 + 0.05 * Math.abs(Math.sin(t * 9));
      c.beginPath();
      addTri(c, -hw * 1.15 - e * 0.1, top * 0.9, -hw * 1.05 - e * 0.1, top * 1.02 - w2, -hw * 0.95 - e * 0.1, top * 0.88);
      addTri(c, hw * 1.12 + e * 0.1, top * 0.8, hw * 1.25 + e * 0.1, top * 0.9 - w2, hw * 1.2 + e * 0.1, top * 0.7);
      addTri(c, hw * 0.1, top * 1.12 - e * 0.1, hw * 0.24, top * 1.2 - e * 0.1, hw * 0.28, top * 1.08 - e * 0.1);
      c.fillStyle = '#e4f6ff'; c.fill();
    }
  }

  /* ================= NOËL, route 1 : Sapin patineur ================= */
  function sapinPatineur(c, u, t, st) {
    var F = tint(st.flash), hp = st.hp, ice = st.mode === 'ice', dir = st.dir || 1;
    c.save(); c.scale(u, u);
    if (u < 22) {
      poly(c, [-0.34, -0.14, 0, -1.18, 0.34, -0.14], F('#2a8259'));
      line(c, [-0.36, -0.03, 0.36, -0.03], '#eaf3fa', 0.09);
      ell(c, 0, -1.15, 0.09, 0.09, hp > 0.4 ? '#ffd76a' : '#7b8a94');
      if (ice) {
        c.globalAlpha = 0.3 + 0.2 * st.a;
        poly(c, [-0.45, 0, -0.45, -1.22, 0.45, -1.22, 0.45, 0], '#e2f6ff');
        c.globalAlpha = 1;
        line(c, [-0.45, 0, -0.45, -1.22, 0.45, -1.22, 0.45, 0], '#f6fdff', 0.07);
      }
      c.restore(); return;
    }
    var stride = ice ? 0 : Math.sin(t * 9) * 0.07;
    if (!ice) c.rotate(dir * (0.15 + 0.03 * Math.sin(t * 9)));
    c.lineCap = 'round';
    // lames (détail signature)
    c.beginPath();
    c.moveTo(-0.36 + stride, -0.07); c.quadraticCurveTo(-0.38 + stride, -0.025, -0.3 + stride, -0.025); c.lineTo(-0.04 + stride, -0.025);
    c.moveTo(0.04 - stride, -0.025); c.lineTo(0.3 - stride, -0.025); c.quadraticCurveTo(0.38 - stride, -0.025, 0.36 - stride, -0.07);
    c.strokeStyle = F('#e8f1f8'); c.lineWidth = 0.04; c.stroke();
    // bottines et tronc
    poly(c, [-0.27 + stride, -0.05, -0.08 + stride, -0.05, -0.08, -0.2, -0.2, -0.2], F('#8a3b34'));
    poly(c, [0.08 - stride, -0.05, 0.27 - stride, -0.05, 0.2, -0.2, 0.08, -0.2], F('#8a3b34'));
    poly(c, [-0.09, -0.16, 0.09, -0.16, 0.07, -0.34, -0.07, -0.34], F('#6b4327'));
    // écharpe qui file à l'opposé du sens de course
    if (!ice) {
      var sw = Math.sin(t * 11) * 0.05;
      poly(c, [-dir * 0.05, -0.74, -dir * 0.42, -0.8 + sw, -dir * 0.5, -0.7 + sw, -dir * 0.3, -0.66, -dir * 0.05, -0.66], F('#c8433c'));
    }
    // trois étages
    var top = hp > 0.3;
    poly(c, [-0.42, -0.28, 0.42, -0.28, 0.12, -0.66, -0.12, -0.66], F('#1f6b4a'));
    poly(c, [-0.34, -0.56, 0.34, -0.56, 0.1, -0.9, -0.1, -0.9], F('#2a8259'));
    if (top) poly(c, [-0.25, -0.82, 0.25, -0.82, 0, -1.2], F('#35966a'));
    else poly(c, [-0.25, -0.82, 0.25, -0.82, 0.12, -0.94, 0.02, -0.88, -0.06, -0.98], F('#35966a'));
    // neige sur les pointes
    c.beginPath();
    addTri(c, -0.42, -0.28, -0.28, -0.3, -0.33, -0.4);
    addTri(c, 0.42, -0.28, 0.28, -0.3, 0.33, -0.4);
    addTri(c, -0.34, -0.56, -0.22, -0.58, -0.26, -0.67);
    addTri(c, 0.34, -0.56, 0.22, -0.58, 0.26, -0.67);
    if (top) addTri(c, -0.07, -1.06, 0.07, -1.06, 0, -1.2);
    c.fillStyle = '#f2f8ff'; c.fill();
    // entailles (usure)
    if (hp < 0.65) {
      c.beginPath();
      addTri(c, 0.4, -0.3, 0.16, -0.44, 0.3, -0.46);
      if (hp < 0.45) addTri(c, -0.3, -0.58, -0.08, -0.7, -0.24, -0.72);
      c.fillStyle = '#0f3a2a'; c.fill();
    }
    // guirlande : les ampoules s'éteignent avec hp
    var B = [-0.26, -0.4, -0.06, -0.36, 0.16, -0.42, -0.18, -0.66, 0.04, -0.63, 0.2, -0.7, -0.06, -0.92];
    var lit = Math.ceil(hp * 7), i;
    c.beginPath();
    for (i = lit; i < 7; i++) addEll(c, B[i * 2], B[i * 2 + 1], 0.036, 0.036);
    c.fillStyle = '#16303a'; c.fill();
    c.beginPath();
    for (i = 0; i < lit; i += 2) addEll(c, B[i * 2], B[i * 2 + 1], 0.042, 0.042);
    c.fillStyle = '#ffcf5a'; c.fill();
    c.beginPath();
    for (i = 1; i < lit; i += 2) addEll(c, B[i * 2], B[i * 2 + 1], 0.042, 0.042);
    c.fillStyle = (Math.sin(t * 6) > 0) ? '#ff7a5a' : '#ffb0a0'; c.fill();
    // yeux ensorcelés
    c.beginPath();
    addEll(c, -0.09, -0.77, 0.04, 0.05);
    if (hp > 0.3) addEll(c, 0.09, -0.77, 0.04, 0.05);
    c.fillStyle = ice ? '#bfe9ff' : '#fff3b0'; c.fill();
    // étoile
    if (top) {
      var sy = -1.22;
      poly(c, [0, sy - 0.1, 0.03, sy - 0.03, 0.1, sy - 0.03, 0.045, sy + 0.02, 0.065, sy + 0.09, 0, sy + 0.045, -0.065, sy + 0.09, -0.045, sy + 0.02, -0.1, sy - 0.03, -0.03, sy - 0.03],
        hp > 0.55 ? '#ffd76a' : '#8f9aa3');
    }
    // gerbe de glace derrière les lames
    if (!ice) {
      c.beginPath();
      var g = 0.06 + 0.04 * Math.abs(Math.sin(t * 13));
      addTri(c, -dir * 0.36, -0.02, -dir * 0.52, -0.06 - g, -dir * 0.44, -0.01);
      addTri(c, -dir * 0.3, -0.02, -dir * 0.42, -0.16 - g, -dir * 0.36, -0.03);
      c.fillStyle = '#eef8ff'; c.fill();
    }
    if (ice) iceBlock(c, st.a, st.flash, 0.5, -1.32, t);
    c.restore();
  }

  /* ================= ZOMBIES, route 1 : Batelier pris ================= */
  function batelierPris(c, u, t, st) {
    var F = tint(st.flash), hp = st.hp, ice = st.mode === 'ice', dir = st.dir || 1;
    c.save(); c.scale(u, u);
    if (u < 22) {
      poly(c, [-0.26, -0.3, 0.26, -0.3, 0.2, -0.86, -0.2, -0.86], F('#d9b23a'));
      poly(c, [-0.16, 0, 0.16, 0, 0.14, -0.3, -0.14, -0.3], F('#2c363b'));
      ell(c, 0, -1.0, 0.15, 0.14, F('#8fa58c'));
      poly(c, [-0.26, -1.04, 0.26, -1.04, 0.12, -1.2, -0.12, -1.2], F('#d9b23a'));
      if (ice) {
        c.globalAlpha = 0.4 + 0.25 * st.a;
        poly(c, [-0.44, 0, -0.44, -0.66, 0.44, -0.66, 0.44, 0], '#e2f6ff');
        c.globalAlpha = 1;
        line(c, [-0.44, 0, -0.44, -0.66, 0.44, -0.66, 0.44, 0], '#f6fdff', 0.07);
      }
      c.restore(); return;
    }
    var k = ice ? (1 - st.a) : 0;
    var shake = ice ? Math.sin(t * 31) * 0.012 * k : 0;
    var stride = ice ? 0 : Math.sin(t * 10) * 0.1;
    if (!ice) c.rotate(dir * 0.17);
    c.translate(shake, 0);
    c.lineCap = 'round'; c.lineJoin = 'round';
    // jambes et bottes
    poly(c, [-0.19 + stride, -0.04, -0.05 + stride, -0.04, -0.03, -0.42, -0.2, -0.42], F('#2c363b'));
    poly(c, [0.05 - stride, -0.04, 0.19 - stride, -0.04, 0.2, -0.42, 0.03, -0.42], F('#2c363b'));
    c.beginPath();
    c.rect(-0.23 + stride, -0.07, 0.2, 0.07); c.rect(0.03 - stride, -0.07, 0.2, 0.07);
    c.fillStyle = F('#14191c'); c.fill();
    // glaçons restés collés aux tibias quand il court
    if (!ice) {
      c.beginPath();
      addTri(c, -0.26 + stride, -0.06, -0.12 + stride, -0.3, -0.02 + stride, -0.08);
      addTri(c, 0.02 - stride, -0.08, 0.14 - stride, -0.27, 0.26 - stride, -0.05);
      c.fillStyle = '#d6f0fb'; c.fill();
    }
    // bras : pris, ils battent hors du bloc ; libre, ils se tendent
    var armL = ice ? [-0.24, -0.8, -0.44, -0.86 - 0.1 * k * Math.sin(t * 7), -0.5, -1.02 - 0.08 * k * Math.sin(t * 7)]
                   : [-0.24, -0.8, -0.38, -0.62 + stride * 0.6, -0.3 + dir * 0.14, -0.46 + stride * 0.6];
    var armR = ice ? [0.24, -0.8, 0.46, -0.78, 0.5, -0.94 + 0.1 * k * Math.sin(t * 9)]
                   : [0.24, -0.8, 0.4, -0.66 - stride * 0.6, 0.34 + dir * 0.16, -0.54 - stride * 0.6];
    var lost = hp <= 0.3;
    c.beginPath();
    c.moveTo(armL[0], armL[1]); c.lineTo(armL[2], armL[3]);
    if (!lost) { c.moveTo(armR[0], armR[1]); c.lineTo(armR[2], armR[3]); }
    else { c.moveTo(0.24, -0.8); c.lineTo(0.33, -0.74); }
    c.strokeStyle = F('#b8932c'); c.lineWidth = 0.13; c.stroke();
    c.beginPath();
    c.moveTo(armL[2], armL[3]); c.lineTo(armL[4], armL[5]);
    if (!lost) { c.moveTo(armR[2], armR[3]); c.lineTo(armR[4], armR[5]); }
    c.strokeStyle = F('#8fa58c'); c.lineWidth = 0.085; c.stroke();
    if (lost) ell(c, 0.35, -0.73, 0.06, 0.06, '#7a1f1f');
    // ciré
    poly(c, [-0.27, -0.86, 0.27, -0.86, 0.33, -0.36, 0.1, -0.33, 0, -0.38, -0.12, -0.32, -0.33, -0.36], F('#d9b23a'));
    poly(c, [-0.03, -0.86, 0.03, -0.86, 0.04, -0.38, -0.04, -0.38], F('#a8842a'));
    c.beginPath();
    addEll(c, -0.09, -0.74, 0.022, 0.022); addEll(c, -0.09, -0.6, 0.022, 0.022); addEll(c, -0.09, -0.47, 0.022, 0.022);
    c.fillStyle = '#3a3320'; c.fill();
    // sang, déchirures (usure)
    if (hp < 0.75) {
      c.beginPath();
      c.moveTo(0.1, -0.8); c.lineTo(0.22, -0.74); c.lineTo(0.19, -0.56); c.lineTo(0.24, -0.42); c.lineTo(0.12, -0.5); c.lineTo(0.08, -0.66); c.closePath();
      if (hp < 0.5) { c.moveTo(-0.24, -0.62); c.lineTo(-0.12, -0.56); c.lineTo(-0.2, -0.4); c.lineTo(-0.3, -0.42); c.closePath(); }
      c.fillStyle = '#7a1f1f'; c.fill();
    }
    // tête
    ell(c, 0, -0.98, 0.15, 0.14, F('#8fa58c'));
    poly(c, [-0.09, -0.9, 0.09, -0.9, 0.06, -0.84, -0.06, -0.84], '#2a1416');
    c.beginPath();
    addEll(c, -0.06, -0.99, 0.032, 0.032); addEll(c, 0.065, -0.985, 0.026, 0.026);
    c.fillStyle = '#f3f0d8'; c.fill();
    if (hp < 0.5) poly(c, [0.03, -1.06, 0.15, -1.02, 0.13, -0.92, 0.07, -0.96], '#7a1f1f');
    // suroît (détail signature)
    poly(c, [-0.3, -1.05, 0.22, -1.08, 0.27, -1.02, -0.26, -0.98], F('#c29a2f'));
    poly(c, [-0.15, -1.06, 0.15, -1.07, 0.12, -1.2, 0, -1.25, -0.12, -1.2], F('#d9b23a'));
    if (ice) iceBlock(c, st.a, st.flash, 0.46, -0.68, t);
    c.restore();
  }

  /* ================= NOËL, route 2 : Lanterne errante ================= */
  function lanterneErrante(c, u, t, st) {
    var F = tint(st.flash), hp = st.hp, a = clamp(st.a || 0, 0, 1);
    c.save(); c.scale(u, u);
    var bob = Math.sin(t * 2.3) * 0.035;
    var pulse = a > 0.75 ? 0.5 + 0.5 * Math.sin(t * 22) : 0;
    var y0 = -0.42 + bob;                     // bas de la lanterne
    if (u < 22) {
      c.globalAlpha = 0.25 + 0.2 * a;
      ell(c, 0, y0 - 0.3, 0.3 + 0.2 * a, 0.3 + 0.2 * a, a > 0.6 ? '#9a86ff' : '#8fd8ec');
      c.globalAlpha = 1;
      poly(c, [-0.17, y0, 0.17, y0, 0.2, y0 - 0.52, -0.2, y0 - 0.52], F('#22304a'));
      poly(c, [-0.11, y0 - 0.06, 0.11, y0 - 0.06, 0.13, y0 - 0.46, -0.13, y0 - 0.46], hp > 0.3 ? '#d5f6ff' : '#7fb6c9');
      c.restore(); return;
    }
    c.lineCap = 'round'; c.lineJoin = 'round';
    var cy = y0 - 0.3;
    // lueur qui enfle avec a
    c.globalAlpha = 0.13 + 0.1 * a;
    ell(c, 0, cy, 0.3 + 0.2 * a + 0.03 * pulse, 0.3 + 0.2 * a + 0.03 * pulse, '#8fd8ec');
    c.globalAlpha = 0.12 + 0.38 * a;
    ell(c, 0, cy, 0.2 + 0.13 * a, 0.2 + 0.13 * a, a > 0.5 ? '#8a74f0' : '#8fd8ec');
    c.globalAlpha = 1;
    // traîne de brume vers la glace
    c.globalAlpha = 0.4;
    poly(c, [-0.09, y0 + 0.02, 0.09, y0 + 0.02, 0.03 + Math.sin(t * 3) * 0.04, y0 + 0.2, Math.sin(t * 2.1) * 0.05, -0.04, -0.04 + Math.sin(t * 3) * 0.04, y0 + 0.22], '#bfeaf7');
    c.globalAlpha = 1;
    // bras de lumière qui se tendent (menace)
    if (a > 0.05) {
      var L = a, sw = Math.sin(t * 4) * 0.03;
      c.beginPath();
      for (var s = -1; s <= 1; s += 2) {
        var ex = s * (0.2 + 0.27 * L), ey = cy + 0.08 + 0.3 * L + sw * s;
        c.moveTo(s * 0.17, cy);
        c.quadraticCurveTo(s * (0.24 + 0.2 * L), cy - 0.14 * L, ex, ey);
        // doigts
        c.moveTo(ex, ey); c.lineTo(ex + s * 0.05 * L, ey + 0.08 * L);
        c.moveTo(ex, ey); c.lineTo(ex - s * 0.015, ey + 0.1 * L);
        c.moveTo(ex, ey); c.lineTo(ex - s * 0.06 * L, ey + 0.07 * L);
      }
      c.strokeStyle = a > 0.75 && pulse > 0.5 ? '#ffffff' : (a > 0.5 ? '#b9a8ff' : '#a8e6f5');
      c.lineWidth = 0.03 + 0.03 * a; c.stroke();
    }
    // anse, tenue par une moufle vide
    c.beginPath(); c.arc(0, y0 - 0.63, 0.11, Math.PI, 0);
    c.strokeStyle = F('#3b4d6e'); c.lineWidth = 0.028; c.stroke();
    poly(c, [-0.06, y0 - 0.74, 0.05, y0 - 0.76, 0.09, y0 - 0.86, 0.02, y0 - 0.93, -0.07, y0 - 0.88], F('#c8433c'));
    poly(c, [-0.07, y0 - 0.9, 0.04, y0 - 0.94, 0.05, y0 - 0.99, -0.07, y0 - 0.96], '#f2f8ff');
    // corps : chapeau, verre, socle
    poly(c, [-0.2, y0 - 0.5, 0.2, y0 - 0.5, 0.09, y0 - 0.64, -0.09, y0 - 0.64], F('#22304a'));
    var glass = hp > 0.6 ? '#d9f7ff' : hp > 0.3 ? '#a9dcec' : '#6fa3b8';
    poly(c, [-0.13, y0 - 0.07, 0.13, y0 - 0.07, 0.16, y0 - 0.5, -0.16, y0 - 0.5], st.flash ? '#ffffff' : glass);
    // flamme bleue, qui faiblit avec hp et grossit avec a
    var fh = (0.12 + 0.14 * hp) * (1 + 0.5 * a), fw = 0.05 + 0.03 * hp + 0.03 * a, fl = Math.sin(t * 15) * 0.012;
    c.beginPath();
    c.moveTo(0, y0 - 0.12); c.quadraticCurveTo(fw, y0 - 0.14, fw * 0.7, y0 - 0.12 - fh * 0.5);
    c.quadraticCurveTo(fl, y0 - 0.12 - fh * 0.8, fl, y0 - 0.12 - fh);
    c.quadraticCurveTo(-fw * 0.9, y0 - 0.12 - fh * 0.5, -fw, y0 - 0.16); c.quadraticCurveTo(-fw, y0 - 0.12, 0, y0 - 0.12);
    c.fillStyle = a > 0.5 ? '#6a4fd0' : '#3aa0d8'; c.fill();
    ell(c, 0, y0 - 0.17, fw * 0.45, fh * 0.3, '#ffffff');
    // montants
    c.beginPath();
    c.moveTo(-0.14, y0 - 0.07); c.lineTo(-0.17, y0 - 0.5);
    c.moveTo(0.14, y0 - 0.07); c.lineTo(0.17, y0 - 0.5);
    c.moveTo(-0.05, y0 - 0.07); c.lineTo(-0.06, y0 - 0.5);
    c.moveTo(0.05, y0 - 0.07); c.lineTo(0.06, y0 - 0.5);
    c.strokeStyle = F('#22304a'); c.lineWidth = 0.026; c.stroke();
    poly(c, [-0.18, y0, 0.18, y0, 0.15, y0 - 0.09, -0.15, y0 - 0.09], F('#22304a'));
    // givre sur le chapeau
    c.beginPath();
    addTri(c, -0.2, y0 - 0.5, -0.15, y0 - 0.5, -0.175, y0 - 0.42);
    addTri(c, 0.08, y0 - 0.5, 0.14, y0 - 0.5, 0.11, y0 - 0.4);
    addTri(c, -0.02, y0 - 0.5, 0.03, y0 - 0.5, 0.005, y0 - 0.44);
    c.fillStyle = '#eefaff'; c.fill();
    // verre fêlé puis carreau crevé
    if (hp < 0.7) {
      c.beginPath();
      c.moveTo(-0.13, y0 - 0.42); c.lineTo(-0.08, y0 - 0.33); c.lineTo(-0.12, y0 - 0.27); c.lineTo(-0.07, y0 - 0.16);
      if (hp < 0.5) { c.moveTo(0.14, y0 - 0.44); c.lineTo(0.08, y0 - 0.36); c.lineTo(0.11, y0 - 0.26); c.moveTo(0.08, y0 - 0.36); c.lineTo(0.03, y0 - 0.33); }
      c.strokeStyle = '#22304a'; c.lineWidth = 0.014; c.stroke();
    }
    if (hp <= 0.3) poly(c, [0.065, y0 - 0.47, 0.15, y0 - 0.47, 0.135, y0 - 0.28, 0.09, y0 - 0.34, 0.06, y0 - 0.27], '#0e1830');
    c.restore();
  }

  /* ================= ZOMBIES, route 2 : Noyé du chenal ================= */
  function noyeDuChenal(c, u, t, st) {
    var F = tint(st.flash), hp = st.hp, a = clamp(st.a || 0, 0, 1);
    c.save(); c.scale(u, u);
    var rise = 0.52 + 0.3 * a;                 // hauteur des épaules
    var sway = Math.sin(t * 2.6) * 0.02;
    if (u < 22) {
      ell(c, 0, 0, 0.45, 0.1, '#04070a');
      poly(c, [-0.28, 0, 0.28, 0, 0.3, -rise, -0.3, -rise], F('#5f86a6'));
      poly(c, [-0.3, -rise * 0.35, 0.3, -rise * 0.35, 0.3, -rise * 0.8, -0.3, -rise * 0.8], F('#d9672a'));
      ell(c, 0, -rise - 0.14, 0.17, 0.16, F('#86a9c2'));
      line(c, [-0.3, -rise * 0.9, -0.45, -rise * (0.4 + 0.8 * a), 0.3, -rise * 0.9, 0.45, -rise * (0.4 + 0.8 * a)], F('#5f86a6'), 0.1);
      c.restore(); return;
    }
    c.lineCap = 'round'; c.lineJoin = 'round';
    // trou d'eau et éclats du fond
    ell(c, 0, 0, 0.5, 0.14, '#04070a');
    c.beginPath();
    addTri(c, -0.5, -0.03, -0.36, -0.2, -0.28, -0.06);
    addTri(c, 0.3, -0.07, 0.4, -0.22, 0.49, -0.02);
    addTri(c, -0.12, -0.1, -0.03, -0.2, 0.05, -0.1);
    c.fillStyle = '#b4cdd9'; c.fill();
    c.translate(sway, 0);
    // bras : pendants (a=0), puis tendus et écartés (a=1)
    var sh = -rise + 0.06, lost = hp <= 0.3;
    var ex = 0.3 + 0.2 * a, ey = sh + 0.3 - 0.5 * a + Math.sin(t * 5) * 0.02 * a;
    var hx = ex + 0.06 - 0.1 * a, hy = Math.min(ey + 0.2 - 0.38 * a, -0.09);
    c.beginPath();
    c.moveTo(-0.26, sh); c.lineTo(-ex, ey); c.lineTo(-hx, hy);
    if (!lost) { c.moveTo(0.26, sh); c.lineTo(ex, ey + 0.03); c.lineTo(hx, hy + 0.03); }
    else { c.moveTo(0.26, sh); c.lineTo(0.36, sh + 0.06); }
    c.strokeStyle = F('#5f86a6'); c.lineWidth = 0.12; c.stroke();
    // doigts crochus
    c.beginPath();
    for (var s = -1; s <= 1; s += 2) {
      if (s === 1 && lost) continue;
      var px = s * hx, py = hy + (s === 1 ? 0.03 : 0), g = 0.06 + 0.07 * a;
      c.moveTo(px, py); c.lineTo(px - s * 0.05, py - g * (a > 0.5 ? 1 : -1));
      c.moveTo(px, py); c.lineTo(px + s * 0.01, py - g * 1.15 * (a > 0.5 ? 1 : -1));
      c.moveTo(px, py); c.lineTo(px + s * 0.07, py - g * 0.9 * (a > 0.5 ? 1 : -1));
    }
    c.strokeStyle = F('#86a9c2'); c.lineWidth = 0.035; c.stroke();
    if (lost) ell(c, 0.38, sh + 0.07, 0.065, 0.065, '#6e1a1c');
    // torse gonflé
    c.beginPath();
    c.moveTo(-0.25, 0.02); c.quadraticCurveTo(-0.4, -rise * 0.55, -0.28, -rise);
    c.lineTo(0.28, -rise); c.quadraticCurveTo(0.4, -rise * 0.55, 0.25, 0.02); c.closePath();
    c.fillStyle = F('#5f86a6'); c.fill();
    ell(c, 0, -rise * 0.28, 0.27, rise * 0.24, F('#7498b5'));
    // gilet de sauvetage en lambeaux (détail signature)
    var v0 = -rise + 0.02, v1 = -rise * 0.36;
    poly(c, [-0.3, v0, -0.07, v0, -0.05, v1, -0.14, v1 + 0.06, -0.2, v1, -0.31, v1 + 0.03], F('#d9672a'));
    if (hp > 0.5) poly(c, [0.07, v0, 0.3, v0, 0.32, v1, 0.22, v1 + 0.05, 0.16, v1 - 0.03, 0.06, v1 + 0.02], F('#d9672a'));
    else poly(c, [0.07, v0, 0.3, v0, 0.31, v0 + 0.14, 0.2, v0 + 0.1, 0.12, v0 + 0.17], F('#d9672a'));
    line(c, [-0.3, (v0 + v1) / 2, 0.31, (v0 + v1) / 2 + 0.02], '#2a2f33', 0.03);
    // plaies (usure)
    if (hp < 0.75) {
      c.beginPath();
      c.moveTo(0.1, -rise * 0.3); c.lineTo(0.24, -rise * 0.26); c.lineTo(0.2, -rise * 0.1); c.lineTo(0.08, -rise * 0.16); c.closePath();
      if (hp < 0.5) { c.moveTo(0.08, v0 + 0.2); c.lineTo(0.28, v0 + 0.16); c.lineTo(0.3, v1); c.lineTo(0.14, v1 - 0.02); c.closePath(); }
      c.fillStyle = '#6e1a1c'; c.fill();
    }
    // tête bouffie
    var hy0 = -rise - 0.15;
    ell(c, 0, hy0, 0.19, 0.18, F('#86a9c2'));
    if (hp < 0.5) poly(c, [-0.19, hy0 - 0.06, -0.08, hy0 - 0.17, 0.02, hy0 - 0.12, -0.08, hy0 - 0.04], '#6e1a1c');
    // algues / cheveux collés
    line(c, [-0.14, hy0 - 0.12, -0.2, hy0 + 0.02, -0.16, hy0 + 0.12, 0.02, hy0 - 0.17, 0.06, hy0 - 0.05], '#1d2b24', 0.03);
    // yeux laiteux, bouche qui s'ouvre avec a
    c.beginPath();
    addEll(c, -0.075, hy0 - 0.02, 0.04, 0.04); addEll(c, 0.085, hy0 - 0.025, 0.034, 0.034);
    c.fillStyle = a > 0.75 && Math.sin(t * 22) > 0 ? '#ffd0c0' : '#f1f4ea'; c.fill();
    ell(c, 0.01, hy0 + 0.09, 0.06 + 0.02 * a, 0.025 + 0.055 * a, '#120a10');
    // eau qui ruisselle
    c.beginPath();
    c.moveTo(-0.22, -rise * 0.5); c.lineTo(-0.22, -rise * 0.5 + 0.12);
    c.moveTo(0.0, -rise * 0.34); c.lineTo(0.0, -rise * 0.34 + 0.1);
    c.moveTo(0.25, -rise * 0.62); c.lineTo(0.25, -rise * 0.62 + 0.1);
    c.strokeStyle = '#cfe6f2'; c.lineWidth = 0.016; c.stroke();
    c.translate(-sway, 0);
    // lèvre avant du trou : eau noire et glace cassée
    c.beginPath(); c.ellipse(0, 0.01, 0.5, 0.14, 0, 0, Math.PI); c.fillStyle = '#04070a'; c.fill();
    c.beginPath();
    addTri(c, -0.54, 0.03, -0.43, -0.08, -0.34, 0.12);
    addTri(c, -0.22, 0.15, -0.1, 0.03, 0.0, 0.16);
    addTri(c, 0.16, 0.15, 0.27, 0.02, 0.36, 0.12);
    addTri(c, 0.4, 0.09, 0.5, -0.06, 0.56, 0.03);
    c.fillStyle = '#dcebf2'; c.fill();
    c.restore();
  }

  /* ================= NOËL, route 3 : Ombre de sapin ================= */
  function firPath(c, k, wob, hp) {
    // silhouette plate de sapin, de la base (y=0) à la pointe (y=-1.22k)
    var r = hp < 0.6 ? 0.55 : 1, r2 = hp < 0.35 ? 0.45 : 1;
    c.beginPath();
    c.moveTo(-0.07, 0); c.lineTo(-0.07, -0.16 * k);
    c.lineTo(-0.42 + wob, -0.2 * k); c.lineTo(-0.2, -0.48 * k);
    c.lineTo(-0.34 * r2 - wob, -0.52 * k); c.lineTo(-0.14, -0.8 * k);
    c.lineTo(-0.24 + wob, -0.84 * k); c.lineTo(wob * 2, -1.22 * k);
    c.lineTo(0.24 * r + wob, -0.84 * k); c.lineTo(0.14, -0.8 * k);
    c.lineTo(0.34 - wob, -0.52 * k); c.lineTo(0.2, -0.48 * k);
    c.lineTo(0.42 * r + wob, -0.2 * k); c.lineTo(0.07, -0.16 * k); c.lineTo(0.07, 0);
    c.closePath();
  }
  function ombreDeSapin(c, u, t, st) {
    var hp = st.hp, up = st.mode === 'up';
    c.save(); c.scale(u, u);
    c.lineJoin = 'round'; c.lineCap = 'round';
    var wob = Math.sin(t * 3.2) * 0.025;
    if (!up) {
      // à plat sous la glace : aucune épaisseur, pointe tournée vers la troupe
      c.save();
      c.translate(Math.sin(t * 1.7) * 0.03, -0.16);
      c.transform(1.05, 0, Math.sin(t * 1.3) * 0.1, -0.4, 0, 0);
      c.globalAlpha = 0.72;
      firPath(c, 1, wob * 2, 1);
      c.fillStyle = st.flash ? '#5a4fa0' : '#151038'; c.fill();
      c.globalAlpha = 1;
      if (u >= 22) {
        c.beginPath(); addEll(c, -0.07, -0.66, 0.035, 0.05); addEll(c, 0.07, -0.66, 0.035, 0.05);
        c.fillStyle = '#9d92e6'; c.fill();
      }
      c.restore();
      if (u >= 22) {
        // reflets de la glace par-dessus : il est dessous
        c.globalAlpha = 0.45;
        c.beginPath();
        c.moveTo(-0.36, -0.08); c.lineTo(-0.14, -0.105); c.moveTo(0.04, 0.06); c.lineTo(0.28, 0.03); c.moveTo(-0.22, 0.2); c.lineTo(-0.04, 0.18);
        c.strokeStyle = '#e4f4ff'; c.lineWidth = 0.02; c.stroke();
        c.globalAlpha = 1;
      }
      c.restore(); return;
    }
    // dressée : toujours plate, mais debout et vulnérable
    var k = 0.96 + 0.04 * Math.sin(t * 5);
    if (u < 22) {
      firPath(c, k, wob, hp);
      c.fillStyle = st.flash ? '#8a7fe0' : '#0d0a26'; c.fill();
      ell(c, 0, -0.66 * k, 0.11, 0.06, '#e9e4ff');
      c.restore(); return;
    }
    // flaque d'ombre et glace crevée au pied
    ell(c, 0, 0, 0.44, 0.09, '#0d0a26');
    c.beginPath();
    addTri(c, -0.46, 0.01, -0.34, -0.15, -0.27, 0.03);
    addTri(c, 0.26, 0.03, 0.36, -0.13, 0.46, 0.0);
    addTri(c, -0.2, 0.07, -0.13, -0.07, -0.05, 0.08);
    addTri(c, 0.08, 0.08, 0.15, -0.05, 0.21, 0.07);
    c.fillStyle = '#cfe4f2'; c.fill();
    // double décalé : elle n'a pas d'épaisseur, juste une frange violette
    c.save(); c.translate(0.035, -0.012);
    firPath(c, k, -wob, hp);
    c.fillStyle = '#6a4fd0'; c.fill();
    c.restore();
    firPath(c, k, wob, hp);
    c.fillStyle = st.flash ? '#9d92e6' : '#0d0a26'; c.fill();
    // lambeaux qui s'effilochent
    c.beginPath();
    addTri(c, -0.42 + wob, -0.2 * k, -0.5, -0.1 + wob, -0.3, -0.21 * k);
    addTri(c, 0.34 - wob, -0.52 * k, 0.44, -0.43 * k - wob, 0.26, -0.5 * k);
    if (hp < 0.6) { addTri(c, 0.36, -0.9 * k, 0.44, -0.98 * k + wob, 0.4, -0.84 * k); addTri(c, 0.48, -0.3 * k, 0.56, -0.36 * k - wob, 0.5, -0.24 * k); }
    c.fillStyle = '#0d0a26'; c.fill();
    // fêlures pâles (usure)
    if (hp < 0.8) {
      c.beginPath();
      c.moveTo(-0.2, -0.3 * k); c.lineTo(-0.08, -0.38 * k); c.lineTo(-0.12, -0.46 * k); c.lineTo(0.02, -0.5 * k);
      if (hp < 0.55) { c.moveTo(0.16, -0.24 * k); c.lineTo(0.06, -0.33 * k); c.lineTo(0.12, -0.42 * k); c.moveTo(-0.04, -0.9 * k); c.lineTo(0.04, -0.98 * k); c.lineTo(0, -1.06 * k); }
      if (hp < 0.35) { c.moveTo(-0.1, -0.56 * k); c.lineTo(0.0, -0.6 * k); c.lineTo(-0.03, -0.72 * k); }
      c.strokeStyle = '#a99cf0'; c.lineWidth = 0.016; c.stroke();
    }
    // yeux pâles (détail signature) et bouche fendue
    var blink = Math.sin(t * 1.9) > 0.94 ? 0.1 : 1;
    c.beginPath();
    c.moveTo(-0.13, -0.68 * k); c.lineTo(-0.03, -0.64 * k); c.lineTo(-0.045, -0.64 * k - 0.05 * blink); c.closePath();
    if (hp > 0.3) { c.moveTo(0.13, -0.68 * k); c.lineTo(0.03, -0.64 * k); c.lineTo(0.045, -0.64 * k - 0.05 * blink); c.closePath(); }
    c.fillStyle = '#efeaff'; c.fill();
    line(c, [-0.09, -0.56 * k, -0.045, -0.535 * k, 0, -0.56 * k, 0.045, -0.535 * k, 0.09, -0.56 * k], '#a99cf0', 0.018);
    c.restore();
  }

  /* ================= ZOMBIES, route 3 : Porteur d'ombre ================= */
  function porteurDOmbre(c, u, t, st) {
    var F = tint(st.flash), hp = st.hp, up = st.mode === 'up';
    c.save(); c.scale(u, u);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (!up) {
      // nageur à plat sous la glace : tache sombre, sans relief
      var kick = Math.sin(t * 5) * 0.06, sx = Math.sin(t * 1.6) * 0.03;
      c.translate(sx, 0); c.scale(1.12, 0.66);
      c.globalAlpha = 0.4;
      poly(c, [-0.12, -0.14, 0.12, -0.14, 0.05 + kick, -0.42, -0.07 + kick, -0.4], '#5a1414');   // sillage rouge
      c.globalAlpha = 0.75;
      var col = st.flash ? '#5a3f46' : '#0a0608';
      c.beginPath();
      addEll(c, 0, -0.03, 0.15, 0.13);            // dos
      addEll(c, 0, 0.13, 0.085, 0.06);            // tête, vers la troupe
      c.fillStyle = col; c.fill();
      c.beginPath();
      c.moveTo(-0.12, 0.02); c.lineTo(-0.33, 0.08 + kick); c.lineTo(-0.38, 0.19 + kick);
      c.moveTo(0.12, 0.02); c.lineTo(0.33, 0.08 - kick); c.lineTo(0.38, 0.19 - kick);
      c.moveTo(-0.07, -0.12); c.lineTo(-0.12 - kick, -0.3);
      c.moveTo(0.07, -0.12); c.lineTo(0.12 - kick, -0.3);
      c.strokeStyle = col; c.lineWidth = 0.075; c.stroke();
      c.globalAlpha = 1;
      if (u >= 22) {
        c.globalAlpha = 0.45;
        c.beginPath();
        c.moveTo(-0.3, -0.1); c.lineTo(-0.1, -0.125); c.moveTo(0.05, 0.07); c.lineTo(0.3, 0.04); c.moveTo(-0.22, 0.24); c.lineTo(-0.04, 0.22);
        c.strokeStyle = '#d7e4ea'; c.lineWidth = 0.02; c.stroke();
        c.globalAlpha = 1;
      }
      c.restore(); return;
    }
    var sway = Math.sin(t * 4) * 0.03;
    if (u < 22) {
      poly(c, [-0.18, 0, 0.18, 0, 0.26, -0.86, -0.26, -0.86], F('#9a9488'));
      poly(c, [-0.06, -0.05, 0.06, -0.05, 0.08, -0.84, -0.08, -0.84], '#08060a');
      ell(c, 0, -1.0, 0.15, 0.15, F('#9a9488'));
      line(c, [-0.26, -0.8, -0.44, -1.1, 0.26, -0.8, 0.44, -1.1], F('#9a9488'), 0.1);
      c.restore(); return;
    }
    // flaque noire et glace crevée
    ell(c, 0, 0, 0.44, 0.09, '#08060a');
    c.beginPath();
    addTri(c, -0.48, 0.0, -0.36, -0.16, -0.28, 0.03);
    addTri(c, 0.28, 0.03, 0.38, -0.14, 0.48, 0.0);
    c.fillStyle = '#c9d6dc'; c.fill();
    c.translate(sway, 0);
    // jambes
    poly(c, [-0.2, -0.02, -0.05, -0.02, -0.02, -0.46, -0.21, -0.46], F('#2a2426'));
    poly(c, [0.05, -0.02, 0.2, -0.02, 0.21, -0.46, 0.02, -0.46], F('#2a2426'));
    // bras levés, griffes
    var lost = hp <= 0.3, lift = Math.sin(t * 6) * 0.03;
    c.beginPath();
    c.moveTo(-0.24, -0.84); c.lineTo(-0.42, -0.9 + lift); c.lineTo(-0.44, -1.14 + lift);
    if (!lost) { c.moveTo(0.24, -0.84); c.lineTo(0.42, -0.86 - lift); c.lineTo(0.45, -1.1 - lift); }
    else { c.moveTo(0.24, -0.84); c.lineTo(0.34, -0.82); }
    c.strokeStyle = F('#9a9488'); c.lineWidth = 0.1; c.stroke();
    // torse
    poly(c, [-0.27, -0.9, 0.27, -0.9, 0.22, -0.42, -0.22, -0.42], F('#9a9488'));
    poly(c, [-0.22, -0.48, 0.22, -0.48, 0.22, -0.4, -0.22, -0.4], F('#2a2426'));
    // la fente : chair rouge, puis le noir qui coule (détail signature)
    var open = 0.05 + 0.05 * (1 - hp);
    poly(c, [0, -0.88, open + 0.045, -0.72, open + 0.02, -0.56, 0.02, -0.44, -open - 0.02, -0.56, -open - 0.045, -0.74], '#8a1c1c');
    poly(c, [0, -0.85, open, -0.72, open - 0.02, -0.56, 0, -0.46, -open + 0.02, -0.56, -open, -0.74], '#08060a');
    // côtes à nu
    c.beginPath();
    c.moveTo(-open - 0.05, -0.76); c.lineTo(-0.2, -0.73); c.moveTo(-open - 0.045, -0.68); c.lineTo(-0.19, -0.65);
    c.moveTo(open + 0.05, -0.74); c.lineTo(0.2, -0.71); c.moveTo(open + 0.04, -0.66); c.lineTo(0.19, -0.63);
    c.strokeStyle = '#d8d2c0'; c.lineWidth = 0.02; c.stroke();
    // coulures noires : torse, mains
    var d = (t * 0.5) % 1;
    c.beginPath();
    c.moveTo(0, -0.47); c.lineTo(0.01, -0.2 - 0.1 * Math.sin(t * 2));
    c.moveTo(-0.05, -0.5); c.lineTo(-0.07, -0.3);
    c.moveTo(0.06, -0.52); c.lineTo(0.08, -0.26);
    c.moveTo(-0.44, -1.12 + lift); c.lineTo(-0.44, -0.94 + 0.2 * d);
    if (!lost) { c.moveTo(0.45, -1.08 - lift); c.lineTo(0.45, -0.9 + 0.2 * d); }
    c.strokeStyle = '#08060a'; c.lineWidth = 0.035; c.stroke();
    // plaies rouges (usure)
    if (hp < 0.75) {
      c.beginPath();
      c.moveTo(0.1, -0.86); c.lineTo(0.26, -0.84); c.lineTo(0.24, -0.6); c.lineTo(0.14, -0.7); c.closePath();
      if (hp < 0.5) { c.moveTo(-0.25, -0.62); c.lineTo(-0.1, -0.58); c.lineTo(-0.14, -0.44); c.lineTo(-0.23, -0.46); c.closePath(); }
      c.fillStyle = '#8a1c1c'; c.fill();
    }
    if (lost) {
      ell(c, 0.36, -0.82, 0.06, 0.06, '#8a1c1c');
      line(c, [0.38, -0.82, 0.46, -0.7 + 0.1 * d, 0.38, -0.82, 0.5, -0.86], '#08060a', 0.03);
    }
    // tête : le noir sort des yeux et de la bouche
    ell(c, 0, -1.03, 0.15, 0.16, F('#9a9488'));
    if (hp < 0.5) poly(c, [0.02, -1.19, 0.15, -1.1, 0.14, -0.98, 0.06, -1.06], '#8a1c1c');
    c.beginPath();
    addEll(c, -0.06, -1.05, 0.04, 0.045); addEll(c, 0.065, -1.05, 0.04, 0.045);
    addEll(c, 0, -0.95, 0.055, 0.035);
    c.fillStyle = '#08060a'; c.fill();
    c.beginPath();
    c.moveTo(-0.06, -1.03); c.lineTo(-0.065, -0.93); c.moveTo(0.065, -1.03); c.lineTo(0.07, -0.95);
    c.moveTo(0, -0.94); c.lineTo(0, -0.86);
    c.strokeStyle = '#08060a'; c.lineWidth = 0.028; c.stroke();
    c.beginPath(); addEll(c, -0.06, -1.055, 0.012, 0.012); addEll(c, 0.065, -1.055, 0.012, 0.012);
    c.fillStyle = '#e04a3a'; c.fill();
    // griffes
    c.beginPath();
    c.moveTo(-0.44, -1.14 + lift); c.lineTo(-0.5, -1.24 + lift); c.moveTo(-0.44, -1.14 + lift); c.lineTo(-0.43, -1.26 + lift);
    c.moveTo(-0.44, -1.14 + lift); c.lineTo(-0.37, -1.23 + lift);
    if (!lost) { c.moveTo(0.45, -1.1 - lift); c.lineTo(0.39, -1.2 - lift); c.moveTo(0.45, -1.1 - lift); c.lineTo(0.45, -1.22 - lift); c.moveTo(0.45, -1.1 - lift); c.lineTo(0.51, -1.19 - lift); }
    c.strokeStyle = F('#b7b1a2'); c.lineWidth = 0.03; c.stroke();
    c.restore();
  }

  /* ================= OBSTACLES ================= */

  // NOËL route 1, row : ronde de bonshommes de neige (motif répété)
  function rondeBonshommes(c, w, h, t, st) {
    c.save();
    if (st.hit) c.globalAlpha = 0.55;
    var n = clamp(Math.round(w / (h * 2.5)), 1, 22), s = w / n;
    var r1 = Math.min(s * 0.52, h * 1.25), r2 = r1 * 0.66;
    var look = -(st.side || 1) * r2 * 0.22;          // tous regardent le passage
    var i, x, x0 = -w / 2 + s / 2, yb = -r1 * 0.92, yh = -r1 * 1.9 - r2 * 0.75;
    // congère au pied
    c.beginPath();
    c.moveTo(-w / 2, 0); c.quadraticCurveTo(0, -h * 0.9, w / 2, 0); c.quadraticCurveTo(0, h * 0.5, -w / 2, 0);
    c.fillStyle = '#d5e4f3'; c.fill();
    // ombres propres
    c.beginPath();
    for (i = 0; i < n; i++) { x = x0 + i * s; addEll(c, x + r1 * 0.1, yb + r1 * 0.06, r1, r1); addEll(c, x + r2 * 0.12, yh + r2 * 0.08, r2, r2); }
    c.fillStyle = '#a9c2de'; c.fill();
    // corps
    c.beginPath();
    for (i = 0; i < n; i++) { x = x0 + i * s; addEll(c, x - r1 * 0.04, yb, r1 * 0.95, r1 * 0.97); addEll(c, x - r2 * 0.03, yh, r2 * 0.94, r2 * 0.95); }
    c.fillStyle = '#f6fbff'; c.fill();
    // bras de bois, qui se tiennent en ronde
    if (h > 5) {
      c.beginPath();
      for (i = 0; i < n; i++) {
        x = x0 + i * s;
        c.moveTo(x - r1 * 0.7, yb - r1 * 0.5); c.lineTo(x - Math.min(s * 0.5, r1 * 1.25), yb - r1 * 0.75);
        c.moveTo(x + r1 * 0.7, yb - r1 * 0.5); c.lineTo(x + Math.min(s * 0.5, r1 * 1.25), yb - r1 * 0.75);
      }
      c.strokeStyle = '#6b4327'; c.lineWidth = Math.max(1, h * 0.09); c.lineCap = 'round'; c.stroke();
    }
    // écharpes et bonnets rouges
    c.beginPath();
    for (i = 0; i < n; i++) {
      x = x0 + i * s;
      c.rect(x - r2 * 0.8, yh + r2 * 0.72, r2 * 1.6, r2 * 0.34);
      if (i % 2 === 0) { c.moveTo(x - r2 * 0.78, yh - r2 * 0.6); c.lineTo(x + r2 * 0.78, yh - r2 * 0.6); c.lineTo(x + r2 * 0.2, yh - r2 * 1.7); c.closePath(); }
    }
    c.fillStyle = '#c8433c'; c.fill();
    // hauts-de-forme, yeux, boutons
    c.beginPath();
    for (i = 0; i < n; i++) {
      x = x0 + i * s;
      if (i % 2 === 1) { c.rect(x - r2 * 0.95, yh - r2 * 0.78, r2 * 1.9, r2 * 0.22); c.rect(x - r2 * 0.58, yh - r2 * 1.7, r2 * 1.16, r2 * 0.95); }
      addEll(c, x - r2 * 0.32 + look, yh - r2 * 0.12, r2 * 0.12, r2 * 0.14);
      addEll(c, x + r2 * 0.32 + look, yh - r2 * 0.12, r2 * 0.12, r2 * 0.14);
      if (h > 5) { addEll(c, x, yb - r1 * 0.35, r1 * 0.09, r1 * 0.09); addEll(c, x, yb + r1 * 0.05, r1 * 0.09, r1 * 0.09); }
    }
    c.fillStyle = '#22304a'; c.fill();
    // nez carotte, tourné vers le passage
    c.beginPath();
    for (i = 0; i < n; i++) { x = x0 + i * s; addTri(c, x + look, yh + r2 * 0.02, x + look, yh + r2 * 0.3, x + look * 4.2, yh + r2 * 0.2); }
    c.fillStyle = '#f08a3a'; c.fill();
    // pompons
    c.beginPath();
    for (i = 0; i < n; i += 2) addEll(c, x0 + i * s + r2 * 0.2, yh - r2 * 1.7, r2 * 0.22, r2 * 0.22);
    c.fillStyle = '#f6fbff'; c.fill();
    c.restore();
  }

  // ZOMBIES route 1, row : amarres tendues entre des coques
  function amarresTendues(c, w, h, t, st) {
    c.save();
    if (st.hit) c.globalAlpha = 0.55;
    var side = st.side || 1;
    var n = clamp(Math.round(w / (h * 5.2)), 1, 12), s = w / n;
    var hw = Math.min(s * 0.42, h * 1.5), H = h * 4, i, x, j;
    var x0 = -w / 2 + s / 2, lw = Math.max(1, h * 0.16);
    var Y = [-h * 0.9, -h * 2.0, -h * 3.1];
    c.lineCap = 'round'; c.lineJoin = 'round';
    // câbles d'acier, avec leur flèche entre deux coques
    var pts = [-w / 2];
    for (i = 0; i < n; i++) pts.push(x0 + i * s);
    pts.push(w / 2);
    c.beginPath();
    for (j = 0; j < 3; j++) {
      c.moveTo(pts[0], Y[j] + h * 0.1);
      for (i = 1; i < pts.length; i++) {
        var xa = pts[i - 1], xb = pts[i];
        c.quadraticCurveTo((xa + xb) / 2, Y[j] + h * (0.45 + 0.12 * j), xb, Y[j] + (i === pts.length - 1 ? h * 0.1 : 0));
      }
    }
    c.strokeStyle = '#2c3338'; c.lineWidth = lw; c.stroke();
    // givre sur le dessus des câbles
    c.beginPath();
    for (j = 0; j < 3; j++) {
      c.moveTo(pts[0], Y[j] + h * 0.1 - lw * 0.45);
      for (i = 1; i < pts.length; i++) {
        var xa2 = pts[i - 1], xb2 = pts[i];
        c.quadraticCurveTo((xa2 + xb2) / 2, Y[j] + h * (0.45 + 0.12 * j) - lw * 0.45, xb2, Y[j] + (i === pts.length - 1 ? h * 0.1 : 0) - lw * 0.45);
      }
    }
    c.strokeStyle = '#dfeef5'; c.lineWidth = Math.max(0.7, lw * 0.4); c.stroke();
    // stalactites sous les câbles
    if (h > 4) {
      c.beginPath();
      for (j = 0; j < 3; j++) for (i = 1; i < pts.length; i++) {
        var mx = (pts[i - 1] + pts[i]) / 2, sp = (pts[i] - pts[i - 1]);
        if (sp < h * 1.2) continue;
        for (var q = -1; q <= 1; q++) {
          var ix = mx + q * sp * 0.2, iy = Y[j] + h * (0.22 + 0.06 * j) - Math.abs(q) * h * 0.1;
          addTri(c, ix - h * 0.1, iy, ix + h * 0.1, iy, ix, iy + h * (0.5 + 0.3 * rnd(i * 7 + j * 3 + q)));
        }
      }
      c.fillStyle = '#cfe6f0'; c.fill();
    }
    // bouts de coque : étraves de péniche vues de face
    c.beginPath();
    for (i = 0; i < n; i++) {
      x = x0 + i * s;
      c.moveTo(x - hw, -H); c.lineTo(x + hw, -H); c.lineTo(x + hw * 0.72, 0); c.lineTo(x - hw * 0.72, 0); c.closePath();
    }
    c.fillStyle = '#4a2a22'; c.fill();
    c.beginPath();
    for (i = 0; i < n; i++) {
      x = x0 + i * s;
      c.moveTo(x - hw, -H); c.lineTo(x + hw, -H); c.lineTo(x + hw * 0.93, -H * 0.72); c.lineTo(x - hw * 0.93, -H * 0.72); c.closePath();
    }
    c.fillStyle = '#23292d'; c.fill();
    // étrave (arête claire), coulures de rouille
    c.beginPath();
    for (i = 0; i < n; i++) {
      x = x0 + i * s;
      c.moveTo(x - hw * 0.1, -H); c.lineTo(x + hw * 0.1, -H); c.lineTo(x + hw * 0.05, 0); c.lineTo(x - hw * 0.05, 0); c.closePath();
      c.rect(x - hw * 0.62, -H * 0.66, hw * 0.12, H * (0.25 + 0.2 * rnd(i + 2)));
      c.rect(x + hw * 0.45, -H * 0.66, hw * 0.1, H * (0.2 + 0.25 * rnd(i + 9)));
    }
    c.fillStyle = '#7a4630'; c.fill();
    // bittes d'amarrage sur le plat-bord, écubiers
    c.beginPath();
    for (i = 0; i < n; i++) {
      x = x0 + i * s;
      c.rect(x - hw * 0.62, -H - h * 0.5, hw * 0.24, h * 0.5); c.rect(x + hw * 0.38, -H - h * 0.5, hw * 0.24, h * 0.5);
      c.rect(x - hw * 0.72, -H - h * 0.62, hw * 0.44, h * 0.18); c.rect(x + hw * 0.28, -H - h * 0.62, hw * 0.44, h * 0.18);
      addEll(c, x - hw * 0.5, -H * 0.84, hw * 0.13, h * 0.22); addEll(c, x + hw * 0.5, -H * 0.84, hw * 0.13, h * 0.22);
    }
    c.fillStyle = '#0f1315'; c.fill();
    // glace prise au pied des coques, neige sur le plat-bord
    c.beginPath();
    for (i = 0; i < n; i++) {
      x = x0 + i * s;
      c.moveTo(x - hw * 0.95, 0); c.lineTo(x - hw * 0.6, -h * 0.7); c.lineTo(x - hw * 0.2, -h * 0.3); c.lineTo(x + hw * 0.15, -h * 0.8);
      c.lineTo(x + hw * 0.55, -h * 0.35); c.lineTo(x + hw * 0.95, 0); c.closePath();
      c.rect(x - hw * 0.3, -H - h * 0.14, hw * 0.6, h * 0.16);
    }
    c.fillStyle = '#c3d6de'; c.fill();
    // côté passage : un fanion rouge noué au câble du haut
    if (h > 4) {
      var px = -side * (w / 2 - h * 0.5), fl = Math.sin(t * 5) * h * 0.12;
      poly(c, [px, Y[2] + h * 0.1, px + side * h * 0.2, Y[2] + h * 1.0 + fl, px - side * h * 0.25, Y[2] + h * 0.9 - fl], '#b3262a');
    }
    c.restore();
  }

  // NOËL route 2, bar : ancre gelée et sa chaîne tendue
  function ancreGelee(c, w, h, t, st) {
    c.save();
    if (st.hit) c.globalAlpha = 0.55;
    c.lineCap = 'round'; c.lineJoin = 'round';
    var A = Math.min(h * 1.5, w * 0.22);           // taille de l'ancre
    var xa = -w / 2 + A * 0.9, xe = w / 2 - A * 0.5, yc = -h * 0.75;
    var n = clamp(Math.round((xe - xa) / (h * 0.9)), 2, 70), s = (xe - xa) / n, i, x;
    // traînée de givre au sol
    c.globalAlpha *= 0.6;
    c.beginPath(); c.ellipse(0, 0, w / 2, h * 0.28, 0, 0, TAU); c.fillStyle = '#e6f4fb'; c.fill();
    c.globalAlpha = st.hit ? 0.55 : 1;
    // stalactites sous la chaîne
    c.beginPath();
    for (i = 0; i < n; i += 2) {
      x = xa + (i + 0.5) * s;
      addTri(c, x - s * 0.3, yc + h * 0.1, x + s * 0.3, yc + h * 0.1, x, yc + h * (0.45 + 0.35 * rnd(i)));
    }
    c.fillStyle = '#bfe6f5'; c.fill();
    // maillons : un à plat, un de chant
    c.beginPath();
    for (i = 0; i < n; i += 2) addEll(c, xa + (i + 0.5) * s, yc, s * 0.72, h * 0.3);
    c.strokeStyle = '#4c5f7c'; c.lineWidth = Math.max(1, h * 0.2); c.stroke();
    c.beginPath();
    for (i = 1; i < n; i += 2) { x = xa + (i + 0.5) * s; c.moveTo(x - s * 0.45, yc); c.lineTo(x + s * 0.45, yc); }
    c.strokeStyle = '#33435c'; c.lineWidth = Math.max(1, h * 0.26); c.stroke();
    // givre sur le dessus
    c.beginPath();
    c.moveTo(xa, yc - h * 0.34); c.lineTo(xe, yc - h * 0.34);
    c.strokeStyle = '#f2faff'; c.lineWidth = Math.max(1, h * 0.14);
    c.setLineDash([s * 0.9, s * 0.5]); c.stroke(); c.setLineDash([]);
    // bloc de glace où la chaîne est prise, à droite
    poly(c, [xe - A * 0.35, 0, xe - A * 0.2, -h * 1.25, xe + A * 0.25, -h * 1.45, xe + A * 0.5, -h * 0.5, xe + A * 0.5, 0], '#bfe6f5');
    poly(c, [xe - A * 0.35, 0, xe - A * 0.2, -h * 1.25, xe + A * 0.02, -h * 0.6, xe - A * 0.05, 0], '#eefaff');
    // ancre, à demi couchée dans la glace, à gauche
    var ax = -w / 2 + A * 0.55, lw = Math.max(1.2, A * 0.13);
    c.save(); c.translate(ax, 0); c.rotate(-0.42);
    c.beginPath();
    c.moveTo(0, -A * 0.05); c.lineTo(0, -A * 1.02);                              // verge
    c.moveTo(-A * 0.28, -A * 0.84); c.lineTo(A * 0.28, -A * 0.84);                // jas
    c.moveTo(-A * 0.52, -A * 0.4); c.quadraticCurveTo(-A * 0.4, -A * 0.02, 0, -A * 0.05);
    c.quadraticCurveTo(A * 0.4, -A * 0.02, A * 0.52, -A * 0.4);                   // bras
    c.strokeStyle = '#33435c'; c.lineWidth = lw; c.stroke();
    c.beginPath(); c.arc(0, -A * 1.12, A * 0.1, 0, TAU); c.strokeStyle = '#4c5f7c'; c.lineWidth = lw * 0.6; c.stroke();
    c.beginPath();
    addTri(c, -A * 0.52, -A * 0.56, -A * 0.64, -A * 0.3, -A * 0.4, -A * 0.34);
    addTri(c, A * 0.52, -A * 0.56, A * 0.64, -A * 0.3, A * 0.4, -A * 0.34);
    c.fillStyle = '#33435c'; c.fill();
    c.restore();
    // glace qui retient l'ancre, lueur bleue du fanal sur l'arête
    poly(c, [ax - A * 0.75, 0, ax - A * 0.5, -h * 0.5, ax - A * 0.1, -h * 0.25, ax + A * 0.3, -h * 0.6, ax + A * 0.7, 0], '#dff2fb');
    line(c, [ax - A * 0.5, -h * 0.5, ax - A * 0.1, -h * 0.25, ax + A * 0.3, -h * 0.6], '#8fd8ec', Math.max(1, h * 0.08));
    c.restore();
  }

  // ZOMBIES route 2, bar : chenal ouvert
  function chenalOuvert(c, w, h, t, st) {
    c.save();
    if (st.hit) c.globalAlpha = 0.55;
    c.lineJoin = 'round'; c.lineCap = 'round';
    var n = clamp(Math.round(w / (h * 1.6)), 3, 26), s = w / n, i, x;
    var yt = -h * 1.0, yb = h * 0.45;
    // tranche de glace côté lointain (l'épaisseur se voit)
    c.beginPath();
    c.moveTo(-w / 2, yt + h * 0.2);
    for (i = 0; i <= n; i++) c.lineTo(-w / 2 + i * s, yt - h * 0.28 * rnd(i + 1));
    c.lineTo(w / 2, yt + h * 0.5); c.lineTo(-w / 2, yt + h * 0.5); c.closePath();
    c.fillStyle = '#9fb6c2'; c.fill();
    // eau noire
    c.beginPath();
    c.moveTo(-w / 2, yt + h * 0.35);
    for (i = 0; i <= n; i++) c.lineTo(-w / 2 + i * s, yt + h * (0.3 + 0.16 * rnd(i + 30)));
    for (i = n; i >= 0; i--) c.lineTo(-w / 2 + i * s, yb - h * 0.3 * rnd(i + 60));
    c.closePath();
    c.fillStyle = '#04070a'; c.fill();
    // reflets blafards du projecteur
    c.beginPath();
    for (i = 0; i < n; i += 2) {
      x = -w / 2 + (i + 0.3 + 0.4 * rnd(i + 90)) * s;
      var yy = yt + h * (0.62 + 0.5 * rnd(i + 12)) + Math.sin(t * 2 + i) * h * 0.04;
      c.moveTo(x, yy); c.lineTo(x + s * 0.7, yy);
    }
    c.strokeStyle = '#3d5562'; c.lineWidth = Math.max(0.8, h * 0.07); c.stroke();
    // plaques qui flottent
    var m = clamp(Math.round(w / (h * 5)), 1, 8), ms = w / m;
    c.beginPath();
    for (i = 0; i < m; i++) {
      x = -w / 2 + (i + 0.25 + 0.5 * rnd(i + 5)) * ms;
      var by = yt + h * (0.75 + 0.3 * rnd(i + 44)) + Math.sin(t * 1.8 + i * 2) * h * 0.06, pw = Math.min(ms * 0.3, h * 1.3);
      c.moveTo(x - pw, by + h * 0.12); c.lineTo(x - pw * 0.6, by - h * 0.14); c.lineTo(x + pw * 0.5, by - h * 0.18);
      c.lineTo(x + pw, by + h * 0.04); c.lineTo(x + pw * 0.4, by + h * 0.24); c.closePath();
    }
    c.fillStyle = '#7f96a3'; c.fill();
    c.beginPath();
    for (i = 0; i < m; i++) {
      x = -w / 2 + (i + 0.25 + 0.5 * rnd(i + 5)) * ms;
      var by2 = yt + h * (0.75 + 0.3 * rnd(i + 44)) + Math.sin(t * 1.8 + i * 2) * h * 0.06 - h * 0.1, pw2 = Math.min(ms * 0.3, h * 1.3);
      c.moveTo(x - pw2, by2 + h * 0.12); c.lineTo(x - pw2 * 0.6, by2 - h * 0.14); c.lineTo(x + pw2 * 0.5, by2 - h * 0.18);
      c.lineTo(x + pw2, by2 + h * 0.04); c.lineTo(x + pw2 * 0.4, by2 + h * 0.24); c.closePath();
    }
    c.fillStyle = '#dbe8ee'; c.fill();
    // un gilet de sauvetage à la dérive
    if (h > 5 && w > h * 6) {
      var gx = w * 0.18 + Math.sin(t * 0.9) * h * 0.4, gy = yt + h * 0.72 + Math.sin(t * 1.8) * h * 0.05;
      poly(c, [gx - h * 0.55, gy, gx - h * 0.4, gy - h * 0.28, gx + h * 0.4, gy - h * 0.28, gx + h * 0.55, gy, gx + h * 0.35, gy + h * 0.16, gx - h * 0.35, gy + h * 0.16], '#d9672a');
      poly(c, [gx - h * 0.12, gy - h * 0.28, gx + h * 0.12, gy - h * 0.28, gx + h * 0.08, gy + h * 0.02, gx - h * 0.08, gy + h * 0.02], '#04070a');
    }
    // lèvre de glace côté troupe, cassée net
    c.beginPath();
    c.moveTo(-w / 2, yb + h * 0.12);
    for (i = 0; i <= n; i++) c.lineTo(-w / 2 + i * s, yb - h * 0.3 * rnd(i + 60));
    c.lineTo(w / 2, yb + h * 0.12); c.closePath();
    c.fillStyle = '#e3eef3'; c.fill();
    // coulure brune sur la lèvre
    if (h > 5) {
      c.globalAlpha *= 0.55;
      poly(c, [-w * 0.2, yb + h * 0.1, -w * 0.2 + h * 0.5, yb - h * 0.16, -w * 0.2 + h * 1.6, yb - h * 0.1, -w * 0.2 + h * 2.1, yb + h * 0.1], '#5a2a22');
    }
    c.restore();
  }

  // contour de flaque : ovale irrégulier, w de large et h de demi-hauteur
  function blob(c, w, h, t, lobes, amp, speed) {
    var N = 36, i, a, r;
    c.beginPath();
    for (i = 0; i <= N; i++) {
      a = i / N * TAU;
      r = 1 - amp + amp * Math.sin(a * lobes + t * speed) * 0.6 + amp * Math.sin(a * 3 - t * speed * 0.7 + 1.3) * 0.4;
      var x = Math.cos(a) * w * 0.5 * r, y = Math.sin(a) * h * r;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  }

  // NOËL route 3, patch : tache sans reflet
  function tacheSansReflet(c, w, h, t, st) {
    c.save();
    var al = st.hit ? 0.55 : 1;
    // frange violette, puis l'ombre mate
    c.globalAlpha = al * 0.5;
    c.save(); c.scale(1.05, 1.12); blob(c, w, h, t, 6, 0.05, 0.6); c.restore();
    c.fillStyle = '#6a4fd0'; c.fill();
    c.globalAlpha = al * 0.94;
    blob(c, w, h, t, 6, 0.05, 0.6);
    c.fillStyle = '#0b0820'; c.fill();
    c.globalAlpha = al;
    c.beginPath(); c.ellipse(Math.sin(t * 0.5) * w * 0.05, 0, w * 0.3, h * 0.55, 0, 0, TAU);
    c.fillStyle = '#05030f'; c.fill();
    // les reflets de la glace s'arrêtent net au bord
    if (h > 3) {
      c.beginPath();
      c.moveTo(-w * 0.62, -h * 0.25); c.lineTo(-w * 0.53, -h * 0.25);
      c.moveTo(w * 0.53, h * 0.2); c.lineTo(w * 0.63, h * 0.2);
      c.moveTo(-w * 0.58, h * 0.4); c.lineTo(-w * 0.5, h * 0.4);
      c.moveTo(w * 0.5, -h * 0.45); c.lineTo(w * 0.59, -h * 0.45);
      c.strokeStyle = '#e4f4ff'; c.lineWidth = Math.max(1, h * 0.09); c.lineCap = 'round'; c.stroke();
    }
    // des paires d'yeux pâles s'ouvrent puis se referment
    if (h > 4 && w > 50) {
      var e = Math.min(h * 0.22, w * 0.03);
      c.beginPath();
      for (var i = 0; i < 3; i++) {
        var ph = Math.sin(t * 0.9 + i * 2.1), op = clamp((ph - 0.2) * 2.5, 0, 1);
        if (op <= 0) continue;
        var ex = (i - 1) * w * 0.24 + Math.sin(i * 5.3) * w * 0.05, ey = Math.sin(i * 3.7) * h * 0.35;
        addEll(c, ex - e * 1.3, ey, e, e * 0.55 * op); addEll(c, ex + e * 1.3, ey, e, e * 0.55 * op);
      }
      c.fillStyle = '#cfc8ff'; c.fill();
    }
    c.restore();
  }

  // ZOMBIES route 3, patch : nappe noire
  function nappeNoire(c, w, h, t, st) {
    c.save();
    var al = st.hit ? 0.55 : 1;
    c.lineCap = 'round';
    // auréole brun-rouge, puis l'huile noire
    c.globalAlpha = al * 0.6;
    c.save(); c.scale(1.06, 1.14); blob(c, w, h, t, 9, 0.09, 0.9); c.restore();
    c.fillStyle = '#5a1414'; c.fill();
    c.globalAlpha = al;
    blob(c, w, h, t, 9, 0.09, 0.9);
    c.fillStyle = '#060406'; c.fill();
    // irisations rouges et violettes
    var lw = Math.max(1, h * 0.1);
    c.beginPath();
    c.ellipse(-w * 0.1, -h * 0.1, w * 0.26, h * 0.5, 0, 0.3 + t * 0.2, 2.6 + t * 0.2);
    c.strokeStyle = '#a3242a'; c.lineWidth = lw; c.stroke();
    c.beginPath();
    c.ellipse(-w * 0.1, -h * 0.1, w * 0.2, h * 0.36, 0, 0.6 + t * 0.2, 2.9 + t * 0.2);
    c.moveTo(w * 0.34, h * 0.1); c.ellipse(w * 0.2, h * 0.1, w * 0.14, h * 0.32, 0, 0, 3.6);
    c.strokeStyle = '#5b2f78'; c.lineWidth = lw * 0.8; c.stroke();
    c.beginPath();
    c.ellipse(w * 0.2, h * 0.1, w * 0.09, h * 0.2, 0, 3.4 - t * 0.3, 6.0 - t * 0.3);
    c.strokeStyle = '#d04a3a'; c.lineWidth = lw * 0.6; c.stroke();
    // reflet gras
    c.globalAlpha = al * 0.35;
    c.beginPath(); c.ellipse(0, -h * 0.1, w * 0.38, h * 0.62, 0, 3.5, 5.2);
    c.strokeStyle = '#e8dcd8'; c.lineWidth = lw * 0.8; c.stroke();
    c.globalAlpha = al;
    // bulles qui crèvent
    if (h > 4) {
      c.beginPath();
      for (var i = 0; i < 4; i++) {
        var p = (t * 0.5 + i * 0.27) % 1, r = h * 0.16 * p;
        addEll(c, (rnd(i + 3) - 0.5) * w * 0.6, (rnd(i + 8) - 0.5) * h * 0.9, r * 1.6, r);
      }
      c.strokeStyle = '#8a1c1c'; c.lineWidth = Math.max(0.8, h * 0.06); c.stroke();
    }
    c.restore();
  }

  (window.WORLD_FX = window.WORLD_FX || {}).glace = {
    noel: [
      { mon: { name: 'Sapin patineur', hint: 'Brise sa glace, puis vise le zigzag', draw: sapinPatineur },
        obs: { name: 'Ronde de bonshommes', draw: rondeBonshommes } },
      { mon: { name: 'Lanterne errante', hint: 'Souffle-la avant qu’elle prenne un lutin', draw: lanterneErrante },
        obs: { name: 'Ancre gelée', draw: ancreGelee } },
      { mon: { name: 'Ombre de sapin', hint: 'Attends qu’elle se dresse, puis tire', draw: ombreDeSapin },
        obs: { name: 'Tache sans reflet', draw: tacheSansReflet } }
    ],
    zombies: [
      { mon: { name: 'Batelier pris', hint: 'Fends son bloc avant qu’il ne file', draw: batelierPris },
        obs: { name: 'Amarres tendues', draw: amarresTendues } },
      { mon: { name: 'Noyé du chenal', hint: 'Abats-le avant qu’il agrippe un des tiens', draw: noyeDuChenal },
        obs: { name: 'Chenal ouvert', draw: chenalOuvert } },
      { mon: { name: 'Porteur d’ombre', hint: 'Tire quand il crève la glace, pas avant', draw: porteurDOmbre },
        obs: { name: 'Nappe noire', draw: nappeNoire } }
    ]
  };
})();
