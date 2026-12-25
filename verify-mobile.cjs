const {chromium}=require('playwright');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
  const root=path.resolve('.');fs.mkdirSync('artifacts',{recursive:true});
  const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
  const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const serve=route=>{
    const filename=path.resolve(root,'.'+decodeURIComponent(new URL(route.request().url()).pathname));
    if(!filename.startsWith(root+path.sep)||!fs.existsSync(filename))return route.abort();
    return route.fulfill({path:filename,...(filename.endsWith('.webmanifest')?{contentType:'application/manifest+json'}:{})});
  };
  await page.route('http://game.test/**',serve);
  for(const skin of ['noel','zombies']){
    await page.goto('http://game.test/aventure.html?h='+skin);
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForFunction(()=>winterAtlas.complete&&winterAtlas.naturalWidth>0);
    await page.waitForTimeout(900);
    const icons=await page.evaluate(async()=>{
      const manifestLink=document.querySelector('link[rel="manifest"]');
      const manifest=await (await fetch(manifestLink.href)).json();
      const read=src=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve([i.naturalWidth,i.naturalHeight]);i.onerror=reject;i.src=src;});
      for(const icon of manifest.icons){const size=await read(new URL(icon.src,manifestLink.href));if(size.join('x')!==icon.sizes)throw Error('Dimensions de '+icon.src);}
      const apple=await read(document.querySelector('link[rel="apple-touch-icon"]').href);
      return {manifestIcons:manifest.icons.length,apple:apple.join('x'),start:new URL(manifest.start_url,manifestLink.href).pathname};
    });
    if(icons.manifestIcons!==3||icons.apple!=='180x180'||icons.start!=='/aventure.html')throw Error('Configuration des icônes');
    if(await page.locator('.stage-chip').count()!==6)throw Error('Six étapes attendues');
    if(await page.locator('.stage-chip:not([disabled])').count()!==1)throw Error('Étapes verrouillées');
    await page.evaluate(()=>{SAVE.stage.bois=3;SAVE.keys.hache=1;selRoute='bois';selStage=null;renderMeta();});
    await page.locator('.stage-row').scrollIntoViewIfNeeded();
    await page.screenshot({path:`artifacts/etapes-${skin}-mobile.png`});
    if(await page.locator('.stage-chip.done').count()!==3)throw Error('Statut des étapes franchies');
    if(await page.locator('.stage-chip.boss').count()!==2)throw Error('Repères de boss');
    await page.setViewportSize({width:320,height:740});
    if(await page.evaluate(()=>document.getElementById('menu').scrollWidth>document.getElementById('menu').clientWidth+1))throw Error('Débordement mobile 320 px');
    await page.setViewportSize({width:390,height:844});
    await page.evaluate(()=>{
      SAVE.stage.bois=5;SAVE.keys.hache=2;__game.start('bois',4);
      mode='pause';S.t=2;S.z=[];S.banner=null;
      const types=['mini','explosif','lanceur','blinde'];
      types.forEach((type,i)=>{spawnZombie(S.q,null,type);const z=S.z.at(-1);z.x=[-.65,-.2,.25,.7][i];z.d=[22,32,26,36][i];z.wob=i;});
      draw();
    });
    await page.screenshot({path:`artifacts/monstres-${skin}-mobile.png`});
    await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
    if(await page.evaluate(()=>MotionFX.time)!==0)throw Error('Mouvement réduit');
    await page.emulateMedia({reducedMotion:'no-preference'});
  }
  const preview=await browser.newPage({viewport:{width:560,height:440}});
  await preview.route('http://game.test/**',serve);
  await preview.setContent(`<html><head><base href="http://game.test/"><style>body{margin:0;background:#092634;color:#f4e4bd;font:16px Arial;padding:36px}h1{font-size:24px;margin:0 0 24px}.row{display:flex;align-items:center;gap:28px;margin:24px 0}.tile{text-align:center}img{display:block;margin:auto auto 12px;border-radius:22%}.round{border-radius:50%}small{color:#a8c8cb}</style></head><body><h1>La Nuit des sapins · Icône mobile</h1><div class="row"><div class="tile"><img src="assets/icons/icon-512.png" width="180" height="180">iPhone / iPad</div><div class="tile"><img class="round" src="assets/icons/maskable-512.png" width="180" height="180">Android · découpe ronde</div></div><div class="row"><div class="tile"><img src="assets/icons/icon-64.png" width="64" height="64"><small>64 px</small></div><div class="tile"><img src="assets/icons/icon-64.png" width="48" height="48"><small>48 px</small></div><div class="tile"><img src="assets/icons/icon-32.png" width="32" height="32"><small>32 px</small></div></div></body></html>`);
  await preview.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
  await preview.screenshot({path:'artifacts/icone-mobile-apercu.png'});
  if(errors.length)throw Error(errors.join('\n'));
  console.log(JSON.stringify({passed:true,checks:['icônes manifest 192/512 et maskable','Apple 180','six étapes et boss','étapes franchies/verrouillées','320 et 390 px','4 monstres dans les deux habillages','mouvement réduit','aperçu 32/48/64 px','aucune erreur JavaScript']},null,2));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
