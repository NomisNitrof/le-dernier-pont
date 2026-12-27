/* Habillage de l'aventure. Les achats, talents et sauvegardes restent dans aventure.html. */
const EXPEDITION = {
  bois:{number:'01',difficulty:'Douce',color:'#e5bb7d',verb:'Explorer les bois',symbol:'♧'},
  village:{number:'02',difficulty:'Animée',color:'#ef9fb0',verb:'Entrer au village',symbol:'⌂'},
  lac:{number:'03',difficulty:'Rapide',color:'#9bdded',verb:'Traverser le lac',symbol:'◇'},
  mont:{number:'04',difficulty:'Exigeante',color:'#ddc7fa',verb:'Gravir le col',symbol:'✧'}
};
// Atlas des panoramas : découpage seulement au rendu, sans charger trois fichiers.
const routePanorama = new Image(), routeBackdrops = {};
routePanorama.onload = () => {
  const width = routePanorama.naturalWidth / 3;
  for (const [id,column] of [['bois',0],['lac',1],['mont',2]])
    routeBackdrops[id] = {image:routePanorama,x:column*width,width};
};
if (SKIN.routePanoramas) routePanorama.src = SKIN.routePanoramas;
function getAdventureBackdrop(){return S ? routeBackdrops[S.route.like||S.route.id] || null : null;}
const THREAT_MARKS = {
  mini:{color:'#b2e8d3',path:'M-4-1a1 1 0 1 0 2 0 1 1 0 0 0-2 0M2-1a1 1 0 1 0 2 0 1 1 0 0 0-2 0M-1 3a1 1 0 1 0 2 0 1 1 0 0 0-2 0'},
  explosif:{color:'#ffb29a',path:'M0-5 1-2 4-4 3-1 6 0 3 1 4 4 1 3 0 6-1 3-4 4-3 1-6 0-3-1-4-4-1-2Z'},
  lanceur:{color:'#ffdc9c',path:'M-5 4 4-4M-1-4H4V1M-5 0v4h4'},
  blinde:{color:'#c4e5f5',path:'M0-5 4-3V1Q4 4 0 6-4 4-4 1V-3ZM-2 0 0 2 3-1'}
};
for(const mark of Object.values(THREAT_MARKS))mark.shape=new Path2D(mark.path);
function drawThreatMark(z,X,Y,u){
  const style=THREAT_MARKS[z.type];if(!style||u<20)return;
  const r=Math.max(5,u*.12),bx=X+u*.4,by=Y-u*1.02;
  ctx.save();ctx.translate(bx,by);ctx.scale(r/8,r/8);
  ctx.fillStyle='#06202de8';ctx.strokeStyle=style.color;ctx.lineWidth=1;
  ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();ctx.stroke();
  ctx.lineWidth=1.15;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(style.shape);ctx.restore();
}
function renderMap(){
  if(!w2Open())selWorld='base';
  const RT=ROUTES.filter(r=>(r.world||'base')===selWorld),art=selWorld==='base'?null:WART[selWorld]||{};if(!RT.some(r=>r.id===selRoute))selRoute=RT[0].id;
  let h='<svg id="mapSvg" class="world-'+selWorld+'" viewBox="0 0 400 340" role="group" aria-label="Carte des quatre régions">'
    +'<defs><linearGradient id="mapShade" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#061d2b" stop-opacity=".08"/><stop offset="1" stop-color="#061d2b" stop-opacity=".4"/></linearGradient><radialGradient id="nodeFill"><stop stop-color="#234b54"/><stop offset="1" stop-color="#071c2a"/></radialGradient></defs>'
    +(art?(art.map||'<rect width="400" height="340" fill="#101822"/><image class="map-img fallback" href="'+SKIN.map+'" width="400" height="340" preserveAspectRatio="xMidYMid slice"/>'):'<image class="map-img" href="'+SKIN.map+'" width="400" height="340" preserveAspectRatio="xMidYMid slice"/>')+'<rect width="400" height="340" fill="url(#mapShade)"/>';
  for(const r of RT){
    const [p,c]=MAPP[r.id],d=`M${MAPP.hub[0]} ${MAPP.hub[1]} Q${c[0]} ${c[1]} ${p[0]} ${p[1]}`,on=r.id===selRoute,best=Math.round((SAVE.best[r.id]||0)*100);
    h+=(on?`<path class="route-glow" d="${d}" fill="none" stroke="#ffd98a" stroke-width="13" stroke-linecap="round"/>`:'')+`<path d="${d}" fill="none" stroke="#03141f99" stroke-width="${on?8:6}"/><path class="route-thread ${on?'selected':'idle'}" d="${d}" fill="none" stroke="${on?'#fff1c9':'#dbecedaa'}" stroke-width="${on?3.5:2}"/>`
      +`<path class="prog" data-r="${r.id}" d="${d}" pathLength="100" fill="none" stroke="${EXPEDITION[r.id].color}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${best} 100"/>`;
  }
  h+='<g id="lockMarks"></g><g aria-hidden="true"><circle cx="200" cy="296" r="17" fill="#102d38" stroke="#ffe2a3" stroke-width="1.5"/><path d="M190 300v-9l10-8 10 8v9z" fill="#bb5a55"/><path d="M188 291l12-10 12 10" fill="none" stroke="#fff3ce" stroke-width="2"/><text x="200" y="326" class="map-label" text-anchor="middle">'+(art&&art.base||TXT.base)+'</text></g>';
  for(const r of RT){
    const p=MAPP[r.id][0],on=r.id===selRoute,best=Math.round((SAVE.best[r.id]||0)*100),col=EXPEDITION[r.id].color;
    h+=`<g class="dest" data-route="${r.id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${r.name}, record ${best} %"><rect x="${p[0]-55}" y="${p[1]-29}" width="110" height="86" rx="5" fill="transparent"/>`
      +(on?`<circle class="node-halo" cx="${p[0]}" cy="${p[1]}" r="27" fill="none" stroke="#ffe5af" stroke-width="1"/>`:'')
      +`<g class="map-node"><circle class="node-disc" cx="${p[0]}" cy="${p[1]}" r="20" fill="url(#nodeFill)" stroke="${on?'#ffe4a6':col}" stroke-width="${on?2.5:1.3}"/><use href="#i-${r.res}" x="${p[0]-11}" y="${p[1]-11}" width="22" height="22"/></g>`
      +`<rect x="${p[0]-55}" y="${p[1]+25}" width="110" height="31" rx="4" fill="#061d2be8" stroke="${on?'#f4d7a077':'#c2dfda33'}" stroke-width=".6"/><text x="${p[0]}" y="${p[1]+38}" class="map-label" text-anchor="middle">${r.name}</text><text x="${p[0]}" y="${p[1]+51}" class="map-record" text-anchor="middle">${SAVE.stage[r.id]>=STAGES?'Route terminée':'Étape '+(SAVE.stage[r.id]+1)+' sur '+STAGES}</text></g>`;
  }
  $('mapBox').innerHTML=h+'</svg><div class="map-legend"><span><i></i>Choisis une destination</span><span><i></i>La progression est conservée</span></div>';
  if(!w2Open())$('mapBox').insertAdjacentHTML('beforeend','<div class="world-switch locked" aria-hidden="true">'+TXT.w2.locked+' · '+ROUTES.filter(r=>!r.world&&SAVE.stage[r.id]>=STAGES).length+'/4</div>');
  let wt=$('worldTabs');
  if(w2Open()){
    if(!wt){$('mapBox').insertAdjacentHTML('beforebegin','<div id="worldTabs" role="group" aria-label="Choisir un monde"></div>');wt=$('worldTabs');}
    wt.innerHTML=['base',...Object.keys(WORLDS)].map(w=>{const done=ROUTES.filter(r=>(r.world||'base')===w).every(r=>SAVE.stage[r.id]>=STAGES);return `<button type="button" data-world="${w}" class="${w===selWorld?'on':''}" aria-pressed="${w===selWorld}">${w==='base'?'':ico(WORLDS[w].res)}<span>${TXT.worlds[w]}</span>${done?'<i>✓</i>':''}</button>`;}).join('');
  }else if(wt)wt.remove();
  document.body.dataset.world=selWorld;
  if(w2Open()&&!SAVE.w2&&!$('w2Intro'))$('menu').insertAdjacentHTML('beforeend','<div id="w2Intro" role="dialog" aria-label="'+TXT.w2.name+'"><div><small>'+TXT.w2.name+'</small><h2>'+TXT.w2.title+'</h2><p>'+TXT.w2.text+'</p><button type="button" class="big" id="bW2Go">'+TXT.w2.go+' →</button></div></div>');
  if(SAVE.w2&&$('w2Intro'))$('w2Intro').remove();
  let marks='';
  document.querySelectorAll('#mapSvg .prog').forEach(pa=>{
    const r=ROUTES.find(x=>x.id===pa.dataset.r),len=pa.getTotalLength();
    LOCKS.forEach((f,i)=>{const p=pa.getPointAtLength(len*f),ok=SAVE.keys[r.key]>i;
      marks+=`<g><circle cx="${p.x}" cy="${p.y}" r="6" fill="${ok?'#416957':'#503f42'}" stroke="${ok?'#b0e5c6':'#dab69a'}" stroke-width="1"/><path d="M${p.x-2} ${p.y-1}v-2a2 2 0 0 1 4 0v2m-4 0h4v4h-4z" fill="none" stroke="#f3dfbb" stroke-width=".9"/></g>`;
    });
  });
  $('lockMarks').innerHTML=marks;
  const r=ROUTES.find(x=>x.id===selRoute),e=EXPEDITION[r.id],best=Math.round((SAVE.best[r.id]||0)*100),key=KEYS[r.key],kl=SAVE.keys[r.key],done=SAVE.stage[r.id],cur=selStage==null?Math.min(done,STAGES-1):Math.min(selStage,done,STAGES-1),need=STAGE_LOCK[cur],locked=kl<need;
  $('routeCard').style.setProperty('--route-color',e.color);
  $('routeCard').innerHTML=guideHTML(r,cur,done,locked)+`<div class="route-eyebrow">${art&&art.name?art.name:'Expédition '+e.number}<span>${e.difficulty}</span></div><h3>${r.name}</h3><p>${r.txt}</p>`
    +`<div class="resource-reward">${ico(r.res)}<div><small>Ressource de la région</small><b>${RES[r.res].n}</b></div></div>`
    +`<div class="route-progress">Étapes franchies <b>${Math.min(done,STAGES)} sur ${STAGES}</b></div>`
    +`<div class="stage-row" role="group" aria-label="Choisir une étape">${Array.from({length:STAGES},(_,i)=>`<button type="button" class="stage-chip${i<done?' done':''}${i===cur?' on':''}${STAGE_BOSS[i]?' boss':''}" data-stage="${i}" ${i>done?'disabled':''} aria-pressed="${i===cur}" aria-label="Étape ${i+1}${STAGE_BOSS[i]?', boss':''}${i<done?', franchie':i>done?', pas encore ouverte':''}"><b>${done>=STAGES&&i===STAGES-1?'∞':i+1}</b><small>${done>=STAGES&&i===STAGES-1?'Sans fin':i<done?'✓ Fait':STAGE_BOSS[i]?'◇ Boss':i===cur?'Choisie':i>done?'À venir':'Ouverte'}</small></button>`).join('')}</div>`
    +(locked?`<div class="route-lock"><b>Étape ${cur+1} · Verrouillée</b>${key.n} niv. ${need} : à fabriquer à l’atelier avec des ${RES[key.cost[0]].n.toLowerCase()} et des ${RES[key.cost[1]].n.toLowerCase()}</div>`
      :`<div class="route-lock open"><b>${done>=STAGES&&cur===STAGES-1?'Route terminée':'Étape '+(cur+1)+(STAGE_BOSS[cur]?' · Boss':'')}</b>${done>=STAGES&&cur===STAGES-1?'Sans fin : jusqu’où tiendras-tu ?'+(SAVE.far[r.id]?' Record : '+SAVE.far[r.id]+' m':''):cur<done?'Déjà franchie : à rejouer pour du butin':'Environ une minute et demie'}</div>`)
    +`<p class="dim">${SAVE.runs===0?'Chaque essai rapporte de l’expérience et des ressources. Reviens à l’atelier pour aller plus loin.':'Tes ressources et ton expérience sont gardées, même si la troupe est dispersée.'}</p>`
;
  // le bouton central de la barre du bas lance l'étape choisie ; verrouillée, il mène au magasin
  const go=$('bGo');go.setAttribute('aria-disabled',String(locked&&tab==='carte'));go.classList.toggle('locked',locked&&tab==='carte');
  $('navGo').textContent=tab!=='carte'?'Carte':locked?'Clé manquante':done>=STAGES&&cur===STAGES-1?'Partir · sans fin':'Partir · étape '+(cur+1);
  go.setAttribute('aria-label',tab!=='carte'?'Retour à la carte':locked?'Clé manquante : ouvrir le magasin':e.verb+', étape '+(cur+1));
}
function itemMark(text){
  const paths={
    '♡':'M12 20S3 14 3 8a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 6-9 12-9 12Z',
    '◉':'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
    '▣':'M5 8h14v13H5ZM9 8V5h6v3M5 13h14M10 12v3h4v-3',
    '♧':'M12 21V9M12 16C4 16 3 8 3 8s8 0 9 8ZM12 12c0-7 8-9 8-9s1 8-8 9Z',
    '✧':'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z',
    '↟':'M6 20V9m0 0-4 4m4-4 4 4M16 20V3m0 0-4 4m4-4 4 4',
    '●':'M20 12a8 8 0 1 0-16 0 8 8 0 0 0 16 0ZM7 9l2-2',
    '❄':'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3',
    '≈':'M3 8c4-7 6 7 10 0s6 0 8 0M3 16c4-7 6 7 10 0s6 0 8 0',
    '↝':'M3 16c5 0 3-8 8-8s3 8 10 8M17 12l4 4-4 4',
    '✦':'M12 3v18M3 12h18M6 6l12 12M6 18 18 6',
    '♙':'M9 6a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM5 21v-4a7 7 0 0 1 14 0v4Z'
  };
  const icon=paths[text]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[text]}"/></svg>`:text;
  return `<span class="item-mark" aria-hidden="true">${icon}</span>`;
}
function renderChef(){
  const st=stats();
  let h=`<div class="chef-hero"><div class="chef-portrait" aria-hidden="true"></div><div><div class="route-eyebrow">${TXT.chefRole}</div><h3>${TXT.chefTitle}</h3><div class="chef-stats">`
    +[[SAVE.lvl,'niveau'],['×'+st.dmg.toFixed(2),'force'],[st.rate.toFixed(1)+'/s','cadence'],[Math.round(st.miss*100)+' %','ratés'],[st.n,TXT.unit],[st.slots,'sacoche']].map(x=>`<span><b>${x[0]}</b>${x[1]}</span>`).join('')
    +`</div></div></div><div class="chef-columns"><div class="card"><div class="section-heading"><h2>Talents</h2><small>${SAVE.pts} point${SAVE.pts>1?'s':''} à placer</small></div><p class="dim">Un point par niveau. Choisis comment faire grandir ta troupe.</p>`;
  const glyph={endurance:'♡',oeil:'◉',sacoche:'▣',glaneur:'♧',erudit:'✧',ressort:'↟'};
  for(const k in TALENTS){const t=TALENTS[k],l=SAVE.talents[k];
    h+=`<div class="rowi">${itemMark(glyph[k])}<div class="tx"><b>${t.n}</b>${pips(l,t.max)}<span>${t.fx}</span></div><button class="buy" type="button" data-talent="${k}" ${SAVE.pts>0&&l<t.max?'':'disabled'}>${l>=t.max?'Maximum':'+1 rang'}</button></div>`;
  }
  h+='</div><div class="card"><div class="section-heading"><h2>Maîtrises</h2><small>Gagnées en jouant</small></div><p class="dim">Chaque utilisation fait progresser tes compétences.</p>';
  const mg={boule:'●',missile:'❄',laser:'≈',bomb:'◉',onde:'∿',eclair:'ϟ',egide:'∩',brasier:'♨',esquive:'↝',collecte:'✦'};
  for(const k in MAST){if(!w2Has(MAST[k]))continue;const m=MAST[k],l=mastLevel(k),a=mastNeed(k,l),b=mastNeed(k,l+1),f=l>=10?1:(SAVE.use[k]-a)/(b-a);
    h+=`<div class="rowi">${itemMark(mg[k])}<div class="tx"><b>${m.n}</b><em>niv. ${l}</em><span>${m.fx}</span><div class="mbar"><div style="width:${Math.round(clamp(f,0,1)*100)}%"></div></div></div></div>`;
  }
  $('tab-chef').innerHTML=h+'</div></div><button class="link" type="button" id="bReset">Recommencer à zéro</button><p class="dim mesure-note">Le jeu compte les parties de façon anonyme (étape atteinte, durée) pour régler la difficulté. Aucun nom ni courriel. <button class="link" type="button" id="bMesure">'+(MESURE.off()?'Réactiver la mesure':'Ne pas compter mes parties')+'</button></p>';
}
function renderAtelier(){
  let h='<div class="workshop-banner"><div class="workshop-seal" aria-hidden="true">✧</div><div><h3>'+TXT.workshop+'</h3><p>Transforme tes trouvailles en nouvelles possibilités.</p></div></div><div class="workshop-grid"><div class="card"><div class="section-heading"><h2>Équipement</h2></div><p class="dim">Des améliorations pour chaque départ.</p>';
  const glyph={force:'✦',cadence:'↟',precision:'◉',troupe:'♙'};
  for(const k in GEAR)h+=`<div class="rowi">${itemMark(glyph[k])}<div class="tx"><b>${GEAR[k].n}</b><em>niv. ${SAVE.gear[k]}</em><span>${GEAR[k].fx} par niveau</span></div>${buyBtn('gear',k)}</div>`;
  h+='</div><div class="card"><div class="section-heading"><h2>Armes de départ</h2></div><p class="dim">Jusqu’à trois niveaux par arme.</p>';
  const arms={missile:'❄',laser:'≈',bomb:'●',onde:'∿',eclair:'ϟ',egide:'∩',brasier:'♨'};
  for(const k in ARMS)if(w2Has(ARMS[k]))h+=`<div class="rowi">${itemMark(arms[k])}<div class="tx"><b>${WEAPON[k]}</b>${pips(SAVE.weapons[k],3)}<span>${SAVE.weapons[k]?'Active dès le départ':TXT.armHint}</span></div>${buyBtn('weapons',k)}</div>`;
  h+='</div><div class="card"><div class="section-heading"><h2>Clés des régions</h2></div><p class="dim">Le niveau 1 ouvre les étapes 3 et 4, le niveau 2 les étapes 5 et 6.</p>';
  for(const k in KEYS){const r=ROUTES.find(r=>r.id===KEYS[k].route);if(r.world&&!w2Open())continue;
    h+=`<div class="rowi">${itemMark(ico(r.res))}<div class="tx"><b>${KEYS[k].n}</b>${pips(SAVE.keys[k],2)}<span>${r.name}</span></div>${buyBtn('keys',k)}</div>`;
  }
  $('tab-atelier').innerHTML=h+'</div></div>';
}

