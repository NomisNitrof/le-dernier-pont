/* Troisième acte : les alliés, leurs leçons et leurs cinq armes. Elles partent seules ; le maniement consiste à se placer.
   Une seule arme par tronçon : celle de l'allié choisi. Force de référence : a3F(), la troupe entière avant l'usure des anciennes armes. */
const A3W = {   // n : niveau de l'allié, de 1 à 5
  cognee: {portee: 80, aller: 105, retour: 66, r: n => .13 + .02 * n, coup: n => 4.5 + 1.8 * n, delai: n => 3.4 - .4 * n, max: 2},   // aux hauts niveaux, deux cognées en l'air
  pigne: {delai: n => 11 - n, tient: n => 4 + n, loin: 44, attire: 34, vite: .85, rx: n => .31 + .03 * n, rd: 9, eclat: n => 12 + 6 * n, large: .75},
  guirlande: {delai: n => 10 - n, annonce: 1, tient: n => 3 + .7 * n, devant: 16, demi: n => .49 + .03 * n, brule: n => 1.2 + .45 * n},
  vapeur: {delai: n => 8 - .8 * n, porte: n => 22 + 4 * n, demi: .5, seuil: 3, patience: 3.5, pousse: n => 20 + 6 * n, coup: n => 7.5 + 3 * n, revele: 4},
  rallumage: {delai: n => (8 - n) / n, cible: 5, portee: 62, max: n => n, vie: n => 5 + n, feu: .9},
};
/* Ce que l'écran de choix dit de chaque arme. Les chiffres sortent des formules ci-dessus : changer un réglage change l'écran.
   Une salve : un tir de toute la troupe. « % du tir » : comparé au tir continu de toute la troupe. */
const a3Nb = (v, u = '') => String(Math.round(v * 10) / 10).replace('.', ',') + (u && '\u00a0' + u), a3Fois = v => a3Nb(v, 'salves'), a3Tir = v => Math.round(v * 100) + '\u00a0% du tir';
const A3_POUVOIR = {
  cognee: {effet: 'Traverse les rangs et frappe à l’aller, puis au retour.', chiffres: [['Dégâts par passage', n => a3Fois(A3W.cognee.coup(n))], ['Un lancer toutes les', n => a3Nb(A3W.cognee.delai(n), 's')]]},
  pigne: {effet: 'Attire les ennemis au même endroit, puis éclate.', chiffres: [['Explosion', n => a3Fois(A3W.pigne.eclat(n))], ['Attire pendant', n => a3Nb(A3W.pigne.tient(n), 's')], ['Prête toutes les', n => a3Nb(A3W.pigne.delai(n), 's')]]},
  guirlande: {effet: 'Barre la piste, retient et brûle les ennemis. Montre les fantômes.', chiffres: [['Brûlure', n => a3Tir(A3W.guirlande.brule(n))], ['Tient', n => a3Nb(A3W.guirlande.tient(n), 's')], ['Repos entre deux', n => a3Nb(A3W.guirlande.delai(n) - 2, 's')]]},
  vapeur: {effet: 'Repousse les ennemis proches, révèle les fantômes, fait reculer le vide.', chiffres: [['Dégâts', n => a3Fois(A3W.vapeur.coup(n))], ['Portée', n => a3Nb(A3W.vapeur.porte(n), 'm')], ['Prête toutes les', n => a3Nb(A3W.vapeur.delai(n), 's')]]},
  rallumage: {effet: 'L’ennemi cerclé d’or, une fois vaincu, combat pour toi.', chiffres: [['Ennemis ralliés', n => A3W.rallumage.max(n) + ' à la fois'], ['Durée', n => a3Nb(A3W.rallumage.vie(n), 's')], ['Force de chacun', () => a3Tir(A3W.rallumage.feu)]]},
};
const a3F = () => S.n * S.dmg * S.a3.force;
const a3Vivants = f => S.z.filter(z => !z.dead && z.mode !== 'hidden' && f(z));
const a3Hud = () => A3_ARMES.map((k, i) => S.a3.arm[k] ? '   ' + a3Nom(i) + ' ' + '\u25cf'.repeat(S.a3.arm[k]) + '\u25cb'.repeat(5 - S.a3.arm[k]) : '').join('');

