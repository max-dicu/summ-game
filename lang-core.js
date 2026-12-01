'use strict';
// Sprach-Kern (Maxi D. Studio): Sprachwahl beim Start + Übersetzung der Oberfläche.
// Jedes Spiel ruft LangKit.create({ key, data, render, css }) mit eigenem Aussehen der Sprachwahl auf.
// data: Zeilen "Deutsch|English|Română|Български|Türkçe|Русский" (exakte Texte und Wörter/Phrasen)
(function () {
  if (window.LangKit) return;
  const LANGS = [['de', 'Deutsch', '🇩🇪'], ['en', 'English', '🇬🇧'], ['ro', 'Română', '🇷🇴'], ['bg', 'Български', '🇧🇬'], ['tr', 'Türkçe', '🇹🇷'], ['ru', 'Русский', '🇷🇺']];
  const IDX = { de: 0, en: 1, ro: 2, bg: 3, tr: 4, ru: 5 };
  const SPEECH = { de: 'de-DE', en: 'en-US', ro: 'ro-RO', bg: 'bg-BG', tr: 'tr-TR', ru: 'ru-RU' };
  // gemeinsame Texte (Adventskalender & Allgemeines)
  const COMMON = `Adventskalender|Advent calendar|Calendar de Advent|Адвент календар|Advent takvimi|Адвент-календарь
ADVENTSKALENDER|ADVENT CALENDAR|CALENDAR DE ADVENT|АДВЕНТ КАЛЕНДАР|ADVENT TAKVİMİ|АДВЕНТ-КАЛЕНДАРЬ
🎄 Adventskalender|🎄 Advent calendar|🎄 Calendar de Advent|🎄 Адвент календар|🎄 Advent takvimi|🎄 Адвент-календарь
Das erste Türchen öffnet sich am 1. Dezember!|The first door opens on December 1st!|Prima ușiță se deschide pe 1 decembrie!|Първото прозорче се отваря на 1 декември!|İlk kapı 1 Aralık'ta açılıyor!|Первое окошко откроется 1 декабря!
Einsammeln!|Collect!|Colectează!|Вземи!|Topla!|Забрать!
HEUTE!|TODAY!|AZI!|ДНЕС!|BUGÜN!|СЕГОДНЯ!
Juhu!|Yay!|Ura!|Ура!|Yaşasın!|Ура!
Schließen|Close|Închide|Затвори|Kapat|Закрыть
Türchen|Door|Ușița|Прозорче|Kapı|Окошко
Wurde deinem Konto gutgeschrieben.|Added to your account.|A fost adăugat în contul tău.|Добавено към сметката ти.|Hesabına eklendi.|Зачислено на твой счёт.
Antippen zum Anziehen.|Tap to equip.|Atinge pentru a echipa.|Докосни, за да екипираш.|Kuşanmak için dokun.|Нажми, чтобы надеть.
🔑 Einlösen|🔑 Redeem|🔑 Revendică|🔑 Използвай|🔑 Kullan|🔑 Активировать
✔ Den Skin hast du schon!|✔ You already have that!|✔ Îl ai deja!|✔ Вече го имаш!|✔ Zaten sende var!|✔ Это у тебя уже есть!
❌ Falscher Code|❌ Wrong code|❌ Cod greșit|❌ Грешен код|❌ Yanlış kod|❌ Неверный код
TAGE|DAYS|ZILE|ДНИ|GÜN|ДНИ
STD|HRS|ORE|ЧАСА|SA|ЧАС
MIN|MIN|MIN|МИН|DK|МИН
SEK|SEC|SEC|СЕК|SN|СЕК
Münzen|Coins|Monede|Монети|Altın|Монеты
MÜNZEN|COINS|MONEDE|МОНЕТИ|ALTIN|МОНЕТЫ
Zurück|Back|Înapoi|Назад|Geri|Назад
Weiter|Continue|Continuă|Напред|Devam|Дальше
Pause|Pause|Pauză|Пауза|Duraklat|Пауза
Menü|Menu|Meniu|Меню|Menü|Меню
Neustart|Restart|Repornește|Рестарт|Yeniden başlat|Заново
Nochmal|Again|Din nou|Отново|Tekrar|Ещё раз
Spielen|Play|Joacă|Играй|Oyna|Играть
Mehrspieler|Multiplayer|Multiplayer|Мултиплейър|Çok oyunculu|Мультиплеер
Einstellungen|Settings|Setări|Настройки|Ayarlar|Настройки
Sprache|Language|Limbă|Език|Dil|Язык
🌍 Sprache|🌍 Language|🌍 Limbă|🌍 Език|🌍 Dil|🌍 Язык`;
  function parse(txt) { const m = new Map(); for (const line of txt.split('\n')) { const p = line.split('|'); if (p.length >= 6 && p[0].trim()) m.set(p[0].trim(), p.slice(0, 6).map((s) => s.trim())); } return m; }
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  window.LangKit = {
    LANGS, SPEECH,
    create(cfg) {
      const key = 'lang.' + (cfg.key || 'game');
      const D = parse(COMMON); for (const [k, v] of parse(cfg.data || '')) D.set(k, v);
      // Phrasen für Teil-Ersetzungen: längste zuerst, nur ganze Wörter
      let phrases = null;
      const buildPhrases = () => { phrases = [...D.keys()].filter((k) => k.length >= 3 && !/^[\d\W]+$/.test(k)).sort((a, b) => b.length - a.length).map((k) => [new RegExp('(^|[^\\p{L}])' + esc(k) + '(?![\\p{L}])', 'gu'), k]); };
      let lang = 'de'; try { lang = localStorage.getItem(key) || localStorage.getItem('lang.last') || 'de'; } catch (e) { /* privat */ }
      if (!IDX.hasOwnProperty(lang)) lang = 'de';
      const orig = new WeakMap();
      let cache = new Map();
      const tr = (s) => { if (lang === 'de' || typeof s !== 'string' || !s) return s; let c = cache.get(s); if (c === undefined) { if (cache.size > 3000) cache.clear(); c = tr0(s); cache.set(s, c); } return c; };
      const tr0 = (s) => {
        const i = IDX[lang], t = s.trim(), hit = D.get(t);
        if (hit) return s.replace(t, hit[i] || t);
        if (cfg.msgs) for (const [re, arr] of cfg.msgs) if (re.test(s)) { re.lastIndex = 0; return s.replace(re, (...a) => arr[i - 1].replace(/\$(\d)/g, (_, n) => a[+n] || '')); }
        if (!phrases) buildPhrases();
        let o = s; for (const [re, k] of phrases) if (o.indexOf(k) >= 0) o = o.replace(re, (_, pre) => pre + (D.get(k)[i] || k));
        return o;
      };
      function walk(root) {
        const w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) {
          const pe = n.parentElement; if (!pe || /SCRIPT|STYLE|TEXTAREA/.test(pe.tagName) || pe.closest('[data-notr]')) continue;
          let o = orig.get(n); if (o === undefined || (n.nodeValue !== o.out)) { o = { src: n.nodeValue, out: null }; orig.set(n, o); }
          const v = lang === 'de' ? o.src : tr(o.src); if (v !== n.nodeValue) n.nodeValue = v; o.out = n.nodeValue;
        }
        for (const el of (root || document.body).querySelectorAll('[placeholder],[title]')) for (const a of ['placeholder', 'title']) { const v = el.getAttribute(a); if (!v) continue; const ok = 'data-o-' + a; if (!el.hasAttribute(ok)) el.setAttribute(ok, v); const t = tr(el.getAttribute(ok)); if (t !== v) el.setAttribute(a, t); }
      }
      let pend = false;
      const mo = new MutationObserver(() => { if (pend || lang === 'de') return; pend = true; setTimeout(() => { pend = false; walk(); }, 60); });
      const api = {
        lang: () => lang, tr, speech: () => SPEECH[lang],
        set(l) { lang = l; cache = new Map(); try { localStorage.setItem(key, l); localStorage.setItem('lang.last', l); } catch (e) { /* egal */ } document.documentElement.lang = l; walk(); if (cfg.onSet) cfg.onSet(l); },
        open() {
          const root = document.createElement('div'); root.className = 'lk-root'; root.setAttribute('data-notr', '');
          const st = document.createElement('style'); st.textContent = '.lk-root{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;overflow:auto}' + (cfg.css || ''); root.appendChild(st);
          let done = false;
          const choose = (l) => { if (done) return; done = true; api.set(l); root.classList.add('lk-out'); setTimeout(() => root.remove(), 450); if (cfg.onDone) cfg.onDone(l); };
          cfg.render(root, LANGS, lang, choose);
          root.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.target.closest('button')) choose(lang); });
          document.body.appendChild(root);
          const f = root.querySelector('button.lk-cur') || root.querySelector('button'); if (f) setTimeout(() => f.focus(), 30);
          return root;
        }
      };
      const start = () => { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); if (cfg.button) { const b = cfg.button(); if (b) b.onclick = () => api.open(); } if (cfg.askEveryStart !== false) api.open(); else api.set(lang); };
      if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else setTimeout(start, 0);
      return api;
    }
  };
})();
