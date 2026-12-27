/* Bestiaire des nouveaux mondes : un monstre et un obstacle propres à chaque route, même mécanique dans les deux habillages.
   Les dessins et les noms viennent de betes/<monde>.js (WORLD_FX) ; sans eux, un dessin de secours s'affiche.
   Monstre : look = jeu d'images de secours ; hp, spd, size, bite comme les autres ; p = part des apparitions ; puis un comportement.
   Obstacle : bar = se saute (shift : se décale d'un cran au dernier moment ; spawn : cache parfois un ennemi ; late : sort du sol au dernier moment),
   row = ne se saute pas, un seul passage (move : le passage se déplace ; gap : largeur du passage), patch = zone qui dérive et enraye le tir,
   gust = rafale qui pousse la troupe vers un bord. */
const BEST = {
  foret: [
    {mon: {kind: 'split',   look: 'brute',  hp: 3,   spd: 5,   size: 1.15, bite: 2, p: .05,  split: {n: 3, type: 'runner'}},
     obs: {kind: 'bar', shift: true, spawn: .34}},
    {mon: {kind: 'thrower', look: 'walker', hp: 4,   spd: 4,   size: 1.2,  bite: 2, p: .045, stop: [46, 60], aim: 1.6, charge: 11},
     obs: {kind: 'row', move: true, gap: .62}},
    {mon: {kind: 'brood',   look: 'brute',  hp: 14,  spd: 1.8, size: 1.9,  bite: 5, p: .022, brood: {at: [.66, .33, 0], n: 4, type: 'mini'}},
     obs: {kind: 'bar', late: true}}],
  neige: [
    {mon: {kind: 'sleeper', look: 'walker', hp: 2.5, spd: 11,  size: 1.1,  bite: 1, p: .035,  wake: 26},
     obs: {kind: 'bar'}},
    {mon: {kind: 'zigzag',  look: 'runner', hp: 2,   spd: 7,   size: 1,    bite: 2, p: .06,  zig: 1.5},
     obs: {kind: 'row', gap: .8}},
    {mon: {kind: 'aura',    look: 'brute',  hp: 16,  spd: 1.8, size: 2,    bite: 5, p: .02,  aura: .35, burst: {rx: .34, rd: 8, cost: 2}},
     obs: {kind: 'bar'}}],
  glace: [
    {mon: {kind: 'icezig',  look: 'walker', hp: 3,   spd: 2.6, size: 1.2,  bite: 2, p: .05,  armor: {pool: 5, k: .15}, zig: 1.7, free: 8},
     obs: {kind: 'row', gap: .6}},
    {mon: {kind: 'leech',   look: 'runner', hp: 3,   spd: 0,   size: .95,  bite: 1, p: .02,  leech: {every: 3.2, life: 7}},
     obs: {kind: 'bar'}},
    {mon: {kind: 'shy',     look: 'walker', hp: 3,   spd: 5.5, size: 1.15, bite: 3, p: .06,  rise: 20},
     obs: {kind: 'patch', jam: 1.4}}],
  cime: [
    {mon: {kind: 'armored', look: 'brute',  hp: 5,   spd: 2.4, size: 1.6,  bite: 4, p: .035, armor: {pool: 9, k: .1}, split: {n: 3, type: 'runner'}},
     obs: {kind: 'bar', late: true}},
    {mon: {kind: 'bell',    look: 'brute',  hp: 11,  spd: 2.2, size: 1.7,  bite: 4, p: .025, bell: {every: 5, len: 2.2, boost: 1.7, range: 45}},
     obs: {kind: 'gust', push: .9, warn: 1.6, len: 1.5, cost: 2}},
    {mon: {kind: 'leap',    look: 'brute',  hp: 9,   spd: 6,   size: 2,    bite: 3, p: .014,  still: .45, split: {n: 2, type: 'runner'}},
     obs: {kind: 'bar'}}]
};

const bestDef = () => { const r = S.route; return r.world ? BEST[r.world][r.wi] : null; };
function bestArt() { const r = S.route, a = (window.WORLD_FX || {})[r.world], s = a && (a[SKIN.id] || a.noel); return s && !bestArt.off ? s[r.wi] : null; }
HEAVY.bete = 1;

