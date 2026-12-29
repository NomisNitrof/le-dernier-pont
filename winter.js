/* La Nuit des sapins — décor et sprites. Simulation d'origine conservée. */
const WINTER_SKIN = typeof SKIN === 'undefined' ? {panorama:'assets/winter-village.png',atlas:'assets/elves-firs.png',cuts:[0,.235,.472,.679,1]} : SKIN;
const winterPanorama = new Image(); winterPanorama.src = WINTER_SKIN.panorama;
const winterAtlas = new Image();
const winterNoise = n => { const x = Math.sin(n * 127.1 + 41.7) * 43758.5453; return x - Math.floor(x); };
winterAtlas.onload = () => {
  // l'image peut arriver avant que le script principal ait défini SPR : on réessaie une fois la page chargée
  if (typeof SPR === 'undefined') { addEventListener('load', winterAtlas.onload, {once: true}); return; }
  const cuts = WINTER_SKIN.cuts;
  function frames(column, off = false, tint = 0) {
    return [0, 1, 2, 3].map(f => mk(120, 150, 2, g => {
      if (WINTER_SKIN.lueur && column && !off) {   // halo des bougies : dit de loin quel sapin reste à éteindre
        const q = g.createRadialGradient(60, 74, 4, 60, 74, 62); q.addColorStop(0, 'rgba(255,214,130,.8)'); q.addColorStop(.5, 'rgba(250,175,80,.34)'); q.addColorStop(1, 'rgba(245,160,60,0)');
        g.fillStyle = q; g.fillRect(0, 0, 120, 150);
      }
      g.save(); g.translate(60, 142); g.rotate(SWAY[f] * .003);
      g.drawImage(winterAtlas, cuts[column] * winterAtlas.width, 0, (cuts[column + 1] - cuts[column]) * winterAtlas.width, winterAtlas.height, -54, -142 + (f % 2 ? -1 : 1), 108, 144);
      // éteint ou teinté par un calque, sans ctx.filter : Safari le gère mal selon les versions
      if (off || tint) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = off ? 'rgba(12,18,30,.66)' : tint > 0 ? `rgba(255,200,90,${tint / 160})` : `rgba(120,255,170,${-tint / 160})`; g.fillRect(-60, -150, 120, 160); }
      if (WINTER_SKIN.lueur && column && !off) {   // flammes des bougies, lisibles même tout petit
        g.globalCompositeOperation = 'lighter';
        const feu = (x, y, r) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,244,205,1)'); q.addColorStop(.3, 'rgba(255,196,92,.75)'); q.addColorStop(1, 'rgba(255,140,30,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
        for (const [x, y] of [[-6, -112], [9, -101], [-14, -92], [17, -82], [-3, -84], [-24, -66], [7, -64], [27, -55], [-12, -48], [-34, -42], [17, -38], [36, -34], [-22, -28]]) feu(x, y, 5.2 + (f + x & 1));
        feu(0, -130, 11);
      }
      g.restore();
    }));
  }
  function tree(column, tint = 0) { const lit = frames(column, false, tint), off = frames(column, true); return lit.map((img, i) => ({lit:img, off:off[i]})); }
  SPR.soldier = frames(0); SPR.walker = [tree(1), tree(1, 15), tree(1, -12)];
  SPR.runner = [tree(2)]; SPR.brute = [tree(3)]; SPR.boss = [tree(3), tree(3, 22), tree(3, -14)];
};
winterAtlas.src = WINTER_SKIN.atlas;
// iOS peut vider les images préparées (retour d'arrière-plan, mémoire) : on vérifie qu'un lutin a encore des pixels, sinon on les refait
function winterSpritesOk() {
  try { const c = SPR.soldier[0], d = c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data; return d[3] > 0; } catch (e) { return true; }
}
function winterHeal() { if (typeof SPR !== 'undefined' && winterAtlas.complete && winterAtlas.naturalWidth && !winterSpritesOk()) { if (typeof WHITE !== 'undefined') WHITE.clear(); winterAtlas.onload(); if (typeof DIAG !== 'undefined') DIAG.errs.push('images refaites'); } }
setInterval(winterHeal, 2000);
addEventListener('pageshow', winterHeal); document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(winterHeal, 100); });

