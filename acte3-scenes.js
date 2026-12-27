/* Troisième acte : l'arrivée de chaque allié. Un allié n'apparaît jamais au milieu d'une course : on suit ses traces pendant le tronçon,
   il se montre au feu dans une scène jouée une seule fois, puis il devient disponible au choix.
   Une scène : titre, puis des lignes [qui, texte] ; qui = '' pour le récit. entre : ligne où l'allié entre dans l'image. */
const A3_SCENES = {
  noel: [
    {entre: 2, coup: 1, lignes: [
      ['', 'Un sapin noir s’abat en travers de la voie. Derrière, le vide approche, et les boules de neige fondent sur l’écorce.'],
      ['Barnabé', 'Un tronc devant, plus rien derrière. Oh. Là, je n’ai pas d’idée.'],
      ['Aubin', 'Baissez-vous. Han.'],
      ['Barnabé', 'Aubin ? Ton frère te croit perdu. La brume l’appelait avec ta voix.'],
      ['Aubin', 'Ce n’était pas moi. Moi, je faisais des entailles, pour qu’il me retrouve. C’est vous qui les avez suivies.'],
      ['Aubin', 'Sa cabane est vide, et le train s’est arrêté devant. Alors je vais où va le train.'],
      ['Aubin', 'Ta neige fond. Prends la cognée. Elle part droit et revient où tu es. Place-toi pour le retour.']]},
    {entre: 1, lignes: [
      ['', 'Sur la dernière plaque, la petite lumière du lac est là. C’est un sapin, haut comme trois pommes. Par habitude, les lutins lèvent leurs boules.'],
      ['Pivoine', 'C’est vous, les éteigneurs ? Je vous croyais plus grands.'],
      ['Aubin', 'Baisse ta moufle. Celle-là, on ne l’éteint pas.'],
      ['Pivoine', 'Mirette a dit : tiens bon, quelqu’un va traverser. Elle est montée dans le train chercher de l’huile. Il y a longtemps.'],
      ['Barnabé', 'Le lac s’en va, petite. Il reste une place sur le traîneau, contre le poêle. Pas trop contre.'],
      ['Pivoine', 'Prends mes pignes. Pose un plant, et va-t’en. Ils courent toujours vers la lumière.']]},
    {entre: 1, lignes: [
      ['', 'Le Guetteur s’écroule et emporte le sentier. Au-dessus du trou, un volet s’ouvre, et une guirlande descend.'],
      ['Firmin', 'Attrapez la guirlande ! Pas par les ampoules !'],
      ['Pivoine', 'C’est vous, les lumières au bord de l’eau ?'],
      ['Firmin', 'Qui d’autre ? Ombeline est partie par le train en laissant sa soupe. Elle disait que j’étais têtu.'],
      ['Firmin', 'Lui, il regardait la vallée. Quand elle est tombée, il s’est retourné. J’aurais fait pareil.'],
      ['Firmin', 'Bon. Ici, c’est fini. Tends-la en travers et reste derrière. Ailleurs, on rallume.']]},
    {entre: 1, lignes: [
      ['', 'Le viaduc tombe derrière vous. La motrice est là, chaudière froide, verrouillée de l’intérieur. On frappe. Quelqu’un hurle.'],
      ['Escarbille', 'BILLET ! Pardon. Je dis ça à tout le monde. Tu as un visage, toi, tu peux entrer !'],
      ['Aubin', 'Mon frère est dans le premier wagon. Il a gardé sa lanterne. Han.'],
      ['Escarbille', 'Ceux qui ont une lampe tiennent ! Les autres oublient ! Moi, je n’ai plus rien à brûler !'],
      ['Barnabé', 'Prends dans le poêle. Laisse-m’en une.'],
      ['Escarbille', 'Tu entends ? Il siffle ! IL SIFFLE ! Tiens, le tuyau ! Laisse-les venir tout près, et ouvre !']]},
    {entre: 0, lignes: [
      ['', 'La voie s’arrête là. Devant le dernier sapin, une très vieille femme craque une allumette. Elle s’éteint.'],
      ['La Veilleuse', 'Ah. C’est toi qui passais derrière moi. Assieds-toi, tu dois être fatigué aussi.'],
      ['Barnabé', 'Vous avez frappé, la première nuit. Je n’ai pas ouvert. J’ai envoyé éteindre.'],
      ['La Veilleuse', 'Un sapin, une nuit de sommeil. Pas le vôtre. Le sien.'],
      ['Pivoine', 'Le sien à qui ?'],
      ['', 'Sous vos pieds, le sol respire.'],
      ['La Veilleuse', 'Tu sais viser une flamme. C’est le plus long à apprendre. Maintenant, fais-le dans l’autre sens.']]},
  ],
  zombies: [
    {entre: 2, coup: 1, lignes: [
      ['', 'Un car couché barre la route. Derrière, le vide approche. Une scie démarre de l’autre côté.'],
      ['Marchal', 'Personne ne bouge. Qui est là ?'],
      ['Rachid', 'Rachid, de la scierie. Écartez-vous de la tôle.'],
      ['Marchal', 'Odile en a compté onze aux crochets. Vous étiez douze.'],
      ['Rachid', 'Le douzième, c’est moi. Les onze autres sont dans la rame. Je la suis depuis hier, à pied.'],
      ['Rachid', 'Tes balles sont mouillées. Prends la lame. Elle part droit et revient où tu es. Place-toi pour le retour.']]},
    {entre: 1, lignes: [
      ['', 'La balise du canal clignote au pied d’une tente. C’est elle qui attirait les infectés loin de vous. La berge craque.'],
      ['Lou', 'Je sais pas nager. Je voulais juste qu’ils aillent ailleurs.'],
      ['Rachid', 'C’est toi qui faisais tout ce bruit ? Tu nous as sauvé la mise, petite.'],
      ['Lou', 'La dame au registre ne m’a pas écrite. J’étais sous la tente.'],
      ['Marchal', 'Je t’écris maintenant. Ton nom ? Lou. C’est noté. Tu montes dans la remorque.'],
      ['Lou', 'Prends la balise. Tu la laisses d’un côté, et tu passes de l’autre. C’est ma cachette.']]},
    {entre: 1, lignes: [
      ['', 'Les cabines s’effondrent et la route part avec elles. Un câble siffle au-dessus du trou et s’accroche.'],
      ['Solène', 'Tenez-le par la gaine ! Jamais par le cuivre !'],
      ['Marchal', 'C’est vous qui teniez le téléphérique ?'],
      ['Solène', 'C’est moi qui ai coupé le courant. Les cabines étaient pleines. On m’avait dit de le faire.'],
      ['Lou', 'Tu as quand même lancé le câble.'],
      ['Solène', 'Il m’en reste trois cents mètres. Tu le tends en travers, tu restes derrière. Cette fois, je ne coupe rien.']]},
    {entre: 1, lignes: [
      ['', 'Le viaduc tombe derrière vous. La motrice est arrêtée, moteur froid. Un homme frappe à la vitre, de l’intérieur.'],
      ['Yann', 'Signal vert à 6 h 40, j’ai roulé. Je n’ai plus de carburant. Si je m’arrête, ils se lèvent.'],
      ['Rachid', 'Mes gars sont dans ta rame. Onze.'],
      ['Yann', 'Voiture trois. Ceux qui tiennent une lampe tiennent encore. Les autres, non.'],
      ['Marchal', 'J’ai deux bidons dans la remorque. Prends-les.'],
      ['Yann', 'Départ autorisé. Tiens, la purge. Tu les laisses venir tout près du quai, et tu ouvres.']]},
    {entre: 0, lignes: [
      ['', 'La voie s’arrête à une barrière. Une femme en blouse attend, une trousse sur les genoux.'],
      ['Marchal', 'Je vous connais. Le premier soir. J’ai levé la barrière.'],
      ['Alma', 'La première ambulance, c’était la mienne. Vous ne m’avez pas demandé si j’allais mieux.'],
      ['Lou', 'Et tu vas mieux ?'],
      ['Alma', 'Je suis guérie. Eux aussi peuvent l’être, un moment. Il me reste quelques doses.'],
      ['', 'Sous la route, quelque chose respire.'],
      ['Alma', 'Choisis bien lequel. Il se souviendra à quoi servent ses mains.']]},
  ],
};
/* Ce que dit un allié quand on le choisit, quand il monte de niveau, et quand le premier souffle l'emporte. aide : tronçon, danger qu'il facilite. */
const A3_ALLIES = {
  noel: [
    {choisi: 'Bon. Le traîneau se passera de mes bras. Han.', niveau: 'Je l’ai affûtée pendant que tu dormais. Elle coupe le vent, maintenant.', projete: 'Ta moufle. Serre. SERRE !', role: 'Traverse les rangs, puis revient vers toi'},
    {choisi: 'C’est moi ? C’est vraiment moi ? Je prends mes pignes !', niveau: 'J’ai grandi d’un doigt. Mesure. Si, si, mesure.', projete: 'Me lâche pas, je suis légère !', role: 'Attire les ennemis à elle, puis éclate'},
    {choisi: 'Enfin. Le traîneau, ça ne se rallume pas.', niveau: 'Deux ampoules de plus. Je les gardais pour une occasion. C’en est une.', projete: 'La guirlande ! Attrape la guirlande !', role: 'Barre la piste, retient et brûle'},
    {choisi: 'Qui garde la chaudière ? Barnabé ? BARNABÉ, TOUCHE À RIEN !', niveau: 'J’ai monté la pression ! Beaucoup ! Recule un peu !', projete: 'Je reviens avec le train ! JE REVIENS !', role: 'Repousse, révèle les fantômes, écarte le vide'},
    {choisi: 'Je marche lentement. Tu verras, on s’y fait.', niveau: 'J’ai retrouvé un geste que j’avais oublié. Ça en rallumera un de plus.', projete: 'Pas encore. Pas lui.', role: 'Un ennemi vaincu combat avec toi'},
  ],
  zombies: [
    {choisi: 'La remorque roulera sans moi. On y va.', niveau: 'J’ai refait les dents de la lame. Écoute-la tourner.', projete: 'Ta main ! Serre ! SERRE !', role: 'Traverse les rangs, puis revient vers toi'},
    {choisi: 'Moi ? Pour de vrai ? Je prends la balise !', niveau: 'J’ai trouvé une plus grosse pile. Ils vont l’entendre de loin.', projete: 'Me lâche pas, je suis légère !', role: 'Attire les ennemis à elle, puis éclate'},
    {choisi: 'Bien. J’en avais assez de regarder des bidons.', niveau: 'J’ai doublé la section du câble. Il tiendra plus longtemps.', projete: 'Le câble ! Attrape le câble !', role: 'Barre la piste, retient et brûle'},
    {choisi: 'Je laisse la rame à l’arrêt. Personne ne touche au tableau.', niveau: 'Pression au maximum autorisé. Un peu au-dessus, même.', projete: 'Je reviens avec la rame ! Reste à quai !', role: 'Repousse, révèle les fantômes, écarte le vide'},
    {choisi: 'Je marche lentement. Mais je marche.', niveau: 'J’ai allongé les doses. J’en soignerai un de plus.', projete: 'Pas encore. Pas lui.', role: 'Un ennemi vaincu combat avec toi'},
  ],
};
const a3Al = () => A3.tr ? clamp(A3P.choix, 0, A3.tr - 1) : -1;                    // l'allié choisi pour ce tronçon, ou aucun
const a3Dit = i => (A3_ALLIES[SKIN.id] || A3_ALLIES.noel)[i];

