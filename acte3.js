/* Troisième acte, « le monde écroulé » : six tronçons sur une seule route, sans retour.
   Ce fichier porte la charpente : réglages, progression de l'essai, écrans, vide, verglas et décor.
   acte3-recit.js : textes et portraits ; acte3-armes.js : alliés, leçons et armes ; acte3-dangers.js : glace mince, torrents, train, wagons ; acte3-boss.js : Guetteur, Dormeur, bascule.
   Ne s'active qu'avec ?acte3 dans l'adresse (ou window.ACTE3_DIRECT) : sans cela, le jeu ne change pas.
   L'essai utilise un joueur déjà équipé et n'écrit jamais dans la vraie sauvegarde ; sa progression a sa propre clé.
   Distances en unités de route (la troupe va de 0 à YMAX = 26), durées en secondes. */
const A3 = {
  on: /[?&]acte3/.test(location.search) || !!window.ACTE3_DIRECT,
  L: 800,              // longueur d'un tronçon (100 s, dont une quinzaine de leçon)
  /* Un joueur aux statistiques très hautes ne doit pas traverser l'acte en se promenant : la résistance des ennemis suit sa force (suit), et un danger emporte une part de la troupe (part). */
  ref: 2378, suit: 1.1, part: .08,   // ref : lutins de départ × force × cadence, équipement au maximum
  moyen: /[?&]moyen/.test(location.search),   // essai avec un joueur moyen
  voile: .2,           // assombrissement (plafond de l'acte : 0,35)
  tr: 0,               // tronçon en cours, de 0 à 5
  /* Un tronçon. M : résistance de base des ennemis, réglée sur des parties automatiques. usure : force restante du tir ; armes : celle des anciennes armes spéciales ; stage : palier d'ennemis du moteur ;
     every, haut : écart ajouté au vide (secondes entre deux montées, hauteur) ; verglas : écart entre deux plaques ;
     haz : dangers propres et leur poids, hazT : secondes entre deux ; mince : [longueur, écart] des plaques de glace fragile ; fant : part de fantômes. */
  secs: [
    {M: 3150, usure: .9, armes: .9, stage: 2, run: .16, bru: .05, logP: .6, every: 0, haut: 0, verglas: [6, 9]},
    {M: 3000, usure: .8, armes: .8, stage: 2, run: .22, bru: .04, logP: .85, every: -1, haut: 0, verglas: null, mince: [[44, 70], [18, 30]], haz: {trou: 1}, hazT: [7, 10]},
    {M: 2700, usure: .75, armes: .75, stage: 2, run: .14, bru: .09, logP: 1, every: -1, haut: 1, verglas: null, haz: {etroit: 3, large: 2}, hazT: [7, 10], boss: 'guetteur'},
    {M: 1950, usure: .65, armes: .65, stage: 3, run: .18, bru: .06, logP: .2, every: -2, haut: 1, verglas: null, fant: .3},
    {M: 2200, usure: .6, armes: .55, stage: 3, run: .16, bru: .1, logP: 1, every: -2, haut: 2, verglas: null, haz: {wagon: 1}, hazT: [4.5, 6.5]},
    {M: 1850, usure: .6, armes: .5, stage: 3, run: .18, bru: .08, logP: .5, every: -4, haut: 3, verglas: [12, 18], mince: [[34, 48], [60, 90]], haz: {etroit: 2, large: 1, wagon: 1}, hazT: [9, 13], fant: .15, boss: 'dormeur'},
  ],
  vide: {
    repos: -8,         // le bord au repos, visible sous la troupe
    premiere: 7,       // première alerte
    alerte: 2, montee: 1.3, tenue: 2.7, retrait: 1.3,
    perte: 2, rythme: .8, grace: .35,   // lutins emportés, tous les combien, et délai avant la première perte
    suit: [6, 8], max: 24,   // la ligne se place toujours devant la troupe : rester loin devant ne met pas à l'abri
    niveaux: {doux: {n: 'Doux', every: 26, haut: [6, 7]}, prevu: {n: 'Prévu', every: 20, haut: [7, 11]}, dur: {n: 'Dur', every: 14, haut: [11, 15]}},
  },
  glace: {rappel: 40, frein: 4, w: [.34, .6], len: [14, 24], breche: .45},
  route: {id: 'ecroule', act: 3, like: 'village', res: 'vestige', mul: 1, run: .16, bru: .05, logP: .6, name: 'Le monde écroulé', txt: ''},
  /* Un seul allié par tronçon. Après la réussite du tronçon k (2 à 5), celui qui accompagnait passe au niveau k, les autres au moins au niveau k - 1 ; les Vestiges achètent ce niveau manquant. */
  allies: {max: 5, prix: n => 30 * (n + 1), appui: [.06, .18, .24, .18, .09]},   // appui : la troupe entière frappe plus fort, par niveau d'allié
  cle: 'nuit-sapins-acte3-essai',
  niveau: 'prevu',
};
const a3All = () => A3_TXT[SKIN.id] || A3_TXT.noel;
const a3T = () => a3All().secs[A3.tr];
const a3L = () => a3All().secs[a3Al()];   // l'allié choisi pour ce tronçon
const a3Sec = () => A3.secs[A3.tr];
const A3_ARMES = ['cognee', 'pigne', 'guirlande', 'vapeur', 'rallumage'];
const a3Nom = i => a3All().secs[i].arme;
function a3Face(who) {   // Barnabé et Marchal ont déjà leur portrait dans le jeu
  const i = a3All().secs.findIndex((x, k) => k < 5 && x.allie === who);
  if (i >= 0) return (A3_FACE[SKIN.id] || A3_FACE.noel)[i];
  const st = guideStory('base'); return st ? guidePortrait(st, 0) : '';
}

