/* Acte 2, habillage Noël : les douze monstres et leurs obstacles, peints. Même comportement que dans betes/*.js, seul le dessin change.
   Tant qu'une image manque, le dessin d'origine reste. À charger après bestiaire.js et betes/*.js. */
(() => {
  if (SKIN.id !== 'noel' || !window.WORLD_FX) return;
  const DIR = 'assets/acte2/', IM = {}, VU = {};
  const demander = n => { if (!IM[n]) { const i = IM[n] = new Image(); i.onload = () => { i.ok = true; }; i.src = DIR + n + '.webp'; } return IM[n].ok; };
  // trois tailles par image : nette de près, sans scintiller au loin ; et une version blanchie pour les coups reçus
  function vue(n, px, blanc) {
    const cle = n + (blanc ? '+' : ''), v = VU[cle] || (VU[cle] = []), i = IM[n], H0 = i.naturalHeight, k = px > H0 * .55 ? 0 : px > H0 * .27 ? 1 : 2;
    if (!v[k]) {
      const w = i.naturalWidth >> k, h = H0 >> k;
      v[k] = mk(w, h, 1, g => { g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, w, h); if (blanc) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(0, 0, w, h); } });
    }
    return v[k];
  }
  const vide = c => { try { return !c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data[3]; } catch (e) { return false; } };
  setInterval(() => { for (const n in VU) for (let k = 0; k < 3; k++) if (VU[n][k] && !/lanterne|ancre/.test(n) && vide(VU[n][k])) { for (const m in VU) delete VU[m]; return; } }, 2500);   // iOS peut vider les canevas

  const lueur = (c, G, x, y, r, a) => { const g = c.globalAlpha; c.globalAlpha = g * a; c.drawImage(G, x - r, y - r, r * 2, r * 2); c.globalAlpha = g; };
  // image posée au sol, pied au point (0, 0) ; h en fraction de u
  function pose(c, n, u, h, st, y = 0) { const i = IM[n], H1 = u * h, w = H1 * i.naturalWidth / i.naturalHeight; c.drawImage(vue(n, H1 * DPR, st.flash), -w / 2, y - H1, w, H1); }
  const marche = (c, t, v, r, u) => { const s = Math.sin(t * v); c.rotate(s * r); c.translate(0, -Math.abs(Math.cos(t * v)) * u * .025); };
  const blesse = st => st.hp == null ? 1 : st.hp;

  const MONSTRES = {
    foret: [
      ['fagot', (c, u, t, st) => {   // roule en rebondissant ; les braises rougeoient dedans
        const b = Math.abs(Math.sin(t * 5)) * .12 * u, h = .98; c.translate(0, -b - u * h / 2); c.rotate(Math.sin(t * 5) * .4);
        pose(c, 'fagot', u, h, st, u * h / 2); lueur(c, GLOW_FIRE, 0, u * .03, u * .34, .35 + .2 * Math.sin(t * 7));
      }],
      ['chuchoteur', (c, u, t, st) => {   // flotte ; s'embrase quand il vise, penche quand il charge
        const vise = st.mode === 'aim' ? st.a || 0 : 0; c.translate(0, -u * (.1 + .05 * Math.sin(t * 2.3))); if (st.mode === 'charge') c.transform(1, 0, -.2 * (st.dir || 1), 1.05, 0, 0);
        lueur(c, vise > .45 ? GLOW_WARM : GLOW_CYAN, 0, -u * .7, u * (.75 + .5 * vise), .55 + .4 * vise);
        const g = c.globalAlpha; c.globalAlpha = g * (.55 + .4 * blesse(st)); pose(c, 'chuchoteur', u, 1.32, st); c.globalAlpha = g;
      }],
      ['creux', (c, u, t, st) => {
        marche(c, t, 1.8, .035, u); pose(c, 'creux', u, 1.36, st);
        const p = .45 + .25 * Math.sin(t * 3); lueur(c, GLOW_WARM, -u * .1, -u * 1.0, u * .17, p); lueur(c, GLOW_WARM, u * .035, -u * 1.02, u * .17, p);
      }],
    ],
    neige: [
      ['bonhomme', (c, u, t, st) => { if (st.mode !== 'sleep') { c.transform(1, 0, Math.sin(t * 9) * .07, 1, 0, 0); c.translate(0, -Math.abs(Math.sin(t * 9)) * u * .04); } pose(c, 'bonhomme', u, 1.12, st); }],
      ['sapin-rails', (c, u, t, st) => { const d = st.dir || 1; c.scale(d, 1); c.transform(1, 0, -.13, 1, 0, 0); marche(c, t, 9, .06, u); pose(c, 'sapin-rails', u, 1.42, st); lueur(c, GLOW_WARM, u * .22, -u * .72, u * .22, .5 + .2 * Math.sin(t * 13)); }],
      ['controleur', (c, u, t, st) => {   // son haleine de givre dérive devant lui
        marche(c, t, 1.6, .025, u); pose(c, 'controleur', u, 1.36, st);
        for (let i = 0; i < 4; i++) { const k = (t * .45 + i / 4) % 1; lueur(c, GLOW_SNOW, u * (.12 * Math.sin(i * 2 + t) - .05), -u * (1.12 - .5 * k), u * (.1 + .28 * k), .34 * (1 - k)); }
      }],
    ],
    glace: [
      ['patineur', (c, u, t, st) => {
        const d = st.dir || 1;
        if (st.mode === 'ice') { c.rotate(Math.sin(t * 1.4) * .02 + (st.a < .4 ? Math.sin(t * 40) * .012 : 0)); c.scale(d, 1); pose(c, 'patineur-glace', u, 1.4, st); return; }
        c.scale(d, 1); c.rotate(.1 + Math.sin(t * 5) * .1); pose(c, 'patineur', u, 1.32, st);
      }, 'patineur-glace'],
      ['lanterne-errante', (c, u, t, st) => {   // se gonfle de lumière avant de prendre un lutin
        const a = clamp(st.a || 0, 0, 1), y = -u * (.12 + .04 * Math.sin(t * 2.3)); c.rotate(Math.sin(t * 1.9) * .08);
        lueur(c, GLOW_CYAN, 0, y - u * .75, u * (.5 + .55 * a), .5 + .5 * a * (a > .75 ? .6 + .4 * Math.sin(t * 22) : 1)); pose(c, 'lanterne-errante', u, 1.3, st, y);
      }],
      ['ombre', (c, u, t, st) => {
        const g = c.globalAlpha;
        if (st.mode === 'hidden') { c.transform(1.05, 0, Math.sin(t * 1.3) * .12, -.36, 0, 0); c.globalAlpha = g * .6; pose(c, 'ombre', u, 1.3, st); c.globalAlpha = g; return; }
        lueur(c, GLOW_VIOLET(), 0, -u * .65, u * .85, .7); c.transform(1, 0, Math.sin(t * 3.2) * .05, 1 + .03 * Math.sin(t * 4.1), 0, 0); pose(c, 'ombre', u, 1.4, st);
      }],
    ],
    cime: [
      ['cairn', (c, u, t, st) => { const nu = st.mode === 'bare'; marche(c, t, nu ? 5 : 2.2, nu ? .07 : .03, u); pose(c, nu ? 'cairn-nu' : 'cairn', u, nu ? 1.32 : 1.4, st); if (!nu) lueur(c, GLOW_WARM, u * .12, -u * 1.16, u * .2, .5); }, 'cairn-nu'],
      ['carillon', (c, u, t, st) => {
        const sonne = st.mode === 'ring';
        if (sonne) for (let i = 0; i < 3; i++) { const p = (t * 1.4 + i / 3) % 1; c.strokeStyle = `rgba(226,214,168,${.6 * (1 - p)})`; c.lineWidth = Math.max(1, u * .03 * (1 - p)); c.beginPath(); c.arc(0, -u * .62, u * (.35 + .6 * p), 0, 7); c.stroke(); }
        if (sonne) c.translate(Math.sin(t * 46) * u * .015, 0); marche(c, t, 1.7, .03, u); pose(c, 'carillon', u, 1.45, st);
      }],
      ['veilleur', (c, u, t, st) => {   // bondit dès que le tir cesse, se tasse sous les coups
        const d = st.dir || 1, bond = st.mode === 'leap', g = c.globalAlpha; lueur(c, GLOW_VIOLET(), 0, -u * .6, u * .8, .55);
        if (bond) { for (let i = 2; i; i--) { c.save(); c.globalAlpha = g * (.26 - .08 * i); c.translate(0, -u * .12 * i); c.scale(1 - .06 * i, 1 - .06 * i); pose(c, 'veilleur', u, 1.4, st); c.restore(); } c.globalAlpha = g; c.translate(0, -Math.abs(Math.sin(t * 6)) * u * .1); c.transform(1.05, 0, -.12 * d, .95, 0, 0); }
        else c.scale(1.04, .9 + .01 * Math.sin(t * 30));
        pose(c, 'veilleur', u, 1.4, st);
      }],
    ],
  };
  let vio = null; const GLOW_VIOLET = () => vio || (vio = glowSprite([[0, 'rgba(150,110,255,.75)'], [.45, 'rgba(96,66,190,.35)'], [1, 'rgba(60,40,140,0)']]));

  // obstacle à sauter : l'image couvre exactement la largeur qui bloque ; haut limite sa hauteur
  const barre = (n, haut) => [n, (c, w, h, t, st) => {
    const i = IM[n], a = st.a == null ? 1 : st.a, H1 = Math.min(h * haut, w * i.naturalHeight / i.naturalWidth * 1.15);
    c.drawImage(SHADOW, -w * .54, -h * .3, w * 1.08, h * .75);
    if (a < 1) { c.beginPath(); c.rect(-w, -H1 * 2, w * 2, H1 * 2 + h * .15); c.clip(); }   // sort du sol
    c.drawImage(vue(n, H1 * DPR), -w / 2, -H1 * a + h * .14, w, H1);
  }];
  const OBSTACLES = {
    foret: [barre('souche', 3), ['fagot', (c, w, h, t, st) => {   // rideau de brume
      const n = Math.max(2, Math.round(w / (h * 1.3))), g = c.globalAlpha;
      for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const x = -w / 2 + w * (i + .5) / n + Math.sin(t * .6 + i * 1.9 + k * 3) * h * .3, r = h * (1.7 + .35 * Math.sin(i * 2.7 + k)), y = -h * (k ? 2.5 : 1.1) + Math.sin(t * .8 + i) * h * .15; c.globalAlpha = g * (k ? .62 : .85); c.drawImage(GLOW_SNOW, x - r, y - r, r * 2, r * 2); }
      c.globalAlpha = g;
    }], barre('racine', 2.8)],
    neige: [barre('congere-toit', 2.6), ['wagonnet', (c, w, h, t, st) => {
      const i = IM.wagonnet, part = w < h * 5.5 ? .5 : 1, W1 = i.naturalWidth * part, H1 = Math.min(h * 4, w * i.naturalHeight / W1 * 1.2), v = vue('wagonnet', H1 * DPR);
      c.drawImage(SHADOW, -w * .54, -h * .3, w * 1.08, h * .8); c.drawImage(v, v.width * (1 - part), 0, v.width * part, v.height, -w / 2, -H1 + h * .2, w, H1);
    }], barre('reverbere', 2.4)],
    glace: [['ronde', (c, w, h, t, st) => {   // autant de bonshommes que la place en demande
      const n = Math.max(1, Math.round(w / (h * 2.5))), B = [0, .238, .47, .72, 1], H1 = h * 3.7, v = vue('ronde', H1 * DPR), p = w / n;
      c.drawImage(SHADOW, -w * .53, -h * .3, w * 1.06, h * .8);
      for (let i = 0; i < n; i++) { const k = (i * 3 + n) % 4, x0 = B[k] * v.width, l = (B[k + 1] - B[k]) * v.width, y = Math.abs(Math.sin(t * 2 + i * 1.3)) * h * .08; c.drawImage(v, x0, 0, l, v.height, -w / 2 + p * i - p * .04, -H1 + h * .2 - y, p * 1.08, H1); }
    }], barre('ancre', 2.6), null],
    cime: [barre('cairn-ecroule', 2.4), null, null],
  };

  for (const w in MONSTRES) {
    const R = WORLD_FX[w] && WORLD_FX[w].noel; if (!R) continue;
    MONSTRES[w].forEach(([n, dessin, autre], i) => { const vieux = R[i].mon.draw; R[i].mon.draw = (c, u, t, st) => { const ok = demander(n), ok2 = !autre || demander(autre); if (!ok || !ok2) return vieux(c, u, t, st); dessin(c, u, t, st); }; });
    OBSTACLES[w].forEach((o, i) => { if (!o) return; const vieux = R[i].obs.draw; R[i].obs.draw = (c, l, h, t, st) => demander(o[0]) ? o[1](c, l, h, t, st) : vieux(c, l, h, t, st); });
  }
  const tout = w => { for (const [n, , a] of MONSTRES[w]) { demander(n); if (a) demander(a); } for (const o of OBSTACLES[w]) if (o) demander(o[0]); };
  setTimeout(() => { try { if (w2Open()) Object.keys(MONSTRES).forEach(tout); } catch (e) {} }, 3000);
})();