/* ---------- leçon : l'allié rencontré au feu précédent, le terrain qui se vide, trois réussites ---------- */
// ce qui arrive pendant la leçon : [écart à la troupe ou côté opposé, distance], et la vie en part de force
const A3_VAGUE = {
  cognee: (x, o) => [[x, 60], [x, 66], [o, 48], [o, 54], [o, 60]],
  pigne: x => [[x - .45, 62], [x + .45, 64], [x - .2, 68], [x + .25, 70], [x, 74], [x - .5, 78]],
  guirlande: (x, o) => [[o, 62], [o + .15, 64], [o - .15, 66], [o + .1, 70], [o - .1, 73]],
  vapeur: (x, o) => [[o, 46], [o + .14, 48], [o - .14, 50], [o + .06, 53], [o - .08, 55]],
  rallumage: (x, o) => [[x, 52], [o, 50], [o + .2, 62], [x + .2, 66]],
};
function a3Reussite() {
  const a = S.a3, le = a.le, T = a3L(); if (le.ph !== 'lecon') return;
  le.ok++; floater('Réussi ' + le.ok + ' / 3', S.x, S.y + 5, '#ffc24d'); sfx('pick');
  if (le.ok === 1) { a.q.length = 0; a.say = Math.min(a.say, .01); a3Say(T.allie, T.reussite, 4); }
}
function a3Lecon(dt) {
  const a = S.a3, le = a.le, arme = a.arme; if (!arme || le.ph === 'finie') return;
  const T = a3L(); le.t += dt;
  if (le.ph === 'avant') { if (le.t > 5) { le.ph = 'approche'; le.t = 0; } return; }
  if (le.ph === 'approche') {   // plus rien n'arrive ; dès que la piste s'éclaircit, la leçon commence
    if (le.t > 7 || (le.t > 1.5 && !S.z.some(z => !z.dead))) {
      le.ph = 'lecon'; le.t = 0; le.next = 0; a.arm[arme] = a.nv; a.at[arme] = 1.6;
      a3Say(T.allie, T.lecon, 5.5); S.banner = {text: T.arme, sub: T.geste, t: 2.8}; S.up = .9;
    }
    return;
  }
  if (le.ph !== 'lecon') return;
  if ((le.next -= dt) <= 0 && le.t < 17) {
    le.next = 4.6; le.x = S.x > 0 ? -.55 : .55;
    const n = a.arm[arme], hp = a3F() * {cognee: A3W.cognee.coup(n) * 1.5, pigne: A3W.pigne.eclat(n) * .8, guirlande: 5, vapeur: A3W.vapeur.coup(n) * .9, rallumage: 5}[arme];
    for (const [x, d] of A3_VAGUE[arme](S.x, le.x))
      S.z.push({type: 'walker', vu3: 1, x: clamp(x + rnd(-.04, .04), -.9, .9), d: S.y + d, wob: rnd(0, 6), flash: 0, tint: Math.random(), hp: arme === 'cognee' && x === le.x ? hp * .6 : hp, max: hp, spd: arme === 'cognee' ? 1.5 : 2.5, r: .055, size: 1, bite: 0, lecon: arme === 'rallumage' ? 0 : arme});
  }
  if (le.ok >= 3 || le.t > (arme === 'cognee' ? 17 : 21)) {   // sans réussite, l'arme est acquise quand même : personne ne reste bloqué
    le.ph = 'finie'; a.v.t = Math.max(3.5, Math.min(a.v.t, 5));
    for (const z of S.z) if (z.lecon) z.lecon = 0;
    a3Say(T.allie, T.acquise, 3.5); S.banner = {text: 'Nouvelle arme : ' + T.arme, sub: le.ok >= 3 ? 'Trois réussites' : '', t: 2}; sfx('win');
  }
}

