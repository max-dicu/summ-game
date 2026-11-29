'use strict';
// Adventskalender für Viktors Flatter-Flug: Münzen, exklusive Weihnachts-Skins, Code-Skins und ein kleiner Skin-Shop.
(function () {
  if (!window.Advent) return;
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  let coins = +ls.get('summ-coins') || 0;
  let owned = []; try { owned = JSON.parse(ls.get('summ-skins') || '[]'); } catch (e) { owned = []; }
  let eqId = ls.get('summ-skin') || '';
  const saveAll = () => { ls.set('summ-coins', String(coins)); ls.set('summ-skins', JSON.stringify(owned)); ls.set('summ-skin', eqId); };

  // ---------- Zeichen-Helfer (Koordinaten wie die Spielfigur: Huhn um (0,6), Reiter-Kopf um (0,-29)) ----------
  const P = [];
  let lastT = 0;
  function trailFx(kind) {
    return (ctx, bee, time, dead) => {
      const dt = Math.min(0.05, Math.max(0, time - lastT)); lastT = time;
      if (!dead && Math.random() < 0.8) P.push({ x: bee.x - 18, y: bee.y + 6 + (Math.random() * 10 - 5), vx: -60 - Math.random() * 60, vy: Math.random() * 30 - 15, l: 1, h: Math.random() * 360, r: 1.5 + Math.random() * 2.5 });
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt * 1.4; if (p.l <= 0) { P.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.l);
        if (kind === 'snow') { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2; ctx.beginPath(); for (let a = 0; a < 3; a++) { const c = Math.cos(a * 1.047) * p.r * 1.4, s = Math.sin(a * 1.047) * p.r * 1.4; ctx.moveTo(p.x - c, p.y - s); ctx.lineTo(p.x + c, p.y + s); } ctx.stroke(); }
        else if (kind === 'stars') { ctx.fillStyle = '#ffd23a'; star(ctx, p.x, p.y, p.r * 1.6); }
        else if (kind === 'ember') { ctx.fillStyle = p.l > 0.6 ? '#ffd23a' : p.l > 0.3 ? '#ff6a1a' : '#8a0a0a'; ctx.fillRect(p.x, p.y, p.r * 1.4, p.r * 1.4); p.vy -= 40 * dt; }
        else if (kind === 'rainbow') { ctx.fillStyle = `hsl(${(p.h + time * 200) % 360},90%,60%)`; ctx.fillRect(p.x, p.y, p.r * 2, p.r * 2); }
        else if (kind === 'red') { ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
        else if (kind === 'crumbs') { ctx.fillStyle = '#a8652e'; ctx.fillRect(p.x, p.y, p.r, p.r); p.vy += 120 * dt; }
        else if (kind === 'gold') { ctx.fillStyle = `rgba(255,${200 + Math.random() * 55 | 0},80,1)`; star(ctx, p.x, p.y, p.r * 1.3); }
        else if (kind === 'pixel') { ctx.fillStyle = Math.random() < 0.5 ? '#3ddc84' : '#1a8a4a'; ctx.fillRect(p.x | 0, p.y | 0, 3, 3); }
        else if (kind === 'bats') { ctx.fillStyle = '#2a0a2a'; ctx.beginPath(); ctx.moveTo(p.x - 5, p.y); ctx.quadraticCurveTo(p.x - 2, p.y - 4 - Math.sin(time * 20) * 2, p.x, p.y); ctx.quadraticCurveTo(p.x + 2, p.y - 4 - Math.sin(time * 20) * 2, p.x + 5, p.y); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    };
  }
  function star(ctx, x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
  const OL = '#2a2018';
  function santaHat(ctx, col) { ctx.fillStyle = col || '#d01a1a'; ctx.strokeStyle = OL; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-10, -35); ctx.quadraticCurveTo(2, -56, 16, -48); ctx.lineTo(9, -36); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.fillRect(-11, -38, 22, 5); ctx.strokeRect(-11, -38, 22, 5); ctx.beginPath(); ctx.arc(16, -48, 3.5, 0, 7); ctx.fill(); ctx.stroke(); }
  const SK = {
    santa: { name: 'Weihnachts-Knirps', icon: '🎅', pal: { shirt: '#d01a1a', pants: '#d01a1a', patch: '#ffffff' }, trail: trailFx('snow'),
      deco(ctx) { ctx.fillStyle = '#ffffff'; ctx.strokeStyle = OL; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-6, -24); ctx.quadraticCurveTo(4, -8, 13, -24); ctx.quadraticCurveTo(4, -19, -6, -24); ctx.fill(); ctx.stroke(); santaHat(ctx); ctx.fillStyle = '#111'; ctx.fillRect(-7, -10, 14, 3); ctx.fillStyle = '#ffd23a'; ctx.fillRect(-1, -10.5, 4, 4); } },
    elf: { name: 'Weihnachtself', icon: '🧝', pal: { shirt: '#1f8a3a', pants: '#d01a1a', head: '#f6d2b0', skin: '#f6d2b0', hair: '#e07a1a', stitch: '#f6d2b0', comb: '#1f8a3a' }, trail: trailFx('stars'),
      deco(ctx, t) { ctx.fillStyle = '#f6d2b0'; ctx.strokeStyle = OL; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-9, -30); ctx.lineTo(-18, -38); ctx.lineTo(-8, -26); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1f8a3a'; ctx.beginPath(); ctx.moveTo(-10, -36); ctx.quadraticCurveTo(-4, -60, -22 + Math.sin(t * 8) * 2, -56); ctx.quadraticCurveTo(-2, -50, 10, -36); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d01a1a'; ctx.fillRect(-11, -38, 22, 4); ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.arc(-22 + Math.sin(t * 8) * 2, -56, 3, 0, 7); ctx.fill(); ctx.stroke(); } },
    schnee: { name: 'Schneemann-Reiter', icon: '☃️', pal: { head: '#f2f8ff', skin: '#e6f2ff', shirt: '#dbeaff', pants: '#c8dcf5', hair: '#ffffff', stitch: '#bcd4f0', body: '#eaf6ff', tail: '#d6ecff', wing: '#cfe6ff', patch: '#bcd4f0' }, trail: trailFx('snow'),
      deco(ctx) { ctx.fillStyle = '#ff7a1a'; ctx.strokeStyle = OL; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(6, -27); ctx.lineTo(18, -26); ctx.lineTo(6, -24); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c01a1a'; ctx.fillRect(-8, -21, 16, 4); ctx.fillRect(-6, -21, 4, 11); ctx.fillStyle = '#151515'; ctx.fillRect(-9, -40, 18, 3); ctx.fillRect(-6, -52, 12, 12); ctx.fillStyle = '#c01a1a'; ctx.fillRect(-6, -43, 12, 3); } },
    lebkuchen: { name: 'Lebkuchen-Lukas', icon: '🍪', pal: { head: '#b0692e', skin: '#b0692e', shirt: '#9a5a26', pants: '#8a4f22', hair: '#7a4018', stitch: '#ffffff', patch: '#ffffff' }, trail: trailFx('crumbs'),
      deco(ctx) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; ctx.beginPath(); for (let i = 0; i < 6; i++) ctx.lineTo(-6 + i * 2.4, -18 + (i % 2) * 3); ctx.stroke(); ['#e01a2a', '#2ab04a'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, -13 + i * 4, 1.6, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.arc(-4, -26, 1.5, 0, 7); ctx.fillStyle = '#ff9ab0'; ctx.fill(); } },
    rentier: { name: 'Rentier-Huhn', icon: '🦌', pal: { body: '#9a6a44', tail: '#7a4a2a', wing: '#8a5a3a', comb: '#9a6a44', beak: '#3a2010' }, trail: trailFx('red'),
      deco(ctx, t) { ctx.strokeStyle = '#d8c08a'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(13, -11); ctx.lineTo(9, -22); ctx.lineTo(4, -26); ctx.moveTo(10, -18); ctx.lineTo(14, -24); ctx.moveTo(17, -11); ctx.lineTo(21, -21); ctx.lineTo(26, -24); ctx.moveTo(20, -17); ctx.lineTo(18, -24); ctx.stroke();
        const g = 3.5 + Math.sin(t * 6) * 1; ctx.fillStyle = 'rgba(255,40,40,.35)'; ctx.beginPath(); ctx.arc(28, -3, g * 2.2, 0, 7); ctx.fill(); ctx.fillStyle = '#ff1a1a'; ctx.beginPath(); ctx.arc(28, -3, g, 0, 7); ctx.fill(); } },
    pinguin: { name: 'Pinguin-Huhn', icon: '🐧', pal: { body: '#1c1c24', tail: '#121218', wing: '#24242e', comb: '#1c1c24', legs: '#ff9a1a' }, trail: trailFx('snow'),
      deco(ctx) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(4, 9, 10, 7, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(16, -2, 4, 5, 0, 0, 7); ctx.fill(); ctx.fillStyle = OL; ctx.beginPath(); ctx.arc(17, -5, 1.8, 0, 7); ctx.fill(); ctx.fillStyle = '#2a7ac0'; ctx.fillRect(-9, -38, 18, 4); santaHat(ctx, '#2a7ac0'); } },
    krampus: { name: 'Krampus-Reiter', icon: '👹', pal: { head: '#5a2a22', skin: '#5a2a22', shirt: '#1a1210', pants: '#120c0a', hair: '#0a0606', stitch: '#ff2a2a', body: '#2a2224', tail: '#1a1416', wing: '#3a2e30', comb: '#ff2a2a', patch: '#3a2a22' }, trail: trailFx('ember'),
      deco(ctx, t) { ctx.fillStyle = '#2a1a14'; ctx.strokeStyle = OL; ctx.lineWidth = 1.2; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 4 - 2, -37); ctx.quadraticCurveTo(s * 18, -46, s * 12, -58); ctx.quadraticCurveTo(s * 12, -46, s * 6 + 2, -36); ctx.fill(); ctx.stroke(); }
        const gl = 0.6 + Math.sin(t * 9) * 0.4; ctx.fillStyle = `rgba(255,30,0,${gl})`; ctx.beginPath(); ctx.arc(4, -31, 3.5, 0, 7); ctx.arc(9, -30, 2.6, 0, 7); ctx.fill(); ctx.fillStyle = '#c0304a'; ctx.fillRect(4, -22, 2.5, 7); ctx.strokeStyle = '#b8a060'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < 5; i++) ctx.arc(-5 + i * 3, -14 + i * 1.5, 1.4, 0, 7); ctx.stroke(); } },
    engel: { name: 'Goldener Weihnachtsengel', icon: '👼', pal: { body: '#ffe27a', tail: '#ffd23a', wing: '#fff6c8', comb: '#ffb300', shirt: '#fff8e0', pants: '#ffe9a8', head: '#f6d2b0', skin: '#f6d2b0', hair: '#ffd23a', stitch: '#f6d2b0', patch: '#ffd23a' }, trail: trailFx('gold'),
      deco(ctx, t) { ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 2.5; ctx.shadowColor = '#ffd23a'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.ellipse(0, -46 + Math.sin(t * 3) * 1.5, 9, 3, 0, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.strokeStyle = '#e8c860'; ctx.lineWidth = 1; for (const s of [-1, 1]) { ctx.save(); ctx.translate(-4, -16); ctx.rotate(s * 0.25 + Math.sin(t * 12) * 0.25); ctx.beginPath(); ctx.ellipse(-10, s * 6, 10, 5, s * 0.4, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); } } },
    // Code-Skins
    ninja: { name: 'Ninja-Knirps', icon: '🥷', pal: { shirt: '#141418', pants: '#141418', hair: '#141418', patch: '#2a2a32' }, trail: trailFx('pixel'),
      deco(ctx, t) { ctx.fillStyle = '#141418'; ctx.beginPath(); ctx.arc(0, -29, 10.5, Math.PI, 0); ctx.fill(); ctx.fillRect(-10.5, -24, 21, 5); ctx.fillStyle = '#d01a1a'; ctx.fillRect(-10.5, -33, 21, 3); ctx.fillRect(-16 - Math.sin(t * 14) * 2, -33, 6, 2); ctx.fillRect(-18 - Math.sin(t * 14 + 1) * 2, -31, 6, 2); } },
    pirat: { name: 'Piraten-Kapitän', icon: '🏴‍☠️', pal: { shirt: '#f2f2ee', pants: '#2a2a5a', patch: '#d01a1a' }, trail: trailFx('stars'),
      deco(ctx) { ctx.fillStyle = '#151515'; ctx.strokeStyle = OL; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-14, -36); ctx.quadraticCurveTo(0, -50, 14, -36); ctx.quadraticCurveTo(0, -40, -14, -36); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -42, 2.2, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(8.5, -30, 3.2, 0, 7); ctx.fill(); ctx.strokeStyle = '#111'; ctx.beginPath(); ctx.moveTo(-9, -36); ctx.lineTo(11, -28); ctx.stroke(); } },
    roboter: { name: 'Robo-Huhn 3000', icon: '🤖', pal: { body: '#b8c4cc', tail: '#8a96a0', wing: '#a0acb6', comb: '#2ad0ff', beak: '#ffd23a', head: '#9aa6b0', skin: '#9aa6b0', shirt: '#5a6670', pants: '#3a444c', hair: '#2ad0ff', stitch: '#2ad0ff' }, trail: trailFx('rainbow'),
      deco(ctx, t) { ctx.strokeStyle = '#3a444c'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -39); ctx.lineTo(0, -48); ctx.stroke(); ctx.fillStyle = Math.sin(t * 10) > 0 ? '#ff2a2a' : '#5a0a0a'; ctx.beginPath(); ctx.arc(0, -49, 2.5, 0, 7); ctx.fill(); ctx.fillStyle = '#2ad0ff'; ctx.fillRect(-1, -33, 12, 4); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#3a444c'; ctx.fillRect(-12 + i * 8, 2, 2, 2); } } },
    alien: { name: 'Alien vom Mars', icon: '👽', pal: { head: '#7aff6a', skin: '#7aff6a', shirt: '#6a2aa0', pants: '#4a1a7a', hair: '#7aff6a', stitch: '#5ad04a' }, trail: trailFx('pixel'),
      deco(ctx, t) { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(2, -30, 3.5, 5, -0.3, 0, 7); ctx.ellipse(9, -30, 3, 4.5, 0.3, 0, 7); ctx.fill(); ctx.strokeStyle = '#5ad04a'; ctx.lineWidth = 1.5; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 4, -38); ctx.lineTo(s * 8, -48); ctx.stroke(); ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.arc(s * 8, -48 + Math.sin(t * 6 + s) * 1.5, 2.2, 0, 7); ctx.fill(); } } },
    vampir: { name: 'Vampir-Graf', icon: '🧛', pal: { head: '#e6e2f0', skin: '#e6e2f0', shirt: '#151018', pants: '#151018', hair: '#0a0a10', stitch: '#e6e2f0', patch: '#8a0a1a' }, trail: trailFx('bats'),
      deco(ctx, t) { ctx.fillStyle = '#8a0a1a'; ctx.beginPath(); ctx.moveTo(-8, -20); ctx.lineTo(-18, -2 + Math.sin(t * 6) * 2); ctx.lineTo(-4, -6); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(3, -23); ctx.lineTo(4, -19); ctx.lineTo(5, -23); ctx.moveTo(6, -23); ctx.lineTo(7, -19); ctx.lineTo(8, -23); ctx.fill(); } },
    // Shop
    blau: { name: 'Blaues Huhn', icon: '💙', pal: { body: '#8ac8ff', tail: '#5aa8f0', wing: '#6ab4f8', comb: '#2a5aff' } },
    pink: { name: 'Pinkes Huhn', icon: '💗', pal: { body: '#ffb8d8', tail: '#ff8ac0', wing: '#ff9ccc', comb: '#ff2a8a' } },
    schatten: { name: 'Schattenhuhn', icon: '🖤', pal: { body: '#2a2630', tail: '#1a1620', wing: '#363040', comb: '#8a2aff' } },
    regenbogen: { name: 'Regenbogen-Spur', icon: '🌈', pal: {}, trail: trailFx('rainbow') }
  };
  const CODES = {'r1e8u9':'ninja', 'h7091c':'pirat', '1lfd9vq':'roboter', '1d9w7ku':'alien', 'l894po':'vampir'};
  function h(s) { let x = 5381; for (const c of s) x = ((x * 33) ^ c.charCodeAt(0)) >>> 0; return x.toString(36); }

  function apply() { window.summSkin = eqId && SK[eqId] ? SK[eqId] : null; }
  window.summSkins = SK;
  apply();
  const ex = (id, desc) => ({ t: 'skin', kind: 'exklusiv', id, icon: SK[id].icon, name: SK[id].name, desc });
  const cd = (id, desc) => ({ t: 'skin', kind: 'code', id, icon: SK[id].icon, name: SK[id].name, desc: desc || 'Ein Code-Skin – sonst nur mit Geheimcode zu bekommen!' });
  const R = [
    { t: 'coins', n: 20 }, { t: 'coins', n: 30 }, { t: 'coins', n: 40 }, { t: 'coins', n: 50 }, { t: 'coins', n: 60 },
    { t: 'coins', n: 100, icon: '💰', desc: 'Nikolaus war da – ein ganzer Sack voll!' },
    ex('santa', 'Mit Rauschebart, Zipfelmütze und Schneeflocken-Spur.'),
    cd('ninja'), { t: 'coins', n: 80 },
    ex('elf', 'Spitze Ohren, wackelnde Mütze mit Glöckchen und eine Sternenspur.'),
    cd('pirat'),
    ex('schnee', 'Eisblaues Huhn, Karottennase und Zylinder.'),
    { t: 'coins', n: 100 },
    ex('lebkuchen', 'Mit Zuckerguss – und er krümelt beim Fliegen.'),
    cd('roboter'),
    ex('rentier', 'Geweih und eine leuchtende rote Nase.'),
    { t: 'coins', n: 120 },
    cd('alien'),
    ex('krampus', 'Hörner, glühende Augen, Ketten – und eine Glut-Spur.'),
    { t: 'coins', n: 150, icon: '💰' },
    cd('vampir'),
    { t: 'coins', n: 200, icon: '💰' },
    ex('pinguin', 'Schwarz-weiß, mit blauer Mütze. Watschelt nicht, fliegt!'),
    ex('engel', 'Das Hauptgeschenk: goldenes Huhn, Heiligenschein, flatternde Engelsflügel und Goldsternen-Spur.')
  ];
  const SHOP = [{ id: 'blau', name: SK.blau.name, icon: SK.blau.icon, price: 100 }, { id: 'pink', name: SK.pink.name, icon: SK.pink.icon, price: 150 }, { id: 'schatten', name: SK.schatten.name, icon: SK.schatten.icon, price: 250 }, { id: 'regenbogen', name: SK.regenbogen.name, icon: SK.regenbogen.icon, price: 400 }];
  const grant = id => { if (!owned.includes(id)) owned.push(id); saveAll(); };
  const equip = id => { eqId = id; saveAll(); apply(); };
  function bgFx(g, t, W, H) {
    for (let i = 0; i < 3; i++) { const x = ((t * 30 + i * 400) % (W + 200)) - 100; g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(x, 80 + i * 60, 70, 20, 0, 0, 7); g.fill(); }
    const y = H - 40 + Math.sin(t * 2) * 6, x = ((t * 90) % (W + 120)) - 60; g.save(); g.translate(x, y); g.fillStyle = '#fbfbf7'; g.beginPath(); g.ellipse(0, 0, 14, 10, 0, 0, 7); g.fill(); g.fillStyle = '#d01a1a'; g.beginPath(); g.moveTo(-6, -22); g.lineTo(8, -22); g.lineTo(12, -34); g.fill(); g.fillStyle = '#86b860'; g.beginPath(); g.arc(0, -16, 7, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(-7, -24, 15, 3); g.restore();
  }
  const A = Advent.create({
    key: 'flatterflug', title: 'FLATTER-ADVENT', coinName: 'Münzen', coinIcon: '🪙',
    fontUrl: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Baloo+2:wght@600;800&display=swap',
    theme: { style: 'pixel', particles: 'pixel', music: 'happy', bg: 'linear-gradient(180deg,#1d4f8a,#2f9de6 60%,#7ec8e3)', bgSolid: '#1d4f8a', text: '#ffffff', acc: '#ffd23a', acc2: '#ff5a5a', door: '#d01a2a', door2: '#1f8a3a', inside: 'radial-gradient(circle,#fff6c8,#ffd23a 70%,#c08a00)', num: '#ffffff', font: '"Baloo 2",system-ui,sans-serif', tfont: '"Press Start 2P",monospace', nfont: '"Press Start 2P",monospace', rad: '0', card: 'linear-gradient(180deg,#1d4f8a,#0d2a4a)', ray: 'rgba(255,230,120,.45)', deco: ['🐔', '🎄', '⭐'], burst: ['#ffd23a', '#ff3b5c', '#3ddc84', '#ffffff', '#5ab0ff'], amount: 80, bgFx },
    rewards: R, shop: SHOP, shopTitle: '🛒 Skin-Shop (für deine Münzen)',
    getCoins: () => coins, addCoins: n => { coins += n; saveAll(); }, grant, equip, equipped: () => eqId, owns: id => owned.includes(id),
    buy: id => { const it = SHOP.find(s => s.id === id); if (!it || coins < it.price) return false; coins -= it.price; grant(id); return true; },
    redeem: code => { const id = CODES[h(code)]; if (!id) return null; if (owned.includes(id)) return 'have'; grant(id); return cd(id, 'Geheimcode richtig! Der Skin gehört jetzt dir.'); },
    ownedList: () => [{ id: '', icon: '🧟', name: 'Standard' }].concat(owned.filter(id => SK[id]).map(id => ({ id, icon: SK[id].icon, name: SK[id].name }))),
    invTitle: '🐔 Deine Skins', equipText: ' fliegt jetzt mit!', invNote: 'Antippen zum Anziehen.'
  });
  const b = A.button('🎄 Adventskalender');
  b.style.cssText = 'position:fixed;left:50%;top:max(12px,2vh);transform:translateX(-50%);z-index:5;font:900 17px "Trebuchet MS",system-ui,sans-serif;padding:9px 16px;border-radius:14px;border:3px solid #3a0a0a;background:linear-gradient(135deg,#e0322b,#9a0a0a);color:#fff;cursor:pointer;box-shadow:0 4px 0 #3a0a0a;display:none';
  b.addEventListener('pointerdown', e => e.stopPropagation());
  document.body.appendChild(b);
  setInterval(() => { b.style.display = window.summIsReady && window.summIsReady() ? 'block' : 'none'; }, 250);
})();
