/* Troisième acte : le Guetteur (tronçon 3), le Dormeur (tronçon 6) et la bascule vers le quatrième volet.
   Les deux boss sont tenus à distance par ce fichier (z.hd) ; le moteur ne s'occupe que de leur vie et de leur morsure. */
const A3BOSS = {
  guetteur: {dist: 560, def: {hpMul: 26, time: 40, bite: 3, size: 2.6, spr: 1, final: true},
    pose: 52, approche: 1.15, pierre: .22, vise: 1.2, fige: .75, tir: .8, dos: 4, w: .2, cout: 3},
  dormeur: {dist: 560, def: {hpMul: 36, time: 40, bite: 0, size: 6, spr: 2, final: true},
    pose: 58, repos: 3.4, inspire: 2, souffle: 1.1, cout: 3},
  bascule: {gagne: 3.4, leve: 5, cycle: 5, alerte: 2.2, coup: .9, retard: 2, vestiges: 10, coeurs: 5, seulT: 12, seulC: 1.9, seulA: 1.1, penche: 2, bonus: [40, 60]},
};
const A3_VOIES = [[-1.02, -.34], [-.34, .34], [.34, 1.02]];
const a3Voie3 = x => x < -.34 ? 0 : x > .34 ? 2 : 1;
function a3Boss(dt) {
  const a = S.a3; if (a.bas) return a3Bascule(dt);
  const z = S.boss; if (!z || z.dead) return;
  if (!z.k3) Object.assign(z, {k3: a.u.boss, ph: 'arrive', pt: 0, hd: FAR, gx: 0, voies: [], cycle: 0, leve: 0, penche: 0});
  const B = A3BOSS[z.k3]; z.pt -= dt; z.spd = -ADV; if (z.k3 === 'dormeur') z.x = 0;
  if (z.ph === 'arrive') { z.hd -= 34 * dt; if (z.hd <= B.pose) { z.hd = B.pose; z.ph = z.k3 === 'dormeur' ? 'dort' : 'dos'; z.pt = 3; } }
  else if (z.k3 === 'guetteur') {
    z.hd = Math.max(S.y + 1, z.hd - B.approche * dt);
    if (z.ph === 'dos' && z.pt <= 0) { z.ph = 'vise'; z.pt = B.vise; sfx('boss'); if (!z.cycle++) S.banner = {text: 'Il te regarde', sub: 'Quitte la ligne de son regard', t: 2.2}; }
    else if (z.ph === 'vise') { z.gx += clamp(S.x - z.gx, -1.8 * dt, 1.8 * dt); if (z.pt <= 0) { z.ph = 'fige'; z.pt = B.fige; } }
    else if (z.ph === 'fige' && z.pt <= 0) { z.ph = 'tir'; z.pt = B.tir; z.touche = false; S.shake = .3; sfx('laser'); }
    else if (z.ph === 'tir') {
      if (!z.touche && Math.abs(S.x - z.gx) < B.w + squadR() * .4) { z.touche = true; loseSoldiers(a3Cout(B.cout)); }
      if (z.pt <= 0) { z.ph = 'dos'; z.pt = B.dos; if (z.cycle === 1) { z.cycle++; S.banner = {text: 'Il tourne la tête', sub: 'Vise maintenant !', t: 1.8}; } }
    }
  } else {
    if (z.ph === 'dort' && z.pt <= 0) {   // un couloir au début, deux quand il s'agite
      const deux = z.hp < z.max * .6, ici = a3Voie3(S.x); z.voies = [ici]; if (deux) z.voies.push([0, 1, 2].filter(v => v !== ici)[Math.random() * 2 | 0]);
      z.ph = 'inspire'; z.pt = B.inspire; sfx('boss'); if (!z.cycle++) S.banner = {text: 'Il inspire', sub: 'Quitte les couloirs éclairés', t: 2.2};
    } else if (z.ph === 'inspire' && z.pt <= 0) { z.ph = 'souffle'; z.pt = B.souffle; z.touche = false; S.shake = .35; sfx('boom'); }
    else if (z.ph === 'souffle') {
      if (!z.touche && z.voies.includes(a3Voie3(S.x))) { z.touche = true; loseSoldiers(a3Cout(B.cout)); }
      if (z.pt <= 0) { z.ph = 'dort'; z.pt = B.repos; z.voies = []; }
    }
  }
  z.d = z.hd;
}
function a3BossHurt(z, dmg) {
  if (S.a3.bas) return 0;                                  // après la bascule, plus rien ne lui fait mal
  if (z.ph === 'arrive') return dmg * .3;
  if (z.k3 === 'guetteur') return z.ph === 'dos' ? dmg : dmg * A3BOSS.guetteur.pierre;
  if (z.hp - dmg <= 0) { z.hp = 1; a3Bas(z); return 0; }     // la barre est vide : on croit avoir gagné
  return dmg;
}

