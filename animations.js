/* Horloge unique : tous les effets décoratifs se figent pendant la pause. */
const MotionFX = {
  time: 0,
  update() { if (reduced) this.time = 0; else if (mode === 'play') this.time = S.t; else if (mode === 'menu') this.time = performance.now() / 1000; },
  pose(image, X, Y, u, phase, recoil = 0, lift = 0, reflection = false) {
    const wave = reduced ? 0 : Math.sin(phase);
    const stride = reduced ? 0 : Math.abs(Math.cos(phase)) * u * .025;
    if (reflection) {
      ctx.save(); ctx.globalAlpha *= .12; ctx.translate(X,Y+2); ctx.scale(1,-.25);
      const k = u / 100; ctx.drawImage(image,-60*k,-142*k,120*k,150*k); ctx.restore();
    }
    ctx.save(); ctx.translate(X, Y - lift - stride + recoil * u * .055);
    ctx.rotate(wave * .025 + (reduced ? 0 : recoil * .045));
    ctx.scale(1 + Math.abs(wave) * .015, 1 - Math.abs(wave) * .012);
    const k = u / 100; ctx.drawImage(image, -60 * k, -142 * k, 120 * k, 150 * k); ctx.restore();
  },
  spark(X, Y, radius, phase, color = '#fff3be') {
    const a = reduced ? .5 : .25 + .75 * Math.pow((1 + Math.sin(this.time * 2 + phase)) / 2, 3);
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = .8;
    ctx.beginPath(); ctx.moveTo(X - radius, Y); ctx.lineTo(X + radius, Y); ctx.moveTo(X, Y - radius); ctx.lineTo(X, Y + radius); ctx.stroke(); ctx.restore();
  },
  scan(x, y, w, h, color) {
    if (reduced) return;
    const yy = y + ((this.time * .36) % 1) * h;
    ctx.fillStyle = color; ctx.fillRect(x, yy, w, Math.max(1, h * .025));
  },
  trail(x, d, lift, color) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineCap = 'round';
    for (let i = 1; i <= 5; i++) {
      const s = sc(d - i * 1.8), next = sc(d - (i - 1) * 1.8);
      ctx.globalAlpha = (6 - i) * .09; ctx.lineWidth = Math.max(1, 5 * s);
      ctx.beginPath(); ctx.moveTo(px(x, s), py(s) - lift * s); ctx.lineTo(px(x, next), py(next) - lift * next); ctx.stroke();
    }
    ctx.restore();
  }
};
