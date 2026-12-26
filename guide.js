/* Personnages guides : un par monde (histoire/<id>.js, WORLD_STORY). Portrait et bulle sur la carte, une réplique à l'écran de fin.
   Rien n'est mémorisé : la réplique se déduit de l'endroit où en est le joueur. Sans fichier d'histoire, rien ne s'affiche. */
let guideKey = '', guideIdx = 0;
function guideStory(world) { const s = (window.WORLD_STORY || {})[world || 'base']; return s ? s[SKIN.id] || s.noel : null; }
function guidePortrait(st, i) { const p = st.portraits || []; return p[Math.min(i, p.length - 1)] || ''; }
// file de répliques pour la route et l'étape choisies
function guideQueue(r, cur, done, locked) {
  const st = guideStory(r.world); if (!st || !st.routes) return null;
  const mine = ROUTES.filter(x => (x.world || 'base') === (r.world || 'base')), i = mine.indexOf(r), rt = st.routes[Math.min(i, st.routes.length - 1)] || {}, q = [];
  const fresh = mine.every(x => SAVE.stage[x.id] === 0), all = mine.every(x => SAVE.stage[x.id] >= STAGES);
  if (all) q.push(...(st.fin || []));
  else if (locked) q.push(st.cle);
  else if (cur < done) q.push(cur === 2 ? rt.boss && rt.boss[0] : cur === STAGES - 1 ? rt.boss && rt.boss[1] : rt.etapes && rt.etapes[cur]);
  else {
    if (fresh && i === 0) q.push(...(st.arrivee || []));
    if (cur === 0) q.push(rt.debut);
    if (cur === 0 && r.world) q.push(st.regle);
    if (cur === 1) q.push(r.world || i === 0 ? st.arme : null);
    q.push(rt.etapes && rt.etapes[cur]);
  }
  return {st, i, lines: q.filter(Boolean)};
}
function guideHTML(r, cur, done, locked) {
  const g = guideQueue(r, cur, done, locked); if (!g || !g.lines.length) return '';
  const key = r.id + ':' + cur + ':' + done + ':' + locked; if (key !== guideKey) { guideKey = key; guideIdx = 0; }
  const n = g.lines.length, k = Math.min(guideIdx, n - 1);
  return `<button type="button" class="guide" id="bGuide" aria-label="${g.st.guide.name} : ${g.lines[k].replace(/"/g, '')}${k < n - 1 ? ' (suite)' : ''}">`
    + `<svg class="guide-face" viewBox="0 0 96 96" aria-hidden="true">${guidePortrait(g.st, g.i)}</svg>`
    + `<span class="guide-say"><b>${g.st.guide.name}<i>${g.st.guide.role || ''}</i></b><span>${g.lines[k]}</span>${k < n - 1 ? '<em>Suite ›</em>' : ''}</span></button>`;
}
function guideNext() { guideIdx++; }
// réplique de l'écran de fin : après un boss, ou après une défaite
function guideEnd(r, stage, win) {
  const st = guideStory(r.world); if (!st || !st.routes) return '';
  const mine = ROUTES.filter(x => (x.world || 'base') === (r.world || 'base')), i = mine.indexOf(r), rt = st.routes[Math.min(i, st.routes.length - 1)] || {};
  const line = win ? (stage === 2 ? rt.boss && rt.boss[0] : stage === STAGES - 1 ? rt.boss && rt.boss[1] : '') : rt.echec && rt.echec[Math.floor(Math.random() * rt.echec.length)];
  return line ? `<div class="guide end"><svg class="guide-face" viewBox="0 0 96 96" aria-hidden="true">${guidePortrait(st, i)}</svg><span class="guide-say"><b>${st.guide.name}</b><span>${line}</span></span></div>` : '';
}
