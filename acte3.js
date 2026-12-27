/* Troisième acte, « le monde écroulé ». Premier tronçon : le vide derrière la troupe, le verglas, Aubin et sa cognée.
   Ne s'active qu'avec ?acte3 dans l'adresse (ou window.ACTE3_DIRECT) : sans cela, le jeu ne change pas.
   L'essai utilise un joueur déjà équipé et n'écrit jamais dans la vraie sauvegarde.
   Distances en unités de route (la troupe va de 0 à YMAX = 26), durées en secondes. */
const A3 = {
  on: /[?&]acte3/.test(location.search) || !!window.ACTE3_DIRECT,
  L: 800,              // longueur du tronçon (100 s, dont une quinzaine de leçon)
  M: 800,              // résistance de base des ennemis, la même pour tout l'acte
  usure: .9,           // force restante des anciennes armes au tronçon 1
  voile: .2,           // assombrissement (plafond de l'acte : 0,35)
  vide: {
    repos: -8,         // le bord au repos, visible sous la troupe
    premiere: 7,       // première alerte
    alerte: 2, montee: 1.3, tenue: 2.7, retrait: 1.3,
    perte: 2, rythme: .8, grace: .35,   // lutins emportés, tous les combien, et délai avant la première perte
    suit: [6, 8], max: 24,   // la ligne se place toujours devant la troupe : rester loin devant ne met pas à l'abri
    niveaux: {doux: {n: 'Doux', every: 26, haut: [6, 7]}, prevu: {n: 'Prévu', every: 20, haut: [7, 11]}, dur: {n: 'Dur', every: 14, haut: [11, 15]}},
  },
  glace: {rappel: 40, frein: 4, every: [6, 9], w: [.34, .6], len: [14, 24], breche: .45},
  cognee: {portee: 62, aller: 90, retour: 52, r: .15},
  route: {id: 'ecroule', act: 3, like: 'village', res: 'vestige', mul: 1, run: .16, bru: .05, logP: .6, name: 'La rue de verglas', txt: ''},
  niveau: 'prevu',
};
const A3_TXT = {
  noel: {titre: 'La rue de verglas', depart: ['Barnabé', 'Oh. Le plancher est chaud. Ce n’est pas le poêle, je l’ai vérifié deux fois. On s’en va.'],
    usure: ['Barnabé', 'La neige te fond dans les moufles. Ce n’est pas toi. C’est tout le reste.'],
    allie: 'Aubin', arme: 'Cognée', rencontre: 'Si on t’a appelé par ton prénom dans la futaie, ce n’était pas moi. Moi, j’appelais mon frère.',
    lecon: 'Elle part droit et revient où tu es. Han. Alors place-toi pour le retour, pas pour l’aller.',
    reussite: 'Deux fois le même arbre, en un seul geste. Copeau n’a jamais su faire ça.', acquise: 'Garde-la. Moi, je marche à côté.',
    fin: 'Trois cents cernes, et ça tombe en une fois. Han. Marche.', echec: 'Tu es tombé du bon côté. Le côté où il reste du sol.', unit: 'lutins', perdus: 'Pris par le vide'},
  zombies: {titre: 'La route de verglas', depart: ['Marchal', 'Le sol chauffe sous le camp. On lève tout. Personne ne revient en arrière. Reçu ?'],
    usure: ['Marchal', 'Les munitions prennent l’eau. Ça tirera moins fort. Bref. On avance.'],
    allie: 'Rachid', arme: 'Lame', rencontre: 'Odile en a compté onze aux crochets. On était douze. Dis-lui que je suis descendu tout seul.',
    lecon: 'La lame part droit et revient où tu es. Place-toi pour le retour, pas pour l’aller.',
    reussite: 'À l’aller et au retour. À la scierie, on appelait ça une bonne journée.', acquise: 'Garde-la. Je marche à côté.',
    fin: 'La scierie était là depuis mon grand-père. Elle est tombée d’un coup. Avance.', echec: 'Tu es tombé du bon côté. Celui où il reste de la route.', unit: 'survivants', perdus: 'Pris par le vide'},
};
const a3T = () => A3_TXT[SKIN.id] || A3_TXT.noel;
const A3_FACE = {
  noel: '<rect width="96" height="96" fill="#22303f"/><circle cx="74" cy="66" r="34" fill="#ffc24d" opacity=".28"/><path d="M14 98q3-22 24-27h20q21 5 24 27z" fill="#4a3a2c"/><path d="M30 42 13 33l14 20zM66 42l17-9-14 20z" fill="#d9a67e"/><path d="M34 36q0-10 14-10t14 10v18q-3 14-14 17q-11-3-14-17z" fill="#ecc09a"/><path d="M33 52q4 6 15 4q11 2 15-4q2 22-15 36q-17-14-15-36z" fill="#a9763f"/><path d="M52 56q8 0 11-4q2 20-13 34z" fill="#3a2a22"/><path d="M42 61q6 3 12 0" fill="none" stroke="#5a2f22" stroke-width="2" stroke-linecap="round"/><path d="M31 38q-2-26 16-28q14-1 18 28q-17-8-34 0z" fill="#33504a"/><path d="M47 10q16-6 26 8q-9-2-14 4z" fill="#26403b"/><path d="M30 34q18-8 36 0v6q-18-8-36 0z" fill="#8a5a34"/><circle cx="41.500" cy="46" r="2.300" fill="#20160f"/><circle cx="54.500" cy="46" r="2.300" fill="#20160f"/><path d="M37 42l8 1M59 42l-8 1" stroke="#7a5230" stroke-width="2.400" stroke-linecap="round"/><path d="M48 46v7l-2 1" fill="none" stroke="#c58d66" stroke-width="2" stroke-linecap="round"/><path d="M80 96 70 50" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/><path d="M62 52l18-6q8 6 6 16l-9-4-11 5z" fill="#cfdde2" stroke="#17242b" stroke-width="1.500"/>',
  zombies: '<rect width="96" height="96" fill="#263238"/><circle cx="74" cy="66" r="34" fill="#ffc24d" opacity=".22"/><path d="M12 98q3-24 26-29h20q23 5 26 29z" fill="#7a4b2a"/><path d="M40 60h16v12q-8 5-16 0z" fill="#9a6b4a"/><path d="M33 38q0-14 15-14t15 14v12q-3 15-15 18q-12-3-15-18z" fill="#bd8a62"/><path d="M33 48q5 7 15 5q10 2 15-5q1 16-15 22q-16-6-15-22z" fill="#2a2320"/><path d="M43 58q5 2 10 0" stroke="#8a4a3a" stroke-width="2" fill="none"/><path d="M30 36q0-20 18-20t18 20z" fill="#e0912f"/><path d="M27 34h42v5H27z" fill="#b56f1e"/><circle cx="41.500" cy="44" r="2.200" fill="#1a1210"/><circle cx="54.500" cy="44" r="2.200" fill="#1a1210"/><circle cx="78" cy="70" r="15" fill="#b9c6cc" stroke="#17242b" stroke-width="3" stroke-dasharray="4 3"/><circle cx="78" cy="70" r="4" fill="#17242b"/>',
};
function a3Face(who) {   // Barnabé et Marchal ont déjà leur portrait dans le jeu
  if (who === a3T().allie) return A3_FACE[SKIN.id] || A3_FACE.noel;
  const st = guideStory('base'); return st ? guidePortrait(st, 0) : '';
}