/* ---------- monstres ---------- */
function bestPick() {
  const b = bestDef(); if (!b || S.t < 5 || S.fin) return false;
  const m = b.mon, cap = m.hp >= 10 ? 1 : m.kind === 'leech' ? 1 : 3;
  let n = 0; for (const z of S.z) if (z.type === 'bete' && !z.dead) n++;
  return n < cap && Math.random() < m.p;
}
function bestInit(z, baseHp) {
  const m = bestDef().mon, side = Math.random() < .5 ? -1 : 1, art = bestArt();
  Object.assign(z, {m, look: m.look, hp: baseHp * m.hp * TUNE.crowd, spd: m.spd * rnd(.9, 1.1), size: m.size, r: .05 * m.size, bite: m.bite, mode: 'walk', a: 0, dir: side});
  if (m.armor) { z.arm = z.arm0 = baseHp * m.armor.pool * TUNE.crowd; z.mode = m.kind === 'icezig' ? 'ice' : 'shield'; }
  if (m.kind === 'sleeper') { z.x = side * .9; z.mode = 'sleep'; }
  if (m.kind === 'zigzag') z.mode = 'run';
  if (m.kind === 'thrower') z.stop = rnd(m.stop[0], m.stop[1]);
  if (m.kind === 'leech') { z.d = S.y + 2.5; z.x = clamp(S.x + side * (squadR() + .24), -.95, .95); z.mode = 'float'; z.life = m.leech.life; z.wob = 0; }
  if (m.kind === 'shy') z.mode = 'hidden';
  if (m.kind === 'bell') z.cd = m.bell.every * rnd(.4, 1);
  if (m.kind === 'leap') { z.hitT = -9; z.mode = 'leap'; }
  if (m.brood) z.bi = 0;
  if (!S.seen.bete) { S.seen.bete = 1; S.banner = {text: art ? art.mon.name : TXT.bete[0], sub: art ? art.mon.hint : TXT.bete[1], t: 2.8}; }
}
function bestBrood(z, n, type) {
  const k0 = S.z.length;
  for (let i = 0; i < n; i++) spawnZombie(S.q, z.x, type);
  for (let i = k0; i < S.z.length; i++) { const c = S.z[i]; c.d = z.d + rnd(-1.5, 1.5); c.x = clamp(z.x + rnd(-.2, .2), -.92, .92); }
  splat(z.x, z.d, '#ffffff', 6);
}
// renvoie les dégâts réellement portés
function bestHurt(z, dmg, src) {
  const m = z.m;
  if (z.mode === 'hidden') return 0;
  if (z.arm > 0) {
    z.arm -= dmg; if (src === 'boule') dmg *= m.armor.k;
    if (S.p.length < 200) S.p.push({x: z.x, d: z.d, vx: rnd(-.6, .6), vy: 1.2, h: 1.1, t: 0, life: .25, color: '#cfe6ff'});
    if (z.arm <= 0) { z.mode = m.kind === 'icezig' ? 'run' : 'bare'; if (m.free && z.type !== 'boss') z.spd = m.free; splat(z.x, z.d, '#dff4ff', 10); sfx('pop'); }
  }
  if (m.kind === 'leap') z.hitT = S.t;
  return dmg;
}
function bestDeath(z) {
  const m = z.m;
  if (m.split) bestBrood(z, m.split.n, m.split.type);
  if (m.brood) bestBrood(z, m.brood.n, m.brood.type);
  if (m.burst) { explode(z.x, z.d, m.burst.rx, m.burst.rd, z.max * .4, 'boom'); if (z.d - S.y < 9 && Math.abs(z.x - S.x) < squadR() + m.burst.rx) loseSoldiers(m.burst.cost + Math.floor(2 * qCost())); }
}
function bestTouch(z, R) {
  if (z.d <= S.y + .6 && z.d > S.y - 1.5 && Math.abs(z.x - S.x) < R + z.r) { z.dead = true; splat(z.x, z.d, '#ffffff', 4); loseSoldiers(z.bite); }
  else if (z.d < -9) z.dead = true;
}
// renvoie vrai quand le déplacement a été entièrement traité ici
function bestStep(z, dt, fz, R) {
  const m = z.m, k = m.kind, near = z.d - S.y;
  if (m.brood) while (z.bi < m.brood.at.length - 1 && z.hp / z.max <= m.brood.at[z.bi]) { z.bi++; bestBrood(z, m.brood.n, m.brood.type); }
  if (k === 'sleeper') {
    if (z.mode === 'sleep') { z.d -= ADV * dt; if (near < m.wake) { z.mode = 'run'; sfx('pop'); } if (z.d < -9) z.dead = true; return true; }
    z.x += clamp(S.x - z.x, -1.1 * dt, 1.1 * dt); return false;
  }
  if (k === 'zigzag' || (k === 'icezig' && z.mode === 'run')) {
    z.x += z.dir * m.zig * dt; if (Math.abs(z.x) > .9) { z.x = clamp(z.x, -.9, .9); z.dir = -z.dir; }
    z.d -= (z.spd * fz * (z.slow > 0 ? .45 : 1) + ADV) * dt; bestTouch(z, R); return true;
  }
  if (k === 'thrower') {
    if (z.mode === 'walk' && near <= z.stop) { z.mode = 'aim'; z.a = 0; }
    if (z.mode === 'aim') {
      z.a += dt * fz / m.aim;
      if (z.a >= 1) { S.ep.push({x: z.x, d: z.d, x0: z.x, d0: z.d, tx: S.x, cost: 1 + Math.floor(2 * qCost())}); z.mode = 'charge'; z.spd = m.charge; }
      return true;
    }
    return false;
  }
  if (k === 'leech') {
    const tx = clamp(S.x + z.dir * (R + .24), -.95, .95);
    z.x += clamp(tx - z.x, -.32 * dt, .32 * dt); z.d = S.y + 2.5;
    z.a += dt * fz / m.leech.every; z.life -= dt;
    if (z.a >= 1) { z.a = 0; loseSoldiers(1 + Math.floor(2 * qCost())); }
    if (z.life <= 0) { z.dead = true; splat(z.x, z.d, '#bfe6ff', 5); }
    return true;
  }
  if (k === 'shy' && z.mode === 'hidden' && near < m.rise) { z.mode = 'up'; splat(z.x, z.d, '#dff4ff', 6); }
  if (k === 'bell') {
    if (z.mode === 'ring') {
      z.a += dt / m.bell.len; if (z.a >= 1) z.mode = 'walk';
      for (const o of S.z) if (o !== z && !o.dead && Math.abs(o.d - z.d) < m.bell.range) o.boost = .3;
    } else if ((z.cd -= dt) <= 0 && near < 110) { z.cd = m.bell.every; z.mode = 'ring'; z.a = 0; sfx('whistle'); }
  }
  if (k === 'leap') {
    const still = S.t - z.hitT < m.still; z.mode = still ? 'still' : 'leap';
    z.d -= ((still ? 0 : z.spd * fz) + ADV) * dt; z.x += clamp(S.x - z.x, -.3 * dt, .3 * dt); bestTouch(z, R); return true;
  }
  return false;
}
// une fois par image, avant le tir : ce qui ralentit ou enraye la troupe
function bestTick(dt) {
  let hush = 0;
  for (const z of S.z) if (z.m && !z.dead && z.m.aura && z.d - S.y < 80) hush = z.m.aura;
  S.hush = hush;
  if (S.jam > 0) { S.jam -= dt; S.shot = Math.max(S.shot, dt + .02); }
}
function bestDraw(z, dead) {
  const art = bestArt(), m = z.m, s = sc(z.d), X = px(z.x, s), Y = py(s), u = half * CH * s * z.size * 1.1;
  if (m.aura && !dead) { ctx.save(); ctx.translate(X, Y); ctx.scale(1, .3); ctx.strokeStyle = 'rgba(150,215,255,.55)'; ctx.lineWidth = Math.max(1.5, 4 * s); ctx.setLineDash([10 * s + 2, 8 * s + 2]); ctx.beginPath(); ctx.arc(0, 0, u * (1 + .08 * Math.sin(S.t * 3)), 0, 7); ctx.stroke(); ctx.restore(); }
  if (!art) {
    if (z.mode === 'hidden') { ctx.fillStyle = 'rgba(8,16,30,.55)'; ctx.beginPath(); ctx.ellipse(X, Y, u * .45, u * .13, 0, 0, 7); ctx.fill(); return true; }
    return false;   // dessin de secours : le sprite de z.look
  }
  if (z.mode !== 'hidden') ctx.drawImage(SHADOW, X - u * .46, Y - u * .12, u * .92, u * .26);
  ctx.save(); ctx.translate(X, Y);
  try { art.mon.draw(ctx, u, S.t + z.tint * 7, {hp: dead ? 0 : clamp(z.hp / z.max, 0, 1), flash: z.flash > 0, mode: z.mode, a: z.arm0 && z.arm > 0 ? clamp(z.arm / z.arm0, 0, 1) : z.a, dir: z.dir}); }
  catch (e) { bestArt.off = true; console.error(e); }
  ctx.restore(); ctx.globalAlpha = dead ? ctx.globalAlpha : 1;
  if (!dead && z.hp < z.max && u > 26 && z.mode !== 'hidden') {
    const w = u * .7, h = Math.max(3, u * .05), y = Y - u * 1.45;
    ctx.fillStyle = 'rgba(4,16,24,.75)'; ctx.fillRect(X - w / 2 - 1, y - 1, w + 2, h + 2); ctx.fillStyle = '#ff8f6b'; ctx.fillRect(X - w / 2, y, w * clamp(z.hp / z.max, 0, 1), h);
  }
  return true;
}

