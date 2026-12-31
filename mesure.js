// Mesure anonyme : combien de parties, jusqu'à quelle étape, combien de joueurs reviennent.
// Le navigateur tire un identifiant au hasard ; aucun nom, aucun courriel, aucune adresse n'est envoyé.
// La clé ci-dessous est publique par nature : elle ne donne que le droit d'appeler dernier_pont_noter(), qui vérifie tout.
// N'envoie rien hors du site public (essais locaux, artifact), ni si le joueur a coupé la mesure.
const MESURE = {
  url: 'https://svjjzqrdujrdbdbaehau.supabase.co/rest/v1/rpc/dernier_pont_noter',
  key: 'sb_publishable_5fvYZHiIlnr47dcIRklhVA_iMYb11i_',
  on: /\.github\.io$/.test(location.hostname),
  off() { try { return localStorage.getItem('dernier-pont-sans-mesure') === '1'; } catch (e) { return false; } },
  id() {
    try {
      let v = localStorage.getItem('dernier-pont-joueur');
      if (!v) { v = crypto.randomUUID(); localStorage.setItem('dernier-pont-joueur', v); }
      return v;
    } catch (e) { return null; }
  },
};
function noter(type, d) {
  if (!MESURE.on || MESURE.off()) return;
  const id = MESURE.id(); if (!id) return;
  const body = {p_joueur: id, p_type: type, p_habillage: SKIN.id};
  for (const k in d || {}) body['p_' + k] = d[k];
  try {
    fetch(MESURE.url, {method: 'POST', keepalive: true, headers: {apikey: MESURE.key, 'Content-Type': 'application/json'}, body: JSON.stringify(body)}).catch(() => {});
  } catch (e) {}
}