function winterLine(x0, y0, x1, y1, color, width) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
}
function drawScene() {
  const sf = sc(FAR), yf = py(sf), sb = (H - hor) / (base - hor), scroll = S ? S.scroll : 0, t = MotionFX.time;
  ctx.fillStyle = '#143650'; ctx.fillRect(0,0,W,H);
  if (winterPanorama.complete && winterPanorama.naturalWidth) {
    const region = typeof getAdventureBackdrop === 'function' ? getAdventureBackdrop() : null;
    const backdrop = region ? region.image : winterPanorama;
    const sx = region ? region.x : 0, sw = region ? region.width : backdrop.width;
    const cut = Math.round(backdrop.height * .55);
    ctx.drawImage(backdrop, sx, 0, sw, cut, 0, 0, W, yf);
    ctx.drawImage(backdrop, sx, cut, sw, backdrop.height - cut, 0, yf, W, H - yf);
  } else {
    ctx.fillStyle = vgrad(ctx, 0, H, '#0a2349', '#74a9c0'); ctx.fillRect(0,0,W,H);
  }
  // Rubans d'aurore : cinq voiles translucides ondulent sous les étoiles.
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 5; j++) {
    ctx.beginPath();
    for (let i = 0; i <= 30; i++) {
      const x = i * W / 30, y = yf * (.16 + j * .025) + Math.sin(i * .16 + t * .13 + j * .22) * yf * .11;
      if (i) ctx.lineTo(x,y); else ctx.moveTo(x,y);
    }
    ctx.strokeStyle = `rgba(92,255,203,${.018 + j * .004})`; ctx.lineWidth = yf * .045; ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 22; i++) MotionFX.spark(winterNoise(i) * W, winterNoise(i + 91) * yf * .72, 1 + winterNoise(i + 2) * 2, i * 2, '#c5fff1');
  // Chemin de poudreuse : bords bombés, deux ornières et grains scintillants.
  ctx.save();
  ctx.beginPath(); ctx.moveTo(px(-1.1,sf),yf); ctx.lineTo(px(1.1,sf),yf); ctx.lineTo(px(1.1,sb),H); ctx.lineTo(px(-1.1,sb),H); ctx.closePath(); ctx.clip();
  ctx.fillStyle = vgrad(ctx,yf,H,'#90b4ce','#bed5e8'); ctx.fillRect(0,yf,W,H-yf);
  ctx.fillStyle = '#557fa22e'; quad(-.74,-.58,FAR,-14); quad(.58,.74,FAR,-14);
  ctx.fillStyle = '#e8faff7a'; quad(-1.04,-.97,FAR,-14); quad(.97,1.04,FAR,-14);
  for (let i = 0; i < 100; i++) {
    const d = ((i * 1.7 - scroll) % 170 + 170) % 170 - 14, s = sc(d), x = winterNoise(i + 20) * 2 - 1;
    ctx.fillStyle = i % 4 ? '#f4ffff38' : '#426b9a22';
    ctx.fillRect(px(x,s),py(s),(.01 + winterNoise(i) * .04) * half * s, Math.max(.6,s));
    if (!(i % 12)) MotionFX.spark(px(x,s),py(s),2*s,i,'#fff');
  }
  // Marques de pas dans la neige défilante.
  for (let d = FAR - scroll % 8; d > -12; d -= 8) {
    const s = sc(d);
    for (const e of [-1,1]) {
      ctx.fillStyle = '#3b649024'; ctx.beginPath(); ctx.ellipse(px(e * .19,s),py(s) + e * 4 * s,3*s,5*s,.2*e,0,7); ctx.fill();
    }
  }
  ctx.restore();
  // Bornes de sucre d'orge et guirlandes lumineuses en perspective.
  for (const e of [-1,1]) {
    let lastX = null, lastY = 0;
    for (let d = FAR - scroll % 16; d > -14; d -= 16) {
      const s = sc(d), X = px(e * 1.06,s), Y = py(s), h = half * .19 * s, w = 5 * s;
      winterLine(X,Y,X,Y-h,'#dceeff',w+2*s);
      for (let k = 0; k < 4; k++) winterLine(X-w*.35,Y-h*k/4,X+w*.35,Y-h*(k+.5)/4,'#c84d60',Math.max(1,2*s));
      if (lastX !== null) {
        ctx.strokeStyle = '#163c49'; ctx.lineWidth = Math.max(1,s); ctx.beginPath(); ctx.moveTo(lastX,lastY); ctx.quadraticCurveTo((lastX+X)/2,(lastY+Y-h)/2+12*s,X,Y-h); ctx.stroke();
        for (let k = 1; k <= 4; k++) {
          const q = k / 5, lx = lastX + (X-lastX)*q, ly = lastY + (Y-h-lastY)*q + Math.sin(q*Math.PI)*6*s;
          const glow = k % 2 ? GLOW_WARM : GLOW_CYAN, r = 14 * s;
          ctx.globalAlpha = reduced ? .8 : .65 + .25 * Math.sin(t*2+k+d*.05);
          ctx.drawImage(glow,lx-r,ly-r,r*2,r*2); ctx.globalAlpha = 1;
          ctx.fillStyle = k%2 ? '#ffdf91' : '#baffdf'; ctx.beginPath();ctx.arc(lx,ly,Math.max(1,1.8*s),0,7);ctx.fill();
        }
      }
      ctx.drawImage(GLOW_WARM,X-20*s,Y-h-20*s,40*s,40*s);
      ctx.fillStyle='#fff0c0';ctx.beginPath();ctx.arc(X,Y-h,2.5*s,0,7);ctx.fill();
      lastX=X;lastY=Y-h;
    }
  }
  const fog = ctx.createLinearGradient(0,yf-8,0,yf+H*.14); fog.addColorStop(0,'#c5e9f000');fog.addColorStop(.15,'#c5e9f047');fog.addColorStop(1,'#c5e9f000');
  ctx.fillStyle=fog;ctx.fillRect(0,yf-8,W,H*.14+8);
}