/* Reliefs latéraux et matière de piste propres à chaque route. */
function drawAdventureRegion(){
  if(!S||SKIN.id!=='noel')return;
  const id=S.route.like||S.route.id,t=MotionFX.time;
  if(id==='lac'){
    ctx.save();ctx.fillStyle='#4fbddd22';quad(-1,1,FAR,-14);
    for(let i=0;i<18;i++){
      const d=((i*9-S.scroll)%160+160)%160-10,s=sc(d),X=px(winterNoise(i+44)*1.5-.75,s),Y=py(s);
      winterLine(X,Y,X+20*s,Y+5*s,'#e8ffff55',.8*s);winterLine(X+20*s,Y+5*s,X+9*s,Y+13*s,'#77d1e866',s);
    }ctx.restore();
  }
  for(let i=0;i<16;i++){
    const d=((i*10.5-S.scroll)%168+168)%168-8,s=sc(d),side=i%2?1:-1,X=px(side*(1.28+winterNoise(i)*.25),s),Y=py(s),u=half*.29*s;
    if(id==='bois'){
      ctx.drawImage(SPR.walker[i%3][1].off,X-u*.6,Y-u*1.42,u*1.2,u*1.5);
      MotionFX.spark(X,Y-u*1.28,3*s,i,'#ffe2ad');
    }else if(id==='lac'){
      const q=ctx.createLinearGradient(X-u*.2,Y-u, X+u*.2,Y);q.addColorStop(0,'#d9ffff');q.addColorStop(.4,'#7bd7efcc');q.addColorStop(1,'#357ea799');
      ctx.fillStyle=q;ctx.beginPath();ctx.moveTo(X-u*.25,Y);ctx.lineTo(X-u*.12,Y-u*.9);ctx.lineTo(X+u*.18,Y-u*1.15);ctx.lineTo(X+u*.3,Y-u*.2);ctx.lineTo(X+u*.1,Y);ctx.fill();
      winterLine(X-u*.12,Y-u*.9,X+u*.1,Y,'#efffffaa',s);MotionFX.spark(X+u*.16,Y-u*1.1,4*s,i,'#d3ffff');
    }else if(id==='mont'){
      continue; // Les rochers sont dessinés par drawMontRoad, le panorama porte les grands reliefs.
    }else{
      const r=18*s;ctx.drawImage(GLOW_WARM,X-r,Y-u*.6-r,r*2,r*2);
      winterLine(X,Y,X,Y-u*.6,'#365568',3*s);ctx.fillStyle='#ffe8b3';ctx.fillRect(X-3*s,Y-u*.6,6*s,8*s);
    }
  }
  if(id==='mont'&&!reduced){ctx.strokeStyle='#edfcff33';ctx.lineWidth=.7;for(let i=0;i<18;i++){const y=(winterNoise(i+11)*H+t*26)%H,x=(winterNoise(i+5)*W-t*45)%W;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+35,y-4);ctx.stroke();}}
}