/* ---------- départ, sauvegarde d'essai ---------- */
function a3Save() {   // joueur qui a fini les quatre mondes
  const s = freshSave();
  s.lvl = 20; s.gear = {force: 9, cadence: 9, precision: 9, troupe: 9};
  for (const k in s.weapons) s.weapons[k] = 3;
  for (const k in s.keys) s.keys[k] = 2;
  for (const r in s.stage) s.stage[r] = STAGES;
  Object.assign(s.talents, {endurance: 2, sacoche: 1, ressort: 1});
  Object.assign(s.use, {boule: 9000, missile: 1200, laser: 200, bomb: 250, onde: 150, eclair: 250, egide: 80, brasier: 150, esquive: 0, collecte: 200});
  s.stage.ecroule = 0; s.res.vestige = 0;
  return s;
}
function a3Setup() {   // appelé au démarrage de la page, quand les tables du jeu existent
  if (!A3.on) return;
  MESURE.on = false; document.body.dataset.acte3 = '1';
  RES.vestige = {n: 'Vestiges', c: '#cdb98a', w: 2};
  RES_SPR.vestige = mk(24, 24, 3, g => {
    g.lineWidth = 1.5; g.strokeStyle = OUT;
    g.fillStyle = '#cdb98a'; g.beginPath(); g.moveTo(3, 15); g.lineTo(9, 5); g.lineTo(20, 8); g.lineTo(21, 16); g.lineTo(12, 20); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#8b6b4a'; g.beginPath(); g.moveTo(3, 15); g.lineTo(12, 13); g.lineTo(21, 16); g.lineTo(12, 20); g.closePath(); g.fill(); g.stroke();
  });
  const d = document.createElement('div'); d.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-vestige" viewBox="0 0 24 24"><path d="M3 15 9 5 20 8 21 16 12 20Z" fill="#cdb98a" stroke="#0a0e16" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 15 12 13 21 16 12 20Z" fill="#8b6b4a"/></symbol></svg>';
  $('app').appendChild(d.firstChild);
  const say = document.createElement('div'); say.id = 'a3say'; say.hidden = true; $('app').appendChild(say);
  const p = document.createElement('div'); p.className = 'panel'; p.id = 'a3intro'; p.hidden = true; $('app').appendChild(p);
  p.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.vide) { A3.niveau = b.dataset.vide; a3Intro(); } else start('ecroule', 0);
  });
}
function a3Bulle(who, text) {
  return '<div class="guide"><svg class="guide-face" viewBox="0 0 96 96" aria-hidden="true">' + a3Face(who) + '</svg><span class="guide-say"><b>' + who + '</b><span>' + text + '</span></span></div>';
}
function a3Intro() {
  const T = a3T(), N = A3.vide.niveaux;
  $('a3intro').innerHTML = '<p class="a3-eyebrow">Troisième acte · tronçon 1</p><h2>' + T.titre + '</h2>' + a3Bulle(T.depart[0], T.depart[1])
    + '<ul class="a3-how"><li><b>Le vide monte.</b> Le sol se fissure jusqu’à une ligne rouge : avance au-delà avant qu’il tombe.</li>'
    + '<li><b>Le verglas glisse.</b> Sur les plaques sombres, la troupe dérape.</li>'
    + '<li><b>Tes armes faiblissent.</b> Elles sont à ' + Math.round(A3.usure * 100) + ' %. Quelqu’un t’en apprendra une autre.</li></ul>'
    + '<div class="a3-niv" role="group" aria-label="Force du vide"><span>Le vide</span>' + Object.keys(N).map(k => '<button type="button" data-vide="' + k + '" aria-pressed="' + (k === A3.niveau) + '">' + N[k].n + '</button>').join('') + '</div>'
    + '<button type="button" class="big" id="a3go">Partir</button>';
  $('a3intro').hidden = false; $('menu').hidden = true;
}
function a3Init() {   // complète l'état créé par newGame
  const lv = A3.vide.niveaux[A3.niveau];
  S.L = A3.L; S.M = A3.M; S.dark = A3.voile; S.endless = false; S.bosses = []; S.nextObs = 16; S.nextGate = 5;
  S.dmg *= A3.usure; S.p0 *= A3.usure; for (const k in S.wm) S.wm[k] *= A3.usure;
  S.a3 = {lv, v: {ph: 'calme', t: A3.vide.premiere, edge: A3.vide.repos, haut: 0, next: 0, tick: 0, n: 0, ok: 0, touche: false}, ice: [], nextIce: 5,
    falls: [], perdus: 0, le: {ph: 'avant', t: 0, ok: 0, wave: 0}, cog: null, cogT: 0, cogN: 0, fauches: 0, ax: 1.5, say: 0, q: [], dernier: false};
  $('a3intro').hidden = true; $('a3say').hidden = true; $('arms').style.visibility = '';
  a3Say(a3T().usure[0], a3T().usure[1], 4.5);
}
function a3Say(who, text, t) { S.a3.q.push({who, text, t}); }
const a3Quiet = () => !!S.a3 && (S.a3.le.ph === 'approche' || S.a3.le.ph === 'rencontre' || S.a3.le.ph === 'lecon');
// ni train ni brèche quand le vide monte ou va monter : les deux esquives se contrediraient
const a3Danger = s => S.a3.v.ph !== 'calme' || S.a3.v.t < s;
const a3Slip = () => { if (!S.a3 || airborne()) return false; for (const p of S.a3.ice) if (S.y > p.d && S.y < p.d + p.len && Math.abs(S.x - p.x) < p.w) return true; return false; };

