// Habillage zombies de l'aventure : le décor du pont (repris de visual.js) et les textes.
// Chargé avant le jeu, qui appelle applyZombieSkin() à la fin de son démarrage si SKIN.id vaut 'zombies'.
const visualHash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
let weatherTime = 0;
function strokePath(points, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
  points.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke();
}
function roadClip(sFar, sBot) {
  ctx.beginPath(); ctx.moveTo(px(-1.07, sFar), py(sFar)); ctx.lineTo(px(1.07, sFar), py(sFar));
  ctx.lineTo(px(1.07, sBot), H); ctx.lineTo(px(-1.07, sBot), H); ctx.closePath(); ctx.clip();
}
function drawSceneZ() {
  const sf = sc(FAR), yf = py(sf), sb = (H - hor) / (base - hor);
  const scroll = S ? S.scroll : 0;
  // Une horloge visuelle déterministe : pause et réduction des animations respectées.
  weatherTime = MotionFX.time;
  const now = weatherTime;
  ctx.fillStyle = '#07141d'; ctx.fillRect(0, 0, W, H);
  if (winterPanorama.complete && winterPanorama.naturalWidth) {
    // Le rivage du matte painting rejoint exactement le point de fuite du tablier.
    const cut = Math.round(winterPanorama.naturalHeight * .61);
    ctx.drawImage(winterPanorama, 0, 0, winterPanorama.naturalWidth, cut, 0, 0, W, yf);
    ctx.drawImage(winterPanorama, 0, cut, winterPanorama.naturalWidth, winterPanorama.naturalHeight - cut, 0, yf, W, H - yf);
    const sea = ctx.createLinearGradient(0, yf, 0, H);
    sea.addColorStop(0, '#06151a00'); sea.addColorStop(.55, '#031018aa'); sea.addColorStop(1, '#020910');
    ctx.fillStyle = sea; ctx.fillRect(0, yf, W, H - yf);
  } else {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#091320'); sky.addColorStop(.3, '#29464b'); sky.addColorStop(1, '#02080e');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  }
  // Silhouette monumentale du pylône, câbles à contre-jour.
  const towerY = yf - H * .22;
  for (const e of [-1, 1]) {
    const X = px(e * 1.34, sf);
    for (let j = 0; j < 12; j++) {
      const s = sc(FAR - j * 14);
      strokePath([[X, towerY + 10], [px(e * 1.07, s), py(s) - 25 * s]], '#88c3ca38', Math.max(.6, s));
    }
    const steel = ctx.createLinearGradient(X - 8, 0, X + 8, 0);
    steel.addColorStop(0, '#07131c'); steel.addColorStop(.55, '#2e4952'); steel.addColorStop(.7, '#53747a'); steel.addColorStop(1, '#101f29');
    ctx.fillStyle = steel; ctx.fillRect(X - 7, towerY, 14, yf - towerY + 10);
    strokePath([[X - e * 5, towerY + 5], [X - e * 5, yf]], '#9bdde04d', 1);
    ctx.drawImage(GLOW_FIRE, X - 13, towerY - 11, 26, 26);
    ctx.fillStyle = '#ffc48c'; ctx.fillRect(X - 1, towerY, 2, 3);
  }
  const tx0 = px(-1.34, sf), tx1 = px(1.34, sf);
  ctx.fillStyle = '#142c37'; ctx.fillRect(tx0, towerY + 20, tx1 - tx0, 9);
  strokePath([[tx0, towerY + 20], [tx1, towerY + 20]], '#77979c99', 1);
  strokePath([[tx0, towerY + 29], [tx1, towerY + 60], [tx0, towerY + 60], [tx1, towerY + 29]], '#34515b', 2);
  // Surface : asphalte froid, reflets longitudinaux et microtexture en perspective.
  ctx.save(); roadClip(sf, sb);
  const road = ctx.createLinearGradient(0, yf, 0, H);
  road.addColorStop(0, '#263e43'); road.addColorStop(.35, '#182b34'); road.addColorStop(1, '#101d29');
  ctx.fillStyle = road; ctx.fillRect(0, yf, W, H - yf);
  for (let i = 0; i < 170; i++) {
    const d = ((i * 1.137 - scroll) % 165 + 165) % 165 - 15, s = sc(d);
    const x = visualHash(i + 1) * 2 - 1, len = (.02 + visualHash(i + 81) * .12) * half * s;
    const X = px(x, s), Y = py(s);
    ctx.fillStyle = i % 5 ? '#a4c6c90b' : '#020b1160';
    ctx.fillRect(X, Y, len, Math.max(.5, s * 1.4));
  }
  // Flaques miroitantes et sillons d'eau.
  for (let i = 0; i < 27; i++) {
    const d = ((i * 6.7 - scroll) % 170 + 170) % 170 - 18, s = sc(d);
    const X = px(visualHash(i + 600) * 1.8 - .9, s), Y = py(s), r = half * (.06 + visualHash(i) * .17) * s;
    ctx.fillStyle = i % 3 ? '#80b5c00b' : '#8cdbdb16';
    ctx.beginPath(); ctx.ellipse(X, Y, r, r * .15, -.08, 0, Math.PI * 2); ctx.fill();
    strokePath([[X - r * .6, Y], [X + r * .7, Y]], '#a7d9db15', Math.max(.5, s));
  }
  ctx.fillStyle = '#c8b77a77'; quad(-.97, -.957, FAR, -14); quad(.957, .97, FAR, -14);
  const off = scroll % 12;
  for (let d = FAR - off; d > -14; d -= 12) {
    ctx.fillStyle = '#aabfbe66'; quad(-.34, -.327, d, d - 4.5); quad(.327, .34, d, d - 4.5);
    const s = sc(d);
    ctx.fillStyle = '#9ff9f5aa';
    for (const e of [-1, 1]) ctx.fillRect(px(e * .9, s), py(s), 2 * s, 2 * s);
  }
  // Joints de dilatation : traverses mouvantes qui matérialisent l'avancée.
  for (let d = FAR - scroll % 32; d > -14; d -= 32) {
    const s = sc(d), Y = py(s);
    strokePath([[px(-1.05, s), Y], [px(1.05, s), Y]], '#02080d88', 3 * s);
    strokePath([[px(-1.05, s), Y + 2 * s], [px(1.05, s), Y + 2 * s]], '#90bdc01a', s);
  }
  if (S) for (const q of S.dc) {
    const s = sc(q.d), r = q.r * half * s;
    ctx.fillStyle = '#548d614d'; ctx.beginPath(); ctx.ellipse(px(q.x, s), py(s), r, r * .24, 0, 0, 7); ctx.fill();
  }
  // Réverbères : cônes volumétriques et traînées dorées dans les flaques.
  for (let d = FAR - scroll % 35; d > -14; d -= 35) {
    const s = sc(d), Y = py(s), h = half * .75 * s;
    for (const e of [-1, 1]) {
      const X = px(e * 1.08, s), lampX = X - e * 24 * s, lampY = Y - h;
      const beam = ctx.createLinearGradient(0, lampY, 0, Y);
      beam.addColorStop(0, '#ffdda914'); beam.addColorStop(1, '#ffdda900');
      ctx.fillStyle = beam; ctx.beginPath(); ctx.moveTo(lampX, lampY); ctx.lineTo(lampX - 65 * s, Y); ctx.lineTo(lampX + 65 * s, Y); ctx.fill();
      const refl = ctx.createLinearGradient(0, Y, 0, Y + 100 * s);
      refl.addColorStop(0, '#ffd49538'); refl.addColorStop(1, '#ffd49500');
      ctx.fillStyle = refl; ctx.beginPath(); ctx.ellipse(px(e * .8, s), Y + 35 * s, 6 * s, 70 * s, 0, 0, 7); ctx.fill();
    }
  }
  ctx.restore();
  // Garde-corps à trois faces, boulons et bande lumineuse de sécurité.
  for (const e of [-1, 1]) {
    for (const lift of [13, 27]) {
      strokePath([[px(e * 1.05, sf), yf - lift * sf], [px(e * 1.05, sb), H - lift * sb]], '#0a1721', 7);
      strokePath([[px(e * 1.05, sf), yf - (lift + 2) * sf], [px(e * 1.05, sb), H - (lift + 2) * sb]], '#526c79', 2);
    }
    strokePath([[px(e * 1.01, sf), yf - 3 * sf], [px(e * 1.01, sb), H - 3 * sb]], '#59c9cc55', 2);
    for (let d = FAR - scroll % 10; d > -14; d -= 10) {
      const s = sc(d), X = px(e * 1.05, s), Y = py(s);
      ctx.fillStyle = '#172c39'; ctx.fillRect(X - 2 * s, Y - 30 * s, 4 * s, 30 * s);
      ctx.fillStyle = '#96cad080'; ctx.fillRect(X - s, Y - 27 * s, s, 4 * s);
    }
  }
  for (let d = FAR - scroll % 35; d > -14; d -= 35) {
    const s = sc(d), Y = py(s), h = half * .75 * s;
    for (const e of [-1, 1]) {
      const X = px(e * 1.08, s), lx = X - e * 24 * s, ly = Y - h;
      strokePath([[X, Y], [X, ly + 8 * s], [lx, ly]], '#08131d', Math.max(2, 5 * s));
      strokePath([[X - e * 2 * s, Y], [X - e * 2 * s, ly + 8 * s], [lx, ly]], '#728b9244', Math.max(1, s));
      ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(GLOW_WARM, lx - 45 * s, ly - 45 * s, 90 * s, 90 * s);
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#fff1ce'; ctx.fillRect(lx - 6 * s, ly, 12 * s, 2 * s);
    }
  }
  const fog = ctx.createLinearGradient(0, yf - 15, 0, yf + H * .24);
  fog.addColorStop(0, '#4a989200'); fog.addColorStop(.18, '#4a989255'); fog.addColorStop(1, '#204c5800');
  ctx.fillStyle = fog; ctx.fillRect(0, yf - 15, W, H * .24 + 15);
}

function drawWeatherZ() {
  const t = weatherTime;
  // Voiles de pluie à trois profondeurs. Aucune allocation par goutte.
  ctx.save(); ctx.lineWidth = .7;
  for (let i = 0; i < (reduced ? 26 : 90); i++) {
    const z = .4 + visualHash(i + 90), speed = 190 + 230 * z;
    const x = (visualHash(i + 1200) * (W + 120) - t * 35 * z) % (W + 120);
    const y = (visualHash(i + 700) * H + t * speed) % H;
    const X = x < -20 ? x + W + 120 : x;
    strokePath([[X, y], [X - 3 * z, y + 14 * z]], `rgba(161,206,220,${.05 + z * .07})`, z * .6);
  }
  // Ondes concentriques des gouttes, limitées au tablier.
  const sf = sc(FAR), sb = (H - hor) / (base - hor);
  roadClip(sf, sb);
  for (let i = 0; i < 16; i++) {
    const age = (t * .6 + visualHash(i + 99)) % 1, s = sc(visualHash(i + 700) * FAR);
    ctx.strokeStyle = `rgba(159,210,222,${(1 - age) * .1})`; ctx.lineWidth = .6;
    ctx.beginPath(); ctx.ellipse(px(visualHash(i + 80) * 1.9 - .95, s), py(s), (3 + age * 15) * s, (1 + age * 4) * s, 0, 0, 7); ctx.stroke();
  }
  ctx.restore();
}


function applyZombieSkin() {
  Object.assign(TXT, {unit: 'survivants', unitShort: 'surviv.', killed: 'Infectés abattus', killedShort: 'Abattus', dead: 'L’escouade est tombée', horde: 'La horde charge !',
    bossDown: ' est abattu', bossHint: 'Abats-le avant qu’il arrive', routeDone: 'Le Patient zéro est abattu sur cette route.', blizzard: 'Napalm !', gel: 'Gaz',
    storm: 'Cendres !', stormL: '← Les cendres se lèvent, vent à gauche', stormR: 'Les cendres se lèvent, vent à droite →',
    chefRole: 'Chef d’escouade', chefTitle: 'Ton sergent', workshop: 'L’armurerie', armHint: 'À découvrir dans les caisses bleues',
    tiers: ['Balles', 'Balles perforantes', 'Balles incendiaires', 'Balles traçantes', 'Balles plasma'], tierUp: 'L\u2019escouade tire plus fort',
    mon: {mini: ['Rats !', 'Un essaim de petits rapides'], explosif: ['Bouffi', 'Abats-le de loin : il explose'], lanceur: ['Cracheur', 'Esquive ses tirs ou vise-le d\u2019abord'], blinde: ['Blindé', 'Les balles ricochent : sors les armes']},
    terrain: {bois: 'Débris à sauter', village: 'Rame et cendres', lac: 'Glisse et trous d’eau', mont: 'Dalles à sauter'},
    bete: ['Nouvel infecté', 'Observe-le avant d’approcher'], jam: 'Armes enrayées',
    rule: {foret: ['Embuscade !', 'Ils sortent du bois, sur les côtés'], neige: ['Le froid mord', 'Passe sur les braseros pour te réchauffer'], glace: ['La glace cède', 'Ne reste pas en place'], cime: ['Éboulement', 'Écarte-toi de l’ombre'], warm: 'Réchauffés', crack: 'Crac !', coldBar: 'Froid'},
    worlds: {base: 'Ville', foret: 'Forêt', neige: 'Neige', glace: 'Glace', cime: 'Cime'},
    w2: {name: 'Quatre zones', locked: 'Reprends les quatre quartiers', title: 'Chaque route continue', text: 'La ville est reprise. Au bout de chaque route, une zone s’ouvre. Chacune a sa ressource, et une arme qu’on ne fabrique qu’avec elle.', go: 'Voir les zones'}});
  Object.assign(WEAPON, {missile: 'Roquettes guidées', laser: 'Laser', bomb: 'Grenades', onde: 'Onde de choc', eclair: 'Arc électrique', egide: 'Bouclier anti-émeute', brasier: 'Lance-flammes'});
  Object.assign(CRATE, {sol: '+SUR', napalm: 'NAP', missile: 'ROQ', laser: 'LAS', bomb: 'GRE', onde: 'CHO', eclair: 'ARC', egide: 'BOU', brasier: 'FLA'});
  Object.assign(GADGETS, {blizzard: 'Napalm', gel: 'Gaz'});
  STAGE_BOSS[2].name = 'Le Colosse'; STAGE_BOSS[5].name = 'Le Patient zéro';
  const set = (o, k, v) => Object.assign(o[k], v);
  set(RES, 'bois', {n: 'Planches'}); set(RES, 'ruban', {n: 'Bandages'}); set(RES, 'cristal', {n: 'Piles'}); set(RES, 'etoile', {n: 'Médailles'}); set(RES, 'braise', {n: 'Essence'}); set(RES, 'ombre', {n: 'Sérum'}); set(RES, 'resine', {n: 'Ferraille'}); set(RES, 'plume', {n: 'Badges'});
  set(KEYS, 'hache', {n: 'Pied-de-biche'}); set(KEYS, 'cle', {n: 'Passe de la gare'}); set(KEYS, 'patins', {n: 'Crampons'}); set(KEYS, 'piolet', {n: 'Grappin'}); set(KEYS, 'lanterne', {n: 'Fusées éclairantes'}); set(KEYS, 'bottes', {n: 'Masques à gaz'}); set(KEYS, 'pioche', {n: 'Chalumeau'}); set(KEYS, 'corde', {n: 'Laissez-passer'});
  set(GEAR, 'force', {n: 'Munitions lourdes'}); set(GEAR, 'cadence', {n: 'Chargeurs rapides'}); set(GEAR, 'precision', {n: 'Viseur'}); set(GEAR, 'troupe', {n: 'Abri', fx: '+2 survivants au départ'});
  TALENTS.endurance.fx = '8 % de chance par rang de ne perdre aucun survivant sur un coup';
  set(MAST, 'boule', {n: 'Tir'}); set(MAST, 'missile', {n: 'Roquettes guidées'}); set(MAST, 'laser', {n: 'Laser'}); set(MAST, 'bomb', {n: 'Grenades'}); set(MAST, 'onde', {n: 'Onde de choc'}); set(MAST, 'eclair', {n: 'Arc électrique'}); set(MAST, 'egide', {n: 'Bouclier anti-émeute'}); set(MAST, 'brasier', {n: 'Lance-flammes'});
  const R = {bois: ['Boulevard des épaves', 'Le plus calme. Beaucoup de débris en travers de la chaussée.'],
    village: ['Gare centrale', 'Une rame folle traverse sans arrêt, et les cendres se lèvent par rafales.'],
    lac: ['Canal gelé', 'La glace glisse : ton escouade dérape. Contourne ou saute les trous d’eau.'],
    mont: ['Viaduc effondré', 'Le plus rude. Des colosses très résistants, et des dalles soulevées à sauter.']};
  for (const r of ROUTES) if (R[r.id]) { r.name = R[r.id][0]; r.txt = R[r.id][1]; } else { r.name = R[r.like][0] + ' ' + (r.wi + 2); r.txt = R[r.like][1]; }
  const E = {bois: 'Traverser le boulevard', village: 'Traverser la gare', lac: 'Traverser le canal', mont: 'Franchir le viaduc'};
  for (const k in E) if (EXPEDITION[k]) EXPEDITION[k].verb = E[k];
  STORM.color = '120,128,118';
  document.title = 'Le Dernier Pont, la traversée';
  const q = s => document.querySelector(s);
  q('.adventure-masthead .eyebrow').textContent = 'Le Dernier Pont';
  q('.adventure-masthead h1').textContent = 'La Traversée';
  q('.adventure-masthead p').textContent = 'Quatre quartiers. Une escouade. Une ville à reprendre.';
  q('#sSquad small').textContent = 'Survivants';
  TXT.base = 'Le camp';
  q('#navChef').textContent = 'Sergent'; q('#navShop').textContent = 'Armurerie';
}
