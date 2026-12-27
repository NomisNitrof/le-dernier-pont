/* Diagnostic à l'écran : ajouter ?diag à l'adresse. Retient les erreurs du navigateur et l'état de l'affichage, sans rien envoyer nulle part. */
const DIAG = {errs: [], on: /[?&]diag/.test(location.search) || !!window.DIAG_ON};
addEventListener('error', e => { if (DIAG.errs.length < 6) DIAG.errs.push((e.message || 'erreur') + ' · ' + String(e.filename || '').split('/').pop() + ':' + e.lineno); });
addEventListener('unhandledrejection', e => { if (DIAG.errs.length < 6) DIAG.errs.push('promesse : ' + (e.reason && e.reason.message || e.reason)); });
if (DIAG.on) addEventListener('load', () => {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99;max-width:70%;padding:5px 7px;font:11px/1.3 monospace;color:#fff;background:rgba(0,0,0,.8);border:1px solid #f4d7a0;pointer-events:none;white-space:pre-wrap';
  document.body.appendChild(box);
  const opaque = c => { try { const g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 40) if (d[i] > 20) n++; return Math.round(n / (d.length / 40) * 100) + '%'; } catch (e) { return 'err ' + e.message; } };
  const ua = navigator.userAgent, v = (ua.match(/Version\/([\d.]+)/) || ua.match(/Chrome\/([\d.]+)/) || [])[1], os = (ua.match(/OS ([\d_]+)/) || [])[1];
  setInterval(() => {
    const L = [];
    try {
      const cv = document.querySelector('canvas'), S = window.__game && __game.S;
      L.push((/iPad|Macintosh/.test(ua) ? 'iPad/Mac' : /Android/.test(ua) ? 'Android' : '?') + ' v' + v + (os ? ' os' + os : '') + ' dpr' + devicePixelRatio);
      L.push('écran ' + innerWidth + '×' + innerHeight + ' canvas ' + cv.width + '×' + cv.height);
      L.push('filter:' + ('filter' in cv.getContext('2d')) + ' atlas:' + (typeof winterAtlas !== 'undefined' ? winterAtlas.complete + ' ' + winterAtlas.naturalWidth : '-'));
      if (typeof SPR !== 'undefined') L.push('lutin:' + opaque(SPR.soldier[0]) + ' ' + SPR.soldier[0].width + 'px' + (SPR.boss ? ' boss:' + opaque(SPR.boss[0][0].lit || SPR.boss[0][0]) : ' boss:-'));
      if (S) L.push('étape ' + (S.stage + 1) + ' ' + S.route.id + ' n=' + S.n + ' ' + Math.round(S.scroll) + '/' + S.L + ' boss:' + (S.boss ? Math.round(S.boss.hp / S.boss.max * 100) + '% d=' + Math.round(S.boss.d) : S.bossI + '/' + S.bosses.length) + ' fin:' + (S.fin ? Math.round(S.fin.d) : '-'));
    } catch (e) { L.push('diag : ' + e.message); }
    box.textContent = L.concat(DIAG.errs.length ? ['ERREURS :'].concat(DIAG.errs) : ['aucune erreur']).join('\n');
  }, 500);
});
