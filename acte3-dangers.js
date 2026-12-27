/* Troisième acte : les dangers propres à chaque tronçon. Glace mince, torrents, vides entre deux wagons, train muet, passagers d'ombre.
   Chacun durcit une règle déjà connue du joueur. Réglages ici, fréquences dans A3.secs. */
const A3D = {
  mince: {tient: 1.6, alerte: 1.5, zx: .12, zy: 2.6, cout: 2},          // casse après 1,6 s sans bouger, puis 1,5 s d'alerte
  etroit: {len: 3, cout: 2}, wagon: {len: 3.4, cout: 2},               // un saut couvre environ 5 unités
  large: {len: 10, gue: .3, pousse: .34, cout: 2, rythme: .55},        // trop large pour un saut : il faut le gué
  fant: {loin: 20},                                                    // un passager d'ombre devient solide à moins de 20 unités
  saut: 4.6,                                                           // distance où « SAUTE ! » s'affiche
};
const a3Large = () => S.o.some(o => o.k === 'a3' && o.g === 'large' && o.d < S.y + 34 && o.d + o.len > S.y - 2);   // le vide attend que le gué soit passé
function a3Neuve(z) {   // chaque ennemi qui apparaît
  z.vu3 = 1; const f = S.a3.u.fant;
  if (f && (z.type === 'walker' || z.type === 'runner') && Math.random() < f) { z.fant = 1; z.mode = 'hidden'; z.hp *= .6; z.max = z.hp; }
}
function a3Hurt(z, dmg, src) {
  const a = S.a3;
  if (z.lecon && src !== z.lecon) dmg *= .008;   // leçon de l'allié : seule la nouvelle arme compte
  if (z.fant && z.mode === 'hidden') return 0;
  return z.type === 'boss' ? a3BossHurt(z, dmg) : dmg;
}
function a3Dangers(dt) {
  const a = S.a3, u = a.u, D = A3D;
  for (const z of S.z) if (z.fant) { if (z.vu > 0) z.vu -= dt; z.mode = z.d - S.y > D.fant.loin && !(z.vu > 0) ? 'hidden' : ''; }
  if (u.fant && !S.seen.fant && S.z.some(z => z.fant && z.d < S.y + 60)) { S.seen.fant = 1; S.banner = {text: 'Passagers d’ombre', sub: 'Intouchables de loin, fragiles de près', t: 2.6}; }
  // glace mince : de grandes plaques claires, séparées par de la glace solide
  if (u.mince) {
    for (const p of a.mince) p.d -= ADV * dt; if (a.mince.length && a.mince[0].d + a.mince[0].len < -14) a.mince.shift();
    a.nextMince -= ADV * dt;
    if (a.nextMince <= 0 && !S.fin && !a.bas) { const len = rnd(u.mince[0][0], u.mince[0][1]); a.mince.push({d: FAR, len, seed: Math.floor(rnd(0, 90))}); a.nextMince = len + rnd(u.mince[1][0], u.mince[1][1]); }
    const f = a.fr, sur = !airborne() && a.mince.some(p => p.d < S.y && p.d + p.len > S.y);
    if (sur && !S.seen.mince) { S.seen.mince = 1; S.banner = {text: 'Glace mince', sub: 'Ne reste pas en place', t: 2.4}; }
    if (!sur || Math.abs(S.x - f.x) > D.mince.zx || Math.abs(S.y - f.y) > D.mince.zy) { f.x = S.x; f.y = S.y; f.still = 0; }
    else if ((f.still += dt) > D.mince.tient + D.mince.alerte) {
      f.still = 0; S.shake = .4; splat(S.x, S.y, '#d8e4e6', 10); sfx('boom'); floater('Crac !', S.x, S.y + 3, '#f0e6b8'); a3Tombe(a3Cout(D.mince.cout), S.y);
      S.o.push({k: 'trou', d: S.y, d0: S.y, x: S.x, w: .24, seed: 7, hit: true}); a.casse = (a.casse || 0) + 1;
    }
    a.crac = clamp((f.still - D.mince.tient) / D.mince.alerte, 0, 1);
  }
  // torrents, trous et vides entre wagons
  if (!u.haz || (a.nextHaz -= dt) > 0 || S.fin || a3Quiet()) return;
  const devant = d => S.o.some(o => o.k !== 'train' && o.d > FAR - d) || S.g.some(g => g.d > FAR - 14);
  if (devant(20)) { a.nextHaz = .6; return; }
  let r = Math.random() * Object.values(u.haz).reduce((x, y) => x + y, 0), g; for (const k in u.haz) { g = k; if ((r -= u.haz[k]) <= 0) break; }
  if (g === 'large' && S.boss) g = 'etroit'; else if (g === 'large' && S.nextGate - S.t < 3) { a.nextHaz = .8; return; }
  a.nextHaz = rnd(u.hazT[0], u.hazT[1]) * (S.boss ? 1.6 : 1); S.nextObs = Math.max(S.nextObs, S.t + 2.6);
  if (g === 'trou') { spawnTrou(); return; }
  const o = {k: 'a3', g, d: FAR, d0: FAR, len: D[g].len, seed: Math.floor(rnd(0, 90))};
  if (g === 'large') { o.gue = rnd(-.58, .58); o.dir = Math.random() < .5 ? -1 : 1; o.tick = 0; S.nextGate = Math.max(S.nextGate, S.t + 4); }
  S.o.push(o);
}
function a3ObsStep(o, dt, R) {
  o.d -= ADV * dt; o.d0 = o.d; const D = A3D[o.g], dans = S.y > o.d + .4 && S.y < o.d + o.len - .5;
  if (dans && o.g !== 'large' && !o.hit && !airborne()) { o.hit = true; if (o.g !== 'wagon') splat(S.x, S.y, '#b9c3b4', 12); a3Tombe(a3Cout(D.cout), S.y); }
  if (o.g === 'large' && dans) {
    const dv = o.dir * D.pousse * dt; S.tx = clamp(S.tx + dv, -.88, .88); if (drag) drag.tx = clamp(drag.tx + dv, -.88, .88);   // le courant pousse aussi le point d'appui du doigt
    if (!airborne() && Math.abs(S.x - o.gue) > D.gue && (o.tick -= dt) <= 0) { o.tick = D.rythme; splat(S.x, S.y, '#b9c3b4', 12); a3Tombe(o.hit ? 2 : a3Cout(D.cout), S.y); o.hit = true; }
  }
  if (!S.seen[o.g] && o.d < S.y + 55) { S.seen[o.g] = 1; S.banner = {etroit: {text: 'Torrent', sub: 'Saute-le', t: 2.4}, large: {text: 'Torrent large', sub: 'Passe par le gué de planches', t: 2.8}, wagon: {text: 'Plus de toit !', sub: 'Saute d’un wagon à l’autre', t: 2.4}}[o.g]; }
  if (o.d + o.len < -14) { o.dead = true; if (!o.hit) S.use.esquive++; }
}