/* ---------- simulation ---------- */
function a3Step(dt) {
  const a = S.a3;
  // bulles
  if (a.say > 0) { a.say -= dt; if (a.say <= 0) { $('a3say').hidden = true; $('arms').style.visibility = ''; } }
  if (a.say <= 0 && a.q.length) { const m = a.q.shift(); a.say = m.t; $('a3say').innerHTML = a3Bulle(m.who, m.text); $('a3say').hidden = false; $('arms').style.visibility = 'hidden'; }
  for (const f of a.falls) f.t += dt; if (a.falls.length) a.falls = a.falls.filter(f => f.t < 1.6);
  if (a3Quiet()) { S.nextGate += dt; S.nextObs += dt; S.nextCrate += dt; }
  a3Glace(dt); a3Vide(dt); a3Lecon(dt); a3Cognee(dt);
}
function a3Glace(dt) {
  const a = S.a3, G = A3.glace;
  for (const p of a.ice) p.d -= ADV * dt;
  if (a.ice.length && a.ice[0].d + a.ice[0].len < -14) a.ice.shift();
  a.sur = a3Slip();
  if (a.sur && !S.seen.verglas) { S.seen.verglas = 1; floater('Verglas !', S.x, S.y + 6, '#d8e4e6'); }
  if ((a.nextIce -= dt) > 0 || S.fin || a3Quiet()) return;
  a.nextIce = rnd(G.every[0], G.every[1]);
  const w = rnd(G.w[0], G.w[1]), len = rnd(G.len[0], G.len[1]), x = rnd(-.95 + w, .95 - w);
  a.ice.push({x, w, len, d: FAR, seed: Math.floor(rnd(0, 90))});
  // une brèche au bout de la plaque : on glisse vers elle, on la contourne ou on la saute
  const arrive = (FAR + len) / ADV, v = a.v, monte = v.ph === 'calme' && Math.abs(arrive - v.t - 3) < 6;
  if (S.t > 30 && !monte && Math.random() < G.breche && !S.o.some(o => o.d > FAR - 24)) S.o.push({k: 'trou', d: FAR + len * .8, d0: FAR + len * .8, x: clamp(x + rnd(-.15, .15), -.62, .62), w: rnd(.17, .24), seed: Math.random() * 99});
}
function a3Vide(dt) {
  const a = S.a3, v = a.v, V = A3.vide;
  v.next -= dt; v.t -= dt;
  if (v.ph === 'calme') {
    v.edge = V.repos;
    const reste = (S.L - S.scroll) / ADV;
    if (S.fin && S.fin.d < 70 || reste < 9 || a3Quiet()) { v.t = Math.max(v.t, 1.5); return; }
    if (v.t <= 0) {
      v.ph = 'alerte'; v.t = V.alerte; v.next = a.lv.every; v.n++; v.touche = false;
      v.haut = Math.max(v.n === 1 ? 7 : rnd(a.lv.haut[0], a.lv.haut[1]), Math.min(V.max, S.y + rnd(V.suit[0], V.suit[1])));
      if (v.n < 3) S.banner = {text: 'Le sol cède !', sub: 'Avance au-delà de la ligne', t: 2.1};
      // un gros vestige tout près du bord : le prendre, c'est partir tard
      if (v.n > 1) S.r.push({x: clamp(-S.x + rnd(-.3, .3), -.75, .75), d: S.y + 12, v: 5, ph: 0, gros: 1});
      sfx('boss');
    }
  } else if (v.ph === 'alerte') {
    S.shake = Math.max(S.shake, .1 + .08 * (1 - v.t / V.alerte));
    if (v.t <= 0) { v.ph = 'montee'; v.t = V.montee; v.tick = V.grace; sfx('boom'); for (let i = 0; i < 8; i++) splat(rnd(-1, 1), rnd(0, v.haut), '#9ab0bd', 3); }
  } else if (v.ph === 'montee') {
    const k = 1 - clamp(v.t / V.montee, 0, 1); v.edge = V.repos + (v.haut - V.repos) * k * (2 - k); S.shake = Math.max(S.shake, .12);
    if (v.t <= 0) { v.ph = 'tenue'; v.t = V.tenue; }
  } else if (v.ph === 'tenue') {
    v.edge = v.haut;
    if (v.t <= 0) { v.ph = 'retrait'; v.t = V.retrait; if (!v.touche) { v.ok++; floater('Tenu !', S.x, S.y + 4, '#d8e4e6'); } }
  } else {
    const k = clamp(v.t / V.retrait, 0, 1); v.edge = V.repos + (v.haut - V.repos) * k * k;
    if (v.t <= 0) { v.ph = 'calme'; v.t = Math.max(6, v.next); }
  }
  if (v.ph === 'montee' || v.ph === 'tenue') {
    if (S.y < v.edge) { if ((v.tick -= dt) <= 0) { v.tick = V.rythme; v.touche = true; a3Tombe(V.perte); } }
    else v.tick = Math.max(v.tick, V.grace);
  }
  // le vide avale aussi ce qui traîne : aucun gain pour un ennemi tombé
  for (const z of S.z) if (!z.dead && z.type !== 'boss' && z.d < v.edge - .5) { z.dead = true; if (v.edge > 0 && a.falls.length < 30) a.falls.push({x: z.x, d: v.edge, t: 0, r: rnd(-3, 3), vx: 0, z}); }
}
// perte par le vide : ni l'écu, ni le bouclier, ni l'endurance n'y peuvent rien
function a3Tombe(k) {
  k = Math.min(k, S.n); if (k <= 0) return;
  S.n -= k; S.lost += k; S.a3.perdus += k; S.shake = .3; S.flash = .16; floater('\u2212' + k, S.x, S.y + 2, COL.danger); sfx('hit');
  for (let i = 0; i < k; i++) S.a3.falls.push({x: S.x + rnd(-.12, .12), d: S.a3.v.edge, t: -i * .1, r: rnd(-4, 4), vx: rnd(-.1, .1)});
}
function a3Lecon(dt) {
  const a = S.a3, le = a.le, T = a3T(); le.t += dt;
  if (le.ph === 'avant') { if (a.v.n >= 1 && a.v.ph === 'calme') { le.ph = 'approche'; le.t = 0; } return; }
  if (le.ph === 'approche') {   // plus rien n'arrive ; dès que la piste s'éclaircit, l'allié entre
    if (le.t > 7 || (le.t > 1.5 && !S.z.some(z => !z.dead))) { le.ph = 'rencontre'; le.t = 0; a3Say(T.allie, T.rencontre, 5); sfx('up'); }
    return;
  }
  a.ax += ((a.ax > 0 ? squadR() + .2 : 0) - a.ax) * Math.min(1, dt * 1.6);
  if (le.ph === 'rencontre') {
    if (le.t > 5) {
      le.ph = 'lecon'; le.t = 0; le.next = 0; a.cogN = Math.max(1, S.w.bomb - 1); a.cogT = 1.6;
      a3Say(T.allie, T.lecon, 5.5); S.banner = {text: T.arme, sub: 'Elle revient où tu te places', t: 2.8}; S.up = .9;
    }
    return;
  }
  if (le.ph !== 'lecon') return;
  if ((le.next -= dt) <= 0 && le.t < 14) {   // deux colonnes : une en face, une de l'autre côté
    le.next = 4.6; le.x = S.x > 0 ? -.55 : .55;
    const hp = S.n * S.dmg * (3 + 1.2 * a.cogN) * 1.5;
    for (const [x, d] of [[S.x, 60], [S.x, 66], [le.x, 48], [le.x, 54], [le.x, 60]])
      S.z.push({type: 'walker', x: clamp(x + rnd(-.04, .04), -.9, .9), d: S.y + d, wob: rnd(0, 6), flash: 0, tint: Math.random(), hp: x === le.x ? hp * .6 : hp, max: hp, spd: 1.5, r: .055, size: 1, bite: 0, lecon: 1});
  }
  if (le.ok >= 3 || le.t > 17) {
    le.ph = 'finie'; a.v.t = Math.max(3.5, Math.min(a.v.t, 5));
    for (const z of S.z) if (z.lecon) z.lecon = 0;
    a3Say(T.allie, T.acquise, 3.5); S.banner = {text: T.arme + ' acquise', sub: le.ok >= 3 ? 'Trois retours réussis' : '', t: 2}; sfx('win');
  }
}
function a3Cognee(dt) {
  const a = S.a3, C = A3.cognee; if (!a.cogN) return;
  const c = a.cog, F = S.n * S.dmg * (3 + 1.2 * a.cogN);
  if (!c) {
    if ((a.cogT -= dt) <= 0 && S.z.some(z => !z.dead && z.d > S.y + 3 && z.d < S.y + C.portee)) a.cog = {x: S.x, d: S.y + 2, x0: S.x, back: false, seen: new Set(), rot: 0, n: 0};
    return;
  }
  const d0 = c.d; c.rot += dt * 16;
  if (!c.back) { c.d += C.aller * dt; if (c.d >= S.y + C.portee) { c.back = true; c.seen.clear(); } }
  else {   // elle vise l'endroit où se trouve la troupe maintenant
    const T = Math.max(.02, (c.d - S.y) / C.retour); c.x += (S.x - c.x) * Math.min(1, dt / T); c.d -= C.retour * dt;
  }
  const lo = Math.min(d0, c.d) - 1.5, hi = Math.max(d0, c.d) + 1.5;
  for (const z of S.z) if (!z.dead && !c.seen.has(z) && z.mode !== 'hidden' && z.d > lo && z.d < hi && Math.abs(z.x - c.x) < C.r + z.r) {
    c.seen.add(z); hurt(z, F, 'cognee'); splat(z.x, z.d, '#ffc24d', 3); if (c.back) c.n++;
  }
  if (c.back && c.d <= S.y + 1.5) {
    if (c.n) {
      a.fauches += c.n;
      if (a.le.ph === 'lecon') { a.le.ok++; floater('Retour ' + a.le.ok + ' / 3', S.x, S.y + 5, '#ffc24d'); if (a.le.ok === 1) { a.q.length = 0; a.say = Math.min(a.say, .01); a3Say(a3T().allie, a3T().reussite, 4); } }
      else if (c.n > 2) floater('Retour ×' + c.n, S.x, S.y + 5, '#ffc24d');
    }
    a.cog = null; a.cogT = Math.max(.5, 3.4 - .4 * a.cogN - 1.8); sfx('pick');   // 1,8 s : durée moyenne d'un aller-retour
  }
}

