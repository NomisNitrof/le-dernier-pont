/* Le héros de la troupe (habillage Noël) : un lutin distinct des autres, que la troupe protège au centre, et dont l'équipement suit la sauvegarde.
   Dessin seulement : il compte parmi les lutins de la troupe et ne change aucune règle. */
const HERO_SCALE = 1.3;   // un peu plus grand que la troupe
const HERO_GAP = .09;     // ouverture derrière lui, en demi-largeurs de route : on voit sa cape et ses outils
const HERO_STEP = 1.5;    // recul du rang arrière, en unités de route
const HERO_KEYS = ['lanterne', 'bottes', 'pioche', 'corde'];   // un objet de plus par nouveau monde ouvert
const HERO_IMG = {};
if (SKIN.id === 'noel') for (const k of ['acte1', 'acte2-0', 'acte2-1', 'acte2-2', 'acte2-3', 'acte2-4']) { HERO_IMG[k] = new Image(); HERO_IMG[k].src = 'assets/acte1/heros-' + k + '.webp'; }
// acte 1 : pompon allumé ; acte 2, dès que les nouveaux mondes s'ouvrent : cape bleue et outils
function heroLook() { if (A3.on) return 'acte3-' + A3.tr;   // acte 3 : cape brûlée, puis un cadeau par allié rencontré
  return w2Open() ? 'acte2-' + HERO_KEYS.filter(k => SAVE.keys[k]).length : 'acte1'; }
function heroImage() { const img = HERO_IMG[heroLook()]; return img && img.complete && img.naturalWidth ? img : null; }
// le héros au centre, les autres en cercle autour de lui ; renvoie la profondeur du dernier rang
function heroFormation(pts, R) {
  const n = pts.length, r1 = Math.max(R, .15); if (!n) return S.y;
  pts[0].hero = true; pts[0].x = S.x; pts[0].d = S.y; if (n === 1) return S.y - R * 9;
  for (const q of pts) {
    if (q.hero) continue;
    const a = q.i * 2.39996, r = r1 * Math.sqrt(.25 + .75 * q.i / n), c = Math.cos(a), back = Math.sin(a) < 0;
    q.x = S.x + (back ? Math.sign(c) * (HERO_GAP + Math.abs(c) * r * (1 - HERO_GAP / (r1 + .06))) : c * r);
    q.d = S.y + Math.sin(a) * r * 9 - (back ? HERO_STEP : 0);
  }
  return S.y - r1 * 9 - HERO_STEP;
}
// même balancement que MotionFX.pose, mais dans un cadre plus large : pompon, lanterne et pioche dépassent du lutin
function drawHero(img, X, Y, u, phase, recoil, lift) {
  const wave = reduced ? 0 : Math.sin(phase), stride = reduced ? 0 : Math.abs(Math.cos(phase)) * u * .025, k = u * HERO_SCALE / 100;
  ctx.save(); ctx.translate(X, Y - lift - stride + recoil * u * .055); ctx.rotate(wave * .025 + (reduced ? 0 : recoil * .045));
  ctx.drawImage(img, -72 * k, -153.9 * k, 144 * k, 159.1 * k); ctx.restore();
}
