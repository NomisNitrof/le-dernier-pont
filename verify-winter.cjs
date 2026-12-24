const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  fs.mkdirSync('artifacts', {recursive:true});
  const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe', headless:true, args:['--mute-audio']});
  const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  // Origine HTTP locale interceptée : permet de capturer le Canvas sans serveur.
  const root=path.resolve('.');
  await page.route('http://game.test/**',route=>{
    const filename=path.resolve(root,'.'+decodeURIComponent(new URL(route.request().url()).pathname));
    if(!filename.startsWith(root+path.sep)||!fs.existsSync(filename))return route.abort();
    return route.fulfill({path:filename});
  });
  await page.goto('http://game.test/noel.html');
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>winterAtlas.complete && winterAtlas.naturalWidth && winterPanorama.complete && winterPanorama.naturalWidth);
  await page.waitForTimeout(900);
  await page.screenshot({path:'artifacts/noel-menu-mobile.png'});
  const overflow = await page.evaluate(()=>{const e=document.getElementById('menu');return e.scrollHeight>e.clientHeight+1;});
  if(overflow)throw Error('Menu Noël trop haut');
  await page.getByRole('button',{name:/Sauver Noël/}).click();
  await page.getByRole('button',{name:'Son',exact:true}).click();
  await page.evaluate(()=>{__game.S.n=30;for(let i=0;i<19*60;i++)__game.step(1/60);});
  await page.keyboard.press('Space');
  if(!await page.evaluate(()=>__game.S.jump>0))throw Error('Saut clavier');
  await page.waitForTimeout(170);
  await page.screenshot({path:'artifacts/noel-saut-mobile.png'});
  await page.waitForTimeout(700);
  await page.getByRole('button',{name:'Sauter',exact:true}).click();
  if(!await page.evaluate(()=>__game.S.jump>0))throw Error('Saut bouton');
  await page.getByRole('button',{name:'Pause',exact:true}).click();
  await page.waitForTimeout(500);
  const paused=await page.evaluate(()=>({t:__game.S.t,clock:MotionFX.time,pixels:document.querySelector('canvas').toDataURL()}));
  await page.waitForTimeout(180);
  const still=await page.evaluate(()=>({t:__game.S.t,clock:MotionFX.time,pixels:document.querySelector('canvas').toDataURL()}));
  if(paused.t!==still.t||paused.clock!==still.clock||paused.pixels!==still.pixels)throw Error('Animations actives en pause');
  await page.getByRole('button',{name:'Reprendre',exact:true}).click();
  await page.setViewportSize({width:1440,height:1000});
  await page.evaluate(()=>{
    __game.S.n=50;__game.S.w={missile:2,laser:2,bomb:2};
    for(let i=0;i<12*60;i++){__game.S.n=Math.max(50,__game.S.n);__game.step(1/60);}
    spawnObstacle();
  });
  await page.screenshot({path:'artifacts/noel-jeu-desktop.png'});
  // Capture silencieuse du Canvas, pour montrer les animations réelles du jeu.
  const recording=await page.evaluate(async()=>{
    const stream=document.querySelector('canvas').captureStream(30),chunks=[];
    const recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:2500000});
    const done=new Promise(resolve=>{recorder.onstop=async()=>{
      const bytes=new Uint8Array(await new Blob(chunks,{type:'video/webm'}).arrayBuffer());
      let b='';for(let i=0;i<bytes.length;i+=8192)b+=String.fromCharCode(...bytes.subarray(i,i+8192));resolve(btoa(b));
    };});
    recorder.ondataavailable=e=>chunks.push(e.data);recorder.start();
    const jumping=setInterval(()=>__game.jump(),1500);
    await new Promise(resolve=>setTimeout(resolve,5500));clearInterval(jumping);recorder.stop();
    const result=await done;stream.getTracks().forEach(t=>t.stop());return result;
  });
  fs.writeFileSync('artifacts/noel-animation.webm',Buffer.from(recording,'base64'));
  await page.evaluate(()=>{
    __game.S.n=150;
    while(__game.S.t<88){__game.S.n=Math.max(150,__game.S.n);__game.step(1/60);}
    __game.S.o.push({k:'train',d0:35,t:1.95,dir:1,x:0});
  });
  await page.screenshot({path:'artifacts/noel-boss-desktop.png'});
  await page.setViewportSize({width:844,height:390});await page.reload();await page.waitForTimeout(900);
  await page.screenshot({path:'artifacts/noel-menu-paysage.png'});
  const cta = await page.getByRole('button',{name:/Sauver Noël/}).boundingBox();
  if(cta.y<0||cta.y+cta.height>390)throw Error('Bouton hors du cadre paysage');
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();await page.waitForTimeout(500);
  if(await page.evaluate(()=>MotionFX.time)!==0)throw Error('Mouvement réduit');
  await page.getByRole('button',{name:/Sauver Noël/}).click();
  await page.evaluate(()=>{__game.S.n=0;__game.step(1/60);});
  await page.waitForFunction(()=>!document.getElementById('end').hidden);
  await page.getByRole('button',{name:'Rejouer',exact:true}).click();
  if(await page.evaluate(()=>__game.S.n)!==8)throw Error('Rejouer Noël');
  if(errors.length)throw Error(errors.join('\n'));
  console.log(JSON.stringify({passed:true,checks:['atlas et panorama','menu mobile DPR 2','saut clavier/bouton','pause visuelle complète','obstacles et armes','capture animée','mouvement réduit','fin/rejouer','aucune erreur JavaScript']},null,2));
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1);});