/* ---------- la bascule : le tronçon compte comme réussi dès cet instant ---------- */
function a3Bas(z) {
  const a = S.a3, B = A3BOSS.bascule, T = a3All().bascule;
  a.bas = {ph: 'gagne', t: 0, z, n0: S.n, k: 0, ok: 0, essai: 0, sep: 0, lampes: 5, voies: [], coeurs: 0, att: 0, pale: 0};
  A3P.coeurs = Math.max(A3P.coeurs, B.bonus.filter(n => S.n >= n).length); A3P.fait = 6; a3Ecrire();
  for (const o of S.z) if (o !== z && !o.dead) { o.dead = true; splat(o.x, o.d, '#ffc24d', 3); }
  for (const k of ['g', 'o', 'c', 'ep', 'r', 'bm', 'm']) S[k] = []; for (const m of S.mg) m.el.remove(); S.mg = []; S.nextMg = 1e9; S.nextRes = 1e9; S.nextGate = S.nextObs = S.nextCrate = 1e9;
  Object.assign(a, {plants: [], guir: null, cogs: [], amis: [], mark: null, jet: 0}); a.v.ph = 'calme'; a.v.edge = A3.vide.repos; a.v.recul = 0; a.crac = 0; a.q.length = 0; a.say = Math.min(a.say, .01);
  z.ph = 'dort'; z.voies = []; S.banner = {text: T.gagne[0], sub: T.gagne[1], t: 3}; sfx('win');
}
function a3Bascule(dt) {   // l'allié est emporté au premier souffle
  { const b = S.a3.bas; if (b.k > 0 || b.ph === 'coup') b.s0 = Math.min(1, (b.s0 || 0) + dt / 1.2); b.sep = (b.s0 || 0) ** 2 * (3 - 2 * (b.s0 || 0)); }
  const a = S.a3, b = a.bas, z = b.z, B = A3BOSS.bascule, T = a3All().bascule; b.t += dt; z.d = z.hd; z.x = 0; z.spd = -ADV;
  const passe = ph => { b.ph = ph; b.t = 0; };
  if (b.ph === 'gagne') { if (b.t > B.gagne) { passe('leve'); S.banner = null; S.shake = .8; sfx('boss'); sfx('boom'); a3Say(T.leve[0], T.leve[1], 4.6); $('slots').hidden = true; $('arms').hidden = true; S.boss = null; } return; }
  if (b.ph === 'leve') {
    z.leve = Math.min(1, b.t / 3); S.shake = Math.max(S.shake, .16); 
    if (!b.brise && b.t > 2) { b.brise = 1; if (S.egide > 0 || S.shield > 0 || S.slots.length) floater('Protections brisées', S.x, S.y + 5, '#9fe8ff'); S.egide = 0; S.shield = 0; S.slots = []; S.w.egide = 0; splat(S.x, S.y, '#9fe8ff', 12); sfx('pop'); }
    if (b.t > B.leve) { passe('attend'); b.att = .2; } return;
  }
  if (b.ph === 'attend') { if (b.t > b.att) { passe('alerte'); const ici = a3Voie3(S.x), autres = [0, 1, 2].filter(v => v !== ici); b.voies = b.essai || b.k === 4 ? [0, 1, 2] : [ici, autres[Math.random() * 2 | 0]]; if (!b.essai) { if (b.k) a3Say(T.souffles[b.k][0], T.souffles[b.k][1], 3.4); else a3Say(a3L().allie, a3Dit(a.al).projete, 3.4); } sfx('boss'); } return; }
  if (b.ph === 'alerte') { if (b.t > B.alerte) { passe('coup'); b.touche = false; S.shake = .6; sfx('boom'); } return; }
  if (b.ph === 'coup') {
    if (!b.touche && b.voies.includes(a3Voie3(S.x))) {   // un cinquième de la troupe présente à la bascule ; le dernier souffle ne laisse que le héros
      b.touche = true; const reste = b.k === 4 ? 1 : Math.max(1, Math.round(b.n0 * (4 - b.k) / 5)), k = S.n - reste; b.lampes = 4 - b.k; if (k > 0) { S.n = reste; S.lost += k; S.flash = .2; floater('\u2212' + k, S.x, S.y + 3, COL.danger); sfx('hit'); a3Bonnets(k); }
    }
    if (b.t > B.coup) {
      if (b.touche) { b.k++; b.essai = 0; b.att = B.cycle - B.alerte - B.coup; } else { b.ok++; b.essai = 1; S.got += B.vestiges; floater('Esquivé', S.x, S.y + 4, '#d8e4e6'); b.att = B.cycle - B.alerte - B.coup + B.retard; }   // esquiver retarde ; le même souffle revient sur toute la largeur
      b.voies = []; if (b.k > 4) { passe('seul'); b.coeurs = B.coeurs; b.t2 = 0; b.s = 'attend'; b.st = 1.6; } else passe('attend');
    }
    return;
  }
  if (b.ph === 'seul') {   // cinq cœurs apparaissent, puis se vident
    b.pale = Math.min(1, b.pale + dt / 5); b.st -= dt;
    if (b.s === 'attend' && b.st <= 0) { const ici = a3Voie3(S.x), l = [0, 1, 2].filter(v => v !== ici); b.voies = [ici, l[Math.random() * 2 | 0]]; b.s = 'alerte'; b.st = B.seulA; }
    else if (b.s === 'alerte' && b.st <= 0) { b.s = 'attend'; b.st = B.seulC - B.seulA; b.eclat = .35; S.shake = .35; sfx('boom'); b.derniere = b.voies; if (b.voies.includes(a3Voie3(S.x))) { b.coeurs--; S.flash = .2; sfx('hit'); } b.voies = []; }
    if (b.eclat > 0) b.eclat -= dt;
    if ((b.coeurs <= 1 || b.t > B.seulT) && !(b.eclat > 0)) { passe('penche'); b.voies = [0, 1, 2]; sfx('boss'); } return;
  }
  if (b.ph === 'penche') { z.penche = Math.min(1, b.t / B.penche); b.pale = 1; S.shake = Math.max(S.shake, .1); if (b.t > B.penche) a3Coupe(); }
}
function a3Bonnets(k) {   // la troupe tombe autour du héros : il reste des bonnets (ou des cirés) sur la glace, ni sang ni corps
  const b = S.a3.bas, R = squadR() + .1; b.bonnets = b.bonnets || [];
  for (let i = 0; i < Math.min(k, 14); i++) { const w = rnd(0, 6.28), r = rnd(.12, R + .12); b.bonnets.push({x: clamp(S.x + Math.cos(w) * r, -1, 1), d: Math.max(-6, S.y + Math.sin(w) * 5), r: rnd(-.6, .6), t: 0}); splat(S.x + Math.cos(w) * r, S.y, '#f0e6b8', 2); }
}
function a3Coupe() {   // noir avant l'impact, puis le sifflet du train
  const T = a3All().bascule, n = $('a3noir'), partie = S; S.over = {why: 'bascule', r: a3Settle()};
  n.innerHTML = ''; n.hidden = false; $('hud').hidden = true; $('bJump').hidden = true; $('slots').hidden = true; $('a3say').hidden = true;
  const si = f => () => { if (S === partie) f(); };
  setTimeout(si(() => { sfx('whistle'); n.innerHTML = '<p>' + T.noir + '</p>'; }), 1800);
  setTimeout(si(() => sfx('whistle')), 3600);
  setTimeout(si(() => { n.hidden = true; a3End(); }), 5600);
}

