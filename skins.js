// Habillages : un seul jeu, deux apparences. Les règles ne lisent jamais SKIN ; seuls le dessin et les textes le font.
// Le choix est gardé dans le navigateur ; ?h=zombies ou ?h=noel dans l'adresse le force.
const SKINS = {
  noel: {id: 'noel', atlas: 'assets/acte1/personnages.webp', cuts: [0, .25, .5, .75, 1], lueur: true, police: '"Grenze",Georgia,serif', panorama: 'assets/winter-village.png',
    routePanoramas: 'assets/route-panoramas.png', map: 'assets/adventure-map.png'},
  zombies: {id: 'zombies', atlas: 'assets/survivors-infected.png', cuts: [0, .25, .5, .75, 1], panorama: 'assets/nightfall.png',
    routePanoramas: null, map: 'assets/nightfall.png'},
};
const SKIN_KEY = 'dernier-pont-habillage';
const SKIN = (() => {
  let id = new URLSearchParams(location.search).get('h');
  try { if (SKINS[id]) localStorage.setItem(SKIN_KEY, id); else id = localStorage.getItem(SKIN_KEY); } catch (e) {}
  return SKINS[id] || SKINS.noel;
})();
document.documentElement.dataset.skin = SKIN.id;
function switchSkin() {
  const id = SKIN.id === 'noel' ? 'zombies' : 'noel';
  try { localStorage.setItem(SKIN_KEY, id); } catch (e) {}
  const u = new URL(location.href);
  if (u.searchParams.has('h')) { u.searchParams.set('h', id); location.replace(u); } else location.reload();
}
