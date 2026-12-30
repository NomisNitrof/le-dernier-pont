// Mesure de la difficulté au pilote automatique : victoires, lutins restants, coups reçus, annulés et lutins perdus.
// Usage : node scripts/essai-difficulte.cjs [dossier du jeu] [parties par cas] [routes] [étapes, 0 à 5] [pilotes]
// Tirages à graine fixe : le même code redonne le même résultat. À 30 parties, un écart de victoires de moins de 5 ou 6 peut n'être que du hasard.
// Exemple : node scripts/essai-difficulte.cjs . 10 cime3,foret3 4 immobile,humain,habile
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(process.argv[2]||'.'),N=+process.argv[3]||30,routes=(process.argv[4]||'cime3,cime1,foret3,neige3,glace3').split(','),stages=(process.argv[5]||'4').split(',').map(Number);
(async()=>{const srv=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]));f.startsWith(root+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()?(r.setHeader('content-type',{'.html':'text/html','.js':'text/javascript','.css':'text/css'}[path.extname(f)]||'application/octet-stream'),r.end(fs.readFileSync(f))):(r.statusCode=404,r.end())}).listen(0,'127.0.0.1');
const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://127.0.0.1:${srv.address().port}/aventure.html?h=noel`);await p.waitForTimeout(500);
await p.evaluate(()=>{
 persist=()=>{};showEnd=()=>{};sfx=()=>{};window.st={};let src='autre';
 const L=loseSoldiers,O=obstacleHit,Ru=stepRule;
 loseSoldiers=(k,h)=>{const s=st[src]=st[src]||{coups:0,annules:0,perdus:0};const n=S.n;L(k,h);s.coups++;if(S.n===n)s.annules++;s.perdus+=n-S.n};
 obstacleHit=k=>{src='obstacle';const s=st.obstacle=st.obstacle||{coups:0,annules:0,perdus:0},c=s.coups;O(k);if(s.coups===c){s.coups++;s.annules++}src='autre'};
 stepRule=d=>{src='regle';Ru(d);src='autre'};
 window.prof=k=>{const s=freshSave();for(const r of ROUTES)s.stage[r.id]=5;for(const r of ROUTES)if(!r.world)s.stage[r.id]=6;for(const q in s.keys)s.keys[q]=2;
  const P={fort:{l:45,g:11,w:3,e:600,c:200,t:3},normal:{l:24,g:6,w:2,e:160,c:40,t:1}}[k];
  s.lvl=P.l;for(const q in s.gear)s.gear[q]=P.g;for(const q in s.weapons)s.weapons[q]=P.w;for(const q in s.use)s.use[q]=MAST[q].base*(k==='fort'?60:12);s.use.esquive=P.e;s.use.egide=P.c;s.talents.endurance=P.t;s.talents.ressort=1;return s};
 window.run=(route,stage,pr,bot)=>{SAVE=prof(pr);S=null;start(route,stage);mode='sim';st={};const dt=1/60;let seen=new Map();
  while(!S.over&&S.t<200){
   if(bot!=='immobile'){const hu=bot==='humain';let tx=null;const R=squadR();
    // rochers : reaction .4 s, va au point sûr le plus proche
    const rk=((S.rule||{}).rocks||[]).filter(k=>k.x!=null&&k.t>(hu?.65:.35)&&!k.dead).slice(0,hu?1:9);const need=RULE.cime.r+R*.6+.06;
    if(rk.length){let best=9;for(let x=-.88;x<=.88;x+=.04)if(rk.every(k=>Math.abs(k.x-x)>need)&&Math.abs(x-S.x)<best){best=Math.abs(x-S.x);tx=x}}
    let jumpNow=false;for(const o of S.o){const d=(o.d??99)-S.y;if(o.k==='wo'&&o.ob.kind==='row'&&d>0&&d<25&&tx==null)tx=o.gx;if((o.k==='log'||o.k==='esc'||o.k==='trou'||(o.k==='wo'&&o.ob.kind==='bar'))&&!o.hit&&d>0&&d<ADV*S.jumpT*(hu?(o.er??=Math.random()<.12?-1:.5+(Math.random()-.5)*.3):.5))jumpNow=true;
      if(o.k==='train'&&o.t>.5&&o.t<2.6)S.ty=o.d0>12?o.d0-8:o.d0+8}
    for(const e of S.ep)if(tx==null&&e.d-S.y<25&&Math.abs(e.tx-S.x)<R+.12)tx=e.tx>0?e.tx-R-.16:e.tx+R+.16;
    if(jumpNow)jump();
    if(tx==null){let g=S.g.find(g=>g.d-S.y<30&&g.d>S.y);if(g){const v=s=>s.type==='sol'?s.val:s.type==='x2'?15:5;tx=v(g.sides[0])>v(g.sides[1])?-.4:.4}else if(S.route.world==='glace')tx=.4*Math.sin(S.t*1.2);else if(S.route.world==='neige'){const f=(S.rule||{fires:[]}).fires.find(f=>f.d<50);tx=f?f.x:0}else tx=0}
    if(hu){if(!(S.pt>S.t)){S.pt=S.t+.25;S.px=tx}tx=S.px}const v=2.2*dt;S.tx+=clamp(tx-S.tx,-v,v)}
   step(dt)}
  const o={win:S.over&&S.over.why==='win',n:Math.max(0,S.n),pct:Math.min(1,S.scroll/S.L),st:JSON.parse(JSON.stringify(st)),lost:S.lost};S.mg.forEach(m=>m.el.remove());mode='menu';return o};
});
for(const r of routes)for(const sg of stages)for(const pr of ['fort','normal'])for(const bot of (process.argv[6]||'immobile,humain,habile').split(',')){
 const o=await p.evaluate(([r,sg,pr,bot,N])=>{let g=1;Math.random=()=>{g=g+0x6D2B79F5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const a=[];for(let i=0;i<N;i++)a.push(run(r,sg,pr,bot));return a},[r,sg,pr,bot,N]);
 const m=f=>(o.reduce((s,x)=>s+f(x),0)/N).toFixed(1),q=(k,f)=>m(x=>(x.st[k]||{})[f]||0);
 console.log(`${r} e${sg+1} ${pr.padEnd(6)} ${bot.padEnd(8)} gagne ${o.filter(x=>x.win).length}/${N} avance ${m(x=>100*x.pct)}% fin ${m(x=>x.n)} | `+['regle','obstacle','autre'].map(k=>`${k}: ${q(k,'coups')} coups, ${q(k,'annules')} annulés, −${q(k,'perdus')}`).join(' | '))}
await b.close();srv.close()})();