/* ---------- les armes ---------- */
function a3Armes(dt) {
  const a = S.a3; for (const k in a.arm) A3_TIR[k](dt, a.arm[k], a);
}
const A3_TIR = {
  cognee(dt, n, a) {
    const C = A3W.cognee, F = a3F() * C.coup(n);
    if ((a.at.cognee -= dt) <= 0 && a.cogs.length < (a.le.ph === 'lecon' ? 1 : C.max) && S.z.some(z => !z.dead && z.d > S.y + 3 && z.d < S.y + C.portee)) { a.cogs.push({x: S.x, d: S.y + 2, back: false, seen: new Set(), rot: 0, n: 0}); a.at.cognee = C.delai(n); }
    for (const c of a.cogs) A3_TIR.vol(dt, n, a, c, C, F);
    if (a.cogs.length) a.cogs = a.cogs.filter(c => !c.fini);
  },
  vol(dt, n, a, c, C, F) {   // une cognée en l'air
    const d0 = c.d; c.rot += dt * 16;
    if (!c.back) { c.d += C.aller * dt; if (c.d >= S.y + C.portee) { c.back = true; c.seen.clear(); } }
    else {   // elle vise l'endroit où se trouve la troupe maintenant
      const T = Math.max(.02, (c.d - S.y) / C.retour); c.x += (S.x - c.x) * Math.min(1, dt / T); c.d -= C.retour * dt;
    }
    const lo = Math.min(d0, c.d) - 1.5, hi = Math.max(d0, c.d) + 1.5;
    for (const z of S.z) if (!z.dead && !c.seen.has(z) && z.mode !== 'hidden' && z.d > lo && z.d < hi && Math.abs(z.x - c.x) < C.r(n) + z.r) {
      c.seen.add(z); hurt(z, F, 'cognee'); splat(z.x, z.d, '#ffc24d', 3); if (c.back) c.n++;
    }
    if (c.back && c.d <= S.y + 1.5) {
      if (c.n) { if (a.le.ph === 'lecon' && a.arme === 'cognee') a3Reussite(); else if (c.n > 2) floater('Retour ×' + c.n, S.x, S.y + 5, '#ffc24d'); }
      c.fini = true; sfx('pick');
    }
  },
  // la pigne reste où on l'a posée, attire tout ce qui passe, puis éclate
  pigne(dt, n, a) {
    const P = A3W.pigne;
    if ((a.at.pigne -= dt) <= 0 && a3Vivants(z => z.type !== 'boss' && z.d > S.y + 20 && z.d < S.y + P.loin + P.attire).length > 2) {
      a.at.pigne = a.le.ph === 'lecon' && a.arme === 'pigne' ? 4.4 : P.delai(n); a.plants.push({x: clamp(S.x, -.8, .8), d: S.y + P.loin, t: P.tient(n), x0: S.x, d0: S.y}); sfx('jump');
    }
    for (const p of a.plants) {
      p.d -= ADV * dt; p.t -= dt;
      for (const z of S.z) if (!z.dead && z.type !== 'boss' && z.mode !== 'hidden' && Math.abs(z.d - p.d) < P.attire && z.d > S.y + 1) {
        const h = P.vite * dt; z.x += clamp(p.x - z.x, -h, h);
        if (z.d < p.d + 3) z.d = Math.min(p.d + 3, z.d + (z.spd + ADV) * dt);   // il ne dépasse pas la lumière
      }
      if (p.t <= 0 || p.d < S.y + 5) {
        p.dead = true; let k = 0; S.ex.push({x: p.x, d: p.d, t: 0, rx: P.rx(n)}); S.shake = Math.max(S.shake, .2); sfx('boom');
        for (const z of S.z) if (!z.dead && Math.abs(z.x - p.x) < P.rx(n) + z.r && Math.abs(z.d - p.d) < P.rd) { hurt(z, a3F() * P.eclat(n), 'pigne'); k++; }
        if (k > 2) { if (a.le.ph === 'lecon' && a.arme === 'pigne') { if (Math.abs(p.x - S.x) > .3) a3Reussite(); else floater('Écarte-toi d’elle', S.x, S.y + 5, '#ffe2a3'); } else floater('Attirés ×' + k, p.x, p.d + 3, '#ffc24d'); }
      }
    }
    if (a.plants.length) a.plants = a.plants.filter(p => !p.dead);
  },
  // la guirlande s'annonce, se tend en face de la troupe, retient et brûle
  guirlande(dt, n, a) {
    const G = A3W.guirlande, g = a.guir;
    if (!g) {
      if ((a.at.guirlande -= dt) <= 0 && a3Vivants(z => z.d > S.y + 14 && z.d < S.y + 40).length > 2) a.guir = {t: -G.annonce, x: S.x, d: S.y + G.devant, vus: new Set()};
      return;
    }
    g.t += dt;
    if (g.t < 0) { g.x = S.x; g.d = S.y + G.devant; return; }
    if (!g.tendue) { g.tendue = 1; sfx('laser'); }
    const dps = a3F() * S.rate * G.brule(n);
    for (const z of S.z) if (z.fant && z.d > g.d - 3 && z.d < g.d + 24) z.vu = .3;   // ses ampoules montrent les fantômes qui approchent
    for (const z of S.z) if (!z.dead && z.mode !== 'hidden' && Math.abs(z.x - g.x) < G.demi(n) + z.r && z.d < g.d + 2.5 && z.d > g.d - 3) {
      if (z.type !== 'boss') z.d = Math.max(z.d, g.d + .3) + (z.spd + ADV) * dt * .98;
      hurt(z, dps * dt, 'guirlande'); g.vus.add(z); if (S.p.length < 200 && Math.random() < .12) splat(z.x, z.d, '#ffc24d', 1);
    }
    if (g.t > G.tient(n)) {
      if (g.vus.size > 2) { if (a.le.ph === 'lecon' && a.arme === 'guirlande') a3Reussite(); else floater('Retenus ×' + g.vus.size, g.x, g.d, '#ffc24d'); }
      a.guir = null; a.at.guirlande = a.le.ph === 'lecon' && a.arme === 'guirlande' ? .4 : G.delai(n) - 2;
    }
  },
  // la vapeur attend qu'ils soient tout près : plus la troupe s'avance, plus elle en prend
  vapeur(dt, n, a) {
    const V = A3W.vapeur; if (a.jet > 0) a.jet -= dt;
    if ((a.at.vapeur -= dt) > 0) return;
    const pres = a3Vivants(z => z.d > S.y - 1 && z.d < S.y + V.porte(n) && Math.abs(z.x - S.x) < V.demi + z.r);
    if (pres.length < V.seuil && !(pres.length && a.at.vapeur < -V.patience)) return;
    a.jet = .7; a.at.vapeur = a.le.ph === 'lecon' && a.arme === 'vapeur' ? 2.2 : V.delai(n); a.v.recul = 2; S.shake = Math.max(S.shake, .2); sfx('laser'); sfx('boom');
    for (const z of S.z) if (z.fant) z.vu = z.d < S.y + 70 ? V.revele : z.vu;
    for (const z of pres) { if (z.type !== 'boss') z.d += V.pousse(n); hurt(z, a3F() * V.coup(n), 'vapeur'); }
    if (a.le.ph === 'lecon' && a.arme === 'vapeur') { if (pres.length > 2) a3Reussite(); } else if (pres.length > 2) floater('Repoussés ×' + pres.length, S.x, S.y + 6, '#ffc24d');
  },
  // le rallumage cercle d'or un ennemi : vaincu à temps, il se retourne et combat pour la troupe
  rallumage(dt, n, a) {
    const R = A3W.rallumage;
    if (a.mark && (a.mark.dead || (a.markT -= dt) <= 0 || a.mark.d < S.y + 2)) { a.mark = null; a.at.rallumage = .8; }
    if (!a.mark && a.amis.length < R.max(n) && (a.at.rallumage -= dt) <= 0) {
      let b = null, bs = 1e9; for (const z of a3Vivants(z => z.type !== 'boss' && z.type !== 'explosif' && z.d > S.y + 16 && z.d < S.y + R.portee)) { const q = z.d - (HEAVY[z.type] ? 25 : 0); if (q < bs) { bs = q; b = z; } }
      if (b) { a.mark = b; a.markT = R.cible; }
    }
    for (const m of a.amis) {
      m.t -= dt; m.wob += dt * 9;
      let c = null, cs = 1e9; for (const z of S.z) if (!z.dead && z.mode !== 'hidden' && z.d > S.y && z.d < S.y + 70) { const q = (z.d - S.y) + Math.abs(z.x - m.x) * 22; if (q < cs) { cs = q; c = z; } }
      m.d += clamp(S.y + 11 - m.d, -14 * dt, 14 * dt); m.cible = c;
      if (c) { m.x += clamp(c.x - m.x, -.9 * dt, .9 * dt); if (Math.abs(c.x - m.x) < .3) hurt(c, a3F() * S.rate * R.feu * m.gros * dt, 'rallumage'); }
      if (m.t <= 0) splat(m.x, m.d, '#ffc24d', 8);
    }
    if (a.amis.length) a.amis = a.amis.filter(m => m.t > 0);
  },
};
function a3Mort(z) {   // appelé à la mort d'un ennemi
  const a = S.a3; if (z !== a.mark) return;
  a.mark = null; a.at.rallumage = A3W.rallumage.delai(a.nv);
  a.amis.push({x: z.x, d: z.d, t: A3W.rallumage.vie(a.arm.rallumage), wob: 0, z, gros: HEAVY[z.type] ? 1.7 : 1}); floater('Rallumé', z.x, z.d + 3, '#ffc24d'); sfx('up');
  if (a.le.ph === 'lecon') a3Reussite();
}