function drawSnow() {
  const t = MotionFX.time;
  ctx.save();
  for (let i=0;i<FLAKES.length;i++) {
    const f=FLAKES[i], layer = i%3, r=f.r*(.55+layer*.4);
    const y=((f.y+t*f.v*(.6+layer*.3))%1)*H;
    const x=((f.x+Math.sin(t*.45+f.p)*(.01+layer*.009)+1)%1)*W;
    ctx.globalAlpha=.22+layer*.2;ctx.fillStyle='#f3fcff';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  }
  ctx.globalAlpha=1;
  if(S) for(const o of S.o) if(o.k==='train' && o.x!=null) {
    const s=sc(o.d0),u=half*.34*s,X=px(o.x,s)+o.dir*u*.25,Y=py(s)-u*1.2;
    for(let j=0;j<5;j++){
      const age=(t*.8+j*.2)%1;
      ctx.globalAlpha=(1-age)*.3;ctx.fillStyle='#edf6ff';ctx.beginPath();ctx.arc(X-o.dir*age*u*.7,Y-age*u*1.2,u*(.09+age*.22),0,7);ctx.fill();
    }
  }
  ctx.restore();
}

function drawWinterWelcome() {
  for(let i=0;i<5;i++){
    const z={type:'walker',tint:i/5,x:(i-2)*.3,d:86+(i%2)*13,size:1,hp:1,max:1,wob:MotionFX.time*3+i,flash:0};
    drawZombie(z,false);
  }
  for(let i=0;i<3;i++){
    const s=sc(39+(i===1?4:0)),u=half*CH*s,X=px((i-1)*.19,s),Y=py(s);
    ctx.drawImage(SHADOW,X-u*.42,Y-u*.11,u*.84,u*.24);
    MotionFX.pose(SPR.soldier[Math.floor(MotionFX.time*6+i)&3],X,Y,u,MotionFX.time*6+i);
  }
}
