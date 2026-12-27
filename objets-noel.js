// Objets de Noël illustrés : remplace les dessins vectoriels à contour noir, dans l'habillage Noël seulement.
// À charger dans aventure.html après le script principal. Si une image manque, le dessin d'origine reste.
(() => {
  if (SKIN.id !== 'noel') return;
  const DIR = 'assets/noel/', IMG = {}, BIG = {};
  const SIZE = {'cadeau-bonus': [100, 100], 'cadeau-arme': [100, 100], buche: [560, 64], escarpement: [900, 130],
    'train-locomotive': [206, 130], 'train-wagon-vert': [206, 130], 'train-wagon-or': [206, 130]};
  const ICON = {'icone-buche': 'bois', 'icone-cristal': 'cristal', 'icone-ruban': 'ruban', 'icone-etoile': 'etoile'};
  // chaque image est réduite une seule fois dans un canevas, à deux ou trois fois sa taille d'affichage
  function prep(n) {
    const i = IMG[n], sz = SIZE[n], paint = (w, h, k) => mk(w, h, k, g => g.drawImage(i, 0, 0, w, h));
    if (ICON[n]) RES_SPR[ICON[n]] = paint(24, 24, 3);
    else if (n === 'cadeau-bonus') CRATE_SPR.wood = paint(100, 100, 3);
    else if (n === 'cadeau-arme') CRATE_SPR.arm = paint(100, 100, 3);
    else BIG[n] = paint(sz[0], sz[1], 2);
  }
  for (const n of [...Object.keys(SIZE), ...Object.keys(ICON)]) {
    const i = new Image();
    i.onload = () => {
      IMG[n] = i; prep(n);
      const s = ICON[n] && document.getElementById('i-' + ICON[n]);
      if (s) s.innerHTML = '<image href="' + i.src + '" width="24" height="24"/>';
    };
    i.src = DIR + n + (ICON[n] ? '.svg' : '.png');
  }
  // iOS peut vider les canevas : même vérification que winterHeal, sur le cadeau rouge
  const heal = () => { try { const c = CRATE_SPR.wood; if (IMG['cadeau-bonus'] && !c.getContext('2d').getImageData(c.width >> 1, c.height * .9 | 0, 1, 1).data[3]) { WHITE.clear(); Object.keys(IMG).forEach(prep); } } catch (e) {} };
  setInterval(heal, 2000); addEventListener('pageshow', heal);
  const old = drawObstacle, oldEsc = drawEsc;
  drawObstacle = function (o) {
    if (o.k === 'log' && BIG.buche) {
      const s = sc(o.d), xL = px(o.x0, s), w = px(o.x1, s) - xL, h = w * 64 / 560 * 1.3, Y = py(s);
      ctx.globalAlpha = o.hit ? .55 : 1; ctx.drawImage(SHADOW, xL - w * .02, Y - h * .28, w * 1.04, h * .6); ctx.drawImage(BIG.buche, xL, Y - h * .95, w, h); ctx.globalAlpha = 1; return;
    }
    if (o.k === 'train' && BIG['train-locomotive'] && BIG['train-wagon-vert'] && BIG['train-wagon-or']) {
      if (o.x == null) return;
      const s = sc(o.d0), Y = py(s), u = half * .34 * s, w = u * 1.36, h = w * 130 / 206;
      ['train-locomotive', 'train-wagon-vert', 'train-wagon-or'].map((n, i) => [n, i]).reverse().forEach(([n, i]) => {
        const X = px(o.x - o.dir * i * .44, s); ctx.drawImage(SHADOW, X - w * .55, Y - u * .12, w * 1.1, u * .28);
        ctx.save(); ctx.translate(X, Y); if (o.dir < 0) ctx.scale(-1, 1); ctx.drawImage(BIG[n], -w / 2, -h * .96, w, h); ctx.restore();
        if (!i) ctx.drawImage(GLOW_WARM, X + o.dir * w * .42 - u * .4, Y - h * .5 - u * .4, u * .8, u * .8);
      });
      return;
    }
    old(o);
  };
  drawEsc = function (o) {
    if (!BIG.escarpement || o.d > FAR + 1) return oldEsc(o);
    const s = sc(o.d), xL = px(-1.13, s), w = px(1.13, s) - xL, h = w * 130 / 900, Y = py(s), near = o.d - S.y;
    ctx.globalAlpha = o.done ? (o.hit ? .5 : .8) : clamp((FAR + 1 - o.d) / 8, 0, 1);
    ctx.fillStyle = 'rgba(16,26,52,.42)'; quad(-1.13, 1.13, o.d, o.d - 2.4);
    ctx.fillStyle = 'rgba(236,244,255,.5)'; quad(-1.13, 1.13, o.d + 7, o.d, h * .8);
    ctx.drawImage(BIG.escarpement, xL, Y - h, w, h);
    if (!o.done) {   // mêmes signaux de saut que l'original
      const go = near < ESC.warn, a = go ? .6 + .4 * Math.sin(S.t * 22) : .65 + .3 * Math.sin(S.t * 6), yt = Y - h * .9;
      ctx.globalAlpha *= a; ctx.strokeStyle = go ? COL.slicker : '#ffe9a8'; ctx.lineWidth = Math.max(2.5, (go ? 6 : 4) * s); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(xL, yt); ctx.lineTo(xL + w, yt); ctx.stroke(); ctx.globalAlpha = 1;
      if (near < 16) {
        ctx.fillStyle = `rgba(255,210,60,${go ? .3 + .2 * Math.sin(S.t * 22) : .14})`; quad(-1.02, 1.02, o.d - .8, o.d - 4.9);
        const t = go ? 'SAUTE !' : '\u25B2', Yt = Y - h * 1.35; ctx.font = `${(go ? 46 : 30) * s}px ${FD}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(2, 6 * s); ctx.strokeStyle = OUT;
        ctx.strokeText(t, cx, Yt); ctx.fillStyle = go ? COL.slicker : '#ffe9a8'; ctx.fillText(t, cx, Yt);
      }
    }
    ctx.globalAlpha = 1;
  };
})();
