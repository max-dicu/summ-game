'use strict';
// Adventskalender-Kern (Maxi D. Studio) – wird von jedem Spiel mit eigenem Design und eigenen Belohnungen benutzt.
// Advent.create(cfg) -> { open, close, button, todayDoor, refresh }
(function () {
  if (window.Advent) return;
  const TEST = /adventtest/.test(location.search);
  const ls = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const rnd = (a, b) => a + Math.random() * (b - a);

  function dayInfo() {
    const now = new Date(), m = now.getMonth(), d = now.getDate(), y = now.getFullYear();
    if (TEST) return { today: 24, season: y, until: 0, test: true };
    if (m === 11 && d <= 24) return { today: d, season: y, until: 0 };
    if (m === 11 || m === 0) return { today: 25, season: m === 0 ? y - 1 : y, until: 0, over: true };
    const dec1 = new Date(y, 11, 1);
    return { today: 0, season: y, until: dec1 - now };
  }

  function seeded(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  const CSS = `
.adv-root{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;overflow:auto;-webkit-overflow-scrolling:touch;color:var(--adv-text);font-family:var(--adv-font);background:var(--adv-bg);opacity:0;transition:opacity .35s;padding:0 12px 30px}
.adv-root.on{opacity:1}
.adv-root *{box-sizing:border-box}
.adv-fx{position:fixed;inset:0;pointer-events:none;z-index:0}
.adv-top{position:sticky;top:0;z-index:3;width:min(1000px,100%);display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0 8px;background:linear-gradient(var(--adv-bg-solid) 70%,transparent)}
.adv-x,.adv-snd{font:inherit;font-size:22px;width:46px;height:46px;border-radius:12px;border:2px solid var(--adv-acc);background:rgba(0,0,0,.35);color:var(--adv-text);cursor:pointer;flex:none}
.adv-x:hover,.adv-snd:hover{background:var(--adv-acc);color:#000}
.adv-coins{font-size:22px;font-weight:700;padding:8px 14px;border-radius:999px;background:rgba(0,0,0,.4);border:2px solid var(--adv-acc2);white-space:nowrap}
.adv-coins.bump{animation:adv-bump .5s}
@keyframes adv-bump{40%{transform:scale(1.25)}}
.adv-head{position:relative;z-index:2;text-align:center;margin:4px 0 14px;width:min(1000px,100%)}
.adv-title{font-family:var(--adv-tfont);font-size:clamp(30px,7vw,64px);line-height:1;margin:0;color:var(--adv-acc);text-shadow:0 0 18px var(--adv-acc),3px 3px 0 #000;letter-spacing:2px;animation:adv-tw 4s ease-in-out infinite}
@keyframes adv-tw{50%{text-shadow:0 0 34px var(--adv-acc),3px 3px 0 #000}}
.adv-sub{font-size:clamp(16px,2.6vw,22px);opacity:.92;margin-top:8px}
.adv-count{display:inline-flex;gap:8px;margin-top:10px}
.adv-count b{display:flex;flex-direction:column;align-items:center;min-width:64px;padding:8px 6px;border-radius:12px;background:rgba(0,0,0,.45);border:2px solid var(--adv-acc2);font-size:28px;line-height:1}
.adv-count b small{font-size:12px;opacity:.75;margin-top:4px;letter-spacing:1px}
.adv-grid{position:relative;z-index:2;width:min(1000px,100%);display:grid;grid-template-columns:repeat(6,1fr);grid-auto-flow:dense;gap:12px;perspective:900px}
@media (max-width:700px){.adv-grid{grid-template-columns:repeat(4,1fr);gap:9px}}
.adv-door{position:relative;aspect-ratio:1;border:0;padding:0;background:transparent;cursor:pointer;font:inherit;color:inherit;transform-style:preserve-3d}
.adv-door.big{grid-column:span 2;grid-row:span 2}
.adv-in{position:absolute;inset:0;border-radius:var(--adv-rad);display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--adv-inside);box-shadow:inset 0 0 22px rgba(0,0,0,.85);overflow:hidden}
.adv-in i{font-style:normal;font-size:clamp(26px,5vw,44px);filter:drop-shadow(0 0 10px var(--adv-acc));transform:scale(.2);opacity:0;transition:.5s .25s}
.adv-door.big .adv-in i{font-size:clamp(50px,10vw,90px)}
.adv-in small{font-size:11px;opacity:0;margin-top:4px;text-align:center;padding:0 4px;line-height:1.1;transition:.4s .4s}
.adv-door.open .adv-in i,.adv-door.open .adv-in small{transform:none;opacity:1}
.adv-flap{position:absolute;inset:0;border-radius:var(--adv-rad);transform-origin:left center;transition:transform .9s cubic-bezier(.3,1.5,.5,1),opacity .6s;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;background:var(--adv-door);box-shadow:0 6px 16px rgba(0,0,0,.6);overflow:hidden}
.adv-door:nth-child(odd) .adv-flap{background:var(--adv-door2)}
.adv-num{font-family:var(--adv-nfont);font-size:clamp(24px,4.6vw,42px);color:var(--adv-num);text-shadow:2px 2px 0 rgba(0,0,0,.6);position:relative;z-index:2}
.adv-door.big .adv-num{font-size:clamp(54px,10vw,96px)}
.adv-lock{position:absolute;right:6px;bottom:4px;font-size:14px;opacity:.8;z-index:2}
.adv-door.open .adv-flap{transform:rotateY(-108deg);opacity:.25;pointer-events:none}
.adv-door.ready .adv-flap{animation:adv-pulse 1.2s ease-in-out infinite}
.adv-door.ready::after{content:attr(data-tag);position:absolute;top:-9px;left:50%;transform:translateX(-50%);z-index:5;font-size:11px;font-weight:800;letter-spacing:1px;background:var(--adv-acc);color:#000;padding:2px 7px;border-radius:6px;white-space:nowrap;animation:adv-hop .8s ease-in-out infinite}
@keyframes adv-hop{50%{transform:translate(-50%,-3px)}}
@keyframes adv-pulse{0%,100%{box-shadow:0 0 6px var(--adv-acc),0 6px 16px rgba(0,0,0,.6)}50%{box-shadow:0 0 26px 6px var(--adv-acc),0 6px 16px rgba(0,0,0,.6)}}
.adv-door.locked .adv-flap{filter:saturate(.55) brightness(.7)}
.adv-door.missed .adv-flap{filter:grayscale(1) brightness(.4)}
.adv-door.shake{animation:adv-shake .4s}
@keyframes adv-shake{20%,60%{transform:translateX(-5px) rotate(-2deg)}40%,80%{transform:translateX(5px) rotate(2deg)}}
.adv-door:not(.locked):hover .adv-flap{transform:rotateY(-14deg)}
.adv-door.open:hover .adv-flap{transform:rotateY(-108deg)}
.adv-deco{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:clamp(26px,5vw,42px);opacity:.75;animation:adv-sway 3s ease-in-out infinite}
@keyframes adv-sway{50%{transform:rotate(8deg) scale(1.08)}}
.adv-inv{position:relative;z-index:2;width:min(1000px,100%);margin-top:20px;padding:14px;border-radius:16px;background:rgba(0,0,0,.4);border:1px solid var(--adv-acc2)}
.adv-inv h3{margin:0 0 10px;font-family:var(--adv-tfont);font-weight:400;color:var(--adv-acc);font-size:22px}
.adv-chips{display:flex;flex-wrap:wrap;gap:8px}
.adv-chip{font:inherit;font-size:15px;display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:2px solid var(--adv-acc2);background:rgba(255,255,255,.06);color:inherit;cursor:pointer}
.adv-chip:hover{background:var(--adv-acc2);color:#000}
.adv-chip.eq{background:var(--adv-acc);color:#000;border-color:var(--adv-acc)}
.adv-note{font-size:14px;opacity:.7;margin-top:8px}
.adv-code{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.adv-code input{font:inherit;font-size:16px;padding:8px 12px;border-radius:10px;border:2px solid var(--adv-acc2);background:rgba(0,0,0,.5);color:var(--adv-text);text-transform:uppercase;min-width:0;flex:1 1 160px}
.adv-chip .adv-pr{opacity:.85;font-weight:800;margin-left:4px}.adv-chip.no{opacity:.55}
.adv-modal{position:fixed;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72);opacity:0;pointer-events:none;transition:opacity .3s;padding:16px}
.adv-modal.on{opacity:1;pointer-events:auto}
.adv-card{position:relative;width:min(420px,100%);border-radius:24px;padding:28px 22px 22px;text-align:center;background:var(--adv-card);border:3px solid var(--adv-acc);box-shadow:0 0 60px var(--adv-acc);transform:scale(.4) rotate(-8deg);transition:transform .6s cubic-bezier(.2,1.6,.4,1);overflow:hidden}
.adv-modal.on .adv-card{transform:none}
.adv-rays{position:absolute;left:50%;top:120px;width:640px;height:640px;margin:-320px 0 0 -320px;background:repeating-conic-gradient(from 0deg,var(--adv-ray) 0 9deg,transparent 9deg 22deg);animation:adv-spin 9s linear infinite;opacity:.55;pointer-events:none;-webkit-mask:radial-gradient(circle,#000 20%,transparent 62%);mask:radial-gradient(circle,#000 20%,transparent 62%)}
@keyframes adv-spin{to{transform:rotate(360deg)}}
.adv-big{position:relative;font-size:96px;line-height:1.1;filter:drop-shadow(0 0 20px var(--adv-acc));animation:adv-float 2.4s ease-in-out infinite}
@keyframes adv-float{50%{transform:translateY(-10px) rotate(4deg)}}
.adv-badge{position:relative;display:inline-block;margin:8px 0 4px;padding:4px 12px;border-radius:999px;font-size:13px;font-weight:800;letter-spacing:2px;color:#000;background:var(--adv-acc2)}
.adv-badge.ex{background:linear-gradient(90deg,#ffd54a,#fff3b0,#ffb300);background-size:200%;animation:adv-sh 2s linear infinite}
.adv-badge.code{background:linear-gradient(90deg,#b07bff,#e0c8ff,#7b4dff);background-size:200%;animation:adv-sh 2s linear infinite;color:#fff;text-shadow:0 1px 2px #000}
@keyframes adv-sh{to{background-position:-200% 0}}
.adv-name{position:relative;font-family:var(--adv-tfont);font-size:30px;margin:6px 0;color:var(--adv-acc);line-height:1.05}
.adv-desc{position:relative;font-size:17px;opacity:.9;line-height:1.35;margin-bottom:16px}
.adv-btns{position:relative;display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.adv-btn{font:inherit;font-weight:800;font-size:18px;padding:12px 18px;border-radius:14px;border:0;cursor:pointer;background:var(--adv-acc);color:#000;box-shadow:0 6px 0 rgba(0,0,0,.35);transition:transform .1s}
.adv-btn:active{transform:translateY(3px);box-shadow:0 3px 0 rgba(0,0,0,.35)}
.adv-btn.alt{background:rgba(255,255,255,.12);color:var(--adv-text);box-shadow:inset 0 0 0 2px var(--adv-acc2)}
.adv-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,30px);opacity:0;z-index:9;background:rgba(0,0,0,.85);border:2px solid var(--adv-acc);padding:10px 18px;border-radius:12px;font-size:17px;transition:.3s;pointer-events:none;text-align:center;max-width:92vw}
.adv-toast.on{transform:translate(-50%,0);opacity:1}
.adv-fly{position:fixed;z-index:10;font-size:28px;pointer-events:none;transition:transform .9s cubic-bezier(.5,-0.4,.6,1),opacity .9s}
.adv-launch{position:relative;font:inherit;cursor:pointer;overflow:visible}
.adv-launch .adv-dot{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;border-radius:10px;background:#ff2b4a;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 5px;box-shadow:0 0 10px #ff2b4a;animation:adv-hop2 1s ease-in-out infinite}
@keyframes adv-hop2{50%{transform:translateY(-3px) scale(1.1)}}
/* ---- Türchen-Stile ---- */
.adv-t-bunker .adv-flap{background-image:radial-gradient(circle at 10% 12%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),radial-gradient(circle at 90% 12%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),radial-gradient(circle at 10% 88%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),radial-gradient(circle at 90% 88%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),repeating-linear-gradient(135deg,rgba(0,0,0,.15) 0 6px,transparent 6px 14px),var(--adv-door);border:3px solid #1a0d0a;border-top:7px solid #eef3f6}
.adv-t-bunker .adv-door:nth-child(odd) .adv-flap{background-image:radial-gradient(circle at 10% 12%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),radial-gradient(circle at 90% 12%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),radial-gradient(circle at 10% 88%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),radial-gradient(circle at 90% 88%,#c9c3b5 0 3px,#3a2a22 4px,transparent 5px),repeating-linear-gradient(45deg,rgba(0,0,0,.18) 0 4px,transparent 4px 12px),var(--adv-door2)}
.adv-t-bunker .adv-flap::before{content:"";position:absolute;left:0;right:0;top:-2px;height:10px;background:radial-gradient(circle at 15% 0,#fff 0 6px,transparent 7px),radial-gradient(circle at 55% 0,#fff 0 8px,transparent 9px),radial-gradient(circle at 85% 0,#fff 0 5px,transparent 6px)}
.adv-t-bunker .adv-flap::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 70% 80%,rgba(140,0,0,.45),transparent 45%)}
.adv-t-pixel .adv-flap{border-radius:0;box-shadow:0 0 0 4px #000,6px 6px 0 4px rgba(0,0,0,.4);background-image:linear-gradient(90deg,transparent 42%,#ffd23a 42% 58%,transparent 58%),linear-gradient(transparent 42%,#ffd23a 42% 58%,transparent 58%),repeating-linear-gradient(45deg,rgba(255,255,255,.18) 0 8px,transparent 8px 16px),var(--adv-door)}
.adv-t-pixel .adv-door:nth-child(odd) .adv-flap{background-image:linear-gradient(90deg,transparent 42%,#fff 42% 58%,transparent 58%),linear-gradient(transparent 42%,#fff 42% 58%,transparent 58%),repeating-linear-gradient(-45deg,rgba(255,255,255,.2) 0 8px,transparent 8px 16px),var(--adv-door2)}
.adv-t-pixel .adv-num{background:#000;padding:4px 8px;color:#fff}
.adv-t-pixel .adv-in{border-radius:0}
.adv-t-pixel .adv-door.ready .adv-flap{animation:adv-pix 1s steps(2) infinite}
@keyframes adv-pix{50%{transform:translateY(-4px)}}
.adv-t-monitor .adv-flap{background:radial-gradient(ellipse at center,#2a2340 0,#0b0816 75%);border:5px solid #2b2733;border-radius:14px;box-shadow:inset 0 0 18px #000,0 0 0 2px #000,0 6px 16px rgba(0,0,0,.6)}
.adv-t-monitor .adv-door:nth-child(odd) .adv-flap{background:radial-gradient(ellipse at center,#22303a 0,#06100f 75%)}
.adv-t-monitor .adv-flap::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 1px,transparent 1px 3px);animation:adv-roll 6s linear infinite}
.adv-t-monitor .adv-flap::after{content:"● REC";position:absolute;left:7px;top:5px;font-size:10px;color:#ff3355;letter-spacing:1px;animation:adv-blink 1s steps(2) infinite}
@keyframes adv-roll{to{background-position:0 60px}}
@keyframes adv-blink{50%{opacity:0}}
.adv-t-monitor .adv-num{color:#c9b8ff;text-shadow:0 0 10px #8a6bff}
.adv-t-monitor .adv-door.open .adv-flap{transform:scaleY(.01);opacity:0;transition:transform .35s ease-in,opacity .2s .3s}
.adv-t-monitor .adv-door:not(.locked):hover .adv-flap{transform:scale(1.04)}
.adv-t-monitor .adv-door.open:hover .adv-flap{transform:scaleY(.01)}
.adv-t-ps2 .adv-flap{border-radius:4px;background-image:linear-gradient(transparent 0 70%,rgba(60,0,0,.35) 100%),repeating-linear-gradient(90deg,rgba(0,0,0,.25) 0 2px,transparent 2px 9px),var(--adv-door);border:3px solid #1d1d14;filter:contrast(1.1)}
.adv-t-ps2 .adv-door:nth-child(odd) .adv-flap{background-image:linear-gradient(transparent 0 60%,rgba(70,0,0,.4) 100%),repeating-linear-gradient(0deg,rgba(0,0,0,.25) 0 2px,transparent 2px 9px),var(--adv-door2)}
.adv-t-ps2 .adv-flap::before{content:"0,99 €";position:absolute;left:6px;top:6px;font-size:10px;background:#e8e0a0;color:#300;padding:1px 4px;transform:rotate(-6deg)}
.adv-t-ps2 .adv-flap::after{content:"";position:absolute;right:12%;bottom:8%;width:32%;height:22%;background:radial-gradient(ellipse,rgba(110,0,0,.7),transparent 70%)}
.adv-t-ps2 .adv-num{color:#e8dcb0;text-shadow:2px 2px 0 #300,0 0 8px #000}
.adv-t-ps2.adv-root::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:4;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 4px),radial-gradient(ellipse,transparent 55%,rgba(0,0,0,.6))}
`;

  let cssDone = false;
  function injectCss(fontUrl) {
    if (!cssDone) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssDone = true; }
    if (fontUrl && !document.querySelector(`link[href="${fontUrl}"]`)) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = fontUrl; document.head.appendChild(l); }
  }

  // ---------------- Sound ----------------
  let AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (AC.state === 'suspended') AC.resume(); return AC; }
  function note(f, t, d, o = {}) { const A = ac(); if (!A) return; const os = A.createOscillator(), g = A.createGain(); os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t); if (o.det) os.detune.value = o.det; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.v || .12, t + (o.a || .005)); g.gain.exponentialRampToValueAtTime(.0005, t + d); os.connect(g); g.connect(o.out || A.destination); os.start(t); os.stop(t + d + .05); }
  function noiseHit(t, d, f, v, out) { const A = ac(); if (!A) return; const b = A.createBuffer(1, A.sampleRate * d, A.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length); const s = A.createBufferSource(); s.buffer = b; const fl = A.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f; const g = A.createGain(); g.gain.value = v; s.connect(fl); fl.connect(g); g.connect(out || A.destination); s.start(t); }
  const mtof = n => 440 * Math.pow(2, (n - 69) / 12);
  const MEL = { happy: [76, 79, 84, 83, 79, 76, 74, 76, 79, 81, 79, 76, 72, 74, 76, 0], horror: [69, 72, 71, 68, 69, 64, 65, 63, 62, 0, 63, 68, 67, 0, 64, 0], eerie: [64, 67, 71, 72, 71, 67, 64, 0, 62, 66, 69, 71, 69, 66, 62, 0] };

  function create(cfg) {
    injectCss(cfg.fontUrl);
    const th = cfg.theme, key = 'advent-' + cfg.key;
    let st = {}; try { st = JSON.parse(ls.get(key) || '{}'); } catch (e) { st = {}; }
    const save = () => ls.set(key, JSON.stringify(st));
    let soundOn = ls.get(key + '-snd') !== '0';
    const rng = seeded(cfg.key);
    const order = [...Array(23)].map((_, i) => i + 1); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const bigAt = 7 + Math.floor(rng() * 8); order.splice(bigAt, 0, 24);
    const decoAt = [3, 13, 21].map(x => Math.min(order.length, x));

    function season() { const d = dayInfo(); if (st.season !== d.season) { st.season = d.season; st.opened = []; save(); } st.opened = st.opened || []; return d; }
    function isOpen(n) { season(); return st.opened.includes(n); }
    // vergangene Türchen kann man nachholen, zukünftige nicht
    function canOpen(n, d) { return !st.opened.includes(n) && (d.test ? true : d.today > 0 && n <= d.today); }
    function todayDoor() { const d = season(); let c = 0; for (let n = 1; n <= 24; n++) if (canOpen(n, d)) c++; return c; }

    let root = null, grid, fxC, fx, modal, toast, coinsEl, musicT = null, raf = 0, parts = [], prevFocus = null;
    const out = { open, close, button, todayDoor, refresh: () => { if (root) render(); updLaunchers(); } };

    // -------- Partikel --------
    function spawnAmbient(W, H) {
      const k = th.particles || 'snow';
      if (k === 'ash') return { x: rnd(0, W), y: -10, vx: rnd(-.3, .3), vy: rnd(.4, 1.4), r: rnd(1, 3), c: Math.random() < .25 ? `rgba(255,${80 + Math.random() * 80 | 0},40,.9)` : `rgba(${200 + Math.random() * 55 | 0},${200 + Math.random() * 55 | 0},${210 + Math.random() * 45 | 0},.85)`, life: 1e9, sq: false };
      if (k === 'pixel') return { x: rnd(0, W), y: -10, vx: rnd(-.4, .4), vy: rnd(.6, 1.8), r: Math.random() < .2 ? 5 : 3, c: Math.random() < .15 ? '#ffd23a' : '#ffffff', life: 1e9, sq: true };
      if (k === 'static') return { x: rnd(0, W), y: -10, vx: rnd(-.2, .2), vy: rnd(.3, 1), r: rnd(1, 2.5), c: Math.random() < .3 ? 'rgba(180,140,255,.9)' : 'rgba(230,230,255,.8)', life: 1e9, sq: Math.random() < .5 };
      if (k === 'ps2') return { x: rnd(0, W), y: -10, vx: rnd(-.2, .2), vy: rnd(.2, .8), r: rnd(1.5, 3.5), c: Math.random() < .2 ? 'rgba(150,0,0,.8)' : 'rgba(220,220,190,.7)', life: 1e9, sq: true };
      return { x: rnd(0, W), y: -10, vx: rnd(-.4, .4), vy: rnd(.5, 1.6), r: rnd(1.2, 3.6), c: 'rgba(255,255,255,.9)', life: 1e9, sq: false };
    }
    function burst(x, y, n, big) {
      const cols = th.burst || ['#ffd23a', '#ff3b5c', '#3ddc84', '#ffffff', '#5ab0ff'];
      for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = rnd(2, big ? 13 : 8); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (big ? 4 : 2), g: .22, r: rnd(2, big ? 7 : 5), c: cols[i % cols.length], life: rnd(50, 110), sq: Math.random() < .6, rot: rnd(0, 6), vr: rnd(-.3, .3), burst: true }); }
    }
    function loop() {
      raf = requestAnimationFrame(loop); if (!fx) return;
      const W = fxC.width = innerWidth, H = fxC.height = innerHeight;
      fx.clearRect(0, 0, W, H);
      if (th.bgFx) th.bgFx(fx, performance.now() / 1000, W, H);
      let amb = 0; for (const p of parts) if (!p.burst) amb++;
      if (amb < (th.amount || 90) && Math.random() < .7) parts.push(spawnAmbient(W, H));
      for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += p.vx + (p.burst ? 0 : Math.sin(p.y * .02 + i) * .3); p.y += p.vy; if (p.g) p.vy += p.g; p.life--; if (p.rot !== undefined) p.rot += p.vr;
        if (p.y > H + 20 || p.life <= 0) { parts.splice(i, 1); continue; }
        fx.globalAlpha = p.burst ? Math.min(1, p.life / 40) : 1; fx.fillStyle = p.c;
        if (p.sq) { fx.save(); fx.translate(p.x, p.y); if (p.rot) fx.rotate(p.rot); fx.fillRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.2); fx.restore(); } else { fx.beginPath(); fx.arc(p.x, p.y, p.r, 0, 7); fx.fill(); } }
      fx.globalAlpha = 1;
      if (cdEl) tickCountdown();
    }

    // -------- Musik --------
    function music(on) {
      clearInterval(musicT); musicT = null; if (!on || !soundOn) return; const A = ac(); if (!A) return;
      const mel = MEL[th.music || 'happy'] || MEL.happy; let i = 0; const hor = th.music === 'horror';
      musicT = setInterval(() => { const A2 = ac(); if (!A2) return; const n = mel[i++ % mel.length]; const t = A2.currentTime + .02;
        if (n) { note(mtof(n), t, hor ? 1.8 : 1.1, { type: 'triangle', v: .05, det: hor ? rnd(-30, 30) : 0 }); note(mtof(n + 12), t, .6, { v: .02 }); }
        if (i % 4 === 1) note(mtof((mel[0] || 64) - 24), t, 1.6, { type: 'sine', v: .05 });
        if (th.music !== 'horror' && i % 2 === 0) noiseHit(t, .05, 7000, .03);
      }, hor ? 420 : 300);
    }
    const SND = {
      creak() { if (!soundOn) return; const A = ac(); if (!A) return; const t = A.currentTime; if (th.music === 'eerie') { noiseHit(t, .3, 2500, .25); note(90, t, .3, { type: 'square', v: .05 }); note(1200, t + .25, .15, { type: 'square', v: .04 }); return; } note(180, t, .6, { type: 'sawtooth', v: .05 }); note(260, t + .1, .5, { type: 'sawtooth', v: .03 }); noiseHit(t, .4, 900, .15); },
      lock() { if (!soundOn) return; const A = ac(); if (!A) return; const t = A.currentTime; note(160, t, .12, { type: 'square', v: .08 }); note(120, t + .1, .15, { type: 'square', v: .08 }); },
      win(big) { if (!soundOn) return; const A = ac(); if (!A) return; const t = A.currentTime; const hor = th.music === 'horror';
        const seq = hor ? [57, 60, 63, 66, 69] : th.music === 'eerie' ? [64, 67, 71, 76, 79] : [72, 76, 79, 84, 88];
        seq.forEach((n, k) => note(mtof(n), t + k * .09, 1.2, { type: 'triangle', v: .1, det: hor ? rnd(-20, 20) : 0 }));
        if (big) { [48, 55, 60, 64].forEach(n => note(mtof(n), t + .5, 2.2, { type: 'sawtooth', v: .035, a: .05 })); noiseHit(t + .45, .8, 5000, .15); }
        if (hor) note(55, t, 1.5, { type: 'sawtooth', v: .1 }); },
      coin() { if (!soundOn) return; const A = ac(); if (!A) return; const t = A.currentTime; note(1318, t, .12, { type: 'square', v: .05 }); note(1760, t + .07, .25, { type: 'square', v: .05 }); },
      click() { if (!soundOn) return; const A = ac(); if (!A) return; note(700, A.currentTime, .05, { type: 'square', v: .04 }); }
    };

    // -------- Aufbau --------
    let cdEl = null;
    function build() {
      root = document.createElement('div'); root.className = 'adv-root adv-t-' + (th.style || 'bunker');
      const V = { '--adv-bg': th.bg, '--adv-bg-solid': th.bgSolid || '#000', '--adv-text': th.text || '#fff', '--adv-acc': th.acc, '--adv-acc2': th.acc2, '--adv-door': th.door, '--adv-door2': th.door2 || th.door, '--adv-inside': th.inside || 'radial-gradient(circle,#3a2a10,#0a0604)', '--adv-num': th.num || '#fff', '--adv-font': th.font || 'system-ui,sans-serif', '--adv-tfont': th.tfont || th.font, '--adv-nfont': th.nfont || th.tfont || th.font, '--adv-rad': th.rad || '12px', '--adv-card': th.card || '#120a0a', '--adv-ray': th.ray || 'rgba(255,220,120,.35)' };
      for (const k in V) root.style.setProperty(k, V[k]);
      root.innerHTML = `<canvas class="adv-fx"></canvas>
        <div class="adv-top"><button class="adv-x" title="Schließen">✕</button><div class="adv-coins"></div><button class="adv-snd" title="Ton">🔊</button></div>
        <div class="adv-head"><h1 class="adv-title"></h1><div class="adv-sub"></div><div class="adv-cd"></div></div>
        <div class="adv-grid"></div>
        <div class="adv-inv"><h3></h3><div class="adv-chips adv-own"></div><div class="adv-note"></div><div class="adv-code" hidden><input maxlength="24" placeholder="Geheimcode eingeben"><button class="adv-chip">🔑 Einlösen</button></div></div>
        <div class="adv-inv adv-shop" hidden><h3></h3><div class="adv-chips adv-shopl"></div></div>
        <div class="adv-modal"><div class="adv-card"><div class="adv-rays"></div><div class="adv-big"></div><div class="adv-badge"></div><div class="adv-name"></div><div class="adv-desc"></div><div class="adv-btns"></div></div></div>
        <div class="adv-toast"></div>`;
      document.body.appendChild(root);
      fxC = root.querySelector('.adv-fx'); fx = fxC.getContext('2d'); grid = root.querySelector('.adv-grid'); modal = root.querySelector('.adv-modal'); toast = root.querySelector('.adv-toast'); coinsEl = root.querySelector('.adv-coins');
      root.querySelector('.adv-title').textContent = cfg.title || 'ADVENTSKALENDER';
      root.querySelector('.adv-inv h3').textContent = cfg.invTitle || '🎁 Deine Kalender-Belohnungen';
      root.querySelector('.adv-x').onclick = close;
      const sb = root.querySelector('.adv-snd'); sb.textContent = soundOn ? '🔊' : '🔇';
      sb.onclick = () => { soundOn = !soundOn; ls.set(key + '-snd', soundOn ? '1' : '0'); sb.textContent = soundOn ? '🔊' : '🔇'; music(soundOn); };
      modal.addEventListener('click', e => { if (e.target === modal) hideModal(); });
      if (cfg.redeem) { const cb = root.querySelector('.adv-code'); cb.hidden = false; const inp = cb.querySelector('input'); const go = () => { const v = inp.value.trim().toUpperCase(); if (!v) return; const res = cfg.redeem(v); if (res === 'have') { say('✔ Den Skin hast du schon!'); } else if (res) { inp.value = ''; showItem(res, true, true); } else { SND.lock(); say('❌ Falscher Code'); } }; cb.querySelector('button').onclick = go; inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); }); }
      if (cfg.shop) { const sh = root.querySelector('.adv-shop'); sh.hidden = false; sh.querySelector('h3').textContent = cfg.shopTitle || '🛒 Skin-Shop'; }
    }
    function coinsTxt() { return (cfg.coinIcon || '🪙') + ' ' + (cfg.getCoins ? cfg.getCoins() : 0); }
    function render() {
      const d = season(); coinsEl.textContent = coinsTxt();
      const sub = root.querySelector('.adv-sub'), cd = root.querySelector('.adv-cd');
      if (d.today === 0) { sub.textContent = cfg.waitText || 'Das erste Türchen öffnet sich am 1. Dezember!'; cd.innerHTML = '<div class="adv-count"><b>0<small>TAGE</small></b><b>0<small>STD</small></b><b>0<small>MIN</small></b><b>0<small>SEK</small></b></div>'; cdEl = cd; tickCountdown(); }
      else if (d.over) { cdEl = null; cd.innerHTML = ''; sub.textContent = cfg.overText || '🎄 Der Adventskalender ist vorbei – frohe Weihnachten! Deine Belohnungen behältst du.'; }
      else { cdEl = null; cd.innerHTML = ''; const left = todayDoor(); sub.textContent = left ? (d.test ? `🎁 TEST: ${left} Türchen offen` : left > 1 ? `🎁 ${left} Türchen warten auf dich – verpasste kannst du nachholen!` : `🎁 Heute ist der ${Math.min(24, d.today)}. Dezember – ein Türchen wartet auf dich!`) : (d.today >= 24 ? (cfg.doneText || '🎄 Frohe Weihnachten!') : (cfg.tomorrowText || '✔ Dein Türchen für heute ist offen – komm morgen wieder!')); }
      grid.innerHTML = '';
      order.forEach((n, idx) => {
        if (decoAt.includes(idx) && th.deco) { const dd = document.createElement('div'); dd.className = 'adv-deco'; dd.textContent = th.deco[decoAt.indexOf(idx) % th.deco.length]; dd.style.animationDelay = (-idx * .4) + 's'; grid.appendChild(dd); }
        const r = cfg.rewards[n - 1], opened = st.opened.includes(n), ready = canOpen(n, d), missed = !opened && !ready && n < d.today, locked = !opened && !ready && !missed;
        const b = document.createElement('button'); b.className = 'adv-door' + (n === 24 ? ' big' : '') + (opened ? ' open' : '') + (ready ? ' ready' : '') + (locked ? ' locked' : '') + (missed ? ' locked missed' : '');
        b.setAttribute('aria-label', 'Türchen ' + n); if (ready) b.dataset.tag = 'HEUTE!';
        b.innerHTML = `<div class="adv-in"><i>${r.icon || (r.t === 'coins' ? (cfg.coinIcon || '🪙') : '🎁')}</i><small>${r.t === 'coins' ? '+' + r.n : esc(r.short || r.name)}</small></div><div class="adv-flap"><span class="adv-num">${n}</span>${locked ? '<span class="adv-lock">🔒</span>' : ''}${missed ? '<span class="adv-lock">✖</span>' : ''}</div>`;
        b.onclick = () => doorClick(n, b);
        grid.appendChild(b);
      });
      // Inventar
      const chips = root.querySelector('.adv-own'); chips.innerHTML = '';
      const skins = cfg.ownedList ? cfg.ownedList() : cfg.rewards.filter((r, i) => r.t === 'skin' && st.opened.includes(i + 1));
      if (cfg.shop) { const sl = root.querySelector('.adv-shopl'); sl.innerHTML = ''; for (const it of cfg.shop) { const own = cfg.owns && cfg.owns(it.id), eq = cfg.equipped && cfg.equipped() === it.id, coins = cfg.getCoins ? cfg.getCoins() : 0; const c = document.createElement('button'); c.className = 'adv-chip' + (eq ? ' eq' : '') + (!own && coins < it.price ? ' no' : ''); c.innerHTML = `<span>${it.icon}</span>${esc(it.name)}<span class="adv-pr">${own ? (eq ? '✔ aktiv' : '✔') : (cfg.coinIcon || '🪙') + ' ' + it.price}</span>`; c.onclick = () => { if (own) { if (cfg.equip) { cfg.equip(it.id); SND.click(); say('✔ ' + it.name + (cfg.equipText || ' ist jetzt aktiv!')); render(); } return; } if (coins < it.price) { SND.lock(); say(`❌ Du brauchst ${it.price} ${cfg.coinName || 'Münzen'} (du hast ${coins}).`); return; } if (cfg.buy && cfg.buy(it.id)) { SND.coin(); burst(innerWidth / 2, innerHeight * .8, 60); say('🛒 ' + it.name + ' gekauft!'); if (cfg.equip) cfg.equip(it.id); render(); } }; sl.appendChild(c); } }
      root.querySelector('.adv-note').textContent = skins.length ? (cfg.invNote || 'Antippen zum Anziehen.') : (cfg.invEmpty || 'Noch keine Skins – öffne Türchen, um exklusive Skins und Code-Skins zu bekommen!');
      for (const r of skins) { const c = document.createElement('button'); c.className = 'adv-chip' + (cfg.equipped && cfg.equipped() === r.id ? ' eq' : ''); c.innerHTML = `<span>${r.icon}</span>${esc(r.name)}`; c.onclick = () => { if (cfg.equip) { cfg.equip(r.id); SND.click(); say('✔ ' + r.name + (cfg.equipText || ' ist jetzt aktiv!')); render(); } }; chips.appendChild(c); }
    }
    function tickCountdown() { const d = dayInfo(); if (d.today > 0) { render(); return; } let s = Math.max(0, Math.floor(d.until / 1000)); const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60]; const bs = cdEl.querySelectorAll('b'); bs.forEach((b, i) => { if (b.firstChild.nodeValue !== String(v[i])) b.firstChild.nodeValue = String(v[i]); }); }
    function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
    let toastT = 0; function say(t) { toast.textContent = t; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 2600); }

    function doorClick(n, el) {
      const d = season();
      if (st.opened.includes(n)) { showReward(n, false); return; }
      if (!canOpen(n, d) && (n < d.today || d.over)) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); SND.lock(); say(`✖ Türchen ${n} gab es nur am ${n}. Dezember.`); return; }
      if (!canOpen(n, d)) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); SND.lock(); const days = d.today === 0 ? Math.ceil(d.until / 864e5) + n - 1 : n - d.today; say(`🔒 Türchen ${n} öffnet sich am ${n}. Dezember` + (days > 0 ? ` – noch ${days} ${days === 1 ? 'Tag' : 'Tage'}.` : '.')); return; }
      // öffnen
      st.opened.push(n); save(); SND.creak(); el.classList.remove('ready'); el.classList.add('open');
      const r = el.getBoundingClientRect(); setTimeout(() => burst(r.left + r.width / 2, r.top + r.height / 2, n === 24 ? 160 : 70, n === 24), 250);
      const rw = cfg.rewards[n - 1];
      if (rw.t === 'coins') { if (cfg.addCoins) cfg.addCoins(rw.n); } else if (cfg.grant) cfg.grant(rw.id);
      setTimeout(() => showReward(n, true), 750);
      updLaunchers();
    }
    function showReward(n, fresh) { showItem(cfg.rewards[n - 1], fresh, n === 24); }
    function showItem(r, fresh, isBig) {
      const card = modal.querySelector('.adv-card');
      card.querySelector('.adv-big').textContent = r.icon || (r.t === 'coins' ? (cfg.coinIcon || '🪙') : '🎁');
      const bd = card.querySelector('.adv-badge');
      if (r.t === 'coins') { bd.className = 'adv-badge'; bd.textContent = (cfg.coinName || 'MÜNZEN').toUpperCase(); card.querySelector('.adv-name').textContent = '+' + r.n + ' ' + (cfg.coinName || 'Münzen'); card.querySelector('.adv-desc').textContent = r.desc || cfg.coinDesc || 'Wurde deinem Konto gutgeschrieben.'; }
      else { bd.className = 'adv-badge ' + (r.kind === 'code' ? 'code' : 'ex'); bd.textContent = r.kind === 'code' ? '🔑 CODE-SKIN' : '⭐ EXKLUSIV'; card.querySelector('.adv-name').textContent = r.name; card.querySelector('.adv-desc').textContent = r.desc || ''; }
      const bt = card.querySelector('.adv-btns'); bt.innerHTML = '';
      const mk = (txt, alt, fn) => { const b = document.createElement('button'); b.className = 'adv-btn' + (alt ? ' alt' : ''); b.textContent = txt; b.onclick = fn; bt.appendChild(b); return b; };
      if (r.t === 'skin' && cfg.equip) mk(cfg.equipBtn || '👕 Jetzt anziehen', false, () => { cfg.equip(r.id); SND.click(); hideModal(); say('✔ ' + r.name + (cfg.equipText || ' ist jetzt aktiv!')); render(); });
      mk(fresh ? (r.t === 'coins' ? 'Einsammeln!' : 'Juhu!') : 'Schließen', r.t === 'skin' && !!cfg.equip, () => { hideModal(); if (fresh && r.t === 'coins') flyCoins(); });
      card.querySelector('.adv-big').style.fontSize = isBig ? '120px' : '';
      modal.classList.add('on');
      if (fresh) { SND.win(isBig || r.kind === 'code' || r.kind === 'exklusiv'); burst(innerWidth / 2, innerHeight / 2 - 60, isBig ? 220 : 110, true); }
      render();
    }
    function hideModal() { modal.classList.remove('on'); }
    function flyCoins() {
      const tr = coinsEl.getBoundingClientRect();
      for (let i = 0; i < 10; i++) { const c = document.createElement('div'); c.className = 'adv-fly'; c.textContent = cfg.coinIcon || '🪙'; c.style.left = (innerWidth / 2 + rnd(-60, 60)) + 'px'; c.style.top = (innerHeight / 2 + rnd(-40, 40)) + 'px'; root.appendChild(c);
        setTimeout(() => { c.style.transform = `translate(${tr.left + tr.width / 2 - parseFloat(c.style.left)}px,${tr.top - parseFloat(c.style.top)}px) scale(.6)`; c.style.opacity = '.2'; }, 30 + i * 60);
        setTimeout(() => { c.remove(); SND.coin(); coinsEl.textContent = coinsTxt(); coinsEl.classList.remove('bump'); void coinsEl.offsetWidth; coinsEl.classList.add('bump'); }, 950 + i * 60); }
    }
    function keyCap(e) { if (!root || !root.classList.contains('on')) return; if (e.key === 'Escape') { if (modal.classList.contains('on')) hideModal(); else close(); } e.stopImmediatePropagation(); if (e.key !== 'Tab') e.preventDefault(); }

    function open() {
      if (!root) build(); prevFocus = document.activeElement;
      if (document.pointerLockElement) try { document.exitPointerLock(); } catch (e) {}
      render(); root.style.display = 'flex'; requestAnimationFrame(() => root.classList.add('on'));
      parts = []; cancelAnimationFrame(raf); loop();
      addEventListener('keydown', keyCap, true); addEventListener('keyup', keyCap, true);
      music(true); if (cfg.onToggle) cfg.onToggle(true);
      root.querySelector('.adv-x').focus();
    }
    function close() {
      if (!root) return; root.classList.remove('on'); hideModal(); music(false); cancelAnimationFrame(raf);
      removeEventListener('keydown', keyCap, true); removeEventListener('keyup', keyCap, true);
      setTimeout(() => { if (!root.classList.contains('on')) root.style.display = 'none'; }, 350);
      if (cfg.onToggle) cfg.onToggle(false); updLaunchers();
      if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) {}
    }
    const launchers = [];
    function updLaunchers() { const n = todayDoor(); for (const b of launchers) { let d = b.querySelector('.adv-dot'); if (n) { if (!d) { d = document.createElement('span'); d.className = 'adv-dot'; b.appendChild(d); } d.textContent = n; } else if (d) d.remove(); } }
    function button(label, cls) { const b = document.createElement('button'); b.className = (cls || '') + ' adv-launch'; b.innerHTML = label || '🎄 Adventskalender'; b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); ac(); open(); }; launchers.push(b); setTimeout(updLaunchers, 0); return b; }
    setInterval(updLaunchers, 60000);
    return out;
  }
  window.Advent = { create, dayInfo };
})();