/* ---------- fin du tronçon ---------- */
function a3Settle() {
  const v = S.got; SAVE.res.vestige += v; SAVE.runs++;
  return {res: v, xp: Math.round(S.xp), pct: Math.min(1, S.scroll / S.L)};
}
function a3End() {
  if (!S || !S.over) return;
  mode = 'end'; document.body.dataset.mode = mode;
  const T = a3T(), a = S.a3, win = S.over.why === 'win', r = S.over.r;
  S.over.next = 0;
  $('endTitle').textContent = win ? 'Le feu tient' : TXT.dead; $('endTitle').style.color = win ? COL.slicker : COL.danger;
  $('endText').textContent = win ? 'Le premier tronçon est franchi. Derrière, il n’y a plus de rue.' : a.perdus > S.lost / 2 ? 'Le vide a pris plus de la moitié des tiens. Avance dès que le sol tremble.' : 'La troupe est tombée à ' + Math.round(r.pct * 100) + ' % du tronçon.';
  $('endGuide').innerHTML = a3Bulle(a.cogN ? T.allie : T.depart[0], a.cogN ? (win ? T.fin : T.echec) : T.usure[1]).replace('class="guide"', 'class="guide end"');
  $('endTally').innerHTML = [['Montées évitées', a.v.ok + ' sur ' + a.v.n], [T.perdus, a.perdus], ['Autres pertes', S.lost - a.perdus], ['Fauchés au retour', a.fauches], ['Vestiges', '+' + r.res]].map(x => '<span>' + x[0] + '</span><b>' + x[1] + '</b>').join('');
  $('endMast').textContent = ''; $('bAgain').textContent = win ? 'Rejouer' : 'Réessayer'; $('bAgain').style.display = ''; $('bMap').textContent = 'Changer le vide';
  $('end').hidden = false; $('hud').hidden = true; $('bJump').hidden = true; $('slots').hidden = true; $('a3say').hidden = true;
}

