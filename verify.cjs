// Vérification réelle dans Chrome : rendu, commandes et simulation.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
(async () => {
  fs.mkdirSync('artifacts', { recursive: true });
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(path.resolve('index.html')).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => panorama.complete && panorama.naturalWidth > 0 && characterAtlas.complete && characterAtlas.naturalWidth > 0);
  await page.screenshot({ path: 'artifacts/menu-desktop.png' });
  await page.getByRole('button', { name: /Tenir le pont/ }).click();
  await page.getByRole('button', { name: 'Son', exact: true }).click();
  await page.evaluate(() => { for (let i = 0; i < 18 * 60; i++) __game.step(1 / 60); });
  await page.screenshot({ path: 'artifacts/gameplay-desktop.png' });
  const before = await page.evaluate(() => __game.S.x);
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(250); await page.keyboard.up('ArrowRight');
  if (await page.evaluate(() => __game.S.x) <= before) throw Error('Déplacement clavier');
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  const paused = await page.evaluate(() => __game.S.t);
  await page.waitForTimeout(150);
  if (await page.evaluate(() => __game.S.t) !== paused) throw Error('Pause');
  await page.getByRole('button', { name: 'Reprendre' }).click();
  // Boss, armes et horde : même moteur, scène de stress reproductible.
  await page.evaluate(() => {
    __game.S.n = 150; __game.S.w = {missile:3,laser:3,bomb:3};
    for (let i = 0; i < 70 * 60; i++) { __game.S.n = Math.max(150,__game.S.n); __game.step(1/60); }
  });
  await page.screenshot({ path: 'artifacts/boss-desktop.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'artifacts/gameplay-mobile.png' });
  const canvas = page.locator('canvas#c');
  const box = await canvas.boundingBox();
  const x0 = await page.evaluate(() => __game.S.tx);
  await page.mouse.move(box.x + box.width * .6, box.y + box.height * .8);
  await page.mouse.down(); await page.mouse.move(box.x + box.width * .2, box.y + box.height * .8); await page.mouse.up();
  if (await page.evaluate(() => __game.S.tx) >= x0) throw Error('Déplacement pointeur');
  await page.reload(); await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => panorama.complete && panorama.naturalWidth > 0);
  await page.screenshot({ path: 'artifacts/menu-mobile.png' });
  const overflow = await page.evaluate(() => { const p = document.getElementById('menu'); return { scroll:p.scrollHeight, client:p.clientHeight }; });
  if (overflow.scroll > overflow.client + 1) throw Error('Menu mobile dépasse le cadre');
  await page.setViewportSize({ width: 844, height: 390 });
  await page.screenshot({ path: 'artifacts/menu-landscape.png' });
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.reload();
  await page.getByRole('button', { name: /Tenir le pont/ }).click();
  await page.waitForTimeout(100);
  const performanceResult = await page.evaluate(() => {
    const t = performance.now();
    for (let i = 0; i < 120; i++) draw();
    return { averageDrawMs: +((performance.now() - t) / 120).toFixed(2), dpr:DPR };
  });
  await page.evaluate(() => { __game.S.n = 0; __game.step(1/60); });
  await page.waitForFunction(() => !document.getElementById('end').hidden);
  await page.screenshot({ path: 'artifacts/end-mobile.png' });
  await page.getByRole('button', { name:'Rejouer', exact:true }).click();
  if (await page.evaluate(() => __game.S.n) !== 5) throw Error('Rejouer');
  if (errors.length) throw Error(errors.join('\n'));
  console.log(JSON.stringify({ passed:true, checks:['assets','menu desktop/mobile/paysage','clavier','pointeur','pause/reprise','boss et armes','mouvement réduit','fin et rejouer','aucune erreur JavaScript'], mobileMenu:overflow, performanceResult },null,2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