/* ---------- progression de l'essai : sa propre clé, jamais la vraie sauvegarde ---------- */
const a3Neuf = () => ({v: 2, fait: 0, vest: 0, choix: 0, niv: {}, appris: {}, vu: {}, def: [0, 0, 0, 0, 0, 0], coeurs: 0});
let A3P = a3Neuf();
function a3Lire() { try { const p = JSON.parse(localStorage.getItem(A3.cle)); if (p && p.v === 2) A3P = Object.assign(a3Neuf(), p); } catch (e) {} A3.tr = Math.min(5, A3P.fait); }
function a3Ecrire() { try { localStorage.setItem(A3.cle, JSON.stringify(A3P)); } catch (e) {} }
const a3Meilleur = () => Math.max(1, A3.tr);            // niveau d'un allié qui n'a pas quitté la troupe, au départ de ce tronçon
const a3Niv = i => clamp(Math.max(A3P.niv[i] || 1, A3.tr - 1), 1, A3.allies.max);

/* ---------- départ, sauvegarde d'essai ---------- */
function a3Save() {   // joueur qui a fini les quatre mondes, avec des statistiques très hautes
  const s = freshSave();
  s.lvl = A3.moyen ? 20 : 30; const g = A3.moyen ? 9 : 12; s.gear = {force: g, cadence: g, precision: g, troupe: g};
  for (const k in s.weapons) s.weapons[k] = 3;
  for (const k in s.keys) s.keys[k] = 2;
  for (const r in s.stage) s.stage[r] = STAGES;
  Object.assign(s.talents, {endurance: 2, sacoche: 1, ressort: 1});
  Object.assign(s.use, {boule: 9000, missile: 1200, laser: 200, bomb: 250, onde: 150, eclair: 250, egide: 80, brasier: 150, esquive: 0, collecte: 200});
  if (!A3.moyen) { for (const k in s.use) s.use[k] = MAST[k].base * 80; for (const k in s.talents) s.talents[k] = TALENTS[k].max; }   // équipement, maîtrises et talents au maximum
  s.stage.ecroule = 0; s.res.vestige = A3P.vest;
  return s;
}
function a3Setup() {   // appelé au démarrage de la page, quand les tables du jeu existent
  if (!A3.on) return;
  MESURE.on = false; document.body.dataset.acte3 = '1';
  const bas = document.createElement('div'); bas.id = 'a3noir'; bas.hidden = true; $('app').appendChild(bas);
  RES.vestige = {n: 'Vestiges', c: '#cdb98a', w: 2};
  RES_SPR.vestige = mk(24, 24, 3, g => {
    g.lineWidth = 1.5; g.strokeStyle = OUT;
    g.fillStyle = '#cdb98a'; g.beginPath(); g.moveTo(3, 15); g.lineTo(9, 5); g.lineTo(20, 8); g.lineTo(21, 16); g.lineTo(12, 20); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#8b6b4a'; g.beginPath(); g.moveTo(3, 15); g.lineTo(12, 13); g.lineTo(21, 16); g.lineTo(12, 20); g.closePath(); g.fill(); g.stroke();
  });
  const d = document.createElement('div'); d.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-vestige" viewBox="0 0 24 24"><path d="M3 15 9 5 20 8 21 16 12 20Z" fill="#cdb98a" stroke="#0a0e16" stroke-width="1.5" stroke-linejoin="round"/><path d="M3 15 12 13 21 16 12 20Z" fill="#8b6b4a"/></symbol></svg>';
  $('app').appendChild(d.firstChild);
  const sce = document.createElement('div'); sce.id = 'a3sc'; sce.hidden = true; sce.innerHTML = '<div id="a3sct" aria-live="polite"></div><div class="a3-scb"><span id="a3scn"></span><b>Touche pour continuer</b><button type="button" id="a3passe">Passer</button></div>'; $('app').appendChild(sce);
  if (SKIN.id === 'noel') for (let k = 0; k < 6; k++) { const im = HERO_IMG['acte3-' + k] = new Image(); im.src = 'assets/acte1/heros-acte2-4.webp'; }   // héros adulte de l'acte 2 en attendant sa version brûlée
  const say = document.createElement('div'); say.id = 'a3say'; say.hidden = true; $('app').appendChild(say);
  const p = document.createElement('div'); p.className = 'panel'; p.id = 'a3intro'; p.hidden = true; $('app').appendChild(p);
  p.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.vide) A3.niveau = b.dataset.vide;
    else if (b.dataset.tr) { A3.tr = +b.dataset.tr; A3P.choix = Math.max(0, A3.tr - 1); A3.parle = 0; }
    else if (b.dataset.al) { A3P.choix = +b.dataset.al; A3.parle = 1; a3Ecrire(); sfx('pick'); }
    else if (b.dataset.niv) { const i = a3Al(), n = a3Niv(i), p = A3.allies.prix(n); if (n < a3Meilleur() && A3P.vest >= p) { A3P.vest -= p; A3P.niv[i] = n + 1; A3.parle = 2; a3Ecrire(); sfx('up'); } }
    else { start('ecroule', 0); return; }
    const al = b.dataset.al, y = b.getBoundingClientRect().top; a3Intro();
    if (al) p.scrollTop += p.querySelector('[data-al="' + al + '"]').getBoundingClientRect().top - y;   // la fiche ouverte plus haut se referme : l'allié touché reste sous le doigt
  });
}
function a3Bulle(who, text) {
  return '<div class="guide"><svg class="guide-face" viewBox="0 0 96 96" aria-hidden="true">' + a3Face(who) + '</svg><span class="guide-say"><b>' + who + '</b><span>' + text + '</span></span></div>';
}
const A3_REGLES = [
  ['<b>Le vide monte.</b> Le sol se fissure jusqu’à une ligne rouge : avance au-delà avant qu’il tombe.', '<b>Le verglas glisse.</b> Sur les plaques sombres, la troupe dérape.'],
  ['<b>La glace claire est mince.</b> Elle casse si tu restes plus d’une seconde et demie en place.', '<b>Les trous</b> se contournent ou se sautent.'],
  ['<b>Torrent étroit :</b> saute-le. <b>Torrent large :</b> passe par le gué de planches, le courant te pousse.', '<b>Un gardien</b> attend au bout. Il est de pierre tant qu’il te regarde.'],
  ['<b>Le train ne siffle plus.</b> Son reflet passe d’abord, le vrai suit à la même hauteur.', '<b>Les passagers verts</b> sont intouchables de loin.'],
  ['<b>Tu marches sur les toits des wagons.</b> Saute chaque vide entre deux toits.', '<b>Le vide monte plus souvent.</b>'],
  ['<b>Tous les dangers reviennent,</b> et le vide n’attend plus.', '<b>Ce qui dort au bout souffle par couloirs :</b> quitte ceux qui s’éclairent.'],
];
// un allié à comparer : pouvoir et aide à la troupe pour tous ; geste, chiffres et niveau suivant pour celui qu'on touche
function a3Carte(k, on, points, prix) {
  const T = a3All().secs[k], n = a3Niv(k), P = A3_POUVOIR[A3_ARMES[k]], plus = Math.min(A3.allies.max, n + 1), troupe = m => '+' + Math.round(A3.allies.appui[k] * m * 100) + ' %';
  const ligne = (nom, f) => '<tr><th scope="row">' + nom + '</th><td>' + f(n) + '</td>' + (plus > n ? '<td>' + f(plus) + '</td>' : '') + '</tr>';
  return '<div class="a3-carte' + (on ? ' on' : '') + '"><button type="button" data-al="' + k + '" aria-pressed="' + on + '"><svg viewBox="0 0 96 96" aria-hidden="true">' + a3Face(T.allie) + '</svg><span><strong>' + T.allie + points(n) + '</strong><span><b>' + T.arme + '.</b> ' + P.effet + '</span><small>Force de la troupe : ' + troupe(n) + '</small></span></button>'
    + (on ? '<div class="a3-detail"><p><b>À toi de jouer :</b> ' + T.geste.charAt(0).toLowerCase() + T.geste.slice(1) + '.</p><table><tr><td></td><th scope="col">Niveau ' + n + '</th>' + (plus > n ? '<th scope="col">Niveau ' + plus + '</th>' : '') + '</tr>' + P.chiffres.map(c => ligne(c[0], c[1])).join('') + ligne('Force de la troupe', troupe) + '</table>' + (/salves/.test(P.chiffres[0][1](n)) ? '<small>Une salve = un tir de toute ta troupe.</small>' : '')
      + (n < a3Meilleur() ? '<button type="button" class="a3-plus" data-niv="1"' + (A3P.vest < prix ? ' disabled' : '') + '>Niveau ' + plus + ' : ' + prix + ' Vestiges (tu en as ' + A3P.vest + ')</button>' : '') + '</div>' : '') + '</div>';
}
function a3Intro() {
  const T = a3T(), N = A3.vide.niveaux, i = A3.tr, u = a3Sec(), al = a3Al(), L = al < 0 ? null : a3L(), nv = al < 0 ? 0 : a3Niv(al), prix = A3.allies.prix(nv);
  const points = n => '<i aria-label="niveau ' + n + '">' + '\u25cf'.repeat(n) + '\u25cb'.repeat(A3.allies.max - n) + '</i>';
  const dit = !A3.parle || !L ? T.depart : [L.allie, a3Dit(al)[A3.parle === 2 ? 'niveau' : 'choisi']];
  $('a3intro').innerHTML = '<div class="a3-trs" role="group" aria-label="Tronçon">' + A3.secs.map((_, k) => '<button type="button" data-tr="' + k + '" aria-pressed="' + (k === i) + '"' + (k < A3P.fait ? ' class="fait"' : '') + ' aria-label="Tronçon ' + (k + 1) + (k < A3P.fait ? ', franchi' : '') + '">' + (k + 1) + '</button>').join('') + '</div>'
    + '<h2>' + T.titre + '</h2>' + a3Bulle(dit[0], dit[1])
    + (L ? '<div class="a3-choix"><b>' + (i > 1 ? 'Qui marche avec toi ? Un seul allié.' : L.allie + ' marche avec toi') + '</b>' + A3_ARMES.slice(0, i).map((_, k) => a3Carte(k, k === al, points, prix)).join('') + '</div>' : '')
    + '<ul class="a3-how">' + A3_REGLES[i].map(x => '<li>' + x + '</li>').join('') + '<li><b>Tes anciennes armes sont à ' + Math.round(u.usure * 100) + ' %.</b></li></ul>'
    + '<div class="a3-niv" role="group" aria-label="Force du vide"><span>Le vide</span>' + Object.keys(N).map(k => '<button type="button" data-vide="' + k + '" aria-pressed="' + (k === A3.niveau) + '">' + N[k].n + '</button>').join('') + '</div>'
    + '<button type="button" class="big" id="a3go">Partir' + (L ? ' avec ' + L.allie.replace('La ', 'la ') : '') + '</button>';
  $('a3intro').hidden = false; $('menu').hidden = true; $('a3noir').hidden = true; $('a3say').hidden = true; $('a3sc').hidden = true;
}
function a3Init() {   // complète l'état créé par newGame
  const u = a3Sec(), base = A3.vide.niveaux[A3.niveau], aide = 1 + .1 * Math.min(3, Math.max(0, A3P.def[A3.tr] - 2));   // après trois défaites au même tronçon, le vide ralentit de 10 % par défaite
  const lv = {every: Math.max(11, base.every + u.every) * aide, haut: [base.haut[0] + u.haut, base.haut[1] + u.haut]};
  S.L = A3.L; S.M = u.M * (A3.dur || 1) * Math.pow(Math.max(.25, S.n * S.dmg * S.rate / A3.ref), A3.suit); S.dark = A3.voile + A3.tr * .02; S.endless = false; S.bosses = []; S.nextObs = 16; S.nextGate = 5;
  if (u.boss) S.bosses = [Object.assign({dist: A3BOSS[u.boss].dist, name: a3T().boss}, A3BOSS[u.boss].def)];
  S.dmg *= u.usure; S.p0 *= u.usure; for (const k in S.wm) S.wm[k] *= u.armes / u.usure;
  const al = a3Al(), nv = al < 0 ? 0 : a3Niv(al), arme = al < 0 ? null : A3_ARMES[al], neuf = arme && !A3P.appris[al];
  if (arme) S.dmg *= 1 + A3.allies.appui[al] * nv;
  S.a3 = {tr: A3.tr, u, lv, v: {ph: 'calme', t: A3.vide.premiere, edge: A3.vide.repos, haut: 0, next: 0, tick: 0, n: 0, ok: 0, touche: false, recul: 0}, ice: [], nextIce: u.verglas ? 5 : 1e9,
    falls: [], perdus: 0, le: {ph: neuf ? 'avant' : 'finie', t: 0, ok: 0}, force: 1 / u.usure, al, nv, arme, arm: {}, at: {}, n: {}, say: 0, q: [], cogs: [], plants: [], guir: null, jet: 0, amis: [], mark: null,
    mince: [], nextMince: 40, fr: {x: 0, y: 0, still: 0}, nextHaz: 12, trains: 0, bas: null, etapes: 0};
  if (arme && !neuf) { S.a3.arm[arme] = nv; S.a3.at[arme] = 2; }
  Object.assign(S.route, {run: u.run, bru: u.bru, logP: u.logP});
  $('a3intro').hidden = true; $('a3say').hidden = true; $('a3noir').hidden = true; $('arms').style.visibility = ''; $('arms').hidden = false;
  if (neuf && al === A3.tr - 1) a3Say(a3L().allie, a3L().fin, 4.5); else if (A3.tr) a3Say(a3T().depart[0], a3T().depart[1], 4.5); else a3Say(a3T().usure[0], a3T().usure[1], 4.5);
}
function a3Say(who, text, t) { S.a3.q.push({who, text, t}); }
const a3Quiet = () => !!S.a3 && (!!S.a3.bas || S.a3.le.ph === 'approche' || S.a3.le.ph === 'lecon');
// ni train ni brèche quand le vide monte ou va monter : les deux esquives se contrediraient
const a3Danger = s => S.a3.v.ph !== 'calme' || S.a3.v.t < s;
const a3Slip = () => { if (!S.a3 || airborne()) return false; for (const p of S.a3.ice) if (S.y > p.d && S.y < p.d + p.len && Math.abs(S.x - p.x) < p.w) return true; return false; };

