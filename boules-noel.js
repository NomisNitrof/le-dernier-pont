/* Boules de neige de l'habillage Noël : boules modelées qui roulent sur elles-mêmes, une matière par palier, poudre dans le sillage, éclats à l'impact.
   Dessin seulement : ni la vitesse, ni la portée, ni les dégâts ne changent. À charger après le script principal. */
(() => {
  if (SKIN.id !== 'noel') return;
  const T = 72, R0 = 31, VUES = 8;   // côté d'une vignette, rayon de la boule dedans, étapes du roulement
  // ombre, demi-teinte et lumière de chaque palier : neige, givre, glace, étoile, comète ; puis l'or, réservé au bonus de force
  const MAT = [
    {o: [74, 108, 164], m: [205, 222, 243], l: [255, 255, 255], grain: 1},
    {o: [52, 112, 172], m: [180, 221, 246], l: [250, 255, 255], grain: 1, givre: .5},
    {o: [24, 92, 158], m: [104, 188, 236], l: [240, 253, 255], grain: .45, givre: .25, glace: 1},
    {o: [92, 88, 158], m: [222, 216, 250], l: [255, 255, 255], grain: .8, givre: .7},
    {o: [22, 104, 112], m: [160, 240, 220], l: [246, 255, 252], grain: .7, givre: .4, glace: .6},
    {o: [168, 104, 26], m: [255, 222, 128], l: [255, 255, 240], grain: .9, givre: .5},
  ];
  const TRAINE = ['235,244,255', '205,238,255', '130,215,255', '206,192,255', '110,255,208', '255,200,50'], OR = 5;
  TIER_COL[3] = '#cfc2ff'; TIER_COL[4] = '#7dffd2';   // l'or est gardé pour l'ardeur
  const h3 = (x, y, z) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683); n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  function bruit(x, y, z) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), a = f(x - X), b = f(y - Y), c = f(z - Z), m = (p, q, t) => p + (q - p) * t;
    const k = i => m(m(h3(X, Y, Z + i), h3(X + 1, Y, Z + i), a), m(h3(X, Y + 1, Z + i), h3(X + 1, Y + 1, Z + i), a), b);
    return m(k(0), k(1), c);
  }
  function boule(M, vue) {
    return mk(T, T, 1, g => {
      const im = g.createImageData(T, T), D = im.data, w = vue / VUES * Math.PI * 2, C = Math.cos(w), Sn = Math.sin(w);
      const tour = (x, y, z) => [x, y * C - z * Sn, y * Sn + z * C];   // elle roule vers l'avant, la lumière reste en place
      const relief = (x, y, z) => { const [a, b, c] = tour(x, y, z); return bruit(a * 2.3 + 9, b * 2.3 + 9, c * 2.3 + 9) * .62 + bruit(a * 5.6 + 40, b * 5.6 + 40, c * 5.6 + 40) * .38; };
      for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) {
        let x = (i + .5 - T / 2) / R0, y = (j + .5 - T / 2) / R0; const r = Math.hypot(x, y); if (r > 1.14) continue;
        const e = r || 1, bord = 1 + (relief(x / e, y / e, 0) - .5) * .26 * M.grain, q = r / bord; if (q > 1.03) continue;
        x /= bord; y /= bord; const z = Math.sqrt(Math.max(0, 1 - Math.min(1, q * q)));
        const n0 = relief(x, y, z), nx = x - (relief(x + .06, y, z) - n0) * 5 * M.grain, ny = y - (relief(x, y + .06, z) - n0) * 5 * M.grain, nl = Math.hypot(nx, ny, z) || 1;
        let L = (-.48 * nx - .66 * ny + .58 * z) / nl; L = clamp(L * .62 + .4 + (n0 - .5) * .22 * M.grain, 0, 1);
        const c = [0, 1, 2].map(k => L < .55 ? M.o[k] + (M.m[k] - M.o[k]) * L / .55 : M.m[k] + (M.l[k] - M.m[k]) * (L - .55) / .45);
        const [a, b, d] = tour(x, y, z); let plus = 0;
        if (M.givre && h3(Math.round(a * 13), Math.round(b * 13), Math.round(d * 13)) > .93) plus += 150 * M.givre;   // cristaux
        if (M.glace) { const v = Math.abs(bruit(a * 3 + 70, b * 3, d * 3) - .5); if (v < .035) plus += 95; plus += Math.pow(Math.max(0, q - .6) / .4, 2) * 60 + 230 * Math.max(0, 1 - Math.hypot(x + .36, y + .42) * 5); }   // fissures, tranche, reflet
        const p = (j * T + i) * 4; for (let k = 0; k < 3; k++) D[p + k] = clamp(c[k] + plus, 0, 255);
        D[p + 3] = 255 * clamp((1.03 - q) * R0 / 2, 0, 1);
      }
      g.putImageData(im, 0, 0);
    });
  }
  const grain = (g, x, y, r, a) => {   // petit morceau de neige : ombre bleue, dessus clair
    g.globalAlpha = a; g.fillStyle = '#7fa3d2'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    g.fillStyle = '#f8fbff'; g.beginPath(); g.arc(x - r * .22, y - r * .26, r * .76, 0, 7); g.fill();
  };
  const voile = (g, x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.globalAlpha = 1; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  function traine(tr) {   // tête en haut, poudre qui s'étire et se disperse vers le bas
    const c = TRAINE[tr];
    return mk(40, 120, 1, g => {
      for (let i = 0; i < 26; i++) { const u = i / 26; voile(g, 20 + (winterNoise(i + 3) - .5) * 14 * u, 12 + u * 94, 12 * (1 - u * .55), c, (.2 + .05 * Math.min(4, tr) + (tr === OR ? .15 : 0)) * (1 - u)); }
      for (let i = 0; i < 26; i++) { const u = winterNoise(i + 50); g.globalAlpha = .85 * (1 - u); g.fillStyle = tr === OR ? '#fff0b0' : tr > 2 ? `rgb(${c})` : '#fff'; g.beginPath(); g.arc(20 + (winterNoise(i + 90) - .5) * (10 + 20 * u), 14 + u * 98, .6 + 1.3 * winterNoise(i + 130), 0, 7); g.fill(); }
    });
  }
  const PH = 5, E = 120;
  function eclat(v, ph) {   // la boule s'écrase : couronne de mottes, puis poudre
    return mk(E, E, 1, g => {
      const u = (ph + .6) / PH, c = E / 2;
      for (let i = 0; i < 7; i++) { const a = i * .9 + v, l = 26 * u * (.4 + winterNoise(i + v * 9)); voile(g, c + Math.cos(a) * l, c + Math.sin(a) * l * .8, 15 + 13 * u, '236,245,255', .5 * (1 - u * .85)); }
      for (let i = 0; i < 17; i++) {
        const a = i / 17 * Math.PI * 2 + winterNoise(i + v * 31) * .7, l = (14 + 38 * winterNoise(i + v * 17 + 5)) * Math.sqrt(u);
        grain(g, c + Math.cos(a) * l, c + Math.sin(a) * l * .85 - 9 * u + 26 * u * u, (1.4 + 4.2 * winterNoise(i + v * 13 + 70)) * (1 - .55 * u), 1 - u * .75);
      }
    });
  }
  let BA = {}, TR = {}, EC = null, OM = null;
  const boules = tr => BA[tr] || (BA[tr] = Array.from({length: VUES}, (_, i) => boule(MAT[tr], i)));
  const trainee = tr => TR[tr] || (TR[tr] = traine(tr));
  const eclats = () => EC || (EC = [0, 1, 2].map(v => Array.from({length: PH}, (_, p) => eclat(v, p))));
  const ombre = () => OM || (OM = mk(48, 20, 1, g => { g.scale(1, 20 / 48); voile(g, 24, 24, 24, '22,46,92', .5); }));
  // tout est prêt avant la première salve ; les paliers suivants se préparent dans les temps morts
  boules(0); trainee(0); eclats(); ombre();
  [OR, 1, 2, 3, 4].forEach(t => setTimeout(() => { boules(t); trainee(t); }, 400 * (t % OR + 1)));
  // iOS peut vider les canevas en arrière-plan
  const soigner = () => { try { const c = BA[0][0]; if (!c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data[3]) { BA = {}; TR = {}; EC = OM = null; } } catch (e) {} };
  setInterval(soigner, 2000); addEventListener('pageshow', soigner);

  const de = b => b.gr == null ? b.gr = Math.random() : b.gr;
  BOULES = {
    tir() {
      const lift = half * CH * .95, O = ombre();
      for (const b of S.b) {
        const tr = b.or ? OR : S.tier, B = boules(tr), Q = trainee(tr);
        const s = sc(b.d), X = px(b.x, s), sol = py(s), k = de(b), r = Math.max(2.4, 7 * s) * (1 + .13 * (b.or ? Math.max(2, S.tier) : tr)) * (.9 + .22 * k);
        const saut = d => b.miss ? Math.sin(Math.min(1, d / 100) * Math.PI) * half * .5 : 0, haut = lift * (.82 + .42 * (k * 7 % 1)), Y = sol - haut * s - saut(b.d);
        ctx.drawImage(O, X - r * 1.25, sol - r * .5, r * 2.5, r);
        const d2 = Math.max(S.y, b.d - 6), s2 = sc(d2), dx = px(b.x - (b.miss ? b.miss * .04 : 0), s2) - X, dy = py(s2) - haut * s2 - saut(d2) - Y, long = r * (3.4 + 1.1 * tr);
        ctx.save(); ctx.translate(X, Y); ctx.rotate(Math.atan2(-dx, dy || 1)); ctx.globalAlpha = b.miss ? .55 : .9;
        ctx.drawImage(Q, -r * 1.25, -r * .5, r * 2.5, long); ctx.restore();
        if (tr >= 3) { const g = r * 2.5; ctx.globalAlpha = b.or ? .9 : .4; ctx.drawImage(b.or ? GLOW_WARM : tr === 4 ? GLOW_CYAN : GLOW_SNOW, X - g, Y - g, g * 2, g * 2); ctx.globalAlpha = 1; }
        const f = reduced ? 0 : Math.floor(b.d * .55 + k * VUES) % VUES, q = r * T / R0 / 2;
        ctx.drawImage(B[f], X - q, Y - q, q * 2, q * 2);
      }
    },
    geante(X, Y, r, u) {
      const B = boules(0), q = r * T / R0 / 2; ctx.drawImage(B[reduced ? 0 : Math.floor(u * 14) % VUES], X - q, Y - q, q * 2, q * 2);
    },
    choc(x, d) {   // un éclat par boule qui touche, en nombre limité pour que les sapins restent lisibles
      let n = 0; for (const q of S.p) if (q.color === 'choc') n++;
      if (n < 22) S.p.push({x: x + rnd(-.03, .03), d: d - .2, vx: 0, vy: .5, h: 1.15, t: 0, life: .26, color: 'choc', gr: Math.random()});
    },
    grain(q, s, a, X, Y) {
      if (q.color === 'choc') {
        const im = eclats()[Math.floor(q.gr * 3)][Math.min(PH - 1, Math.floor(q.t / q.life * PH))], w = Math.max(9, half * .15 * s) * (.8 + .4 * q.gr);
        ctx.globalAlpha = 1; ctx.drawImage(im, X - w / 2, Y - w / 2, w, w); return true;
      }
      if (q.color !== '#ffffff') return false;
      const r = Math.max(1, 3.2 * s) * (.6 + .7 * de(q)), w = r * T / R0;
      ctx.globalAlpha = a; ctx.drawImage(boules(0)[Math.floor(q.gr * VUES)], X - w / 2, Y - w / 2, w, w); return true;
    },
    gerbe(X, Y, R, a) {   // boule géante : trois éclats superposés
      const V = eclats(), p = Math.min(PH - 1, Math.floor(a * PH));
      for (let i = 0; i < 3; i++) { const w = R * (2.6 + .7 * i); ctx.globalAlpha = 1 - a * a; ctx.drawImage(V[i][p], X - w / 2, Y - w * (.62 - .06 * i), w, w); }
    },
  };
})();