/* ---------- dessin des alliés (provisoire : lutins du jeu teintés et mis à l'échelle) ---------- */
const A3_ALLURE = {   // teinte, échelle
  noel: [['rgba(52,40,26,.5)', 1.28], [null, .8], ['rgba(96,104,122,.5)', .92], ['rgba(24,18,24,.62)', 1.05], ['rgba(110,98,150,.55)', .8]],
  zombies: [['rgba(110,62,24,.5)', 1.25], ['rgba(190,60,48,.5)', .72], ['rgba(40,90,120,.5)', 1.08], ['rgba(20,40,70,.55)', 1.14], ['rgba(170,205,195,.5)', 1.06]],
};
let a3Spr = [], a3SprSrc = null;
function a3Sprites() {
  if (a3SprSrc === SPR.soldier) return a3Spr; a3SprSrc = SPR.soldier;
  return a3Spr = (A3_ALLURE[SKIN.id] || A3_ALLURE.noel).map(([c]) => c && SPR.soldier.map(im => mk(120, 150, 2, g => { g.drawImage(im, 0, 0, 120, 150); g.globalCompositeOperation = 'source-atop'; g.fillStyle = c; g.fillRect(0, 0, 120, 150); })));
}
function a3Allie(i, x, d, nom) {
  const spr = a3Sprites()[i], s = sc(d), X = px(x, s), Y = py(s), u = half * CH * s * (A3_ALLURE[SKIN.id] || A3_ALLURE.noel)[i][1], hop = S.jump > 0 ? Math.sin(Math.PI * (1 - S.jump / S.jumpT)) : 0, r = half * (spr ? .3 : .42) * s, f = Math.floor(S.t * 8 + i) & 3;
  ctx.drawImage(GLOW_WARM, X - r, Y - u * .55 - r, r * 2, r * 2);
  ctx.drawImage(SHADOW, X - u * .42, Y - u * .11, u * .84, u * .24);
  if (spr) { MotionFX.pose(spr[f], X, Y, u, S.t * 9 + i, 0, hop * u); ctx.fillStyle = '#ffc24d'; ctx.beginPath(); ctx.arc(X + u * .3, Y - u * .5 - hop * u, Math.max(2.5, u * .05), 0, 7); ctx.fill(); }
  else { const k = u / 100, y = Y - hop * u; ctx.drawImage(SPR.walker[0][f].lit, X - 60 * k, y - 142 * k, 120 * k, 150 * k); }   // Pivoine : un petit sapin allumé
  if (nom) { ctx.textAlign = 'center'; ctx.font = `17px ${FD}`; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = OUT; const nx = clamp(X, 50, W - 50); ctx.strokeText(nom, nx, Y - u * 1.55); ctx.fillStyle = '#ffc24d'; ctx.fillText(nom, nx, Y - u * 1.55); }
}
function a3Allies() {   // l'allié choisi marche au flanc de la troupe ; les autres mènent le traîneau et attendent au feu
  const a = S.a3, i = a.al, sep = a.bas ? a.bas.sep : 0; if (i < 0) return;
  let x = S.x + squadR() + .17, d = S.y + .5; if (x > 1.12) x = S.x - squadR() - .17;
  if (a.flanc == null) a.flanc = x - S.x; a.flanc += (x - S.x - a.flanc) * .12; x = S.x + a.flanc;   // il change de côté en marchant
  if (sep) { x += (-1.5 - x) * sep; d += (9 - d) * sep; }                       // la bascule : le premier souffle l'emporte du côté du train
  a3Allie(i, clamp(x, -1.6, 1.4), d, a.le.ph === 'lecon' && a.le.t < 5 || S.t < 3.5 ? a3L().allie : '');
}
function a3DrawCognee(c, n = 1) {
  const lift = half * CH * .6;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#ffc24d';
  for (let i = 1; i <= 5; i++) { const e = c.back ? 1 : -1, a = sc(Math.max(S.y, c.d + e * i * 2.4)), b = sc(Math.max(S.y, c.d + e * (i - 1) * 2.4)), X = px(c.x, a), X2 = px(c.x, b); ctx.globalAlpha = (6 - i) * .12; ctx.lineWidth = Math.max(2, 16 * a); ctx.beginPath(); ctx.moveTo(X, py(a) - lift * a); ctx.lineTo(X2, py(b) - lift * b); ctx.stroke(); }
  ctx.globalAlpha = 1;
  const s = sc(c.d), X = px(c.x, s), Y = py(s) - lift * s, u = Math.max(17, half * .24 * s) * (.92 + .09 * n);
  ctx.fillStyle = 'rgba(10,14,22,.35)'; ctx.beginPath(); ctx.ellipse(X, py(s), u * .6, u * .16, 0, 0, 7); ctx.fill();
  ctx.drawImage(GLOW_WARM, X - u * 1.3, Y - u * 1.3, u * 2.6, u * 2.6);
  ctx.translate(X, Y); ctx.rotate(c.rot); ctx.strokeStyle = OUT; ctx.lineJoin = 'round';
  if (SKIN.id === 'zombies') { ctx.beginPath(); for (let i = 0; i < 24; i++) { const r = u * (i % 2 ? .5 : .66), q = i / 24 * 6.283; ctx.lineTo(Math.cos(q) * r, Math.sin(q) * r); } ctx.closePath(); ctx.fillStyle = '#cfdde2'; ctx.lineWidth = 2; ctx.fill(); ctx.stroke(); ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(0, 0, u * .14, 0, 7); ctx.fill(); }
  else {
    ctx.lineWidth = u * .2; ctx.beginPath(); ctx.moveTo(0, u * .7); ctx.lineTo(0, -u * .6); ctx.stroke(); ctx.strokeStyle = '#b27a42'; ctx.lineWidth = u * .12; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-u * .1, -u * .62); ctx.lineTo(u * .3, -u * .74); ctx.quadraticCurveTo(u * .62, -u * .38, u * .3, -u * .02); ctx.lineTo(-u * .1, -u * .2); ctx.closePath(); ctx.fillStyle = '#e3eef1'; ctx.strokeStyle = OUT; ctx.lineWidth = Math.max(1.500, u * .06); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
function a3DessinArmes() {
  const a = S.a3, t = MotionFX.time;
  if (a.le.ph === 'lecon' && a.arme === 'cognee' && a.cogs.length && Math.abs(S.x - a.le.x) > .2) {   // où se placer pour le retour
    const s = sc(S.y), r = half * .2 * s; ctx.save(); ctx.globalAlpha = .6 + .3 * Math.sin(S.t * 10); ctx.strokeStyle = '#ffc24d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(px(a.le.x, s), py(s), r, r * .32, 0, 0, 7); ctx.stroke(); ctx.restore();
  }
  for (const p of a.plants) {   // la pigne : une petite lumière et le cercle où elle éclatera
    const s = sc(p.d), X = px(p.x, s), Y = py(s), u = half * .2 * s, k = .5 + .5 * Math.sin(t * (p.t < 1.2 ? 26 : 8)), r = A3W.pigne.rx(a.nv) * half * s;
    ctx.save(); ctx.globalAlpha = .5 + .4 * k; ctx.strokeStyle = '#ffc24d'; ctx.lineWidth = Math.max(1.5, 3 * s); ctx.beginPath(); ctx.ellipse(X, Y, r, r * .3, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.drawImage(GLOW_WARM, X - u * 2.4, Y - u * 2.6, u * 4.8, u * 4.8);
    ctx.fillStyle = '#8a5a2c'; ctx.strokeStyle = OUT; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.ellipse(X, Y - u * .5, u * .34, u * .5, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffd98a'; ctx.beginPath(); for (let i = -1; i < 2; i++) { ctx.moveTo(X - u * .3, Y - u * (.5 + i * .26)); ctx.quadraticCurveTo(X, Y - u * (.34 + i * .26), X + u * .3, Y - u * (.5 + i * .26)); } ctx.stroke(); ctx.restore();
  }
  const g = a.guir; if (g) {
    const G = A3W.guirlande, s = sc(g.d), Y = py(s) - half * .1 * s, xa = px(clamp(g.x - G.demi(a.nv), -1.1, 1.1), s), xb = px(clamp(g.x + G.demi(a.nv), -1.1, 1.1), s), on = g.t >= 0;
    ctx.save(); ctx.globalAlpha = on ? 1 : .5 + .4 * Math.sin(S.t * 18); ctx.strokeStyle = on ? '#22303a' : '#ffc24d'; ctx.lineWidth = Math.max(1.5, 3.5 * s); if (!on) ctx.setLineDash([8, 6]);
    const dip = half * .07 * s, at = k => Y + Math.sin(Math.PI * k) * dip; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const k = i / 12, X = xa + (xb - xa) * k; i ? ctx.lineTo(X, at(k)) : ctx.moveTo(X, at(k)); } ctx.stroke(); ctx.setLineDash([]);
    if (on) for (let i = 0; i < 9; i++) { const k = (i + .5) / 9, X = xa + (xb - xa) * k, r = half * .05 * s; ctx.drawImage(GLOW_WARM, X - r * 2.4, at(k) - r * 2.4, r * 4.8, r * 4.8); ctx.fillStyle = '#ffc24d'; ctx.beginPath(); ctx.arc(X, at(k) + r * .4, r * .5, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  if (a.jet > 0) {   // la vapeur
    const k = 1 - a.jet / .7; ctx.save(); ctx.globalAlpha = .75 * (1 - k); ctx.fillStyle = '#eef3ea';
    for (let i = 0; i < 16; i++) { const d = S.y + (1 + winterNoise(i) * A3W.vapeur.porte(a.nv)) * (.3 + .9 * k), s = sc(d), r = half * (.09 + .13 * k) * s; ctx.beginPath(); ctx.arc(px(S.x + (winterNoise(i + 30) - .5) * 2 * A3W.vapeur.demi, s), py(s) - r * (.6 + k), r, 0, 7); ctx.fill(); } ctx.restore();
  } else if (a.arm.vapeur && a.at.vapeur <= 0 && !a.bas) {   // prête : la zone où ils doivent entrer
    ctx.save(); ctx.globalAlpha = .16 + .08 * Math.sin(S.t * 7); ctx.fillStyle = '#ffc24d'; quad(clamp(S.x - A3W.vapeur.demi, -1.1, 1.1), clamp(S.x + A3W.vapeur.demi, -1.1, 1.1), S.y + A3W.vapeur.porte(a.nv), S.y + 1); ctx.restore();
  }
  if (a.mark) {
    const z = a.mark, s = sc(z.d), X = px(z.x, s), Y = py(s), r = half * (.13 + z.r) * s; ctx.save(); ctx.strokeStyle = '#ffc24d'; ctx.lineWidth = Math.max(2, 4 * s); ctx.beginPath(); ctx.ellipse(X, Y, r, r * .36, 0, 0, 7); ctx.stroke();
    const y = Y - half * CH * s * z.size * 1.6; ctx.fillStyle = '#ffc24d'; ctx.beginPath(); ctx.moveTo(X, y + 9); ctx.lineTo(X - 7, y - 3); ctx.lineTo(X + 7, y - 3); ctx.fill(); ctx.restore();
  }
  for (const m of a.amis) {   // les rallumés
    const s = sc(m.d), X = px(m.x, s), Y = py(s), u = half * CH * s * m.z.size * 1.05, k = u / 100, fr = zset(m.z)[Math.floor(m.wob / 1.57) & 3], r = half * .14 * s;
    ctx.save(); ctx.globalAlpha = Math.min(1, m.t); ctx.drawImage(GLOW_WARM, X - u, Y - u * 1.5, u * 2, u * 2); ctx.strokeStyle = '#ffc24d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(X, Y, r, r * .34, 0, 0, 7); ctx.stroke();
    ctx.drawImage(fr.lit || fr.off, X - 60 * k, Y - 142 * k, 120 * k, 150 * k);
    if (m.cible && !m.cible.dead && Math.abs(m.cible.x - m.x) < .3) { const c = sc(m.cible.d); ctx.globalAlpha = .5 + .3 * Math.sin(S.t * 30); ctx.strokeStyle = '#ffd98a'; ctx.beginPath(); ctx.moveTo(X, Y - u * .7); ctx.lineTo(px(m.cible.x, c), py(c) - half * .12 * c); ctx.stroke(); }
    ctx.restore();
  }
  for (const c of a.cogs) a3DrawCognee(c, a.nv);
}
