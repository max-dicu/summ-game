'use strict';
// Nur am 10.12.2026 (deutsche Zeit): „Alles Gute zum Geburtstag, Viktor!“ – Band oben + Konfetti beim Start
(function () {
  function today() {
    try { const o = {}; for (const p of new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date())) o[p.type] = +p.value; return o; }
    catch (e) { const d = new Date(); return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() }; }
  }
  const t = today();
  if (!(/bdaytest/.test(location.search) || (t.year === 2026 && t.month === 12 && t.day === 10))) return;
  function go() {
    const st = document.createElement('style');
    st.textContent = '#vbd{position:fixed;left:50%;top:max(8px,env(safe-area-inset-top));transform:translateX(-50%);z-index:99990;pointer-events:none;padding:6px 18px;border-radius:999px;font:800 clamp(12px,2.6vw,20px) system-ui,Segoe UI,Arial,sans-serif;letter-spacing:.05em;color:#fff;white-space:nowrap;background:linear-gradient(90deg,#ff3a7a,#ffb020,#3ad08a,#3aa0ff,#c060ff,#ff3a7a);background-size:300% 100%;animation:vbdA 6s linear infinite;box-shadow:0 4px 18px rgba(0,0,0,.35);text-shadow:0 2px 2px rgba(0,0,0,.35)}' +
      '@keyframes vbdA{to{background-position:300% 0}}.vbdC{position:fixed;top:-20px;z-index:99989;width:9px;height:14px;pointer-events:none;animation:vbdF linear forwards}@keyframes vbdF{to{transform:translateY(110vh) rotate(720deg)}}';
    document.head.appendChild(st);
    const b = document.createElement('div'); b.id = 'vbd'; b.setAttribute('data-notr', ''); b.textContent = '🎂 ALLES GUTE ZUM GEBURTSTAG, VIKTOR! 🎉'; document.body.appendChild(b);
    const C = ['#ff3a7a', '#ffb020', '#3ad08a', '#3aa0ff', '#c060ff', '#fff'];
    for (let i = 0; i < 90; i++) { const c = document.createElement('i'); c.className = 'vbdC'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = C[i % C.length]; c.style.animationDuration = 3 + Math.random() * 4 + 's'; c.style.animationDelay = Math.random() * 2 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 9000); }
  }
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', go); else go();
})();