/* ---------- dessin ---------- */
function a3SolDangers(t) {   // au ras du sol, avant tout le reste
  const a = S.a3;
  for (const p of a.mince) {   // lueur pâle sous la glace, fissures sombres
    if (p.d > FAR) continue; const d1 = Math.min(FAR, p.d + p.len);
    ctx.fillStyle = 'rgba(240,230,184,.4)'; quad(-1.04, 1.04, d1, p.d); ctx.fillStyle = 'rgba(240,230,184,.26)'; quad(-.6, .6, d1, p.d);
    ctx.strokeStyle = 'rgba(23,36,43,.7)';
    for (let i = 0; i < 9; i++) { let d = p.d + p.len * (i + .3) / 9, x = winterNoise(p.seed + i) * 1.8 - .9; if (d > FAR) continue; ctx.lineWidth = Math.max(.7, 2 * sc(d)); ctx.beginPath(); ctx.moveTo(px(x, sc(d)), py(sc(d))); for (let j = 0; j < 3; j++) { x += (winterNoise(p.seed + i * 5 + j) - .5) * .4; d += 1.6; ctx.lineTo(px(x, sc(d)), py(sc(d))); } ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,250,224,.75)'; ctx.lineWidth = 1.5; for (const d of [p.d, d1]) if (d > -12) { const s = sc(d); ctx.beginPath(); ctx.moveTo(px(-1.04, s), py(s)); ctx.lineTo(px(1.04, s), py(s)); ctx.stroke(); }
  }
  for (const o of S.o) if (o.k === 'a3' && o.d < FAR) {
    const d1 = Math.min(FAR, o.d + o.len), s0 = sc(o.d), s1 = sc(d1), saut = o.g !== 'large';
    if (o.g === 'wagon') {   // le vide entre deux toits, l'attelage au milieu
      ctx.fillStyle = '#0b0c12'; quad(-1.16, 1.16, d1, o.d); ctx.fillStyle = '#4a4640'; quad(-.09, .09, d1, o.d);
      ctx.fillStyle = '#5d6660'; ctx.fillRect(px(-1.1, s1), py(s1) - half * .015 * s1, px(1.1, s1) - px(-1.1, s1), half * .045 * s1);
    } else {
      ctx.fillStyle = '#17242b'; quad(-1.5, 1.5, d1 + .5, o.d - .5); ctx.fillStyle = '#b9c3b4'; quad(-1.5, 1.5, d1, o.d);
      ctx.strokeStyle = 'rgba(255,255,255,.65)'; const dir = o.dir || 1;
      for (let i = 0; i < o.len * 3; i++) { const d = o.d + (i + .5) / 3, s = sc(d), x = ((winterNoise(o.seed + i) + dir * t * .55) % 1 + 1) % 1 * 2.8 - 1.4; if (d > d1) break; ctx.lineWidth = Math.max(1, 2.5 * s); ctx.beginPath(); ctx.moveTo(px(x, s), py(s)); ctx.lineTo(px(x + .22 * dir, s), py(s)); ctx.stroke(); }
      ctx.fillStyle = '#5b4632'; for (let i = 0; i < 3; i++) { const d = o.d + o.len * (i + .5) / 3, s = sc(d), x = ((winterNoise(o.seed + i + 40) + dir * t * .4) % 1 + 1) % 1 * 2.8 - 1.4; if (d < d1) ctx.fillRect(px(x, s), py(s) - 3 * s, half * .16 * s, 5 * s); }
      if (o.g === 'large') {   // le gué
        const w = A3D.large.gue; ctx.fillStyle = '#6b563f'; quad(o.gue - w, o.gue + w, d1 + .6, o.d - .6);
        for (let d = o.d; d < d1; d += 1.25) { ctx.fillStyle = '#a58a66'; quad(o.gue - w * .96, o.gue + w * .96, Math.min(d1, d + 1), d); }
        const s = sc(o.d - .6); ctx.strokeStyle = S.y < o.d && Math.abs(S.x - o.gue) > w ? '#ff5247' : '#f4f7f2'; ctx.lineWidth = Math.max(2, 4 * s); ctx.beginPath(); ctx.moveTo(px(o.gue - w, s), py(s)); ctx.lineTo(px(o.gue + w, s), py(s)); ctx.stroke();
        if (o.d > S.y) { ctx.textAlign = 'center'; ctx.font = `${Math.max(10, 32 * s)}px ${FD}`; ctx.lineWidth = Math.max(2, 5 * s); ctx.lineJoin = 'round'; ctx.strokeStyle = OUT; const Y = py(s) + 26 * s; ctx.strokeText('GUÉ', px(o.gue, s), Y); ctx.fillStyle = '#f4f7f2'; ctx.fillText('GUÉ', px(o.gue, s), Y); }
      }
    }
    if (saut && o.d > S.y - 1 && !o.hit) { const go = o.d - S.y < A3D.saut; ctx.save(); ctx.globalAlpha = go ? .7 + .3 * Math.sin(S.t * 22) : .8; ctx.strokeStyle = go ? COL.slicker : '#f4f7f2'; ctx.lineWidth = Math.max(2, (go ? 6 : 3.5) * s0); ctx.beginPath(); ctx.moveTo(px(-1.06, s0), py(s0)); ctx.lineTo(px(1.06, s0), py(s0)); ctx.stroke(); ctx.restore(); }
  }
}
function a3Obstacle(o) {
  if (o.k === 'a3') return;      // déjà dessiné au sol
  if (o.k === 'train') { if (o.t < 1.25) a3Train(o, o.dir * (-1.7 + o.t / 1.25 * 3.4), .32); if (o.x != null) a3Train(o, o.x, 1); return; }
  drawObstacle(o);
}
function a3Voie(o) {   // la voie s'éclaire froidement, puis la ligne rouge habituelle
  if (!o.vu3) { o.vu3 = 1; S.a3.trains++; }
  drawWarn(o);
}
function a3Train(o, x, al) {   // tous feux éteints, gainé de glace ; une fenêtre de plus s'allume à chaque passage
  const s = sc(o.d0), Y = py(s), u = half * .36 * s, n = S.a3.tr < 3 ? 1 : Math.min(6, S.a3.trains + 1); ctx.save(); ctx.globalAlpha = al; ctx.lineJoin = 'round';
  for (let i = 2; i >= 0; i--) {
    const X = px(x - o.dir * i * .46, s), w = u * 1.25, h = u * .7; if (al === 1) ctx.drawImage(SHADOW, X - w * .6, Y - u * .12, w * 1.2, u * .28);
    rr(ctx, X - w / 2, Y - h - u * .14, w, h, u * .1); ctx.fillStyle = al < 1 ? '#cfe0c8' : ['#2b2f35', '#33292c', '#26302f'][i]; ctx.fill(); ctx.lineWidth = Math.max(1.5, 2.5 * s); ctx.strokeStyle = al < 1 ? '#eef6ea' : OUT; ctx.stroke();
    if (al < 1) continue;
    for (const e of [0, 1]) { const on = (2 - i) * 2 + e < n, fx = X - w * .32 + e * w * .38; ctx.fillStyle = on ? '#cfe0c8' : '#0e1217'; ctx.fillRect(fx, Y - h * .95, w * .24, h * .42); if (on) { ctx.fillStyle = 'rgba(20,30,28,.75)'; ctx.beginPath(); ctx.arc(fx + w * .12, Y - h * .74, w * .05, 0, 7); ctx.fill(); ctx.fillRect(fx + w * .05, Y - h * .7, w * .14, h * .17); } }
    ctx.strokeStyle = 'rgba(216,228,230,.8)'; ctx.lineWidth = Math.max(1.5, 3 * s); ctx.beginPath(); ctx.moveTo(X - w * .52, Y - h - u * .14); ctx.lineTo(X + w * .52, Y - h - u * .14); ctx.stroke();   // la glace sur le toit
    ctx.lineWidth = Math.max(1, 1.6 * s); ctx.beginPath(); for (let k = 0; k < 6; k++) { const gx = X - w * .45 + k * w * .18; ctx.moveTo(gx, Y - h - u * .12); ctx.lineTo(gx, Y - h + u * (.02 + .12 * winterNoise(k + i * 7))); } ctx.stroke();
    for (const e of [-1, 1]) disc(ctx, X + e * w * .3, Y - u * .1, u * .13, '#14181d', Math.max(1, 1.6 * s));
    if (!i) { rr(ctx, X + o.dir * w * .24 - u * .09, Y - h - u * .5, u * .18, u * .36, u * .04); ctx.fillStyle = '#1b1f24'; ctx.fill(); ctx.strokeStyle = OUT; ctx.stroke(); }
  }
  ctx.restore();
}
function a3Bete(z, dead) {   // fantômes et boss ; les autres ennemis gardent leur dessin
  if (z.type === 'boss') return a3DessinBoss(z, dead);
  if (!z.fant || dead) return false;
  const loin = z.mode === 'hidden', s = sc(z.d), X = px(z.x, s), Y = py(s), u = half * CH * s * z.size * 1.1, k = u / 100, im = zset(z)[Math.floor(z.wob / 1.57) & 3].off;
  if (z.voile !== im) { z.voile = im; z.blanc = whiten(im); }
  ctx.save(); ctx.globalAlpha = loin ? .2 + .08 * Math.sin(S.t * 5 + z.tint * 9) : 1; if (!loin) ctx.drawImage(im, X - 60 * k, Y - 142 * k, 120 * k, 150 * k);
  ctx.globalAlpha = loin ? .3 : .28 + (z.flash > 0 ? .4 : 0); ctx.drawImage(z.blanc, X - 60 * k, Y - 142 * k, 120 * k, 150 * k);
  ctx.globalAlpha = loin ? .75 : 1; ctx.strokeStyle = '#cfe0c8'; ctx.lineWidth = Math.max(1, 2 * s); if (loin) ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.ellipse(X, Y, u * .34, u * .1, 0, 0, 7); ctx.stroke(); ctx.restore();
  return true;
}
function a3OverDangers() {
  const a = S.a3;
  if (a.crac > 0) {   // la glace se fend sous la troupe
    const s = sc(S.y), X = px(S.x, s), Y = py(s), R0 = (squadR() + .1) * half * s * (.5 + .6 * a.crac); ctx.save(); ctx.strokeStyle = a.crac > .5 ? '#ff5247' : '#17242b'; ctx.lineWidth = 2 + 2.5 * a.crac; ctx.lineCap = 'round';
    for (let k = 0; k < 9; k++) { const b = k * .7 + 1, r = R0 * (.7 + .3 * Math.sin(k * 3.1)); ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.cos(b) * r * .5, Y + Math.sin(b) * r * .16); ctx.lineTo(X + Math.cos(b + .25) * r, Y + Math.sin(b + .25) * r * .32); ctx.stroke(); }
    a3Texte('BOUGE !', X, Y - half * CH * 1.7); ctx.restore();
  }
  const o = S.o.find(o => o.k === 'a3' && o.g !== 'large' && !o.hit && o.d > S.y - .5 && o.d - S.y < A3D.saut);
  if (o && S.jump <= 0) { const s = sc(S.y); a3Texte('SAUTE !', px(S.x, s), py(s) - half * CH * 1.7); }
}
function a3Texte(t, X, Y, c) { ctx.textAlign = 'center'; ctx.font = `26px ${FD}`; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = OUT; const x = clamp(X, 70, W - 70); ctx.strokeText(t, x, Y); ctx.fillStyle = c || COL.slicker; ctx.fillText(t, x, Y); }