/* ---------- la scène : l'image du jeu continue derrière les bulles, la troupe s'arrête au feu ---------- */
function a3Scene1(i, fin) {
  const S0 = S, sc0 = (A3_SCENES[SKIN.id] || A3_SCENES.noel)[i], el = $('a3sc');
  Object.assign(S.a3, {scene: {i, n: 0, t: 0, tl: 0, k: performance.now(), d: sc0}, plants: [], guir: null, cogs: [], amis: [], mark: null, jet: 0, crac: 0});
  for (const k of ['z', 'g', 'o', 'c', 'ep', 'r', 'bm', 'm', 'f', 'b']) if (Array.isArray(S[k])) S[k] = [];
  S.dc = []; S.wave = null; S.laserOn = 0; S.bolt = null; S.ex = []; S.p = []; S.fin = null; S.shake = 0; S.flash = 0; S.banner = null; S.a3.ice = []; S.a3.mince = [];
  $('hud').hidden = true; $('bJump').hidden = true; $('slots').hidden = true; $('a3say').hidden = true;
  const montre = () => {
    const q = S.a3.scene, l = sc0.lignes[q.n]; q.tl = 0;
    $('a3sct').innerHTML = l[0] ? a3Bulle(l[0], l[1]) : '<p>' + l[1] + '</p>';
    $('a3scn').textContent = (q.n + 1) + '\u00a0/\u00a0' + sc0.lignes.length;
    if (q.n === sc0.coup) sfx('laser'); if (q.n === sc0.entre) sfx('pick');
  };
  const clore = () => { el.hidden = true; el.onclick = null; if (S !== S0) return; A3P.vu[i] = 1; a3Ecrire(); fin(); };
  el.onclick = e => {
    if (S !== S0) { el.hidden = true; return; }
    if (e.target.closest('#a3passe')) return clore();
    const q = S.a3.scene; if (q.tl < .25) return;   // un appui resté sur l'écran ne saute pas la première ligne
    if (++q.n >= sc0.lignes.length) clore(); else montre();
  };
  el.hidden = false; montre();
}
function a3SceneDessin() {
  const q = S.a3.scene, now = performance.now(), dt = Math.min(.05, (now - q.k) / 1000); q.k = now; q.t += dt; q.tl += dt; S.t += dt * .3;
  const v = S.a3.v, k = Math.min(1, dt * 3); S.x += (0 - S.x) * k; S.tx = S.x; S.y += (4 - S.y) * k; S.jump = 0; v.ph = 'calme'; v.edge += (-6.5 - v.edge) * k * .5;
  const on = q.n >= q.d.entre, z = SKIN.id === 'zombies'; if (on) q.e = Math.min(1, (q.e || 0) + dt / .8); const e = q.e || 0, u0 = half;
  { const s = sc(5), X = px(.88, s), Y = py(s), u = u0 * .34 * s * (1 + .05 * Math.sin(q.t * 11)); ctx.drawImage(GLOW_WARM, X - u * 2, Y - u * 2.2, u * 4, u * 4); ctx.drawImage(GLOW_FIRE, X - u * .6, Y - u * 1.1, u * 1.2, u * 1.3); ctx.fillStyle = '#3a2418'; ctx.fillRect(X - u * .5, Y - u * .14, u, u * .16); }   // le feu où l'on s'arrête
  // Barnabé et son traîneau, le poêle allumé
  { const s = sc(2), X = px(-.82, s), Y = py(s), u = u0 * .3 * s; ctx.drawImage(GLOW_WARM, X - u * 1.6, Y - u * 1.9, u * 3.2, u * 3.2); ctx.strokeStyle = '#5b4632'; ctx.lineWidth = u * .1; ctx.beginPath(); ctx.moveTo(X - u * .8, Y - u * .3); ctx.quadraticCurveTo(X - u * .8, Y, X - u * .5, Y); ctx.lineTo(X + u * .7, Y); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = OUT; rr(ctx, X - u * .6, Y - u * .3, u * 1.2, u * .16, 3); ctx.fillStyle = '#7a5a3a'; ctx.fill(); ctx.stroke(); rr(ctx, X - u * .3, Y - u * .92, u * .56, u * .62, 4); ctx.fillStyle = '#2b2f35'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffc24d'; ctx.fillRect(X - u * .16, Y - u * .7, u * .28, u * .2); }
  if (q.i === 0) {   // le tronc (le car) : tombe, puis se fend au coup de cognée
    const s = sc(15), Y = py(s), h = u0 * .2 * s, c = q.n >= 1 + q.d.coup || (q.n === q.d.coup && 0) ? Math.min(1, (q.f = (q.f || 0) + dt) / .5) : 0, chute = Math.min(1, q.t / .5), w = u0 * 1.15 * s;
    for (const m of [-1, 1]) { ctx.save(); ctx.translate(cx + m * w * (.5 + .55 * c), Y - h * .5 - (1 - chute) * H * .2); ctx.rotate(m * .35 * c); rr(ctx, -w * .5, -h * .5, w, h, h * .4); ctx.fillStyle = z ? '#5a4a34' : '#241d1d'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.stroke(); ctx.fillStyle = z ? '#12181d' : '#3a2d28'; for (let j = -2; j < 3; j++) ctx.fillRect(j * w * .17 - w * .05, -h * .28, w * .1, h * .3); ctx.restore(); }
    if (q.f && q.f < 1.3) { const f = q.f; a3DrawCognee({x: .5 - f * .5, d: f < .5 ? 60 - f * 90 : 15 + (f - .5) * 40, back: f < .5, rot: f * 16}, 1); }
  }
  if (q.i === 2) { const s = sc(16), X = px(-.75, s), Y = py(s) - H * .16, u = u0 * .22; ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.fillStyle = on ? '#ffc24d' : '#12181d'; ctx.fillRect(X - u * .4, Y - u * .5, u * .8, u); ctx.strokeRect(X - u * .4, Y - u * .5, u * .8, u); if (on) a3Fil(X, Y + u * .5, px(.1, sc(9)), py(sc(9)) - u0 * .1, e); }
  if (q.i === 3) a3Train({d0: 17, dir: 1}, .55, 1);
  if (q.i === 4) { const s = sc(16), X = px(.05, s), u = u0 * CH * s * 1.7, r = u / 100; ctx.drawImage(SPR.walker[0][0].off, X - 60 * r, py(s) - 142 * r, 120 * r, 150 * r); const f = Math.max(0, 1 - q.t / 2.2); if (f) { const g = u0 * .3 * f; ctx.drawImage(GLOW_FIRE, X + u * .1 - g, py(sc(11)) - u * .35 - g, g * 2, g * 2); } }
  if (on) { const d0 = [30, 34, 13, 14, 11][q.i], x0 = [.8, 0, -.4, .5, .22][q.i]; a3Allie(q.i, x0 + (.3 - x0) * e, d0 + (13 - d0) * e, q.tl < 9 && q.n === q.d.entre ? a3All().secs[q.i].allie : ''); }
  const c = S.a3.al; if (c >= 0) a3Allie(c, squadR() + .17, 3.5, '');
}
function a3Fil(x0, y0, x1, y1, k) {   // une guirlande allumée entre deux points
  const at = i => [x0 + (x1 - x0) * i, y0 + (y1 - y0) * i + Math.sin(Math.PI * i) * 26]; ctx.strokeStyle = '#22303a'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 14; i++) { const p = at(i / 14 * k); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
  for (let i = 0; i < 9; i++) { const p = at((i + .5) / 9 * k), r = 7; ctx.drawImage(GLOW_WARM, p[0] - r * 2.4, p[1] - r * 2, r * 4.8, r * 4.8); ctx.fillStyle = '#ffc24d'; ctx.beginPath(); ctx.arc(p[0], p[1] + 3, 3, 0, 7); ctx.fill(); }
}
/* ---------- les traces laissées par l'allié à venir, au bord de la piste ---------- */
function a3Traces(t) {
  const i = S.a3.tr; if (i > 4) return;
  if (i === 1) { const g = clamp(S.scroll / S.L, 0, 1), r = half * (.05 + .14 * g), X = px(.18, sc(FAR)), Y = py(sc(FAR)) - r * .2; ctx.drawImage(GLOW_WARM, X - r * 2, Y - r * 2, r * 4, r * 4); return; }   // Pivoine : une lumière au bout du lac
  for (let n = 0; n < 4; n++) {
    const d = a3Wrap(n * 42 + 17, 168), e = n % 2 ? 1 : -1, s = sc(d), X = px(e * (i === 4 ? .9 : 1.2), s), Y = py(s), u = half * .3 * s;
    if (i === 0) {   // Aubin : un tronc entaillé de frais
      rr(ctx, X - u * .2, Y - u * 1.3, u * .4, u * 1.3, 2); ctx.fillStyle = '#2b2322'; ctx.fill(); ctx.strokeStyle = OUT; ctx.lineWidth = Math.max(1, 2 * s); ctx.stroke(); ctx.fillStyle = '#f0c98a'; ctx.beginPath(); ctx.moveTo(X - e * u * .2, Y - u * .95); ctx.lineTo(X + e * u * .06, Y - u * .78); ctx.lineTo(X - e * u * .2, Y - u * .6); ctx.fill();
    } else if (i === 2) { for (let k = 0; k < 3; k++) { const x = X + (k - 1) * u * .5, y = Y - u * (.8 - .12 * (k % 2)), r = u * .4; ctx.drawImage(GLOW_WARM, x - r, y - r, r * 2, r * 2); } winterLine(X - u * .7, Y - u * .9, X + u * .7, Y - u * .9, '#22303a', Math.max(1, 2 * s)); }   // Firmin : trois ampoules encore allumées
    else if (i === 4) { ctx.strokeStyle = '#d8c39a'; ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); for (let k = 0; k < 4; k++) { ctx.moveTo(X + (k - 2) * u * .14, Y); ctx.lineTo(X + (k - 1.5) * u * .14, Y + u * .06); } ctx.stroke(); }   // la Veilleuse : des allumettes brûlées
  }
}