/* ---------- obstacles ---------- */
function bestObstacle() {
  const b = bestDef(); if (!b) return false;
  const ob = b.obs, o = {k: 'wo', ob, d: FAR, a: 1, t: 0};
  if (ob.kind === 'bar') { const gap = .6, left = Math.random() < .5; o.x0 = left ? -1 : -1 + gap; o.x1 = left ? 1 - gap : 1; if (ob.late) o.a = 0; }
  if (ob.kind === 'row') { o.g = ob.gap; o.gx = rnd(-1 + o.g / 2, 1 - o.g / 2); o.ph = rnd(0, 6.28); }
  if (ob.kind === 'patch') { o.ph = rnd(0, 6.28); o.x = 0; }
  if (ob.kind === 'gust') { o.d = S.y; o.side = Math.random() < .5 ? -1 : 1; o.mode = 'warn'; sfx('whistle'); }
  S.o.push(o);
  if ((ob.kind === 'bar' || ob.kind === 'row') && Math.random() < PRESS.pair * S.press) {   // sous pression, un second suit de près, à franchir ailleurs
    const p = Object.assign({}, o, {double: true, d: FAR + (ob.kind === 'bar' ? 12 : 18)});
    if (ob.kind === 'bar') { p.x0 = -o.x1; p.x1 = -o.x0; } else if (ob.move) p.ph = o.ph + Math.PI - 1.1 * 18 / ADV; else p.gx = clamp(o.gx + (o.gx > 0 ? -.7 : .7), -1 + o.g / 2, 1 - o.g / 2);   // rangée mobile : passage à l'opposé au moment où la troupe y arrive, 18 / ADV s après la première
    S.o.push(p);
  }
  return true;
}
function bestObsStep(o, dt, R) {
  const ob = o.ob, near = o.d - S.y; o.t += dt;
  if (ob.kind === 'gust') {
    if (o.t < ob.warn) { o.mode = 'warn'; o.a = o.t / ob.warn; return; }
    o.mode = 'blow'; o.a = (o.t - ob.warn) / ob.len;
    S.tx = clamp(S.tx + o.side * ob.push * dt, -.93, .93);
    if (o.a >= 1) { o.dead = true; if (S.x * o.side > .8 && !airborne()) { splat(S.x, S.y, '#ffffff', 8); obstacleHit(ob.cost); } else S.use.esquive++; }
    return;
  }
  o.d -= ADV * dt;
  if (ob.kind === 'bar') {
    if (ob.late && near < 13) o.a = Math.min(1, o.a + dt / .45);
    if (ob.shift && !o.sh && near < 10) { o.sh = 1; o.tx0 = -o.x1; o.tx1 = -o.x0; }
    if (o.sh && o.sh < 2) { const v = 2.6 * dt; o.x0 += clamp(o.tx0 - o.x0, -v, v); o.x1 += clamp(o.tx1 - o.x1, -v, v); if (o.x0 === o.tx0) o.sh = 2; }
    if (ob.spawn && !o.sp && near < 34) { o.sp = 1; if (Math.random() < ob.spawn) { const k0 = S.z.length; spawnZombie(S.q, (o.x0 + o.x1) / 2, 'runner'); for (let i = k0; i < S.z.length; i++) S.z[i].d = o.d + .5; splat((o.x0 + o.x1) / 2, o.d, '#ffffff', 6); } }
    if (!o.hit && o.a > .5 && o.d <= S.y + .8 && o.d > S.y - .8 && S.x + R > o.x0 && S.x - R < o.x1 && !airborne()) { o.hit = true; splat(S.x, o.d, '#ffffff', 8); obstacleHit(2); }
  }
  if (ob.kind === 'row') {
    if (ob.move) o.gx = Math.sin(o.t * 1.1 + o.ph) * (1 - o.g / 2);
    if (!o.hit && !o.pass && o.d <= S.y + .6) { o.pass = true; if (Math.abs(S.x - o.gx) > o.g / 2 - R * .45) { o.hit = true; splat(S.x, o.d, '#ffffff', 8); obstacleHit(3); } }
  }
  if (ob.kind === 'patch') {
    o.x = Math.sin(o.t * .7 + o.ph) * .6;
    if (Math.abs(near) < 3 && Math.abs(o.x - S.x) < .3 + R * .5 && !airborne()) { if (!(S.jam > 0)) floater(TXT.jam, S.x, S.y + 2, '#b9a6ff'); S.jam = ob.jam; o.hit = true; }
  }
  if (o.d < -12) { o.dead = true; if (!o.hit && !o.double) S.use.esquive++; }   // d'une paire, seul le premier compte pour la maîtrise
}
function bestObsDraw(o) {
  const ob = o.ob, art = bestArt(), dr = art && art.obs.draw;
  const piece = (X, Y, w, h, st) => {
    if (w < 2) return;
    ctx.save(); ctx.translate(X, Y); ctx.globalAlpha = o.hit && ob.kind !== 'patch' ? .55 : 1;
    try {
      if (dr) art.obs.draw(ctx, w, h, S.t, st);
      else if (ob.kind === 'patch') { ctx.fillStyle = 'rgba(20,10,40,.7)'; ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h, 0, 0, 7); ctx.fill(); }
      else { const hh = h * (ob.kind === 'row' ? 3.4 : 1.3) * (st.a == null ? 1 : st.a); rr(ctx, -w / 2, -hh, w, hh, Math.min(hh, w) * .3); ctx.fillStyle = ob.kind === 'row' ? '#3c4f6b' : '#5d4a66'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = OUT; ctx.stroke(); }
    } catch (e) { bestArt.off = true; console.error(e); }
    ctx.restore(); ctx.globalAlpha = 1;
  };
  if (ob.kind === 'gust') {
    if (dr) return piece(cx, H / 2, W, H, {mode: o.mode, a: o.a, side: o.side});
    ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${o.mode === 'warn' ? .25 + .3 * o.a : .55})`; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const y = H * (.3 + i * .07), x = ((S.t * 520 * o.side + i * 97) % (W + 160) + W + 160) % (W + 160) - 80; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - o.side * 60, y); ctx.stroke(); }
    ctx.restore(); return;
  }
  const s = sc(o.d), Y = py(s), h = half * .1 * s;
  if (ob.kind === 'bar') { if (o.a <= 0) return; const xL = px(o.x0, s), xR = px(o.x1, s); piece((xL + xR) / 2, Y, xR - xL, h, {mode: 'idle', a: o.a, side: 0, hit: o.hit}); }
  if (ob.kind === 'row') {
    const a = px(-1, s), b = px(o.gx - o.g / 2, s), c = px(o.gx + o.g / 2, s), e = px(1, s);
    piece((a + b) / 2, Y, b - a, h, {mode: 'idle', a: 1, side: -1, hit: o.hit}); piece((c + e) / 2, Y, e - c, h, {mode: 'idle', a: 1, side: 1, hit: o.hit});
  }
  if (ob.kind === 'patch') piece(px(o.x, s), Y, .6 * half * s, Math.max(2, (py(sc(o.d - 2.5)) - py(sc(o.d + 2.5))) / 2), {mode: 'idle', a: 1, side: 0, hit: false});
}

/* ---------- boss : aux étapes 3 et 6 d'une route des nouveaux mondes, le boss est la version géante du monstre de la route ---------- */
function bestBossInit(z) {
  const b = bestDef(); if (!b) return;
  const m = b.mon, k = m.kind, art = bestArt(), name = art ? (/^(La |Lanterne|Ombre)/.test(art.mon.name) ? 'Grande ' : 'Grand ') + art.mon.name.replace(/^(Le |La |L’|Les )/, '') : z.def.name;
  Object.assign(z, {m, look: null, a: 0, dir: 1, bt: 4, bi: 0, hitT: -9,
    mode: k === 'icezig' ? 'ice' : k === 'armored' ? 'shield' : k === 'zigzag' || k === 'sleeper' ? 'run' : k === 'shy' ? 'up' : k === 'leech' ? 'float' : k === 'leap' ? 'leap' : 'walk'});
  if (m.armor) z.arm = z.arm0 = z.hp * .25;
  z.def = Object.assign({}, z.def, {name});
  if (S.banner) { S.banner.text = z.def.name; if (art) S.banner.sub = art.mon.hint; }
}
// renvoie le multiplicateur de vitesse du boss pour cette image
function bestBoss(z, dt, fz) {
  const m = z.m, k = m.kind, final = z.def.final ? 1 : 0; let v = 1, home = true;
  const every = (s, fn) => { if ((z.bt -= dt * fz) <= 0) { z.bt = s; fn(); } };
  const kids = (n, type) => { const k0 = S.z.length; for (let i = 0; i < n; i++) spawnZombie(S.q, z.x, type); for (let i = k0; i < S.z.length; i++) { const c = S.z[i]; if (c.type !== 'bete') { c.d = z.d - rnd(.5, 3); c.x = clamp(z.x + rnd(-.3, .3), -.92, .92); } } };
  if (k === 'split') every(6.5, () => kids(3 + final, 'runner'));
  if (k === 'brood') { const at = [.75, .5, .25]; while (z.bi < at.length && z.hp / z.max <= at[z.bi]) { z.bi++; kids(3 + final, 'mini'); } }
  if (k === 'thrower') {
    if (z.mode === 'aim') { v = 0; z.a += dt * fz / 1.2; if (z.a >= 1) { z.mode = 'walk'; for (const o of final ? [-.3, 0, .3] : [0]) S.ep.push({x: z.x, d: z.d, x0: z.x, d0: z.d, tx: clamp(S.x + o, -.9, .9), cost: 1 + Math.floor(2 * qCost())}); } }
    else every(4.5, () => { if (z.d - S.y > 12) { z.mode = 'aim'; z.a = 0; } });
  }
  if (k === 'sleeper' || k === 'leech') every(k === 'leech' ? 8 : 6, () => { if (z.d - S.y > 10) kids(1, 'bete'); });
  if (k === 'zigzag' || (k === 'icezig' && z.mode === 'run')) { home = false; z.ph = (z.ph || 0) + dt * fz; const tx = clamp(S.x + .32 * Math.sin(z.ph * 1.5), -.8, .8); z.dir = tx > z.x ? 1 : -1; z.x += clamp(tx - z.x, -.5 * dt, .5 * dt); if (k === 'icezig') v = 1.2; }
  if (k === 'shy') {
    if (z.mode === 'hidden') { v = 1.15; if ((z.a -= dt) <= 0) { z.mode = 'up'; splat(z.x, z.d, '#dff4ff', 12); } }
    else every(10, () => { if (z.d - S.y > 14) { z.mode = 'hidden'; z.a = 1.5; } });
  }
  if (k === 'bell') {
    if (z.mode === 'ring') { z.a += dt / m.bell.len; if (z.a >= 1) z.mode = 'walk'; for (const o of S.z) if (o !== z && !o.dead) o.boost = .3; }
    else every(6, () => { z.mode = 'ring'; z.a = 0; sfx('whistle'); });
  }
  if (k === 'leap') { const still = S.t - z.hitT < m.still; z.mode = still ? 'still' : 'leap'; v = still ? .35 : 2.4; }
  z.home = home;
  return v;
}
