/* Monde « neige » : monstres et obstacles des trois routes, dans les deux habillages.
   Chaque draw ne lit que ses arguments. Voir le brief commun des bêtes. */
(function () {
  'use strict';
  var TAU = Math.PI * 2;

  /* ---------- utilitaires privés ---------- */
  var CLAIR = {};
  function clair(col) {                       // version éclaircie d'une teinte (#rrggbb), mise en cache
    var v = CLAIR[col];
    if (v) return v;
    var n = parseInt(col.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (255 - r) * 0.6); g = Math.round(g + (255 - g) * 0.6); b = Math.round(b + (255 - b) * 0.6);
    return (CLAIR[col] = 'rgb(' + r + ',' + g + ',' + b + ')');
  }
  function meme(col) { return col; }
  function hach(i) { var s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); }
  function P(c, col, p) {                     // polygone plein
    c.fillStyle = col; c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath(); c.fill();
  }
  function E(c, col, x, y, rx, ry) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); }
  function R(c, col, x, y, w, h) { c.fillStyle = col; c.fillRect(x, y, w, h); }
  function L(c, col, lw, p) {                 // ligne brisée, bouts ronds
    c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(p[0], p[1]);
    for (var i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.stroke();
  }
  function S(c, col, lw, segs) {              // plusieurs segments [x1,y1,x2,y2,…] en un seul tracé
    c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
    c.beginPath();
    for (var i = 0; i < segs.length; i += 4) { c.moveTo(segs[i], segs[i + 1]); c.lineTo(segs[i + 2], segs[i + 3]); }
    c.stroke();
  }
  function D(c, col, pts) {                   // plusieurs disques [x,y,r,…] en un seul tracé
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < pts.length; i += 3) { c.moveTo(pts[i] + pts[i + 2], pts[i + 1]); c.arc(pts[i], pts[i + 1], pts[i + 2], 0, TAU); }
    c.fill();
  }
  function T(c, col, tris) {                  // plusieurs triangles [x1,y1,x2,y2,x3,y3,…] en un seul tracé
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < tris.length; i += 6) {
      c.moveTo(tris[i], tris[i + 1]); c.lineTo(tris[i + 2], tris[i + 3]); c.lineTo(tris[i + 4], tris[i + 5]); c.closePath();
    }
    c.fill();
  }

  /* =====================================================================
     NOËL — route 1 : Bonhomme veilleur (sleeper)
     ===================================================================== */
  function bonhomme(c, u, t, st) {
    var run = st.mode === 'run', hp = st.hp, K = st.flash ? clair : meme;
    var NEIGE = K('#f4f8ff'), OMBRE = K('#93a9d0'), CHARBON = '#1a1d2b', FEU = '#ff8a3c';
    c.save(); c.scale(u, u);
    if (u < 22) {
      E(c, OMBRE, 0, -0.34, 0.34, 0.34); E(c, NEIGE, -0.03, -0.38, 0.29, 0.29);
      E(c, OMBRE, 0, -0.9, 0.24, 0.24); E(c, NEIGE, -0.02, -0.93, 0.2, 0.2);
      R(c, K('#b8323f'), -0.2, -0.7, 0.4, 0.1);
      D(c, run ? FEU : CHARBON, [-0.09, -0.95, 0.06, 0.09, -0.95, 0.06]);
      c.restore(); return;
    }
    if (run) {                                 // gerbe de neige de la glissade
      var g = (t * 3) % 1;
      c.globalAlpha = 0.75 - g * 0.5;
      D(c, OMBRE, [-0.38 - g * 0.1, -0.06 - g * 0.1, 0.1, 0.38 + g * 0.1, -0.06 - g * 0.1, 0.1, -0.3, -0.16 - g * 0.16, 0.06, 0.3, -0.16 - g * 0.16, 0.06]);
      c.globalAlpha = 1;
      c.rotate(Math.sin(t * 17) * 0.05);
    }
    // bras de bois (derrière le corps)
    var BOIS = K('#5a3d2c');
    if (run) {
      L(c, BOIS, 0.045, [-0.2, -0.82, -0.36, -1.02, -0.4, -1.24]);
      S(c, BOIS, 0.03, [-0.4, -1.24, -0.45, -1.3, -0.4, -1.24, -0.36, -1.31, -0.38, -1.13, -0.45, -1.16]);
      if (hp > 0.5) {
        L(c, BOIS, 0.045, [0.2, -0.82, 0.36, -1.02, 0.4, -1.24]);
        S(c, BOIS, 0.03, [0.4, -1.24, 0.45, -1.3, 0.4, -1.24, 0.36, -1.31, 0.38, -1.13, 0.45, -1.16]);
      } else L(c, BOIS, 0.045, [0.2, -0.82, 0.31, -0.93]);
    } else {
      L(c, BOIS, 0.045, [-0.2, -0.8, -0.4, -0.62, -0.42, -0.46]);
      S(c, BOIS, 0.03, [-0.4, -0.62, -0.45, -0.7]);
      if (hp > 0.5) { L(c, BOIS, 0.045, [0.2, -0.8, 0.4, -0.62, 0.42, -0.46]); S(c, BOIS, 0.03, [0.4, -0.62, 0.45, -0.7]); }
      else L(c, BOIS, 0.045, [0.2, -0.8, 0.31, -0.7]);
    }
    // trois boules
    E(c, OMBRE, 0, -0.33, 0.37, 0.33); E(c, NEIGE, -0.035, -0.37, 0.32, 0.28);
    E(c, OMBRE, 0, -0.76, 0.27, 0.25); E(c, NEIGE, -0.03, -0.79, 0.23, 0.21);
    E(c, OMBRE, 0, -1.09, 0.2, 0.19); E(c, NEIGE, -0.02, -1.11, 0.17, 0.16);
    // écharpe
    var ROUGE = K('#b8323f');
    P(c, ROUGE, [-0.19, -0.99, 0.19, -0.99, 0.21, -0.9, -0.21, -0.9]);
    P(c, K('#8f2430'), [0.08, -0.92, 0.19, -0.92, 0.22 + (run ? Math.sin(t * 12) * 0.04 : 0), -0.66, 0.1, -0.68]);
    // boutons de charbon
    D(c, CHARBON, [0, -0.82, 0.028, 0, -0.71, 0.028, 0, -0.45, 0.032]);
    // visage
    if (run) {
      D(c, CHARBON, [-0.075, -1.13, 0.05, 0.075, -1.13, 0.05]);
      D(c, FEU, hp > 0.35 ? [-0.075, -1.125, 0.024, 0.075, -1.125, 0.024] : [-0.075, -1.125, 0.024]);
      P(c, CHARBON, [-0.1, -1.04, -0.06, -1.01, -0.03, -1.045, 0, -1.01, 0.03, -1.045, 0.06, -1.01, 0.1, -1.04, 0.06, -0.975, -0.06, -0.975]);
    } else {
      D(c, CHARBON, hp > 0.35 ? [-0.075, -1.13, 0.034, 0.075, -1.13, 0.034] : [-0.075, -1.13, 0.034]);
      D(c, CHARBON, [-0.07, -1.03, 0.014, -0.025, -1.015, 0.014, 0.025, -1.015, 0.014, 0.07, -1.03, 0.014]);
    }
    P(c, FEU, [-0.03, -1.085, 0.03, -1.1, 0.03, -1.06]);
    P(c, FEU, [0.03, -1.1, 0.03, -1.06, 0.15, -1.07]);
    // usure
    if (hp < 0.75) L(c, OMBRE, 0.02, [-0.2, -0.56, -0.12, -0.42, -0.17, -0.3, -0.08, -0.2]);
    if (hp < 0.55) {
      P(c, K('#6f86b3'), [0.12, -0.9, 0.27, -0.84, 0.25, -0.66, 0.14, -0.72, 0.17, -0.8]);
      L(c, OMBRE, 0.02, [0.1, -0.4, 0.2, -0.3, 0.14, -0.18]);
    }
    if (hp < 0.35) {
      P(c, K('#6f86b3'), [-0.18, -1.2, -0.06, -1.27, -0.02, -1.2, -0.1, -1.17, -0.12, -1.1]);
      P(c, K('#6f86b3'), [-0.36, -0.36, -0.22, -0.3, -0.26, -0.16, -0.34, -0.2]);
    }
    c.restore();
  }

  /* NOËL — route 1 : congère tombée d'un toit (bar) */
  function congere(c, w, h, t, st) {
    c.save(); if (st.hit) c.globalAlpha = 0.55;
    var n = Math.max(2, Math.min(14, Math.round(w / (3.2 * h)))), pas = w / n, x0 = -w / 2, i, x, k;
    function bosses(col, base, coef, dec) {
      c.fillStyle = col; c.beginPath(); c.moveTo(x0, base);
      for (i = 0; i < n; i++) {
        x = x0 + i * pas; k = (0.95 + hach(i + dec) * 0.6) * h * coef;
        c.quadraticCurveTo(x + pas * 0.1, -k, x + pas * 0.5, -k);
        c.quadraticCurveTo(x + pas * 0.9, -k, x + pas, -k * 0.55);
      }
      c.lineTo(x0 + w, base); c.closePath(); c.fill();
    }
    bosses('#8ea5cf', 0.3 * h, 1, 0);
    bosses('#f4f8ff', 0.08 * h, 0.93, 0);
    bosses('#c5d3ee', 0.3 * h, 0.42, 7);
    // ardoises et bout de gouttière arrachés
    var ard = [], gla = [];
    for (i = 0; i < n; i++) {
      x = x0 + (i + 0.25 + hach(i + 3) * 0.5) * pas;
      if (i % 2 === 0) ard.push(x, -0.75 * h, x + 0.55 * h, -0.95 * h, x + 0.7 * h, -0.5 * h, x, -0.75 * h, x + 0.7 * h, -0.5 * h, x + 0.15 * h, -0.3 * h);
      else gla.push(x, -0.2 * h, x + 0.16 * h, -0.2 * h, x + 0.08 * h, 0.28 * h);
    }
    T(c, '#7a3038', ard); T(c, '#dcebff', gla);
    c.restore();
  }

  /* =====================================================================
     NOËL — route 2 : Sapin des rails (zigzag)
     ===================================================================== */
  function sapinRails(c, u, t, st) {
    var d = st.dir < 0 ? -1 : 1, hp = st.hp, K = st.flash ? clair : meme;
    var VERT = K('#1f4a3a'), VERT2 = K('#2f6a4e'), BOIS = K('#4a3226'), NEIGE = K('#eef4ff'), OEIL = '#ffb347';
    c.save(); c.scale(u, u);
    c.rotate(d * 0.14 + Math.sin(t * 11) * 0.04);
    if (u < 22) {
      P(c, VERT, [-0.24, -0.2, 0.24, -0.2, 0, -1.28]);
      R(c, BOIS, -0.05, -0.22, 0.1, 0.22);
      S(c, BOIS, 0.07, [0, -0.75, d * 0.34, -0.92]);
      D(c, OEIL, [d * 0.02, -0.95, 0.07]);
      c.restore(); return;
    }
    var pas = Math.sin(t * 13);
    // racines qui courent
    L(c, BOIS, 0.06, [-0.03, -0.3, -0.1 - pas * 0.08, -0.14, -0.14 - pas * 0.12, 0]);
    L(c, BOIS, 0.06, [0.03, -0.3, 0.1 + pas * 0.08, -0.14, 0.14 + pas * 0.12, 0]);
    R(c, BOIS, -0.045, -0.4, 0.09, 0.2);
    // bras arrière
    L(c, BOIS, 0.045, [-d * 0.06, -0.8, d * 0.17, -0.98, d * 0.29, -1.12]);
    S(c, BOIS, 0.028, [d * 0.29, -1.12, d * 0.35, -1.2, d * 0.29, -1.12, d * 0.37, -1.1, d * 0.29, -1.12, d * 0.3, -1.22]);
    // étages maigres
    if (hp > 0.5) {
      P(c, VERT, [-0.27, -0.28, 0.27, -0.28, 0, -0.74]);
    } else {                                   // étage du bas dégarni : branches nues
      S(c, BOIS, 0.035, [0, -0.5, -0.24, -0.3, 0, -0.5, 0.24, -0.3, 0, -0.44, -0.12, -0.28, 0, -0.44, 0.13, -0.27]);
    }
    P(c, VERT, [-0.23, -0.52, 0.23, -0.52, 0, -0.98]);
    P(c, VERT, [-0.19, -0.78, 0.19, -0.78, 0, -1.16]);
    if (hp > 0.35) P(c, VERT, [-0.13, -1.02, 0.13, -1.02, 0, -1.32]);
    else { P(c, VERT, [-0.13, -1.02, 0.13, -1.02, 0.02, -1.14, -0.04, -1.1]); L(c, BOIS, 0.03, [0, -1.1, d * 0.1, -1.2]); }
    // face éclairée
    T(c, VERT2, [-0.23, -0.52, 0, -0.52, 0, -0.98, -0.19, -0.78, 0, -0.78, 0, -1.16].concat(hp > 0.5 ? [-0.27, -0.28, 0, -0.28, 0, -0.74] : []));
    // neige accrochée
    if (hp > 0.7) T(c, NEIGE, [-0.27, -0.28, -0.15, -0.3, -0.2, -0.4, 0.27, -0.28, 0.15, -0.3, 0.2, -0.4, -0.23, -0.52, -0.12, -0.54, -0.17, -0.63, 0.23, -0.52, 0.12, -0.54, 0.17, -0.63, -0.05, -1.22, 0.05, -1.22, 0, -1.32]);
    // bras avant, tendu du côté où il file
    L(c, BOIS, 0.05, [d * 0.04, -0.68, d * 0.22, -0.7, d * 0.33, -0.84]);
    S(c, BOIS, 0.03, [d * 0.33, -0.84, d * 0.4, -0.9, d * 0.33, -0.84, d * 0.41, -0.82, d * 0.33, -0.84, d * 0.35, -0.94]);
    T(c, VERT2, [d * 0.12, -0.72, d * 0.2, -0.62, d * 0.24, -0.72]);
    // yeux d'ambre, fente sombre
    P(c, '#0f231c', [-0.1, -0.93, 0.1, -0.93, 0.07, -0.84, -0.07, -0.84]);
    D(c, OEIL, hp > 0.35 ? [-0.045 + d * 0.012, -0.888, 0.026, 0.045 + d * 0.012, -0.888, 0.026] : [0.045 * d, -0.888, 0.026]);
    c.restore();
  }

  /* NOËL — route 2 : wagonnet de bûches renversé (row) */
  function wagonnet(c, w, h, t, st) {
    c.save(); if (st.hit) c.globalAlpha = 0.55;
    var side = st.side < 0 ? -1 : 1;
    var r = Math.min(0.66 * h, w / 2), n = Math.max(1, Math.floor(w / (2 * r))), i, k, x;
    var x0 = -n * r + r, ecorce = [], coeur = [], cerne = [], neige = [];
    var rangs = Math.min(3, n);
    for (k = 0; k < rangs; k++) {
      for (i = 0; i < n - k; i++) {
        x = x0 + i * 2 * r + k * r; var y = -r - k * r * 1.72;
        ecorce.push(x, y, r); coeur.push(x, y, r * 0.78); cerne.push(x + (hach(i + k * 9) - 0.5) * r * 0.2, y, r * 0.36);
        if (k === rangs - 1 || i === 0 || i === n - k - 1) neige.push(x, y - r * 0.72, r * 0.5);
      }
    }
    // dessous sombre
    R(c, '#2a2330', -w / 2, -r * 0.5, w, r * 0.75);
    D(c, '#4a3226', ecorce); D(c, '#c99a63', coeur); D(c, '#a87a48', cerne);
    c.fillStyle = '#eef4ff'; c.beginPath();
    for (i = 0; i < neige.length; i += 3) { c.moveTo(neige[i] + neige[i + 2] * 1.5, neige[i + 1]); c.ellipse(neige[i], neige[i + 1], neige[i + 2] * 1.5, neige[i + 2] * 0.55, 0, 0, TAU); }
    c.fill();
    // le wagonnet couché, du côté du passage
    if (w > 4.2 * h) {
      c.translate(-side * (w / 2 - 2 * h), 0); c.scale(-side, 1); c.rotate(0.5);
      var a = h;
      P(c, '#1e2233', [-1.5 * a, -2.9 * a, 1.5 * a, -2.9 * a, 1.15 * a, -0.9 * a, -1.15 * a, -0.9 * a]);
      P(c, '#8e3a40', [-1.32 * a, -2.72 * a, 1.32 * a, -2.72 * a, 1.02 * a, -1.08 * a, -1.02 * a, -1.08 * a]);
      S(c, '#1e2233', 0.14 * a, [-0.45 * a, -2.72 * a, -0.35 * a, -1.08 * a, 0.45 * a, -2.72 * a, 0.35 * a, -1.08 * a]);
      R(c, '#1e2233', -1.25 * a, -0.95 * a, 2.5 * a, 0.3 * a);
      D(c, '#11131d', [-0.75 * a, -0.42 * a, 0.46 * a, 0.75 * a, -0.42 * a, 0.46 * a]);
      D(c, '#5b6a8c', [-0.75 * a, -0.42 * a, 0.18 * a, 0.75 * a, -0.42 * a, 0.18 * a]);
      R(c, '#eef4ff', -1.5 * a, -3.08 * a, 3 * a, 0.22 * a);
    }
    c.restore();
  }

  /* =====================================================================
     NOËL — route 3 : Le Contrôleur (aura)
     ===================================================================== */
  function controleur(c, u, t, st) {
    var hp = st.hp, K = st.flash ? clair : meme;
    var NOIR = K('#131a2b'), NOIR2 = K('#27324f'), GIVRE = K('#9fb0d0'), GLACE = '#d6ebff', ROUGE = K('#b8323f'), BLEU = K('#26335c');
    c.save(); c.scale(u, u);
    if (u < 22) {
      P(c, NOIR, [-0.44, -0.12, 0.44, -0.12, 0.1, -1.1, -0.1, -1.1]);
      R(c, NOIR, -0.08, -0.14, 0.16, 0.14);
      R(c, ROUGE, -0.2, -1.22, 0.4, 0.12); R(c, BLEU, -0.16, -1.3, 0.32, 0.09);
      D(c, GLACE, [-0.08, -0.98, 0.055, 0.08, -0.98, 0.055]);
      c.restore(); return;
    }
    c.rotate(Math.sin(t * 2.2) * 0.03);
    var pas = Math.sin(t * 2.2);
    // pieds de racines
    P(c, K('#2b1f1c'), [-0.2, -0.2, -0.04, -0.2, -0.06, -0.01 - Math.max(0, pas) * 0.04, -0.26, -0.01 - Math.max(0, pas) * 0.04]);
    P(c, K('#2b1f1c'), [0.2, -0.2, 0.04, -0.2, 0.06, -0.01 - Math.max(0, -pas) * 0.04, 0.26, -0.01 - Math.max(0, -pas) * 0.04]);
    // bras à la lanterne (droite) et bras ballant (gauche)
    L(c, NOIR, 0.07, [0.2, -0.82, 0.4, -0.72, 0.42, -0.56]);
    L(c, NOIR, 0.07, [-0.2, -0.82, -0.4, -0.7, -0.43, -0.5]);
    S(c, NOIR, 0.035, [-0.43, -0.5, -0.47, -0.42, -0.43, -0.5, -0.41, -0.41, -0.43, -0.5, -0.38, -0.44]);
    // manteau : trois étages larges
    P(c, NOIR, [-0.45, -0.14, 0.45, -0.14, 0.12, -0.66, -0.12, -0.66]);
    P(c, NOIR, [-0.38, -0.5, 0.38, -0.5, 0.1, -0.94, -0.1, -0.94]);
    P(c, NOIR, [-0.3, -0.82, 0.3, -0.82, 0.12, -1.16, -0.12, -1.16]);
    T(c, NOIR2, [-0.45, -0.14, -0.2, -0.14, -0.12, -0.66, -0.38, -0.5, -0.17, -0.5, -0.1, -0.94, -0.3, -0.82, -0.13, -0.82, -0.12, -1.16]);
    // givre aux pointes
    T(c, GIVRE, [-0.45, -0.14, -0.33, -0.14, -0.39, -0.24, 0.45, -0.14, 0.33, -0.14, 0.39, -0.24, -0.38, -0.5, -0.27, -0.5, -0.33, -0.59, 0.38, -0.5, 0.27, -0.5, 0.33, -0.59, 0.3, -0.82, 0.21, -0.82, 0.26, -0.9, -0.3, -0.82, -0.21, -0.82, -0.26, -0.9]);
    // boutons d'uniforme
    D(c, K('#c9963c'), [0, -0.76, 0.024, 0, -0.6, 0.024, 0, -0.44, 0.024]);
    // lanterne éteinte, qui pend
    var bal = Math.sin(t * 2.2 + 1) * 0.03;
    L(c, '#0b0e18', 0.018, [0.42, -0.56, 0.42 + bal, -0.47]);
    R(c, '#0b0e18', 0.35 + bal, -0.47, 0.14, 0.035);
    R(c, hp > 0.5 ? K('#56658a') : '#1a2033', 0.365 + bal, -0.435, 0.11, 0.15);
    if (hp <= 0.5) T(c, K('#56658a'), [0.365 + bal, -0.285, 0.365 + bal, -0.38, 0.42 + bal, -0.285, 0.475 + bal, -0.285, 0.475 + bal, -0.35, 0.44 + bal, -0.285]);
    S(c, '#0b0e18', 0.018, [0.365 + bal, -0.435, 0.365 + bal, -0.285, 0.475 + bal, -0.435, 0.475 + bal, -0.285, 0.42 + bal, -0.435, 0.42 + bal, -0.285]);
    R(c, '#0b0e18', 0.35 + bal, -0.29, 0.14, 0.035);
    // visage dans l'ombre de la visière
    P(c, '#070a12', [-0.15, -1.12, 0.15, -1.12, 0.13, -0.96, -0.13, -0.96]);
    D(c, GLACE, hp > 0.35 ? [-0.065, -1.045, 0.028, 0.065, -1.045, 0.028] : [-0.065, -1.045, 0.028]);
    // casquette
    c.save();
    if (hp < 0.5) { c.translate(0.02, -1.13); c.rotate(0.22); c.translate(0, 1.13); }
    P(c, '#070a12', [-0.21, -1.12, 0.21, -1.12, 0.17, -1.16, -0.17, -1.16]);
    R(c, ROUGE, -0.165, -1.215, 0.33, 0.06);
    P(c, BLEU, [-0.165, -1.21, 0.165, -1.21, 0.2, -1.3, -0.2, -1.3]);
    D(c, K('#ff8a3c'), [0, -1.185, 0.026]);
    c.restore();
    // souffle froid
    var s = (t * 0.55) % 1;
    c.globalAlpha = 0.75 * (1 - s);
    D(c, GLACE, [-0.12 - s * 0.26, -0.99 + s * 0.06, 0.05 + s * 0.07, -0.2 - s * 0.24, -0.93 + s * 0.14, 0.035 + s * 0.05, -0.06 - s * 0.2, -0.93 + s * 0.2, 0.03 + s * 0.04]);
    c.globalAlpha = 1;
    // usure : accrocs dans le manteau
    if (hp < 0.75) T(c, K('#3a4668'), [0.14, -0.4, 0.3, -0.3, 0.19, -0.24, 0.02, -0.92, 0.12, -0.86, 0.04, -0.8]);
    if (hp < 0.5) { T(c, K('#3a4668'), [-0.3, -0.36, -0.14, -0.3, -0.26, -0.2]); S(c, K('#4a3226'), 0.03, [0.18, -0.36, 0.26, -0.27, -0.25, -0.33, -0.17, -0.26]); }
    if (hp < 0.35) { T(c, K('#3a4668'), [-0.2, -0.72, -0.06, -0.66, -0.16, -0.56, 0.2, -0.64, 0.3, -0.56, 0.2, -0.52]); S(c, K('#4a3226'), 0.03, [-0.17, -0.68, -0.1, -0.6, 0.22, -0.6, 0.27, -0.55]); }
    c.restore();
  }

  /* NOËL — route 3 : réverbère couché (bar) */
  function reverbere(c, w, h, t, st) {
    c.save(); if (st.hit) c.globalAlpha = 0.55;
    var a = Math.min(h, w / 6), xg = -w / 2, xd = w / 2, i;
    var xs = xg + 1.2 * a, xe = xd - 2.3 * a, ys = -0.8 * a, ye = -0.74 * a;
    // éclats de verre givré au sol
    var ecl = [], n = Math.max(3, Math.min(9, Math.round(w / (2.5 * a))));
    for (i = 0; i < n; i++) {
      var ex = xd - 0.4 * a - hach(i) * Math.min(w * 0.45, 5.5 * a), ey = (hach(i + 5) - 0.35) * 0.5 * a, es = (0.14 + hach(i + 11) * 0.2) * a;
      ecl.push(ex, ey, ex + es * 1.3, ey - es * 0.5, ex + es * 0.4, ey + es * 0.5);
    }
    T(c, '#d6ebff', ecl);
    // socle arraché
    P(c, '#0e1220', [xg, 0.15 * a, xg + 0.1 * a, -1.5 * a, xg + 1.15 * a, -1.3 * a, xg + 1.3 * a, 0.15 * a]);
    P(c, '#27324f', [xg + 0.1 * a, -1.5 * a, xg + 1.15 * a, -1.3 * a, xg + 1.05 * a, -1.0 * a, xg + 0.2 * a, -1.15 * a]);
    // fût
    L(c, '#0e1220', 0.8 * a, [xs, ys, xe, ye]);
    L(c, '#3d4c72', 0.2 * a, [xs, ys - 0.2 * a, xe, ye - 0.2 * a]);
    // bagues et neige posée, répétées le long du fût
    var bag = [], nei = [], m = Math.max(1, Math.min(8, Math.round((xe - xs) / (3.2 * a))));
    for (i = 0; i < m; i++) {
      var f = (i + 0.5) / m, bx = xs + (xe - xs) * f, by = ys + (ye - ys) * f;
      bag.push(bx, by - 0.5 * a, bx, by + 0.5 * a);
      nei.push(bx + 0.5 * a, by - 0.46 * a, bx + (0.5 + 1.1 * Math.min(1, (xe - xs) / (m * 2.4 * a))) * a, by - 0.46 * a);
    }
    S(c, '#27324f', 0.2 * a, bag);
    S(c, '#eef4ff', 0.26 * a, nei);
    // tête de lanterne, vitres crevées
    var lx = xd - 1.3 * a, ly = -0.78 * a;
    c.save(); c.translate(lx, ly); c.scale(1.3, 1.3); c.translate(-lx, -ly);
    P(c, '#0e1220', [lx - 0.95 * a, ly, lx - 0.45 * a, ly - 0.72 * a, lx + 0.6 * a, ly - 0.55 * a, lx + 0.95 * a, ly, lx + 0.6 * a, ly + 0.55 * a, lx - 0.45 * a, ly + 0.72 * a]);
    P(c, '#56658a', [lx - 0.32 * a, ly - 0.48 * a, lx + 0.5 * a, ly - 0.36 * a, lx + 0.5 * a, ly + 0.36 * a, lx - 0.32 * a, ly + 0.48 * a]);
    P(c, '#070a12', [lx - 0.2 * a, ly - 0.3 * a, lx + 0.12 * a, ly - 0.12 * a, lx + 0.36 * a, ly - 0.24 * a, lx + 0.26 * a, ly + 0.2 * a, lx - 0.05 * a, ly + 0.1 * a, lx - 0.22 * a, ly + 0.34 * a]);
    S(c, '#0e1220', 0.1 * a, [lx + 0.1 * a, ly - 0.44 * a, lx + 0.1 * a, ly + 0.44 * a]);
    P(c, '#0e1220', [lx + 0.95 * a, ly - 0.2 * a, lx + 1.15 * a, ly, lx + 0.95 * a, ly + 0.2 * a]);
    // une dernière braise dans la mèche
    c.globalAlpha = (st.hit ? 0.55 : 1) * (0.45 + 0.4 * Math.sin(t * 3));
    D(c, '#ff8a3c', [lx - 0.02 * a, ly, 0.1 * a]);
    c.restore();
    c.restore();
  }

  /* =====================================================================
     ZOMBIES — route 1 : L'Emmuré (sleeper)
     ===================================================================== */
  function emmure(c, u, t, st) {
    var run = st.mode === 'run', hp = st.hp, K = st.flash ? clair : meme;
    var ROUILLE = K('#6b3b26'), ROUILLE2 = K('#8a5234'), FER = K('#2b2a2c'), PEAU = K('#9aa291'), OEIL = '#e8d24a';
    c.save(); c.scale(u, u);
    if (!run) {
      // la caisse de wagon, porte fermée, qui tremble
      var coup = Math.sin(t * 2.6) > 0.25 ? Math.sin(t * 43) * 0.014 : 0;
      c.translate(coup, 0);
      if (u < 22) {
        R(c, ROUILLE, -0.4, -1.12, 0.8, 1.12); R(c, FER, -0.4, -1.12, 0.8, 0.12);
        R(c, '#0c0b0c', -0.26, -0.82, 0.52, 0.13); D(c, OEIL, [-0.1, -0.755, 0.05, 0.1, -0.755, 0.05]);
        c.restore(); return;
      }
      R(c, FER, -0.43, -1.16, 0.86, 1.16);
      R(c, ROUILLE, -0.38, -1.06, 0.76, 1.0);
      R(c, ROUILLE2, -0.38, -1.06, 0.16, 1.0);
      S(c, FER, 0.02, [-0.22, -1.06, -0.22, -0.06, -0.02, -1.06, -0.02, -0.06, 0.18, -1.06, 0.18, -0.06]);
      R(c, K('#8f8f8a'), -0.45, -1.2, 0.9, 0.07);                         // cendre sur le toit
      R(c, FER, -0.43, -0.14, 0.86, 0.14);
      S(c, FER, 0.05, [-0.38, -0.38, 0.38, -0.38]);                        // barre de verrou
      R(c, K('#b9a23a'), 0.2, -0.45, 0.1, 0.14);                           // cadenas
      // lucarne : deux yeux
      R(c, '#0c0b0c', -0.26, -0.86, 0.52, 0.14);
      S(c, FER, 0.02, [-0.09, -0.86, -0.09, -0.72, 0.09, -0.86, 0.09, -0.72]);
      var cl = Math.sin(t * 1.3) > 0.93 ? 0 : 1;
      if (cl) D(c, OEIL, hp > 0.35 ? [-0.17, -0.79, 0.028, -0.01, -0.79, 0.028] : [-0.17, -0.79, 0.028]);
      // doigts au bord de la porte
      S(c, PEAU, 0.032, [-0.22, -0.6, -0.16, -0.6, -0.22, -0.55, -0.15, -0.55, -0.22, -0.5, -0.16, -0.5]);
      // griffures
      S(c, K('#c9b9a0'), 0.012, [0.0, -0.66, 0.1, -0.5, 0.04, -0.67, 0.14, -0.51, 0.08, -0.68, 0.18, -0.52]);
      // usure : planches crevées
      if (hp < 0.75) P(c, '#0c0b0c', [0.2, -1.0, 0.33, -1.0, 0.3, -0.9, 0.36, -0.8, 0.22, -0.74]);
      if (hp < 0.55) { P(c, '#0c0b0c', [-0.36, -0.3, -0.24, -0.34, -0.2, -0.2, -0.3, -0.12, -0.36, -0.18]); S(c, PEAU, 0.03, [-0.3, -0.22, -0.22, -0.26]); }
      if (hp < 0.35) P(c, '#0c0b0c', [-0.02, -0.34, 0.16, -0.3, 0.14, -0.14, 0.02, -0.1, -0.04, -0.2]);
      c.restore(); return;
    }
    // sorti : il sprinte
    var JEAN = K('#2f3438'), VESTE = K('#4a4f45'), TACHE = K('#3a1c18');
    if (u < 22) {
      c.rotate(0.12);
      R(c, JEAN, -0.16, -0.5, 0.32, 0.5); R(c, VESTE, -0.24, -1.0, 0.48, 0.55);
      E(c, PEAU, 0, -1.13, 0.16, 0.16); S(c, ROUILLE2, 0.1, [-0.36, -0.98, 0.36, -0.8]);
      D(c, OEIL, [0, -1.14, 0.06]);
      c.restore(); return;
    }
    var p = Math.sin(t * 15), q = Math.cos(t * 15);
    c.translate(0, -Math.abs(q) * 0.03);
    // jambes
    L(c, JEAN, 0.11, [-0.09, -0.52, -0.13 - p * 0.1, -0.27, -0.1 - p * 0.16, -0.02 - Math.max(0, p) * 0.08]);
    L(c, JEAN, 0.11, [0.09, -0.52, 0.13 + p * 0.1, -0.27, 0.1 + p * 0.16, -0.02 - Math.max(0, -p) * 0.08]);
    // bras arrière
    if (hp > 0.5) { L(c, PEAU, 0.075, [0.2, -0.93, 0.36, -0.8 + p * 0.06, 0.4, -0.6 + p * 0.1]); }
    else { L(c, PEAU, 0.075, [0.2, -0.93, 0.3, -0.86]); D(c, TACHE, [0.31, -0.85, 0.045]); }
    // torse
    P(c, VESTE, [-0.24, -1.0, 0.24, -1.0, 0.2, -0.5, 0.06, -0.44, -0.04, -0.52, -0.2, -0.46]);
    P(c, K('#5d6356'), [-0.24, -1.0, -0.06, -1.0, -0.1, -0.5, -0.2, -0.46]);
    // planche de la porte encore en travers des épaules
    P(c, ROUILLE, [-0.42, -1.04, 0.3, -0.84, 0.28, -0.74, -0.44, -0.94]);
    P(c, ROUILLE2, [-0.42, -1.04, 0.3, -0.84, 0.295, -0.81, -0.425, -1.01]);
    T(c, ROUILLE, [0.28, -0.84, 0.4, -0.86, 0.3, -0.78, 0.28, -0.8, 0.38, -0.76, 0.28, -0.74]);
    // bras avant, tendu
    L(c, PEAU, 0.08, [-0.2, -0.93, -0.3, -0.72 - p * 0.05, -0.22, -0.52 - p * 0.08]);
    S(c, PEAU, 0.03, [-0.22, -0.52 - p * 0.08, -0.17, -0.46 - p * 0.08, -0.22, -0.52 - p * 0.08, -0.23, -0.44 - p * 0.08]);
    // tête
    E(c, PEAU, 0, -1.14, 0.15, 0.16);
    P(c, K('#3d4238'), [-0.15, -1.18, -0.08, -1.3, 0.06, -1.31, 0.15, -1.2, 0.08, -1.24, -0.02, -1.21]);
    P(c, '#140d0c', [-0.07, -1.09, 0.07, -1.09, 0.05, -1.0, -0.05, -1.0]);
    D(c, OEIL, hp > 0.35 ? [-0.06, -1.16, 0.026, 0.06, -1.16, 0.026] : [-0.06, -1.16, 0.026]);
    // usure : taches sombres, déjà sèches
    if (hp < 0.75) D(c, TACHE, [0.08, -0.72, 0.06, 0.12, -0.63, 0.035]);
    if (hp < 0.55) { D(c, TACHE, [-0.1, -0.6, 0.05]); P(c, TACHE, [-0.02, -0.66, 0.04, -0.52, 0.0, -0.44, -0.05, -0.54]); }
    if (hp < 0.35) P(c, TACHE, [0.02, -1.22, 0.14, -1.18, 0.13, -1.06, 0.06, -1.1]);
    c.restore();
  }

  /* ZOMBIES — route 1 : aiguille relevée (bar) */
  function aiguille(c, w, h, t, st) {
    c.save(); if (st.hit) c.globalAlpha = 0.55;
    var a = Math.min(h, w / 6), xg = -w / 2, xd = w / 2, i;
    var x1 = xg + 1.3 * a, y1 = -0.75 * a, x2 = xd - 0.2 * a, y2 = -1.3 * a;
    // traverses qui calent la lame
    var n = Math.max(2, Math.min(9, Math.round(w / (3 * a)))), cal = [], tete = [];
    for (i = 0; i < n; i++) {
      var f = (i + 0.5) / n, x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f;
      cal.push(x, 0.1 * a, x, y + 0.2 * a);
      tete.push(x - 0.32 * a, y + 0.28 * a, x + 0.32 * a, y + 0.28 * a);
    }
    S(c, '#2a211c', 0.46 * a, cal);
    S(c, '#4a3a30', 0.2 * a, tete);
    R(c, '#1d1a19', xg, 0.02 * a, w, 0.2 * a);
    // la lame de rail : patin rouillé, âme sombre, champignon poli
    L(c, '#6b3b26', 0.2 * a, [x1, y1 + 0.3 * a, x2 - 0.5 * a, y2 + 0.3 * a]);
    L(c, '#2b2a2c', 0.34 * a, [x1, y1 + 0.08 * a, x2 - 0.25 * a, y2 + 0.08 * a]);
    P(c, '#8d9298', [x1 - 0.1 * a, y1 - 0.26 * a, x2, y2 - 0.1 * a, x2, y2 - 0.02 * a, x1 - 0.1 * a, y1 - 0.02 * a]);
    S(c, '#c9cdd2', 0.05 * a, [x1, y1 - 0.2 * a, x2 - 0.3 * a, y2 - 0.08 * a]);
    // cendre sur le rail
    var cen = [];
    for (i = 0; i < n; i++) { var g = (i + 0.2) / n, cx = x1 + (x2 - x1) * g, cy = y1 + (y2 - y1) * g - 0.3 * a; cen.push(cx, cy, cx + 0.7 * a, cy - 0.7 * a * (y1 - y2) / Math.max(1, x2 - x1)); }
    S(c, '#8f8f8a', 0.1 * a, cen);
    // levier d'aiguillage et sa cible
    L(c, '#2b2a2c', 0.16 * a, [xg + 0.6 * a, 0.1 * a, xg + 0.6 * a, -1.15 * a]);
    P(c, '#2b2a2c', [xg + 0.05 * a, 0.15 * a, xg + 1.15 * a, 0.15 * a, xg + 0.95 * a, -0.25 * a, xg + 0.25 * a, -0.25 * a]);
    D(c, '#d9b628', [xg + 0.6 * a, -1.2 * a, 0.42 * a]);
    P(c, '#1d1a19', [xg + 0.3 * a, -1.34 * a, xg + 0.9 * a, -1.06 * a, xg + 0.86 * a, -0.96 * a, xg + 0.24 * a, -1.26 * a]);
    c.restore();
  }

  /* =====================================================================
     ZOMBIES — route 2 : Le Grimpeur (zigzag)
     ===================================================================== */
  function grimpeur(c, u, t, st) {
    var d = st.dir < 0 ? -1 : 1, hp = st.hp, K = st.flash ? clair : meme;
    var PEAU = K('#a3ad93'), PEAU2 = K('#7f8a73'), FROC = K('#33403f'), ROUILLE = K('#7a4a2e'), SANG = K('#a8262a');
    c.save(); c.scale(u, u);
    c.rotate(d * 0.15 + Math.sin(t * 12) * 0.03);
    if (u < 22) {
      R(c, FROC, -0.09, -0.55, 0.18, 0.55); R(c, PEAU2, -0.13, -1.0, 0.26, 0.5);
      E(c, PEAU, d * 0.04, -1.14, 0.13, 0.14);
      S(c, PEAU, 0.08, [0, -0.92, d * 0.34, -1.05, 0, -0.85, d * 0.32, -0.75]);
      D(c, SANG, [d * 0.35, -1.05, 0.07, d * 0.33, -0.75, 0.07]);
      c.restore(); return;
    }
    var p = Math.sin(t * 16);
    // longues jambes
    L(c, FROC, 0.085, [-0.06, -0.56, -0.12 - p * 0.1, -0.28, -0.08 - p * 0.18, -0.02 - Math.max(0, p) * 0.07]);
    L(c, FROC, 0.085, [0.06, -0.56, 0.12 + p * 0.1, -0.28, 0.08 + p * 0.18, -0.02 - Math.max(0, -p) * 0.07]);
    // bras du fond
    if (hp > 0.5) {
      L(c, PEAU2, 0.055, [-d * 0.1, -0.95, d * 0.14, -1.1, d * 0.31, -1.12 + p * 0.03]);
      S(c, SANG, 0.03, [d * 0.31, -1.12 + p * 0.03, d * 0.37, -1.19, d * 0.31, -1.12 + p * 0.03, d * 0.39, -1.12, d * 0.31, -1.12 + p * 0.03, d * 0.36, -1.05]);
    } else { L(c, PEAU2, 0.055, [-d * 0.1, -0.95, d * 0.06, -1.04]); D(c, SANG, [d * 0.07, -1.045, 0.04]); }
    // torse maigre, chemise en lambeaux
    P(c, PEAU2, [-0.13, -1.0, 0.13, -1.0, 0.1, -0.52, -0.1, -0.52]);
    P(c, K('#c9c3ae'), [-0.13, -1.0, 0.13, -1.0, 0.12, -0.7, 0.05, -0.6, 0.0, -0.72, -0.06, -0.58, -0.12, -0.68]);
    S(c, PEAU, 0.014, [-0.07, -0.66, 0.07, -0.66, -0.06, -0.61, 0.06, -0.61]);   // côtes
    // bout de corde d'assurance à la taille
    R(c, ROUILLE, -0.11, -0.56, 0.22, 0.05);
    L(c, ROUILLE, 0.022, [-d * 0.08, -0.52, -d * 0.16, -0.36 + p * 0.03, -d * 0.12, -0.24]);
    // tête, mâchoire ouverte
    E(c, PEAU, d * 0.05, -1.13, 0.115, 0.13);
    P(c, '#160c0c', [d * 0.0, -1.1, d * 0.13, -1.1, d * 0.11, -1.0, d * 0.03, -1.01]);
    D(c, '#f1eedc', hp > 0.35 ? [d * 0.03, -1.16, 0.022, d * 0.11, -1.16, 0.022] : [d * 0.11, -1.16, 0.022]);
    // bras de devant, mains en avant, rouges
    L(c, PEAU, 0.06, [d * 0.08, -0.93, d * 0.22, -0.8, d * 0.33, -0.82 - p * 0.03]);
    S(c, SANG, 0.032, [d * 0.33, -0.82 - p * 0.03, d * 0.4, -0.88, d * 0.33, -0.82 - p * 0.03, d * 0.41, -0.8, d * 0.33, -0.82 - p * 0.03, d * 0.38, -0.73]);
    D(c, SANG, [d * 0.33, -0.82 - p * 0.03, 0.035]);
    // usure : sang frais
    if (hp < 0.75) { D(c, SANG, [-d * 0.04, -0.84, 0.045]); S(c, SANG, 0.022, [-d * 0.04, -0.84, -d * 0.05, -0.7]); }
    if (hp < 0.55) { D(c, SANG, [d * 0.06, -0.62, 0.04, -d * 0.09, -0.4, 0.035]); S(c, SANG, 0.022, [d * 0.06, -0.62, d * 0.07, -0.5]); }
    if (hp < 0.35) P(c, SANG, [-d * 0.07, -1.2, d * 0.0, -1.25, d * 0.02, -1.14, -d * 0.04, -1.1]);
    c.restore();
  }

  /* ZOMBIES — route 2 : travée manquante (row) */
  function travee(c, w, h, t, st) {
    c.save(); if (st.hit) c.globalAlpha = 0.55;
    var side = st.side < 0 ? -1 : 1, xg = -w / 2, xd = w / 2, i, x;
    var n = Math.max(2, Math.min(16, Math.round(w / (1.6 * h)))), pas = w / n;
    var yh = -1.5 * h, yb = 0.55 * h;
    function trou(col, dy, marge) {
      c.fillStyle = col; c.beginPath(); c.moveTo(xg, yh + dy);
      for (i = 1; i <= n; i++) c.lineTo(xg + i * pas - (i < n ? pas * 0.5 * hach(i) : 0), yh + dy + (i < n ? (hach(i + 4) - 0.5) * 0.5 * h : 0));
      c.lineTo(xd, yb - marge);
      for (i = n - 1; i >= 0; i--) c.lineTo(xg + i * pas + (i > 0 ? pas * 0.5 * hach(i + 8) : 0), yb - marge + (i > 0 ? (hach(i + 13) - 0.5) * 0.4 * h : 0));
      c.closePath(); c.fill();
    }
    trou('#4a4d4f', 0, 0);                    // tranche de béton du bord du fond
    trou('#232526', 0.3 * h, 0);
    trou('#050506', 0.55 * h, 0.12 * h);       // le vide
    // fers à béton tordus qui dépassent du bord du fond
    var fers = [];
    for (i = 0; i < n; i++) { x = xg + (i + 0.3 + hach(i + 20) * 0.4) * pas; fers.push(x, yh + 0.35 * h, x + (hach(i + 2) - 0.5) * 0.8 * h, yh + (0.9 + hach(i + 6) * 0.7) * h); }
    S(c, '#7a4a2e', Math.max(1, 0.09 * h), fers);
    // traînée rouge au bord du devant
    var sang = [];
    for (i = 1; i < n; i += 3) { x = xg + i * pas; sang.push(x, yb + 0.05 * h, x + 0.5 * h, yb + 0.05 * h); }
    S(c, '#8e1f22', Math.max(1, 0.12 * h), sang);
    // garde-corps arraché, dressé au bord du passage (et au bout opposé si la pièce est longue)
    function garde(gx, sens) {
      L(c, '#2c3a36', Math.max(1.5, 0.3 * h), [gx, yh + 0.3 * h, gx + sens * 0.2 * h, -2.6 * h, gx + sens * 0.9 * h, -3.9 * h]);
      L(c, '#5f7a6c', Math.max(1, 0.1 * h), [gx - 0.08 * h, yh + 0.2 * h, gx + sens * 0.12 * h, -2.6 * h, gx + sens * 0.8 * h, -3.85 * h]);
      L(c, '#7a4a2e', Math.max(1.5, 0.22 * h), [gx + sens * 0.2 * h, -2.6 * h, gx + sens * 1.5 * h, -2.2 * h, gx + sens * 2.3 * h, -1.2 * h]);
      P(c, '#d9b628', [gx + sens * 0.5 * h, -3.9 * h, gx + sens * 1.3 * h, -4.0 * h, gx + sens * 1.25 * h, -3.4 * h, gx + sens * 0.6 * h, -3.3 * h]);
      P(c, '#1d1a19', [gx + sens * 0.72 * h, -3.93 * h, gx + sens * 0.95 * h, -3.96 * h, gx + sens * 0.82 * h, -3.33 * h, gx + sens * 0.68 * h, -3.31 * h]);
    }
    if (w > 3 * h) garde(-side * (w / 2 - 0.4 * h), side);
    if (w > 9 * h) garde(side * (w / 2 - 0.4 * h), -side);
    // rail qui pend dans le vide, avec ses traverses
    if (w > 6 * h) {
      var rx = side * w * 0.12;
      L(c, '#6b3b26', Math.max(1.5, 0.2 * h), [rx - 1.6 * h, yh + 0.25 * h, rx - 0.3 * h, yh + 0.9 * h, rx + 0.6 * h, yb - 0.5 * h]);
      S(c, '#2a211c', Math.max(1.5, 0.22 * h), [rx - 1.2 * h, yh + 0.2 * h, rx - 0.9 * h, yh + 0.85 * h, rx - 0.45 * h, yh + 0.55 * h, rx - 0.05 * h, yh + 1.25 * h]);
    }
    c.restore();
  }

  /* =====================================================================
     ZOMBIES — route 3 : L'Écorché ardent (aura)
     ===================================================================== */
  function ecorche(c, u, t, st) {
    var hp = st.hp, K = st.flash ? clair : meme;
    var CHAR = K('#1c1513'), CHAIR = K('#6e1d18'), CHAIR2 = K('#96302a'), OS = K('#d8cdb8'), BRAISE = '#ff5a2a', JAUNE = '#ffc24a';
    var feu = 0.6 + 0.4 * Math.sin(t * 9) * Math.sin(t * 5.3);
    c.save(); c.scale(u, u);
    if (u < 22) {
      P(c, CHAR, [-0.3, 0, -0.42, -0.95, -0.14, -1.28, 0.14, -1.28, 0.42, -0.95, 0.3, 0]);
      D(c, CHAIR2, [0, -1.14, 0.13]);
      D(c, BRAISE, [0, -0.72, 0.19]); D(c, JAUNE, [0, -0.72, 0.09 * (0.6 + feu * 0.6)]);
      c.restore(); return;
    }
    var pas = Math.sin(t * 2.4);
    c.rotate(pas * 0.035);
    // jambes
    P(c, CHAR, [-0.26, -0.5, -0.04, -0.5, -0.07, -0.02 - Math.max(0, pas) * 0.04, -0.3, -0.02 - Math.max(0, pas) * 0.04]);
    P(c, CHAR, [0.26, -0.5, 0.04, -0.5, 0.07, -0.02 - Math.max(0, -pas) * 0.04, 0.3, -0.02 - Math.max(0, -pas) * 0.04]);
    T(c, CHAIR, [-0.24, -0.4, -0.1, -0.36, -0.2, -0.16, 0.22, -0.34, 0.1, -0.3, 0.2, -0.1]);
    // bras lourds
    L(c, CHAR, 0.15, [-0.34, -1.0, -0.42, -0.72, -0.38, -0.42 + pas * 0.03]);
    if (hp > 0.4) L(c, CHAR, 0.15, [0.34, -1.0, 0.42, -0.72, 0.38, -0.42 - pas * 0.03]);
    else { L(c, CHAR, 0.15, [0.34, -1.0, 0.4, -0.86]); D(c, BRAISE, [0.41, -0.83, 0.06]); S(c, OS, 0.035, [0.41, -0.83, 0.44, -0.74]); }
    S(c, CHAIR2, 0.04, [-0.43, -0.82, -0.41, -0.6, -0.36, -0.52, -0.37, -0.42 + pas * 0.03]);
    // torse
    P(c, CHAR, [-0.42, -1.08, -0.2, -1.2, 0.2, -1.2, 0.42, -1.08, 0.36, -0.62, 0.28, -0.44, -0.28, -0.44, -0.36, -0.62]);
    P(c, CHAIR, [-0.42, -1.08, -0.2, -1.2, -0.06, -1.2, -0.22, -0.98, -0.34, -0.7]);
    P(c, CHAIR, [0.3, -1.14, 0.42, -1.08, 0.38, -0.8, 0.28, -0.96]);
    // foyer dans la poitrine
    P(c, '#0a0605', [-0.21, -0.98, 0.21, -0.98, 0.25, -0.72, 0.15, -0.52, -0.15, -0.52, -0.25, -0.72]);
    E(c, BRAISE, 0, -0.72, 0.17, 0.17);
    E(c, JAUNE, 0.01, -0.7, 0.07 + feu * 0.05, 0.07 + feu * 0.05);
    // côtes à nu
    c.strokeStyle = OS; c.lineWidth = 0.032; c.lineCap = 'round'; c.beginPath();
    for (var i = 0; i < 4; i++) {
      var y = -0.93 + i * 0.105, r = 0.2 - i * 0.012;
      if (!(hp < 0.6 && i === 1)) { c.moveTo(-r, y); c.quadraticCurveTo(-r * 0.5, y + 0.07, -0.03, y + 0.03); }
      if (!(hp < 0.35 && i === 2)) { c.moveTo(r, y); c.quadraticCurveTo(r * 0.5, y + 0.07, 0.03, y + 0.03); }
    }
    c.moveTo(0, -0.98); c.lineTo(0, -0.58); c.stroke();
    // tête écorchée
    E(c, CHAIR2, 0, -1.17, 0.125, 0.135);
    P(c, OS, [-0.085, -1.12, 0.085, -1.12, 0.07, -1.03, -0.07, -1.03]);
    S(c, '#0a0605', 0.012, [-0.045, -1.12, -0.045, -1.035, 0, -1.12, 0, -1.035, 0.045, -1.12, 0.045, -1.035]);
    D(c, '#0a0605', [-0.055, -1.19, 0.036, 0.055, -1.19, 0.036]);
    D(c, feu > 0.5 ? JAUNE : BRAISE, [-0.055, -1.19, 0.017, 0.055, -1.19, 0.017]);
    // fissures incandescentes (de plus en plus nombreuses)
    var fis = [-0.36, -1.02, -0.3, -0.9, -0.3, -0.9, -0.34, -0.8, 0.14, -0.4, 0.2, -0.26];
    if (hp < 0.75) fis.push(0.34, -1.02, 0.3, -0.88, 0.3, -0.88, 0.35, -0.76, -0.2, -0.42, -0.16, -0.28);
    if (hp < 0.5) fis.push(-0.28, -0.6, -0.2, -0.48, 0.26, -0.62, 0.2, -0.5, -0.1, -1.26, -0.04, -1.2, -0.44, -0.66, -0.4, -0.54);
    if (hp < 0.35) fis.push(-0.24, -0.24, -0.18, -0.1, 0.22, -0.2, 0.26, -0.08, 0.1, -1.28, 0.08, -1.2);
    S(c, BRAISE, 0.024, fis);
    // flammèches
    var f1 = (t * 0.9) % 1, f2 = (t * 0.9 + 0.5) % 1;
    c.globalAlpha = 1 - f1; D(c, JAUNE, [-0.16 - f1 * 0.1, -1.1 - f1 * 0.22, 0.022]);
    c.globalAlpha = 1 - f2; D(c, BRAISE, [0.2 + f2 * 0.08, -1.05 - f2 * 0.24, 0.022]);
    c.globalAlpha = 1;
    c.restore();
  }

  /* ZOMBIES — route 3 : fosse ardente (bar) */
  function fosse(c, w, h, t, st) {
    c.save(); var al = st.hit ? 0.55 : 1; c.globalAlpha = al;
    var xg = -w / 2, xd = w / 2, i, x;
    var n = Math.max(3, Math.min(18, Math.round(w / (1.5 * h)))), pas = w / n;
    function bande(col, y1, y2, dec, amp) {
      c.fillStyle = col; c.beginPath(); c.moveTo(xg, y1);
      for (i = 1; i <= n; i++) c.lineTo(xg + i * pas, y1 + (i < n ? (hach(i + dec) - 0.5) * amp : 0));
      c.lineTo(xd, y2);
      for (i = n - 1; i >= 0; i--) c.lineTo(xg + i * pas, y2 + (i > 0 ? (hach(i + dec + 9) - 0.5) * amp : 0));
      c.closePath(); c.fill();
    }
    bande('#2a1a16', -0.62 * h, 0.5 * h, 0, 0.22 * h);      // lèvres de terre brûlée
    bande('#0c0707', -0.46 * h, 0.36 * h, 3, 0.16 * h);     // la tranchée
    bande('#b8321c', -0.28 * h, 0.24 * h, 5, 0.12 * h);     // lit de braises
    // braises vives, qui palpitent
    var vif = [], os = [], fl = [], fl2 = [];
    for (i = 0; i < n; i++) {
      x = xg + (i + 0.5) * pas;
      var b = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7);
      vif.push(x + (hach(i) - 0.5) * pas * 0.5, (hach(i + 2) - 0.5) * 0.24 * h, (0.1 + 0.12 * b) * h);
      var k = (0.7 + 0.75 * Math.abs(Math.sin(t * 6.5 + i * 2.3))) * h * (0.6 + hach(i + 7) * 0.5), lw = Math.min(pas * 0.42, 0.5 * h);
      var dx = Math.sin(t * 5 + i) * 0.14 * h;
      fl.push(x - lw, 0.05 * h, x + lw, 0.05 * h, x + dx, -k);
      fl2.push(x - lw * 0.5, 0.08 * h, x + lw * 0.5, 0.08 * h, x + dx * 0.6, -k * 0.55);
      if (i % 3 === 1) os.push(x - 0.3 * h, 0.44 * h, x + 0.25 * h, 0.36 * h);
    }
    D(c, '#ff8a3c', vif);
    c.globalAlpha = al * 0.9;
    T(c, '#ff5a2a', fl); T(c, '#ffc24a', fl2);
    c.globalAlpha = al;
    S(c, '#d8cdb8', Math.max(1, 0.1 * h), os);              // os calcinés sur la lèvre
    // crochet et chaîne plantés au bout
    if (w > 5 * h) {
      L(c, '#2b2a2c', Math.max(1.5, 0.14 * h), [xg + 0.5 * h, 0.3 * h, xg + 0.5 * h, -1.35 * h, xg + 1.0 * h, -1.5 * h, xg + 1.15 * h, -1.15 * h]);
      L(c, '#2b2a2c', Math.max(1.5, 0.14 * h), [xd - 0.5 * h, 0.3 * h, xd - 0.5 * h, -1.35 * h, xd - 1.0 * h, -1.5 * h, xd - 1.15 * h, -1.15 * h]);
    }
    c.restore();
  }

  /* ---------- assemblage ---------- */
  (window.WORLD_FX = window.WORLD_FX || {}).neige = {
    noel: [
      { mon: { name: 'Bonhomme veilleur', hint: 'Éteins-le avant qu’il ne glisse sur toi', draw: bonhomme },
        obs: { name: 'Congère de toit', draw: congere } },
      { mon: { name: 'Sapin des rails', hint: 'Vise où il va : il zigzague', draw: sapinRails },
        obs: { name: 'Wagonnet renversé', draw: wagonnet } },
      { mon: { name: 'Le Contrôleur', hint: 'Éteins-le vite : son froid ralentit tes tirs', draw: controleur },
        obs: { name: 'Réverbère couché', draw: reverbere } }
    ],
    zombies: [
      { mon: { name: 'L’Emmuré', hint: 'Abats-le dans sa caisse avant qu’il sorte', draw: emmure },
        obs: { name: 'Aiguille relevée', draw: aiguille } },
      { mon: { name: 'Le Grimpeur', hint: 'Vise où il court : il change de bord', draw: grimpeur },
        obs: { name: 'Travée manquante', draw: travee } },
      { mon: { name: 'L’Écorché ardent', hint: 'Abats-le vite : sa chaleur freine tes tirs', draw: ecorche },
        obs: { name: 'Fosse ardente', draw: fosse } }
    ]
  };
})();