function drawPickup(it){
  const s=sc(it.d),u=half*.17*s,X=px(it.x,s),bob=reduced?0:.18*Math.sin(MotionFX.time*4+it.ph),Y=py(s)-u*(.7+bob);
  ctx.drawImage(SHADOW,X-u*.5,py(s)-u*.12,u,u*.28);
  ctx.save();ctx.globalAlpha=.55;ctx.drawImage(GLOW_SNOW,X-u*1.1,Y-u*1.1,u*2.2,u*2.2);ctx.restore();
  ctx.save();ctx.translate(X,Y);ctx.rotate(reduced?0:Math.sin(MotionFX.time*2+it.ph)*.08);
  ctx.drawImage(RES_SPR[S.route.res],-u/2,-u/2,u,u);ctx.restore();
  MotionFX.spark(X+u*.3,Y-u*.35,u*.14,it.ph);
}
function drawWall(w){
  const s=sc(w.d),Y=py(s),h=half*.72*s,x0=px(-1.03,s),x1=px(1.03,s),width=x1-x0,ok=SAVE.keys[S.route.key]>=w.lvl;
  const rgb=ok?'133,236,211':'228,166,157';
  ctx.save();ctx.globalAlpha=.5;ctx.drawImage(ok?GLOW_CYAN:GLOW_WARM,(x0+x1)/2-h,Y-h*1.25,h*2,h*2);ctx.restore();
  const ice=ctx.createLinearGradient(0,Y-h,0,Y);ice.addColorStop(0,`rgba(${rgb},.65)`);ice.addColorStop(1,`rgba(${rgb},.12)`);
  ctx.fillStyle=ice;ctx.strokeStyle=ok?'#c9fff2':'#f5d0b6';ctx.lineWidth=1.5*s;
  ctx.beginPath();ctx.moveTo(x0,Y);ctx.lineTo(x0,Y-h*.9);ctx.lineTo(x0+width*.07,Y-h);ctx.lineTo(x1-width*.07,Y-h);ctx.lineTo(x1,Y-h*.9);ctx.lineTo(x1,Y);ctx.closePath();ctx.fill();ctx.stroke();
  for(let i=0;i<7;i++){
    const X=x0+width*(i+.5)/7;
    winterLine(X,Y-h*.05,X+width*.025,Y-h*.92,`rgba(${rgb},.28)`,Math.max(1,4*s));
  }
  const fs=Math.max(9,h*.17),cx0=(x0+x1)/2;
  ctx.textAlign='center';ctx.font=`700 ${fs}px ${FB}`;ctx.fillStyle='#082333';
  rr(ctx,cx0-width*.29,Y-h*.73,width*.58,h*.3,3*s);ctx.fill();
  ctx.fillStyle=ok?'#bcf7df':'#ffe0af';ctx.fillText((ok?'PASSAGE OUVERT':'PASSAGE SCELLÉ')+' · '+w.lvl,cx0,Y-h*.53);
  if(h>35){ctx.font=`700 ${h*.105}px ${FB}`;ctx.lineWidth=3*s;ctx.strokeStyle='#163343';const text=KEYS[S.route.key].n+' · niveau '+w.lvl;ctx.strokeText(text,cx0,Y-h*.29);ctx.fillStyle='#fff0d2';ctx.fillText(text,cx0,Y-h*.29);}
  MotionFX.spark(x0+width*.07,Y-h,5*s,w.lvl);MotionFX.spark(x1-width*.07,Y-h,5*s,w.lvl+2);
}
