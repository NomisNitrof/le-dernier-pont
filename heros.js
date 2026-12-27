/* Le héros de la troupe (habillage Noël) : un lutin distinct des autres, qui marche devant et dont l'équipement suit la sauvegarde.
   Dessin seulement : il compte parmi les lutins de la troupe et ne change aucune règle. */
const HERO_SCALE = 1.3;   // un peu plus grand que la troupe
const HERO_LEAD = 5;      // distance devant la troupe, en unités de route
const HERO_KEYS = ['lanterne', 'bottes', 'pioche', 'corde'];   // un objet de plus par nouveau monde ouvert
const HERO_IMG = {};
if (SKIN.id === 'noel') for (const k of ['acte1', 'acte2-0', 'acte2-1', 'acte2-2', 'acte2-3', 'acte2-4']) { HERO_IMG[k] = new Image(); HERO_IMG[k].src = 'assets/heros/' + k + '.png'; }
// acte 1 : pompon allumé ; acte 2, dès que les nouveaux mondes s'ouvrent : cape bleue et outils
function heroLook() { return w2Open() ? 'acte2-' + HERO_KEYS.filter(k => SAVE.keys[k]).length : 'acte1'; }
function heroImage() { const img = HERO_IMG[heroLook()]; return img && img.complete && img.naturalWidth ? img : null; }
// même balancement que MotionFX.pose, mais dans un cadre plus large : pompon, lanterne et pioche dépassent du lutin
function drawHero(img, X, Y, u, phase, recoil, lift) {
  const wave = reduced ? 0 : Math.sin(phase), stride = reduced ? 0 : Math.abs(Math.cos(phase)) * u * .025, k = u * HERO_SCALE / 100;
  ctx.save(); ctx.translate(X, Y - lift - stride + recoil * u * .055); ctx.rotate(wave * .025 + (reduced ? 0 : recoil * .045));
  ctx.drawImage(img, -72 * k, -153.9 * k, 144 * k, 159.1 * k); ctx.restore();
}