/* ---------- décor provisoire ---------- */
let a3Bg = null, a3BgKey = '';
function a3Bake() {   // le panorama du village, vidé de sa lumière : calculé une fois par taille d'écran
  const im = winterPanorama, ok = im.complete && im.naturalWidth, key = W + 'x' + H + ok; if (key === a3BgKey) return; a3BgKey = key;
  a3Bg = mk(W, H, DPR, g => {
    const yf = py(sc(FAR)), z = SKIN.id === 'zombies';
    g.fillStyle = vgrad(g, 0, yf, '#182544', '#6b8398'); g.fillRect(0, 0, W, H);
    if (ok) {
      const cut = Math.round(im.naturalHeight * (z ? .61 : .55));
      g.globalAlpha = .8; g.drawImage(im, 0, 0, im.naturalWidth, cut, 0, 0, W, yf); g.drawImage(im, 0, cut, im.naturalWidth, im.naturalHeight - cut, 0, yf, W, H - yf); g.globalAlpha = 1;
      g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(110,125,140,.8)'; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'multiply'; g.fillStyle = vgrad(g, 0, yf * 1.3, '#4a5b86', '#a9bac6'); g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'source-over';
    }
    const q = g.createLinearGradient(0, yf, 0, H); q.addColorStop(0, 'rgba(56,80,106,.35)'); q.addColorStop(1, 'rgba(38,56,78,.92)'); g.fillStyle = q; g.fillRect(0, yf, W, H - yf);
    const h = g.createLinearGradient(0, yf - H * .09, 0, yf + 4); h.addColorStop(0, 'rgba(150,166,170,0)'); h.addColorStop(1, 'rgba(168,178,172,.5)'); g.fillStyle = h; g.fillRect(0, yf - H * .09, W, H * .09 + 4);
    const s0 = sc(FAR), s1 = (H - hor) / (base - hor);
    g.beginPath(); g.moveTo(px(-1.1, s0), yf); g.lineTo(px(1.1, s0), yf); g.lineTo(px(1.1, s1), H); g.lineTo(px(-1.1, s1), H); g.closePath();
    g.fillStyle = vgrad(g, yf, H, '#a3b7c2', '#6f8896'); g.fill();
  });
}
const a3Wrap = (d, L) => ((d - (S ? S.scroll : 0)) % L + L) % L - 14;
function a3Scene() {
  a3Bake(); ctx.drawImage(a3Bg, 0, 0, W, H);
  const t = MotionFX.time;
  // ornières mouillées et grain
  ctx.fillStyle = 'rgba(70,96,116,.22)'; quad(-.74, -.58, FAR, -14); quad(.58, .74, FAR, -14);
  ctx.fillStyle = 'rgba(224,236,240,.4)'; quad(-1.06, -1, FAR, -14); quad(1, 1.06, FAR, -14);
  for (let i = 0; i < 70; i++) { const d = a3Wrap(i * 2.4, 168), s = sc(d), x = winterNoise(i + 20) * 2 - 1; ctx.fillStyle = i % 3 ? 'rgba(230,240,244,.2)' : 'rgba(23,36,43,.16)'; ctx.fillRect(px(x, s), py(s), (.02 + winterNoise(i) * .07) * half * s, Math.max(.6, 1.2 * s)); }
  // bas-côtés : sapins noirs, bornes penchées, guirlandes mortes
  for (let i = 15; i >= 0; i--) {
    const e = i % 2 ? 1 : -1, d = a3Wrap(i * 10.500, 168), s = sc(d), X = px(e * (1.3 + winterNoise(i) * .22), s), Y = py(s), u = half * .34 * s;
    if (SKIN.id !== 'zombies') { const im = SPR.walker[i % 3][1].off; ctx.save(); ctx.translate(X, Y); ctx.rotate(e * .1 * winterNoise(i + 7)); ctx.drawImage(im, -u * .6, -u * 1.42, u * 1.2, u * 1.5); ctx.globalAlpha = .55; ctx.fillStyle = '#17242b'; ctx.restore(); }
    const bx = px(e * 1.08, s), h = half * .17 * s; winterLine(bx, Y, bx + e * h * .22, Y - h, '#2a3946', Math.max(1, 5 * s)); winterLine(bx + 1.500 * s, Y, bx + 1.500 * s + e * h * .22, Y - h, 'rgba(216,228,230,.6)', Math.max(.6, 1.4 * s));
  }
  if (S && S.a3) a3Sol(t);
}
function a3Sol(t) {
  const a = S.a3, v = a.v;
  for (const p of a.ice) {   // verglas : une plaque sombre et lisse, reflets froids
    if (p.d > FAR) continue;
    const n = 14, d1 = Math.min(FAR, p.d + p.len), L = [], R = [];
    for (let i = 0; i <= n; i++) { const k = i / n, d = p.d + (d1 - p.d) * k, s = sc(d), w = p.w * Math.pow(Math.sin(Math.PI * clamp(k, .015, .985)), .35) * (.93 + .1 * winterNoise(p.seed + i)); L.push([px(p.x - w, s), py(s)]); R.push([px(p.x + w, s), py(s)]); }
    ctx.beginPath(); L.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); for (let i = n; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]); ctx.closePath();
    ctx.fillStyle = 'rgba(34,58,80,.62)'; ctx.fill(); ctx.strokeStyle = 'rgba(226,240,244,.75)'; ctx.lineWidth = Math.max(1, 2 * sc(p.d)); ctx.stroke();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(222,238,244,.34)'; quad(p.x - p.w * .5, p.x - p.w * .32, d1, p.d); ctx.fillStyle = 'rgba(222,238,244,.2)'; quad(p.x + p.w * .1, p.x + p.w * .42, d1, p.d); ctx.restore();
  }
  if (v.ph === 'alerte' || v.ph === 'montee' || v.ph === 'tenue') {   // le sol qui va tomber : fissures noires, puis la ligne à dépasser
    const k = v.ph === 'alerte' ? 1 - v.t / A3.vide.alerte : 1;
    ctx.fillStyle = `rgba(11,12,18,${.12 + .3 * k})`; quad(-1.1, 1.1, v.haut, -14);
    ctx.strokeStyle = '#17242b'; ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      let x = -1 + i * .25 + winterNoise(i + v.n) * .12, d = -9; ctx.lineWidth = 2 + 2.500 * k; ctx.beginPath(); ctx.moveTo(px(x, sc(d)), py(sc(d)));
      for (let j = 0; j < 5; j++) { d += (v.haut + 9) / 5 * Math.min(1, k * 1.25); x += (winterNoise(i * 7 + j + v.n) - .5) * .22; ctx.lineTo(px(x, sc(d)), py(sc(d))); } ctx.stroke();
    }
    ctx.lineCap = 'butt';
    const s = sc(v.haut), Y = py(s), safe = S.y >= v.haut, al = .65 + .35 * Math.sin(S.t * 14);
    ctx.save(); ctx.globalAlpha = safe ? .55 : al; ctx.strokeStyle = safe ? '#d8e4e6' : '#ff5247'; ctx.lineWidth = 4; ctx.setLineDash([14, 8]); ctx.beginPath(); ctx.moveTo(px(-1.06, s), Y); ctx.lineTo(px(1.06, s), Y); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  }
}
function a3Over() {   // par-dessus la troupe : l'allié, la cognée, puis le vide
  const a = S.a3, v = a.v, t = MotionFX.time;
  if (a.le.ph !== 'avant' && a.le.ph !== 'approche') a3Allie(clamp(S.x + a.ax * (S.x > .45 ? -1 : 1), -1.4, 1.4));
  if (a.le.ph === 'lecon' && a.cog && Math.abs(S.x - a.le.x) > .2) {   // où se placer pour le retour
    const s = sc(S.y), X = px(a.le.x, s), Y = py(s), r = half * .2 * s; ctx.save(); ctx.globalAlpha = .6 + .3 * Math.sin(S.t * 10); ctx.strokeStyle = '#ffc24d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(X, Y, r, r * .32, 0, 0, 7); ctx.stroke(); ctx.restore();
  }
  if (a.cog) a3DrawCognee(a.cog);
  // le vide
  const s = sc(v.edge), Y = py(s), n = 18, pts = [], roll = Math.floor(S.scroll / 40), f = S.scroll / 40 - roll, jag = half * .075;
  for (let i = 0; i <= n; i++) { const j = winterNoise(i * 3 + roll) * (1 - f) + winterNoise(i * 3 + roll + 1) * f; pts.push([W * (i / n) , Y + (j - .35) * jag * (i % 2 ? 1 : -1) + (i % 2 ? jag * .35 : 0)]); }
  const path = dy => { ctx.beginPath(); ctx.moveTo(-10, H + 20); ctx.lineTo(-10, pts[0][1] + dy); for (const q of pts) ctx.lineTo(q[0], q[1] + dy); ctx.lineTo(W + 10, pts[n][1] + dy); ctx.lineTo(W + 10, H + 20); ctx.closePath(); };
  path(0); ctx.fillStyle = '#3d5363'; ctx.fill();                      // la tranche de glace
  path(half * .055); ctx.fillStyle = '#0b0c12'; ctx.fill();
  ctx.save(); path(half * .055); ctx.clip();
  const g = ctx.createLinearGradient(0, Y, 0, H); g.addColorStop(0, 'rgba(52,66,84,.7)'); g.addColorStop(.6, 'rgba(20,24,36,.4)'); g.addColorStop(1, 'rgba(11,12,18,0)'); ctx.fillStyle = g; ctx.fillRect(0, Y - 20, W, H - Y + 20);
  a3Ruines(Y, t);
  for (const q of a.falls) if (q.t > 0) {
    const u = half * CH * s * (1 - q.t * .42), X = px(q.x + q.vx * q.t, s), yy = Y + q.t * q.t * H * .22 + 6, k = u / 100, im = q.z ? zset(q.z)[0].off : SPR.soldier[0];
    ctx.save(); ctx.globalAlpha = clamp(1.6 - q.t, 0, 1); ctx.translate(X, yy); ctx.rotate(q.r * q.t); ctx.drawImage(im, -60 * k, -80 * k, 120 * k, 150 * k); ctx.restore();
  }
  ctx.restore();
  ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.strokeStyle = '#d8e4e6'; ctx.lineWidth = 2.500; ctx.lineJoin = 'round'; ctx.stroke();
  if (S.y < v.edge + 6) drawCount(true);   // le compte reste lisible au bord du vide
  if (v.ph === 'alerte' && S.y < v.haut || v.edge > S.y) {
    const sq = sc(S.y), X = px(S.x, sq), yy = py(sq) - half * CH * 1.75 - 6 * Math.abs(Math.sin(S.t * 8)); ctx.textAlign = 'center'; ctx.font = `30px ${FD}`; ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.strokeText('▲', X, yy); ctx.fillStyle = COL.danger; ctx.fillText('▲', X, yy);
  }
}
function a3Ruines(Y, t) {   // l'ancien monde, en contrebas : toits, clocher, sapins, qui s'enfoncent lentement
  const z = SKIN.id === 'zombies', h0 = H * .13;
  for (let i = 0; i < 9; i++) {
    const c = (t * .035 + winterNoise(i + 3)) % 1, x = W * ((i + .5) / 9 + (winterNoise(i + 40) - .5) * .06), y = Math.max(Y, H * .8) + h0 * (.25 + c * 1.1), u = W * .085 * (1.15 - c * .5), r = (winterNoise(i + 12) - .5) * .9 + Math.sin(t * .3 + i) * .05;
    ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * clamp(c, .02, .98)) * .95; ctx.translate(x, y); ctx.rotate(r); ctx.fillStyle = '#34435a'; ctx.strokeStyle = 'rgba(190,206,214,.55)'; ctx.lineWidth = 1.200;
    ctx.beginPath();
    if (z) ctx.rect(-u * .3, -u * .8, u * .6, u * 1.2);
    else if (i % 4 === 1) { ctx.moveTo(-u * .2, u * .4); ctx.lineTo(-u * .2, -u * .3); ctx.lineTo(0, -u); ctx.lineTo(u * .2, -u * .3); ctx.lineTo(u * .2, u * .4); }
    else if (i % 4 === 3) { ctx.moveTo(0, -u * .8); ctx.lineTo(u * .35, u * .3); ctx.lineTo(-u * .35, u * .3); }
    else { ctx.moveTo(-u * .5, 0); ctx.lineTo(0, -u * .45); ctx.lineTo(u * .5, 0); ctx.lineTo(u * .36, 0); ctx.lineTo(u * .36, u * .4); ctx.lineTo(-u * .36, u * .4); ctx.lineTo(-u * .36, 0); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0b0c12'; if (i % 4 !== 3) ctx.fillRect(-u * .09, u * .05, u * .18, u * .18);
    ctx.restore();
  }
}
let a3Spr = null, a3SprSrc = null;
function a3Allie(x) {
  if (a3SprSrc !== SPR.soldier) {   // le lutin du jeu, assombri et plus grand, en attendant son vrai dessin
    a3SprSrc = SPR.soldier;
    a3Spr = SPR.soldier.map(im => mk(120, 150, 2, g => { g.drawImage(im, 0, 0, 120, 150); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(52,40,26,.5)'; g.fillRect(0, 0, 120, 150); }));
  }
  const s = sc(S.y + .5), X = px(x, s), Y = py(s), u = half * CH * s * 1.28, hop = S.jump > 0 ? Math.sin(Math.PI * (1 - S.jump / S.jumpT)) : 0, r = half * .34 * s;
  ctx.drawImage(GLOW_WARM, X - r, Y - u * .55 - r, r * 2, r * 2);
  ctx.drawImage(SHADOW, X - u * .42, Y - u * .11, u * .84, u * .24);
  MotionFX.pose(a3Spr[Math.floor(S.t * 8) & 3], X, Y, u, S.t * 9, 0, hop * u);
  ctx.fillStyle = '#ffc24d'; ctx.beginPath(); ctx.arc(X + u * .3, Y - u * .5 - hop * u, Math.max(2.500, u * .05), 0, 7); ctx.fill();
  if (S.a3.le.ph === 'rencontre') { ctx.textAlign = 'center'; ctx.font = `17px ${FD}`; ctx.lineWidth = 4; ctx.strokeStyle = OUT; const nx = clamp(X, 40, W - 40); ctx.strokeText(a3T().allie, nx, Y - u * 1.55); ctx.fillStyle = '#ffc24d'; ctx.fillText(a3T().allie, nx, Y - u * 1.55); }
}
function a3DrawCognee(c) {
  const lift = half * CH * .6;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#ffc24d';
  for (let i = 1; i <= 5; i++) { const e = c.back ? 1 : -1, a = sc(Math.max(S.y, c.d + e * i * 2.4)), b = sc(Math.max(S.y, c.d + e * (i - 1) * 2.4)), X = px(c.x, a), X2 = px(c.x, b); ctx.globalAlpha = (6 - i) * .12; ctx.lineWidth = Math.max(2, 16 * a); ctx.beginPath(); ctx.moveTo(X, py(a) - lift * a); ctx.lineTo(X2, py(b) - lift * b); ctx.stroke(); }
  ctx.globalAlpha = 1;
  const s = sc(c.d), X = px(c.x, s), Y = py(s) - lift * s, u = Math.max(17, half * .24 * s);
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
function a3Feu(f) {   // la fin du tronçon : un grand feu au bord de la piste, pas une arche
  const s = sc(f.d), Y = py(s);
  ctx.fillStyle = 'rgba(255,194,77,.28)'; quad(-1.08, 1.08, f.d + 1.6, f.d - 1.6);
  for (const e of [-1, 1]) {
    const X = px(e * 1.02, s), u = half * .34 * s * (1 + .06 * Math.sin(S.t * 12 + e)); ctx.drawImage(GLOW_WARM, X - u * 2, Y - u * 2.2, u * 4, u * 4); ctx.drawImage(GLOW_FIRE, X - u * .6, Y - u * 1.1, u * 1.2, u * 1.300);
    ctx.fillStyle = '#3a2418'; ctx.fillRect(X - u * .5, Y - u * .14, u, u * .16);
  }
  ctx.textAlign = 'center'; ctx.font = `${Math.max(9, 34 * s)}px ${FD}`; ctx.lineWidth = Math.max(2, 6 * s); ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.strokeText('LE FEU', cx, Y - half * .3 * s); ctx.fillStyle = '#ffc24d'; ctx.fillText('LE FEU', cx, Y - half * .3 * s);
}
function a3Pluie() {   // pluie fine qui gèle, vapeur basse
  const t = MotionFX.time; ctx.save(); ctx.strokeStyle = 'rgba(214,230,238,.32)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 0; i < 60; i++) { const v = .9 + winterNoise(i) * .5, y = ((winterNoise(i + 9) + t * v) % 1) * H, x = ((winterNoise(i + 50) - t * .06 + 10) % 1) * W; ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 12); } ctx.stroke(); ctx.restore();
}
