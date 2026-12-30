/* Route et bordures illustrées de l'habillage Noël : matière de piste en perspective, congères, poteaux, lanternes et guirlandes.
   Dessin seulement. À charger après le script principal ; tant qu'une image manque, l'ancien dessin reste. */
(() => {
  if (SKIN.id !== 'noel') return;
  const DIR = 'assets/acte1/', IMG = {}, TEX = {}, SPRITE = {};
  const MATIERES = ['neige', 'glace', 'dalles'];
  const HAUT = {lanterne: 190, poteau: 190, congere: 110, buches: 120, rocher: 120};   // hauteur des images réduites
  const BORD = 1.34;       // demi-largeur de la bande peinte : la piste va jusqu'à 1, la congère au-delà
  const PAS = 46;          // longueur de route couverte par une image de matière
  const TW = 1024, TH = 1024, NIV = 4;   // niveaux réduits : évitent le scintillement au loin

  // une bande de matière : la piste, son ombre de bord et la congère qui la longe, fondue vers le décor
  function matiere(n, o = {}) {   // o : image de l'acte 2, teinte d'ensemble, teinte de la congère
    const c = document.createElement('canvas'); c.width = TW; c.height = TH;
    const g = c.getContext('2d'), X = x => (x / BORD + 1) / 2 * TW, a = X(-1.06), b = X(1.06);
    g.drawImage(o.img || IMG[n], a, 0, b - a, TH);
    if (o.img ? o.clair : n !== 'glace') {   // neige de nuit sous la lune : plus claire et plus bleue que la photo de matière
      g.globalCompositeOperation = 'screen'; g.fillStyle = '#26364e'; g.fillRect(a, 0, b - a, TH);
      g.globalCompositeOperation = 'multiply'; g.fillStyle = '#d6e8ff'; g.fillRect(a, 0, b - a, TH); g.globalCompositeOperation = 'source-over';
    }
    const neige = IMG.neige;
    for (const e of [-1, 1]) {
      const x0 = e < 0 ? 0 : X(1.03), w = X(BORD) - X(1.03);
      g.save(); g.beginPath(); g.rect(x0, 0, w, TH); g.clip();
      g.drawImage(neige, neige.width * .36, 0, neige.width * .28, neige.height, x0, 0, w, TH);
      const q = g.createLinearGradient(X(e * 1.03), 0, X(e * BORD), 0);   // volume : creux sombre, crête claire, retombée
      q.addColorStop(0, 'rgba(38,66,104,.62)'); q.addColorStop(.12, 'rgba(120,156,196,.2)'); q.addColorStop(.36, 'rgba(250,253,255,.78)');
      q.addColorStop(.55, 'rgba(226,238,250,.5)'); q.addColorStop(1, 'rgba(70,104,150,.5)');
      g.fillStyle = q; g.fillRect(x0, 0, w, TH);
      if (o.banc) { g.globalCompositeOperation = 'multiply'; g.fillStyle = o.banc; g.fillRect(x0, 0, w, TH); }
      g.restore();
    }
    for (const e of [-1, 1]) {   // ombre portée de la congère sur la piste
      const q = g.createLinearGradient(X(e * 1.04), 0, X(e * .84), 0); q.addColorStop(0, 'rgba(24,48,86,.5)'); q.addColorStop(1, 'rgba(24,48,86,0)');
      g.fillStyle = q; g.fillRect(Math.min(X(e * 1.04), X(e * .84)), 0, X(1.04) - X(.84), TH);
    }
    if (o.gris) { g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(118,126,134,${o.gris})`; g.fillRect(0, 0, TW, TH); g.globalCompositeOperation = 'source-over'; }   // acte 3 : la couleur s'en va
    if (o.teinte) { g.globalCompositeOperation = 'multiply'; g.fillStyle = o.teinte; g.fillRect(a, 0, b - a, TH); g.globalCompositeOperation = 'source-over'; }
    // bord extérieur irrégulier ; l'irrégularité boucle avec l'image
    g.globalCompositeOperation = 'destination-out';
    for (const e of [-1, 1]) for (let y = 0; y < TH; y += 4) {
      const t = y / TH * Math.PI * 2, r = 1.17 + .03 * Math.sin(t * 2 + e) + .018 * Math.sin(t * 5 + 2 * e);
      const q = g.createLinearGradient(X(e * r), 0, X(e * (r + .13)), 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.5, 'rgba(0,0,0,.4)'); q.addColorStop(1, '#000');
      g.fillStyle = q; g.fillRect(e < 0 ? 0 : X(r), y, e < 0 ? X(-r) : TW - X(r), 4);
    }
    const out = [];
    for (let i = 0; i < NIV; i++) {   // chaque niveau répète ses premières lignes en bas : une bande peut enjamber le raccord
      const w = TW >> i, h = TH >> i, m = document.createElement('canvas'); m.width = w; m.height = h + 48;
      const k = m.getContext('2d'); k.imageSmoothingQuality = 'high';
      k.drawImage(i ? out[i - 1].c : c, 0, 0, i ? out[i - 1].w : TW, i ? out[i - 1].h : TH, 0, 0, w, h);
      k.drawImage(m, 0, 0, w, 48, 0, h, w, 48); out.push({c: m, w, h});
    }
    return out;
  }
  function preparer(n) {
    if (HAUT[n]) { const i = IMG[n], h = HAUT[n], w = h * i.naturalWidth / i.naturalHeight; SPRITE[n] = {c: mk(w, h, 2, g => g.drawImage(i, 0, 0, w, h)), r: w / h}; }
    else if (IMG.neige) for (const m of MATIERES) if (IMG[m] && (!TEX[m] || m === n)) TEX[m] = matiere(m);
  }
  for (const n of [...MATIERES, ...Object.keys(HAUT)]) { const i = new Image(); i.onload = () => { IMG[n] = i; preparer(n); }; i.src = DIR + n + '.webp'; }
  // iOS peut vider les canevas en arrière-plan
  const vide = c => { try { return !c.getContext('2d').getImageData(c.width >> 1, c.height * .6 | 0, 1, 1).data[3]; } catch (e) { return false; } };
  const soigner = () => {
    if (TEX.neige && vide(TEX.neige[0].c)) { for (const m of MATIERES) delete TEX[m]; for (const m of MATIERES) if (IMG[m] && !TEX[m]) TEX[m] = matiere(m); }
    if (TEX2 && vide(TEX2.t[0].c)) { TEX2 = null; for (const n in SPR2) delete SPR2[n]; }
    if (SPRITE.congere && vide(SPRITE.congere.c)) Object.keys(HAUT).forEach(n => IMG[n] && preparer(n));
  };
  setInterval(soigner, 2000); addEventListener('pageshow', soigner);

  /* ---------- acte 2 : un décor, un sol et des bordures par route ---------- */
  const DIR2 = 'assets/acte2/', IMG2 = {}, SPR2 = {};
  // base : place du pied dans l'image ; lampe : place de la flamme (x, puis hauteur) ; h : hauteur du poteau
  const LAMPE = {foret: {h: .52, base: .33, x: .84, y: .64}, neige: {h: .46, base: .37, x: .84, y: .66}, glace: {h: .42, base: .25, x: .81, y: .62, froid: true}, cime: {h: .46, base: .28, x: .79, y: .67}};
  // sol : matière ; coupe : hauteur de l'horizon dans le panorama ; brume : couleur du lointain
  const ACTE2 = {
    foret1: {sol: 'neige', clair: true, coupe: .8, brume: '#c9d3da', banc: '#dfe3ea', poteaux: 26, pose: ['souche-hache', 'congere', 'tronc', 'congere'], lisiere: true},
    foret2: {sol: 'sous-bois', clair: true, coupe: .77, brume: '#b9cad4', banc: '#c3cfdb', poteaux: 28, pose: ['racines', 'tronc', 'congere', 'racines'], lisiere: true},
    foret3: {sol: 'sous-bois', clair: true, teinte: '#cfcbea', coupe: .752, brume: '#5a5580', banc: '#8f8cb4', poteaux: 34, pose: ['racines', 'racines', 'tronc']},
    neige1: {sol: 'neige', clair: true, coupe: .6, brume: '#cbd3de', banc: '#e2e6ee', poteaux: 24, pose: ['cloture', 'congere', 'congere', 'cloture', 'congere']},
    neige2: {sol: 'voie', clair: true, coupe: .745, brume: '#c3ccd4', banc: '#d3dae2', poteaux: 26, pose: ['traverses', 'congere', 'cloture', 'congere']},
    neige3: {sol: 'voie', teinte: '#c6cdea', coupe: .7, brume: '#6f7ba2', banc: '#a3abca', poteaux: 28, pose: ['valises', 'congere', 'traverses', 'valises']},
    glace1: {sol: 'glace', teinte: '#c4d6dc', coupe: .74, brume: '#a9c6cc', banc: '#d4e2e6', poteaux: 26, pose: ['plaques', 'congere', 'barque', 'plaques']},
    glace2: {sol: 'glace-noire', clair: true, coupe: .72, brume: '#5f87a8', banc: '#a9bed2', poteaux: 28, pose: ['plaques', 'barque', 'eclats', 'plaques']},
    glace3: {sol: 'glace-noire', clair: true, teinte: '#cfc7f8', coupe: .62, brume: '#4b4180', banc: '#827cb4', poteaux: 36, pose: ['eclats', 'plaques', 'eclats']},
    cime1: {sol: 'dalles', clair: true, teinte: '#dcd8ea', coupe: .7, brume: '#bdbccf', banc: '#dcdbe8', poteaux: 30, pose: ['cairn-bord', 'corniche', 'ardoises', 'corniche']},
    cime2: {sol: 'ardoise', clair: true, coupe: .755, brume: '#a9b9c8', banc: '#cad5e0', poteaux: 30, pose: ['corniche', 'ardoises', 'corniche']},
    cime3: {sol: 'ardoise', clair: true, teinte: '#dcd6f2', coupe: .75, brume: '#544a78', banc: '#8984aa', poteaux: 36, pose: ['ardoises', 'cairn-bord', 'ardoises', 'corniche']},
  };
  const TAILLE = {congere: .13, buches: .17, rocher: .16, 'souche-hache': .22, racines: .17, tronc: .15, cloture: .24, valises: .19, traverses: .18, eclats: .24, barque: .2, plaques: .13, 'cairn-bord': .3, ardoises: .2, corniche: .17};
  /* ---------- acte 3 : six tronçons, le village abandonné puis le monde qui s'écroule ---------- */
  // monde : poteaux repris de l'acte 2, dont aucune lanterne ne brûle plus ; sans sol, la piste est dessinée par acte3.js
  const ACTE3 = [
    {sol: 'glace', gris: .6, teinte: '#b4c0ca', coupe: .56, brume: '#8ea3b1', banc: '#8697a5', monde: 'neige', poteaux: 26, pose: ['plaques', 'cloture', 'congere', 'plaques']},
    {sol: 'glace', gris: .75, teinte: '#a9aea8', coupe: .56, brume: '#9a988a', banc: '#7c8a90', monde: 'glace', poteaux: 40, pose: ['plaques', 'plaques', 'barque', 'plaques']},
    {sol: 'ardoise', clair: true, gris: .7, teinte: '#c4c6be', coupe: .54, brume: '#8f8e84', banc: '#75797a', monde: 'cime', poteaux: 36, pose: ['ardoises', 'tronc', 'ardoises', 'racines']},
    {sol: 'voie', clair: true, gris: .5, teinte: '#bcbdb2', coupe: .56, brume: '#97937f', banc: '#7f8480', monde: 'neige', poteaux: 30, pose: ['traverses', 'valises', 'plaques', 'traverses']},
    {coupe: .5, brume: '#a39d80', pose: []},
    {sol: 'glace-noire', clair: true, gris: .7, teinte: '#c4c0ae', coupe: .56, brume: '#b3ab88', banc: '#7d7c74', monde: 'foret', poteaux: 40, pose: ['racines', 'plaques', 'tronc', 'eclats']},
  ];
  const demander = n => { if (!IMG2[n]) { const i = IMG2[n] = new Image(); i.src = (n.startsWith('acte3/') ? 'assets/' : DIR2) + n + '.webp'; } return IMG2[n]; };
  const la = i => i.complete && i.naturalWidth;
  const besoins3 = k => { const L = ACTE3[k]; return ['acte3/fond-' + (k + 1), ...(L.sol ? [L.monde + '-poteau', ...new Set(L.pose.filter(n => !HAUT[n])), ...(MATIERES.includes(L.sol) ? [] : [L.sol])] : [])]; };
  let TEX2 = null;   // une seule matière de l'acte 2 en mémoire à la fois
  function besoins(id) { const L = ACTE2[id], m = id.slice(0, -1); return ['fond-' + id, m + '-lanterne', m + '-poteau', ...new Set(L.pose.filter(n => !HAUT[n])), ...(MATIERES.includes(L.sol) ? [] : [L.sol])]; }
  function acte2() {   // le lieu de l'acte 2 en cours, s'il est prêt
    const id = S && S.route.world && S.route.id, L = id && ACTE2[id]; if (!L) return null;
    const N = besoins(id); let ok = true; for (const n of N) if (!la(demander(n))) ok = false;
    return ok ? preparer2(id, L, N) : null;
  }
  function acte3(k) { const N = besoins3(k); let ok = true; for (const n of N) if (!la(demander(n))) ok = false; return ok ? preparer2('acte3-' + k, ACTE3[k], N) : null; }
  function preparer2(id, L, N) {   // cuit la matière et les bordures du lieu, une seule fois
    if (L.sol && (!TEX2 || TEX2.id !== id)) {
      TEX2 = {id, t: matiere(L.sol, Object.assign({}, L, {img: MATIERES.includes(L.sol) ? IMG[L.sol] : IMG2[L.sol]}))};
      for (const n of N) if (!/fond-/.test(n) && n !== L.sol && !SPR2[n]) { const i = IMG2[n], h = /-(lanterne|poteau)$/.test(n) ? 230 : 130, w = h * i.naturalWidth / i.naturalHeight; SPR2[n] = {c: mk(w, h, 2, g => g.drawImage(i, 0, 0, w, h)), r: w / h}; }
    }
    return L;
  }
  // l'acte 2 est ouvert : ses images se chargent pendant que la carte est affichée
  setTimeout(() => { try { if (w2Open()) for (const id in ACTE2) besoins(id).forEach(demander); } catch (e) {} }, 2500);

  const pret = () => TEX.neige && TEX.glace && TEX.dalles && Object.keys(HAUT).every(n => SPRITE[n]);
  const lieu = () => S ? S.route.like || S.route.id : 'village';
  const ech = d => 1 / (1 + d * K);          // comme sc(), sans l'arrêt à -10 : la piste va jusqu'au bas de l'écran
  const fond = () => (1 / ((H - hor) / (base - hor)) - 1) / K - 1.5;

  function piste(niveaux, scroll) {
    const y0 = Math.round(py(sc(FAR)) * DPR) / DPR, k = base - hor;   // bandes calées sur les pixels de l'écran, sans recouvrement : pas de peigne sur les bords
    for (let y = y0; y < H;) {
      const pas = Math.max(1, Math.round((y < y0 + 60 ? 1 : y < y0 + 200 ? 1.5 : 2) * DPR)) / DPR;
      const s = (y - hor) / k, s1 = (y + pas - hor) / k, d = (1 / s - 1) / K, d1 = (1 / s1 - 1) / K;
      const part = (d - d1) / PAS, large = 2 * BORD * half * s;
      let n = 0; while (n < NIV - 1 && (part * TH / (1 << n) > pas * DPR * 1.5 || TW / (1 << n) > large * DPR * 1.8)) n++;
      const t = niveaux[n], v = 1 - ((d + scroll) / PAS % 1 + 1) % 1;
      ctx.drawImage(t.c, 0, v * t.h, t.w, Math.min(46, Math.max(.5, part * t.h)), cx - large / 2, y, large, pas);
      y += pas;
    }
  }
  function objet(n, X, Y, h, miroir, base = .5) {
    const o = SPR2[n] || SPRITE[n], w = h * o.r;
    ctx.save(); ctx.translate(X, Y); if (miroir) ctx.scale(-1, 1); ctx.drawImage(o.c, -w * base, -h * .97, w, h); ctx.restore();
  }
  function ombre(X, Y, w) { ctx.drawImage(SHADOW, X - w / 2, Y - w * .13, w, w * .3); }
  function guirlande(x0, y0, x1, y1, s, d) {
    // branche de sapin tressée, puis petites ampoules chaudes
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + 26 * s, at = q => [(1 - q) * (1 - q) * x0 + 2 * q * (1 - q) * mx + q * q * x1, (1 - q) * (1 - q) * y0 + 2 * q * (1 - q) * my + q * q * y1];
    ctx.lineCap = 'round';
    for (const [col, lw] of [['#0d231a', 4.6], ['#24503b', 2.6]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, lw * s); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke(); }
    if (s > .5) {
      ctx.strokeStyle = '#3f7a5a'; ctx.lineWidth = Math.max(.7, 1.1 * s); ctx.beginPath();
      for (let i = 1; i < 34; i++) { const [x, y] = at(i / 34), e = i % 2 ? 1 : -1, l = 3.4 + 2.6 * winterNoise(i + d); ctx.moveTo(x, y); ctx.lineTo(x + e * l * s, y + (winterNoise(i * 3 + d) - .3) * 5 * s); }
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
    for (let i = 1; i < 6; i++) {
      const [x, y] = at(i / 6), r = 10 * s; ctx.globalAlpha = reduced ? .75 : .62 + .22 * Math.sin(MotionFX.time * 1.6 + i * 2 + d);
      ctx.drawImage(GLOW_WARM, x - r, y + 2 * s - r, r * 2, r * 2); ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffe2a0'; ctx.beginPath(); ctx.arc(x, y + 2 * s, Math.max(.8, 1.7 * s), 0, 7); ctx.fill();
    }
  }
  // ce qui borde chaque route : poteaux reliés ou non, objets posés dans la congère
  const LIEUX = {
    bois:    {tex: 'neige',  poteaux: 24, lien: false, pose: ['buches', 'congere', 'rocher', 'congere', 'buches', 'congere']},
    village: {tex: 'neige',  poteaux: 16, lien: true,  pose: ['congere', 'congere', 'buches', 'congere']},
    lac:     {tex: 'glace',  poteaux: 28, lien: false, pose: ['congere', 'rocher', 'congere', 'congere']},
    mont:    {tex: 'dalles', poteaux: 32, lien: false, pose: ['rocher', 'congere', 'rocher', 'rocher', 'congere']},
  };
  function bordures(L, scroll) {
    const monde = L.sol ? L.monde || S.route.world : null, P = monde && LAMPE[monde];
    const bas = fond(), tout = [];
    const cale = (pas, dec, fn) => { for (let j = Math.floor((scroll + FAR - dec) / pas); ; j--) { const d = j * pas + dec - scroll; if (d < bas) break; if (d <= FAR) fn(d, j); } };
    for (const e of [-1, 1]) {
      cale(9, e > 0 ? 4 : 0, (d, j) => tout.push({d, e, n: L.pose[((j * (e > 0 ? 1 : 2) + (e > 0 ? 1 : 0)) % L.pose.length + L.pose.length) % L.pose.length], j}));
      cale(L.poteaux, 7, (d, j) => tout.push({d, e, n: (j + (e > 0 ? 1 : 0)) % 2 ? 'poteau' : 'lanterne', j}));
    }
    tout.sort((a, b) => b.d - a.d);
    const der = {};
    for (const o of tout) {
      const s = ech(o.d), Y = py(s), alea = winterNoise(o.j * 7 + o.e * 3), pot = o.n === 'poteau' || o.n === 'lanterne';
      ctx.globalAlpha = clamp((FAR - o.d) / 10, 0, 1);
      if (!pot) {
        const h = half * TAILLE[o.n] * (.8 + .45 * alea) * s, X = px(o.e * (1.24 + .1 * alea), s);
        ombre(X, Y, h * (SPR2[o.n] || SPRITE[o.n]).r * 1.1); objet(o.n, X, Y, h, alea > .5); continue;
      }
      if (P) {   // acte 2 : poteaux usés, une lanterne sur trois est morte
        const h = half * P.h * s, X = px(o.e * 1.13, s), n = monde + '-' + (L.monde ? 'poteau' : o.n), q = SPR2[n], vive = !L.monde && o.n === 'lanterne' && winterNoise(o.j * 5 + o.e) > .33, lx = X - o.e * h * q.r * (P.x - P.base), ly = Y - h * P.y, halo = P.froid ? GLOW_CYAN : GLOW_WARM;
        ombre(X, Y, h * .5);
        if (vive) { const r = half * .46 * s; ctx.save(); ctx.globalAlpha *= .42; ctx.drawImage(halo, lx - r, Y - r * .3, r * 2, r * .72); ctx.restore(); }
        objet(n, X, Y, h, o.e > 0, n.endsWith('lanterne') ? P.base : .5);
        if (vive) { const r = h * .34; ctx.globalAlpha *= reduced ? .6 : .55 + .12 * Math.sin(MotionFX.time * 4 + o.j * 2); ctx.drawImage(halo, lx - r, ly - r, r * 2, r * 2); }
        ctx.globalAlpha = 1; continue;
      }
      const h = half * .42 * s, X = px(o.e * 1.13, s), haut = Y - h * .9;
      ombre(X, Y, h * .5);
      if (o.n === 'lanterne') {   // flaque de lumière sur la neige
        const r = half * .5 * s, xl = X - o.e * h * .17; ctx.save(); ctx.globalAlpha *= .5; ctx.drawImage(GLOW_WARM, xl - o.e * r * .25 - r, Y - r * .3, r * 2, r * .72); ctx.restore();
      }
      if (L.lien) { const p = der[o.e]; if (p) guirlande(p.X, p.haut, X, haut, (p.s + s) / 2, o.j); der[o.e] = {X, haut, s}; }
      objet(o.n, X - (o.n === 'lanterne' ? o.e * h * .06 : 0), Y, h, o.e > 0);
      if (o.n === 'lanterne') {
        const r = h * .42, xl = X - o.e * h * .17, yl = Y - h * .6; ctx.globalAlpha *= reduced ? .75 : .7 + .1 * Math.sin(MotionFX.time * 3 + o.j);
        ctx.drawImage(GLOW_WARM, xl - r, yl - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
    }
    ctx.globalAlpha = 1;
  }

  function panorama2(f, coupe, yf) {   // l'horizon tombe juste au bout de la route, sans étirer l'image
    const w = f.naturalWidth, h = f.naturalHeight, c = Math.round(h * coupe), k = Math.max(W / w, yf / c), lw = W / k, lh = yf / k;
    ctx.drawImage(f, (w - lw) / 2, c - lh, lw, lh, 0, 0, W, yf); ctx.drawImage(f, (w - lw) / 2, c, lw, h - c, 0, yf, W, H - yf);
  }
  function brume2(col, yf) {
    const g = ctx.createLinearGradient(0, yf - 8, 0, yf + H * .16); g.addColorStop(0, col + '00'); g.addColorStop(.12, col + '88'); g.addColorStop(1, col + '00');
    ctx.fillStyle = g; ctx.fillRect(0, yf - 8, W, H * .16 + 8);
  }
  window.routeActe3 = function (k) {   // appelé par acte3.js ; faux tant que les images ne sont pas prêtes
    const A = pret() && acte3(k); if (!A) return false;
    const yf = py(sc(FAR)), scroll = S ? S.scroll : 0;
    ctx.fillStyle = '#141a24'; ctx.fillRect(0, 0, W, H); panorama2(IMG2['acte3/fond-' + (k + 1)], A.coupe, yf);
    if (A.sol) piste(TEX2.t, scroll);
    brume2(A.brume, yf);
    if (A.sol) bordures(A, scroll);
    if (ACTE3[k + 1]) besoins3(k + 1).forEach(demander);   // le tronçon suivant se charge pendant qu'on joue
    return true;
  };

  const vieux = {scene: drawScene, region: drawAdventureRegion, glace: drawGlace, mont: drawMontRoad};
  drawScene = function () {
    if (!pret()) return vieux.scene();
    const A = acte2(), L = A || LIEUX[lieu()] || LIEUX.village, scroll = S ? S.scroll : 0, yf = py(sc(FAR)), t = MotionFX.time;
    ctx.fillStyle = '#143650'; ctx.fillRect(0, 0, W, H);
    const region = getAdventureBackdrop(), im = region ? region.image : winterPanorama;
    if (A) {   // panorama peint : l'horizon tombe juste au bout de la route, sans étirer l'image
      panorama2(IMG2['fond-' + S.route.id], A.coupe, yf);
    } else if (im.complete && im.naturalWidth) {
      const x = region ? region.x : 0, w = region ? region.width : im.width, c = Math.round(im.height * .55);
      ctx.drawImage(im, x, 0, w, c, 0, 0, W, yf); ctx.drawImage(im, x, c, w, im.height - c, 0, yf, W, H - yf);
    }
    for (let i = 0; i < 22; i++) MotionFX.spark(winterNoise(i) * W, winterNoise(i + 91) * yf * .72, 1 + winterNoise(i + 2) * 2, i * 2, '#c5fff1');
    piste(A ? TEX2.t : TEX[L.tex], scroll);
    if (L.tex === 'glace') { ctx.fillStyle = 'rgba(255,255,255,.1)'; quad(.42, .62, FAR, -14); quad(-.7, -.56, FAR, -14); }
    // la piste s'éclaircit au loin, dans la brume, et se creuse un peu vers le bas
    let g = ctx.createLinearGradient(0, yf - 8, 0, yf + H * .16); const br = A ? A.brume : '#c5e9f0'; g.addColorStop(0, br + '00'); g.addColorStop(.12, br + (A ? '88' : '55')); g.addColorStop(1, br + '00');
    ctx.fillStyle = g; ctx.fillRect(0, yf - 8, W, H * .16 + 8);
    for (let i = 0; i < 26; i++) {   // éclats de givre fixés au sol
      const d = ((i * 6.3 - scroll) % 160 + 160) % 160 - 12, s = ech(d); MotionFX.spark(px(winterNoise(i + 20) * 2 - 1, s), py(s), 2.2 * s, i, '#fff');
    }
    if (A ? A.lisiere : lieu() === 'bois') for (let i = 0; i < 14; i++) {   // lisière : de vrais sapins éteints, derrière les bordures
      const d = ((i * 12 - scroll) % 168 + 168) % 168 - 8, s = ech(d), u = half * .34 * s, X = px((i % 2 ? 1 : -1) * (1.55 + winterNoise(i) * .3), s);
      ctx.drawImage(SPR.walker[i % 3][1].off, X - u * .6, py(s) - u * 1.42, u * 1.2, u * 1.5);
    }
    bordures(L, scroll);
  };
  drawAdventureRegion = function () {
    if (!pret()) return vieux.region();
    if (lieu() !== 'mont' || reduced) return;
    const t = MotionFX.time; ctx.strokeStyle = '#edfcff33'; ctx.lineWidth = .7;
    for (let i = 0; i < 18; i++) { const y = (winterNoise(i + 11) * H + t * 26) % H, x = (((winterNoise(i + 5) * W - t * 45) % W) + W) % W; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 35, y - 4); ctx.stroke(); }
  };
  drawGlace = function (...a) { if (!pret()) vieux.glace(...a); };
  drawMontRoad = function (...a) { if (!pret()) vieux.mont(...a); };
})();