/* ---------- simulation ---------- */
function a3Step(dt) {
  const a = S.a3;
  if (a.tr && !a.mot && a.le.ph === 'finie' && S.scroll > S.L * .5 && !S.boss) { a.mot = 1; a3Say(a3T().usure[0], a3T().usure[1], 4.5); }
  if (a.tr === 3 && !a.voix && S.scroll > S.L * .3) { a.voix = 1; a3Say('', a3All().voix, 3); }   // trace d'Escarbille (de Yann) dans les tuyaux
  // bulles
  if (a.say > 0) { a.say -= dt; if (a.say <= 0) { $('a3say').hidden = true; $('arms').style.visibility = ''; } }
  if (a.say <= 0 && a.q.length) { const m = a.q.shift(); a.say = m.t; $('a3say').innerHTML = m.who ? a3Bulle(m.who, m.text) : '<p>' + m.text + '</p>'; $('a3say').hidden = false; $('arms').style.visibility = 'hidden'; }
  for (const f of a.falls) f.t += dt; if (a.falls.length) a.falls = a.falls.filter(f => f.t < 1.6);
  if (a3Quiet()) { S.nextGate += dt; S.nextObs += dt; S.nextCrate += dt; }
  for (const z of S.z) if (!z.vu3) a3Neuve(z);
  if (S.w.egide) S.wt.egide = Math.max(0, S.wt.egide - dt * (1 - a.u.armes));   // la cloche s'use comme les autres armes : elle revient moins vite
  a3Glace(dt); a3Dangers(dt); a3Vide(dt); if (!a.bas) { a3Lecon(dt); a3Armes(dt); } a3Boss(dt);
}
function a3Glace(dt) {
  const a = S.a3, G = A3.glace;
  for (const p of a.ice) p.d -= ADV * dt;
  if (a.ice.length && a.ice[0].d + a.ice[0].len < -14) a.ice.shift();
  a.sur = a3Slip();
  if (a.sur && !S.seen.verglas) { S.seen.verglas = 1; floater('Verglas !', S.x, S.y + 6, '#d8e4e6'); }
  if ((a.nextIce -= dt) > 0 || S.fin || a3Quiet()) return;
  a.nextIce = rnd(a.u.verglas[0], a.u.verglas[1]);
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
    if (S.fin && S.fin.d < 70 || (!S.bosses.length && reste < 9) || a3Quiet() || a3Large()) { v.t = Math.max(v.t, 1.5); return; }
    if (v.t <= 0) {
      v.ph = 'alerte'; v.t = V.alerte; v.next = a.lv.every; v.n++; v.touche = false;
      v.haut = Math.max(v.n === 1 ? 7 : rnd(a.lv.haut[0], a.lv.haut[1]), Math.min(V.max, S.y + rnd(V.suit[0], V.suit[1])));
      if (v.n < 3) S.banner = {text: 'Le sol cède !', sub: 'Avance au-delà de la ligne', t: 2.1};
      // un gros vestige tout près du bord : le prendre, c'est partir tard
      if (v.n > 1) S.r.push({x: clamp(-S.x + rnd(-.3, .3), -.75, .75), d: S.y + 12, v: 10, ph: 0, gros: 1});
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
  if (v.recul > 0) { v.recul -= dt; v.edge = Math.max(V.repos, v.edge - 10 * Math.min(1, v.recul * 1.5)); }   // la vapeur le repousse
  if (v.ph === 'montee' || v.ph === 'tenue') {
    if (S.y < v.edge) { if ((v.tick -= dt) <= 0) { v.tick = V.rythme; v.touche = true; a3Tombe(a3Cout(V.perte)); } }
    else v.tick = Math.max(v.tick, V.grace);
  }
  // le vide avale aussi ce qui traîne : aucun gain pour un ennemi tombé
  for (const z of S.z) if (!z.dead && z.type !== 'boss' && z.d < v.edge - .5) { z.dead = true; if (v.edge > 0 && a.falls.length < 30) a.falls.push({x: z.x, d: v.edge, t: 0, r: rnd(-3, 3), vx: 0, z}); }
}
const a3Cout = k => Math.max(k, Math.round(S.n * A3.part));   // plus la troupe est grande, plus un faux pas coûte
// perte par une chute : ni l'écu, ni le bouclier, ni l'endurance n'y peuvent rien
function a3Tombe(k, d = S.a3.v.edge) {
  k = Math.min(k, S.n); if (k <= 0) return;
  S.n -= k; S.lost += k; S.a3.perdus += k; S.shake = .3; S.flash = .16; floater('\u2212' + k, S.x, S.y + 2, COL.danger); sfx('hit');
  for (let i = 0; i < k; i++) S.a3.falls.push({x: S.x + rnd(-.12, .12), d, t: -i * .1, r: rnd(-4, 4), vx: rnd(-.1, .1)});
}
/* ---------- fin du tronçon ---------- */
function a3Settle() {
  const v = S.got, win = S.over ? S.over.why !== 'dead' : S.n > 0; A3P.vest += v; SAVE.res.vestige = A3P.vest; SAVE.runs++;
  const al = S.a3.al;
  if (al >= 0 && S.a3.le.ph === 'finie') A3P.appris[al] = 1;
  if (win && al >= 0) { A3P.niv[al] = Math.max(S.a3.nv, Math.min(A3.allies.max, A3.tr + 1)); S.a3.monte = A3P.niv[al] > S.a3.nv; }
  if (win && A3.tr < 5) A3P.choix = A3.tr;   // le nouvel allié est proposé d'abord
  if (win) { A3P.fait = Math.max(A3P.fait, A3.tr + 1); A3P.def[A3.tr] = 0; } else A3P.def[A3.tr]++;
  a3Ecrire();
  return {res: v, xp: Math.round(S.xp), pct: Math.min(1, S.scroll / S.L)};
}
function a3End() {
  if (!S || !S.over) return;
  mode = 'end'; document.body.dataset.mode = mode;
  if (S.over.why !== 'dead' && A3.tr < 5 && !A3P.vu[A3.tr] && !S.a3.scene) { a3Scene1(A3.tr, a3End); return; }
  const T = a3T(), a = S.a3, k = S.over.why, win = k !== 'dead', r = S.over.r, B = a3All().bascule;
  const titre = k === 'bascule' ? 'Fin du troisième acte' : win ? 'Le feu tient' : TXT.dead;
  $('endMast').textContent = ''; $('endTitle').textContent = titre; $('endTitle').style.color = win ? COL.slicker : COL.danger;
  $('endText').textContent = k === 'bascule' ? B.suite : win ? T.tombe + ' ' + T.allie + ' se joint à la troupe.' + (a.monte ? ' ' + a3L().allie + ' passe au niveau ' + A3P.niv[a.al] + '.' : '') : a.perdus > S.lost / 2 ? 'Le vide a pris plus de la moitié des tiens. Avance dès que le sol tremble.' : S.bosses.length && S.bossI ? 'La troupe est tombée devant ' + T.boss.replace(/^L[ea] |^L’/, m => m.toLowerCase()) + '.' : 'La troupe est tombée à ' + Math.round(r.pct * 100) + ' % du tronçon.';
  $('endGuide').innerHTML = k === 'bascule' ? (A3P.coeurs ? a3Bulle(a3All().secs[4].allie, B.chaleur) : '') : (win ? (a.monte ? a3Bulle(a3L().allie, a3Dit(a.al).niveau) : a3Bulle(T.allie, T.acquise)) : A3.tr ? a3Bulle(a3L().allie, a3L().echec) : a3Bulle(a3All().chef, a3All().echec)).replace('class="guide"', 'class="guide end"');
  const L = [['Montées évitées', a.v.ok + ' sur ' + a.v.n], [a3All().perdus, a.perdus], ['Autres pertes', S.lost - a.perdus], ['Vestiges', '+' + r.res]];
  if (k === 'bascule') L.splice(0, 3, ['Encore debout à la bascule', a.bas.n0], ['Souffles esquivés', a.bas.ok], ['Cœurs gagnés pour la suite', '+' + A3P.coeurs]);
  $('endTally').innerHTML = L.map(x => '<span>' + x[0] + '</span><b>' + x[1] + '</b>').join('');
  $('endMast').textContent = '';
  S.over.next = 0; S.over.suite = win && A3.tr < 5;
  $('bAgain').textContent = S.over.suite ? 'Tronçon ' + (A3.tr + 2) : k === 'bascule' ? 'Rejouer' : 'Réessayer'; $('bAgain').style.display = ''; $('bMap').textContent = 'Les tronçons';
  $('end').hidden = false; $('hud').hidden = true; $('slots').hidden = true; $('a3say').hidden = true;
}
function a3Encore() {   // bouton principal de l'écran de fin : le tronçon suivant passe par sa fiche
  if (!S || !S.a3 || !S.over || !S.over.suite) return false;
  A3.tr++; A3.parle = 0; showMeta(); return true;
}

/* ---------- décor provisoire ---------- */
let a3Bg = null, a3BgKey = '';
/* Par tronçon : ciel haut, horizon, piste loin, piste près, bas-côtés, panorama (village, bois, lac, mont). De plus en plus sombre en haut, de plus en plus jaune pâle à l'horizon. */
const A3_DECOR = [
  ['#182544', '#6b8398', '#a3b7c2', '#6f8896', '#38506a', ''], ['#1e2238', '#8f8a7c', '#9db1b4', '#5b7880', '#263e4a', 'lac'], ['#231f30', '#958c7e', '#a0a9a4', '#687674', '#2f3438', 'mont'],
  ['#211a27', '#a59c80', '#8e958e', '#5c6560', '#28282c', 'bois'], ['#1f171f', '#b1aa88', '#59605c', '#3f4642', '#141218', 'mont'], ['#1d141f', '#bdb48e', '#a3a69a', '#6a706b', '#221d22', 'lac'],
];
function a3Bake() {   // le panorama de la région, vidé de sa lumière : calculé une fois par tronçon et par taille d'écran
  const [ciel, hz, loin, pres, cote, lieu] = A3_DECOR[A3.tr], reg = lieu && typeof routeBackdrops !== 'undefined' && routeBackdrops[lieu], im = reg ? reg.image : winterPanorama, ok = im.complete && im.naturalWidth;
  const key = [W, H, ok, A3.tr, !!reg].join(); if (key === a3BgKey) return; a3BgKey = key;
  a3Bg = mk(W, H, DPR, g => {
    const yf = py(sc(FAR)), z = SKIN.id === 'zombies', sx = reg ? reg.x : 0, sw = reg ? reg.width : im.naturalWidth, h2 = hexA(hz);
    g.fillStyle = vgrad(g, 0, yf, ciel, hz); g.fillRect(0, 0, W, H);
    if (ok) {
      const cut = Math.round(im.naturalHeight * (z ? .61 : lieu === 'lac' ? .44 : .55));
      g.globalAlpha = .8; g.drawImage(im, sx, 0, sw, cut, 0, 0, W, yf); g.drawImage(im, sx, cut, sw, im.naturalHeight - cut, 0, yf, W, H - yf); g.globalAlpha = 1;
      g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(110,125,140,' + (.8 + A3.tr * .03) + ')'; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'multiply'; g.fillStyle = vgrad(g, 0, yf * 1.3, a3Clair(ciel), a3Clair(hz)); g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'source-over';
    }
    const q = g.createLinearGradient(0, yf, 0, H); q.addColorStop(0, hexA(cote) + '.45)'); q.addColorStop(1, hexA(cote) + '.95)'); g.fillStyle = q; g.fillRect(0, yf, W, H - yf);
    const h = g.createLinearGradient(0, yf - H * .11, 0, yf + 4); h.addColorStop(0, h2 + '0)'); h.addColorStop(1, h2 + (.45 + A3.tr * .06) + ')'); g.fillStyle = h; g.fillRect(0, yf - H * .11, W, H * .11 + 4);
    const s0 = sc(FAR), s1 = (H - hor) / (base - hor);
    if (A3.tr === 4) { g.fillStyle = vgrad(g, yf, H, '#4b4a48', '#0b0c12'); g.fillRect(0, yf, W, H - yf); }   // les toits : le vide des deux côtés
    g.beginPath(); g.moveTo(px(-1.1, s0), yf); g.lineTo(px(1.1, s0), yf); g.lineTo(px(1.1, s1), H); g.lineTo(px(-1.1, s1), H); g.closePath();
    g.fillStyle = vgrad(g, yf, H, loin, pres); g.fill();
  });
}
const hexA = c => 'rgba(' + [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).join() + ',';
const a3Clair = c => 'rgb(' + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(c.slice(i, i + 2), 16) * 1.25 + 45))).join() + ')';
const a3Wrap = (d, L) => ((d - (S ? S.scroll : 0)) % L + L) % L - 14;
function a3Scene() {
  const t = MotionFX.time;
  if (typeof routeActe3 === 'function' && routeActe3(A3.tr)) {   // décor, sol et bordures peints (route-noel.js) ; sinon, le décor provisoire
    if (A3.tr === 4) { ctx.fillStyle = vgrad(ctx, py(sc(FAR)), H, A3_DECOR[4][2], A3_DECOR[4][3]); quad(-1.1, 1.1, FAR, -14); a3Toits(t); }
    if (S && S.a3) { a3Traces(t); a3Sol(t); }
    return;
  }
  a3Bake(); ctx.drawImage(a3Bg, 0, 0, W, H);
  if (A3.tr === 4) a3Toits(t); else if (A3.tr === 3) a3Rails();
  // ornières mouillées et grain
  ctx.fillStyle = 'rgba(70,96,116,.22)'; quad(-.74, -.58, FAR, -14); quad(.58, .74, FAR, -14);
  ctx.fillStyle = 'rgba(224,236,240,.4)'; quad(-1.06, -1, FAR, -14); quad(1, 1.06, FAR, -14);
  for (let i = 0; i < 70; i++) { const d = a3Wrap(i * 2.4, 168), s = sc(d), x = winterNoise(i + 20) * 2 - 1; ctx.fillStyle = i % 3 ? 'rgba(230,240,244,.2)' : 'rgba(23,36,43,.16)'; ctx.fillRect(px(x, s), py(s), (.02 + winterNoise(i) * .07) * half * s, Math.max(.6, 1.2 * s)); }
  // bas-côtés : sapins noirs, bornes penchées, guirlandes mortes
  if (A3.tr !== 4) for (let i = 15; i >= 0; i--) {
    if (A3.tr === 1 && i % 3) continue;   // sur le lac, presque plus rien
    const e = i % 2 ? 1 : -1, d = a3Wrap(i * 10.500, 168), s = sc(d), X = px(e * (1.3 + winterNoise(i) * .22), s), Y = py(s), u = half * .34 * s;
    if (SKIN.id !== 'zombies') { const im = SPR.walker[i % 3][1].off; ctx.save(); ctx.translate(X, Y); ctx.rotate(e * .1 * winterNoise(i + 7)); ctx.drawImage(im, -u * .6, -u * 1.42, u * 1.2, u * 1.5); ctx.globalAlpha = .55; ctx.fillStyle = '#17242b'; ctx.restore(); }
    const bx = px(e * 1.08, s), h = half * .17 * s; winterLine(bx, Y, bx + e * h * .22, Y - h, '#2a3946', Math.max(1, 5 * s)); winterLine(bx + 1.500 * s, Y, bx + 1.500 * s + e * h * .22, Y - h, 'rgba(216,228,230,.6)', Math.max(.6, 1.4 * s));
  }
  if (S && S.a3) { a3Traces(t); a3Sol(t); }
}
function a3Rails() {   // la voie, prise dans la glace
  ctx.fillStyle = 'rgba(58,44,36,.5)'; for (let i = 33; i >= 0; i--) { const d = a3Wrap(i * 5, 168); quad(-.62, .62, d + 1.3, d); }
  for (const x of [-.45, .45]) { ctx.fillStyle = '#2b3036'; quad(x - .035, x + .035, FAR, -14); ctx.fillStyle = 'rgba(216,228,230,.55)'; quad(x - .012, x + .012, FAR, -14); }
}
function a3Toits(t) {   // les toits des wagons : bords givrés, nervures, trappes ; dessous, l'ancien monde qui tombe
  a3Ruines(H * .3, t);
  for (const e of [-1, 1]) { ctx.fillStyle = '#262b2c'; quad(e < 0 ? -1.16 : 1.04, e < 0 ? -1.04 : 1.16, FAR, -14); ctx.fillStyle = 'rgba(216,228,230,.7)'; quad(e < 0 ? -1.06 : 1.03, e < 0 ? -1.03 : 1.06, FAR, -14); }
  ctx.fillStyle = 'rgba(20,24,26,.4)'; for (let i = 27; i >= 0; i--) { const d = a3Wrap(i * 6, 168); quad(-1.03, 1.03, d + .35, d); }
  for (let i = 3; i >= 0; i--) { const d = a3Wrap(i * 42 + 9, 168); ctx.fillStyle = '#2a2f30'; quad(-.2, .2, d + 5, d); ctx.fillStyle = '#6d7671'; quad(-.17, .17, d + 4.6, d + .5); }
}
function a3Sol(t) {
  const a = S.a3, v = a.v;
  a3SolDangers(t); a3SolBoss();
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
  if (a.scene) a3SceneDessin(); else { a3Allies(); a3DessinArmes(); a3OverDangers(); a3OverBoss(); }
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
  if (!a.scene && S.y < v.edge + 6) drawCount(true);   // le compte reste lisible au bord du vide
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
  const t = MotionFX.time, n = A3.tr < 3 ? 60 : 26; ctx.save(); ctx.strokeStyle = 'rgba(214,230,238,.32)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let i = 0; i < n; i++) { const v = .9 + winterNoise(i) * .5, y = ((winterNoise(i + 9) + t * v) % 1) * H, x = ((winterNoise(i + 50) - t * .06 + 10) % 1) * W; ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 12); } ctx.stroke(); ctx.restore();
}