/* ---------- dessin (provisoire) ---------- */
function a3DessinBoss(z, dead) {
  const s = sc(z.d), X = px(z.x, s), Y = py(s), al = ctx.globalAlpha;
  if (z.k3 === 'guetteur') {
    const u = half * .62 * s, face = z.ph !== 'dos'; ctx.save(); ctx.translate(X, Y); if (dead) ctx.rotate((1 - al) * .9); ctx.lineJoin = 'round';
    ctx.drawImage(SHADOW, -u * .8, -u * .14, u * 1.6, u * .34);
    if (SKIN.id === 'zombies') {   // l'amas de cabines
      for (const [x, y, w, r, c] of [[-.34, -.34, .62, .2, '#3f4e57'], [.32, -.36, .62, -.16, '#4b4147'], [0, -.98, .7, .06, '#4d5c62']]) { ctx.save(); ctx.translate(x * u, y * u); ctx.rotate(r); rr(ctx, -w * u / 2, -w * u * .42, w * u, w * u * .84, u * .1); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = Math.max(2, 4 * s); ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = face && y < -.5 ? '#f0e6b8' : '#12181d'; ctx.fillRect(-w * u * .38, -w * u * .26, w * u * .33, w * u * .3); ctx.fillRect(w * u * .05, -w * u * .26, w * u * .33, w * u * .3); ctx.restore(); }
    } else {
      ctx.fillStyle = '#4d565e'; ctx.strokeStyle = OUT; ctx.lineWidth = Math.max(2, 4 * s); ctx.beginPath(); ctx.moveTo(-u * .62, 0); ctx.lineTo(-u * .5, -u * .62); ctx.lineTo(-u * .22, -u * .8); ctx.lineTo(u * .3, -u * .78); ctx.lineTo(u * .55, -u * .5); ctx.lineTo(u * .64, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(20,28,34,.45)'; ctx.beginPath(); ctx.moveTo(u * .1, -u * .78); ctx.lineTo(u * .55, -u * .5); ctx.lineTo(u * .64, 0); ctx.lineTo(u * .2, 0); ctx.fill();
      const hx = face ? 0 : u * .1; ctx.fillStyle = '#67727a'; ctx.beginPath(); ctx.moveTo(hx - u * .36, -u * .74); ctx.lineTo(hx - u * .4, -u * 1.22); ctx.lineTo(hx - u * .12, -u * 1.5); ctx.lineTo(hx + u * .26, -u * 1.42); ctx.lineTo(hx + u * .4, -u * 1.06); ctx.lineTo(hx + u * .3, -u * .72); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e3ecec'; ctx.beginPath(); ctx.moveTo(hx - u * .4, -u * 1.22); ctx.lineTo(hx - u * .12, -u * 1.5); ctx.lineTo(hx + u * .26, -u * 1.42); ctx.lineTo(hx + u * .1, -u * 1.34); ctx.lineTo(hx - u * .1, -u * 1.38); ctx.closePath(); ctx.fill();
      if (face) { for (const e of [-1, 1]) { ctx.fillStyle = '#10151a'; ctx.fillRect(e * u * .17 - u * .1, -u * 1.14, u * .2, u * .13); ctx.fillStyle = '#f0e6b8'; ctx.fillRect(e * u * .17 - u * .05, -u * 1.11, u * .1, u * .08); } ctx.strokeStyle = '#1b2329'; ctx.beginPath(); ctx.moveTo(-u * .14, -u * .86); ctx.lineTo(u * .14, -u * .86); ctx.stroke(); }
      else { ctx.strokeStyle = '#2b343b'; ctx.lineWidth = Math.max(1.5, 3 * s); ctx.beginPath(); ctx.moveTo(-u * .1, -u * 1.36); ctx.lineTo(u * .06, -u * 1.1); ctx.lineTo(-u * .02, -u * .8); ctx.stroke(); }   // de dos : la fissure à viser
    }
    if (z.flash > 0) { ctx.globalAlpha = al * .3; ctx.fillStyle = '#fff'; ctx.fillRect(-u * .5, -u * 1.4, u, u * 1.4); }
    ctx.restore(); return true;
  }
  // le Dormeur (la Fosse) : une masse sous l'horizon, puis une silhouette debout devant la lueur pâle
  const l = z.leve || 0, pe = z.penche || 0, t = MotionFX.time, souf = 1 + .03 * Math.sin(t * 1.3), w = W * (.4 + .16 * l + .35 * pe), h = (H * .11 + H * .12 * l + H * .5 * pe) * souf, y = Y + H * .02 + H * .2 * pe;
  ctx.save(); const gl = ctx.createRadialGradient(X, y - h * .5, 0, X, y - h * .5, w * 1.25); gl.addColorStop(0, `rgba(240,230,184,${.5 + .4 * l})`); gl.addColorStop(1, 'rgba(240,230,184,0)'); ctx.fillStyle = gl; ctx.fillRect(X - w * 1.3, y - h - w, w * 2.6, h + w * 1.6);
  ctx.fillStyle = z.flash > 0 ? '#2a262c' : '#0d0b10'; ctx.beginPath(); ctx.moveTo(X - w, y);
  if (l < .02) { ctx.bezierCurveTo(X - w * .95, y - h * .9, X - w * .45, y - h * 1.15, X - w * .1, y - h * .86); ctx.bezierCurveTo(X + w * .1, y - h * 1.2, X + w * .8, y - h * 1.05, X + w, y); }
  else { ctx.bezierCurveTo(X - w * .98, y - h * .5, X - w * .72, y - h * .74, X - w * .32, y - h * .76); ctx.bezierCurveTo(X - w * .3, y - h * 1.04, X + w * .3, y - h * 1.04, X + w * .32, y - h * .76); ctx.bezierCurveTo(X + w * .72, y - h * .74, X + w * .98, y - h * .5, X + w, y); }
  ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(240,230,184,.55)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(216,228,230,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = X + (i / 8 - .5) * w * 1.5; ctx.moveTo(x, y - h * .5 * (1 - Math.abs(i - 4) / 6)); ctx.lineTo(x, y - h * .1); } ctx.stroke();   // l'eau qui ruisselle
  if (l > .5) { ctx.fillStyle = `rgba(240,230,184,${(l - .5) * 1.8})`; for (const e of [-1, 1]) { ctx.beginPath(); ctx.ellipse(X + e * w * .13, y - h * .83, w * .06, h * .012 + h * .012 * pe, e * .18, 0, 7); ctx.fill(); } }   // deux yeux pâles s'ouvrent
  ctx.restore();
  const n = S.a3.bas ? S.a3.bas.lampes : Math.min(5, Math.floor((1 - z.hp / z.max) * 6));   // les lumières que la troupe et les alliés rallument autour de lui
  for (let i = 0; i < n; i++) { const e = i / 4 - .5, lx = cx + e * W * .82, ly = Y + H * .015 + Math.abs(e) * H * .05, r = W * .075; ctx.drawImage(GLOW_WARM, lx - r, ly - r, r * 2, r * 2); ctx.fillStyle = '#ffc24d'; ctx.beginPath(); ctx.arc(lx, ly, 4, 0, 7); ctx.fill(); }
  return true;
}
function a3SolBoss() {   // couloirs annoncés : hachures pâles et bord rouge, avant que le coup parte
  const a = S.a3, z = S.boss || (a.bas && a.bas.z); if (!z || !z.k3) return;
  const bande = (x0, x1, d1, k, plein) => { ctx.fillStyle = plein ? `rgba(255,246,208,${k})` : `rgba(240,230,184,${k})`; quad(x0, x1, d1, -14); if (plein) return; ctx.save(); ctx.strokeStyle = '#ff5247'; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.beginPath(); for (const x of [x0, x1]) { ctx.moveTo(px(x, sc(d1)), py(sc(d1))); ctx.lineTo(px(x, sc(-10)), py(sc(-10))); } ctx.stroke(); ctx.restore(); };
  const osc = .3 + .15 * Math.sin(S.t * 14), G = A3BOSS.guetteur;
  if (z.k3 === 'guetteur') { if (z.ph === 'vise' || z.ph === 'fige') bande(z.gx - G.w, z.gx + G.w, z.d, z.ph === 'fige' ? osc + .15 : .2); if (z.ph === 'tir') bande(z.gx - G.w, z.gx + G.w, z.d, .85, true); return; }
  const b = a.bas, voies = b ? b.voies : z.voies, tir = b ? b.ph === 'coup' : z.ph === 'souffle';
  if (b && b.pale) { ctx.fillStyle = `rgba(240,230,184,${.45 * b.pale})`; quad(-1.1, 1.1, FAR, -14); }
  for (const v of voies) bande(A3_VOIES[v][0], A3_VOIES[v][1], z.d, tir ? .8 : osc, tir);
  if (b && b.eclat > 0) for (const v of b.derniere) bande(A3_VOIES[v][0], A3_VOIES[v][1], z.d, b.eclat * 2, true);
  if (b && b.sep > 0) { ctx.fillStyle = '#0b0c12'; ctx.beginPath(); const L = -1.14; for (let i = 0; i <= 10; i++) { const d = -14 + i * 9, s = sc(d); ctx.lineTo(px(L - .1 * b.sep + (winterNoise(i) - .5) * .06, s), py(s)); } for (let i = 10; i >= 0; i--) { const d = -14 + i * 9, s = sc(d); ctx.lineTo(px(L + .1 * b.sep + (winterNoise(i + 20) - .5) * .06, s), py(s)); } ctx.fill(); }   // la fente entre les alliés et la troupe
  if (b && b.bonnets) for (const h of b.bonnets) { const s = sc(h.d), X = px(h.x, s), Y = py(s), u = half * .06 * s; ctx.save(); ctx.translate(X, Y); ctx.rotate(h.r); ctx.strokeStyle = OUT; ctx.lineWidth = 1.5; ctx.fillStyle = SKIN.id === 'zombies' ? '#d8a92c' : '#b8362f'; ctx.beginPath(); ctx.moveTo(-u, 0); ctx.quadraticCurveTo(-u * .2, -u * 1.5, u * 1.5, -u * .5); ctx.quadraticCurveTo(u * .9, -u * .4, u, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); if (SKIN.id !== 'zombies') { ctx.fillStyle = '#e9ebe6'; ctx.fillRect(-u * 1.1, -u * .2, u * 2.2, u * .4); } ctx.restore(); }
}
function a3OverBoss() {
  const b = S.a3.bas; if (!b || (b.ph !== 'seul' && b.ph !== 'penche')) return;
  const n = 5, u = Math.min(26, W * .06), x0 = cx - (n - 1) * u * .7, y = H * .3;   // les cœurs du quatrième volet
  for (let i = 0; i < n; i++) { const X = x0 + i * u * 1.4, on = i < b.coeurs; ctx.beginPath(); ctx.moveTo(X, y + u * .45); ctx.bezierCurveTo(X - u * .9, y - u * .1, X - u * .45, y - u * .75, X, y - u * .25); ctx.bezierCurveTo(X + u * .45, y - u * .75, X + u * .9, y - u * .1, X, y + u * .45); ctx.fillStyle = on ? '#e0473f' : 'rgba(12,14,20,.55)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke(); }
}
