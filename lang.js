'use strict';
// Viktors Flatter-Flug: Sprachen + Sprachwahl als bunte Pixel-Blöcke am Himmel
(function () {
  if (!window.LangKit) return;
  const data = `Weiche den Fischen aus!|Dodge the fish!|Fereste-te de pesti!|Избягвай рибите!|Balıklardan kaç!|Уворачивайся от рыб!
Das Walross|The Walrus|Morsa|Моржът|Mors|Морж
Viktors|Viktor's|Viktor:|Виктор:|Viktor'un|Виктор:
Flatter-Flug|Flutter Flight|Zbor Fâlfâit|Пърхащ полет|Çırpınan Uçuş|Порхающий полёт
Tippen oder Leertaste|Tap or press Space|Atinge sau apasă Spațiu|Докосни или натисни Интервал|Dokun veya Boşluk'a bas|Нажми или пробел
Tippen für neuen Versuch|Tap to try again|Atinge pentru o nouă încercare|Докосни за нов опит|Tekrar denemek için dokun|Нажми, чтобы попробовать снова
Gleich geht es los!|Get ready!|Imediat începe!|Започваме!|Birazdan başlıyor!|Сейчас начнётся!
Punkte|Points|Puncte|Точки|Puan|Очки
Rekord|Record|Record|Рекорд|Rekor|Рекорд
NEU!|NEW!|NOU!|НОВО!|YENİ!|НОВЫЙ!
ACHTUNG!|WARNING!|ATENȚIE!|ВНИМАНИЕ!|DİKKAT!|ВНИМАНИЕ!
Autsch!|Ouch!|Au!|Ох!|Ay!|Ой!
RAUS|OUT|AFARĂ|ВЪН|ELENDİ|ВЫБЫЛ
Lass dich ins Blockloch fallen!|Drop into the block hole!|Lasă-te să cazi în groapa de blocuri!|Пусни се в дупката от блокове!|Blok deliğine düş!|Прыгай в блочную дыру!
Warte auf die anderen …|Waiting for the others …|Îi aștept pe ceilalți …|Чакаме другите …|Diğerleri bekleniyor …|Ждём остальных …
verbindet …|connecting …|se conectează …|свързване …|bağlanıyor …|подключение …
Ton an (M)|Sound on (M)|Sunet pornit (M)|Звук вкл. (M)|Ses açık (M)|Звук вкл. (M)
Ton aus (M)|Sound off (M)|Sunet oprit (M)|Звук изкл. (M)|Ses kapalı (M)|Звук выкл. (M)
Stufe|Level|Nivelul|Ниво|Seviye|Уровень
Du fällst durch:|You fall through:|Cazi prin:|Падаш през:|Düşüyorsun:|Ты падаешь сквозь:
Oberwelt|Overworld|Lumea de sus|Горен свят|Üst dünya|Верхний мир
Feuerwelt|Fire world|Lumea de foc|Огнен свят|Ateş dünyası|Огненный мир
Wasserwelt|Water world|Lumea de apă|Воден свят|Su dünyası|Водный мир
Eiswelt|Ice world|Lumea de gheață|Леден свят|Buz dünyası|Ледяной мир
Wolkenwelt|Cloud world|Lumea norilor|Облачен свят|Bulut dünyası|Облачный мир
Wüstenwelt|Desert world|Lumea deșertului|Пустинен свят|Çöl dünyası|Пустынный мир
Bonbonwelt|Candy world|Lumea bomboanelor|Бонбонен свят|Şeker dünyası|Конфетный мир
Neonstadt|Neon city|Orașul neon|Неонов град|Neon şehir|Неоновый город
Pilzwald|Mushroom forest|Pădurea de ciuperci|Гъбена гора|Mantar ormanı|Грибной лес
Sternenleere|Star void|Golul stelelor|Звездна празнота|Yıldız boşluğu|Звёздная пустота
Eisrutsche|Ice slide|Tobogan de gheață|Ледена пързалка|Buz kaydırağı|Ледяная горка
Neonröhre|Neon tube|Tub de neon|Неонова тръба|Neon tüp|Неоновая труба
Regenbogentunnel|Rainbow tunnel|Tunelul curcubeu|Дъгов тунел|Gökkuşağı tüneli|Радужный туннель
Sandstrudel|Sand whirl|Vârtej de nisip|Пясъчен водовъртеж|Kum girdabı|Песчаный вихрь
Sporenschacht|Spore shaft|Puțul de spori|Шахта на спорите|Spor kuyusu|Споровая шахта
Zuckerschlund|Sugar gorge|Defileul de zahăr|Захарна бездна|Şeker boğazı|Сахарное ущелье
Ich komme wieder!|I'll be back!|Mă întorc!|Ще се върна!|Geri döneceğim!|Я вернусь!
Preis-Leistung von Joyor!|Joyor: great value!|Joyor: raport calitate-preț!|Joyor: страхотна цена!|Joyor: fiyat-performans!|Joyor: цена-качество!
Das war nur zum Aufwärmen!|That was just the warm-up!|A fost doar încălzirea!|Това беше само загрявка!|Bu sadece ısınmaydı!|Это была разминка!
Nächstes Mal kriege ich dich!|Next time I'll get you!|Data viitoare te prind!|Следващия път ще те хвана!|Bir dahaki sefere yakalarım!|В следующий раз поймаю!
Tschüssikowski!|Bye-bye!|Pa-pa!|Чао-чао!|Görüşürüz!|Пока-пока!
Bis gleich, Hühnchen!|See you soon, chicken!|Pe curând, puiule!|До скоро, пиле!|Görüşürüz, tavuk!|До скорого, цыплёнок!
Wir sehen uns wieder!|We'll meet again!|Ne vom revedea!|Пак ще се видим!|Yine görüşeceğiz!|Мы ещё встретимся!
Hast du Glück gehabt!|Lucky you!|Ai avut noroc!|Имаш късмет!|Şanslıydın!|Повезло тебе!
Ich renn noch ne Runde!|I'll run another lap!|Mai fac o tură!|Ще направя още една обиколка!|Bir tur daha koşacağım!|Пробегу ещё кружок!
Mir ist so schwindelig!|I'm so dizzy!|Ce amețit sunt!|Така ми се вие свят!|Başım çok dönüyor!|У меня так кружится голова!
Deine Gedanken gehören mir!|Your thoughts belong to me!|Gândurile tale îmi aparțin!|Мислите ти са мои!|Düşüncelerin benim!|Твои мысли принадлежат мне!
Hihihi, bis bald!|Hee-hee, see you!|Hihihi, pe curând!|Хихихи, до скоро!|Hihihi, görüşürüz!|Хи-хи, до скорого!
Ich geh erstmal pumpen!|Off to the gym!|Mă duc la sală!|Отивам на фитнес!|Spor salonuna gidiyorum!|Пойду качаться!
Capy, nach Hause!|Capy, home!|Capy, acasă!|Капи, вкъщи!|Capy, eve!|Капи, домой!
Nächstes Mal stemme ich dich!|Next time I'll lift you!|Data viitoare te ridic!|Следващия път ще те вдигна!|Bir dahaki sefere seni kaldırırım!|В следующий раз я тебя подниму!
Beintag verpasst!|Skipped leg day!|Am sărit ziua de picioare!|Пропуснах деня за крака!|Bacak gününü kaçırdım!|Пропустил день ног!
Proteinpause!|Protein break!|Pauză de proteine!|Протеинова почивка!|Protein molası!|Белковый перерыв!
Wir sehen uns im Gym!|See you at the gym!|Ne vedem la sală!|Ще се видим във фитнеса!|Spor salonunda görüşürüz!|Увидимся в зале!
Capybara, gib Gas!|Capybara, step on it!|Capibara, dă-i bătaie!|Капибара, давай!|Kapibara, gaza bas!|Капибара, газуй!
Lauf, Capy, lauf!|Run, Capy, run!|Fugi, Capy, fugi!|Тичай, Капи, тичай!|Koş, Capy, koş!|Беги, Капи, беги!
Ich stemme dich!|I'll lift you!|Te ridic!|Ще те вдигна!|Seni kaldıracağım!|Я тебя подниму!
Nur noch ein Satz!|Just one more set!|Încă o serie!|Още една серия!|Bir set daha!|Ещё один подход!
Capybara-Power!|Capybara power!|Puterea capibarei!|Капибарска сила!|Kapibara gücü!|Сила капибары!
Du entkommst mir nicht!|You won't escape me!|Nu-mi scapi!|Няма да ми избягаш!|Benden kaçamazsın!|Ты от меня не уйдёшь!
Daniel kommt wieder – noch stärker!|Daniel will be back – even stronger!|Daniel se întoarce – și mai puternic!|Даниел ще се върне – още по-силен!|Daniel geri dönecek – daha güçlü!|Даниэль вернётся – ещё сильнее!
Viktor kommt wieder – noch verrückter!|Viktor will be back – even crazier!|Viktor se întoarce – și mai nebun!|Виктор ще се върне – още по-луд!|Viktor geri dönecek – daha çılgın!|Виктор вернётся – ещё безумнее!
Viktor naht...|Viktor approaches...|Viktor se apropie...|Виктор приближава...|Viktor yaklaşıyor...|Виктор приближается...
Viktor verfolgt dich!|Viktor is chasing you!|Viktor te urmărește!|Виктор те преследва!|Viktor seni kovalıyor!|Виктор гонится за тобой!
Daniel reitet heran ...|Daniel rides in ...|Daniel vine călare ...|Даниел идва на кон ...|Daniel geliyor ...|Даниэль скачет ...
👥 Mehrspieler (2–4)|👥 Multiplayer (2–4)|👥 Multiplayer (2–4)|👥 Мултиплейър (2–4)|👥 Çok oyunculu (2–4)|👥 Мультиплеер (2–4)
Mehrspieler (2-4)|Multiplayer (2-4)|Multiplayer (2-4)|Мултиплейър (2-4)|Çok oyunculu (2-4)|Мультиплеер (2-4)
👥 Mehrspieler|👥 Multiplayer|👥 Multiplayer|👥 Мултиплейър|👥 Çok oyunculu|👥 Мультиплеер
👥 Raum|👥 Room|👥 Cameră|👥 Стая|👥 Oda|👥 Комната
Dein Name|Your name|Numele tău|Твоето име|Adın|Твоё имя
Name|Name|Nume|Име|Ad|Имя
Raum erstellen|Create room|Creează cameră|Създай стая|Oda oluştur|Создать комнату
Beitreten|Join|Intră|Влез|Katıl|Войти
Code für deine Freunde:|Code for your friends:|Cod pentru prietenii tăi:|Код за приятелите ти:|Arkadaşların için kod:|Код для друзей:
Warte auf Mitspieler …|Waiting for players …|Aștept jucători …|Чакаме играчи …|Oyuncular bekleniyor …|Ждём игроков …
Der Host kann eine neue Runde starten.|The host can start a new round.|Gazda poate porni o rundă nouă.|Домакинът може да започне нов рунд.|Sunucu yeni tur başlatabilir.|Хост может начать новый раунд.
Warte, bis der Host startet …|Wait until the host starts …|Așteaptă până pornește gazda …|Изчакай домакина да започне …|Sunucu başlatana kadar bekle …|Жди, пока хост начнёт …
Bitte den 4-stelligen Code eingeben.|Please enter the 4-character code.|Introdu codul din 4 caractere.|Въведи 4-символния код.|Lütfen 4 haneli kodu gir.|Введи 4-значный код.
⏳ Verbinde …|⏳ Connecting …|⏳ Se conectează …|⏳ Свързване …|⏳ Bağlanıyor …|⏳ Подключение …
❌ Das Spiel in diesem Raum läuft schon.|❌ The game in this room has already started.|❌ Jocul din această cameră a început deja.|❌ Играта в тази стая вече тече.|❌ Bu odadaki oyun zaten başladı.|❌ Игра в этой комнате уже идёт.
❌ Der Raum ist voll (höchstens 4 Spieler).|❌ The room is full (max. 4 players).|❌ Camera e plină (max. 4 jucători).|❌ Стаята е пълна (макс. 4 играчи).|❌ Oda dolu (en fazla 4 oyuncu).|❌ Комната полна (макс. 4 игрока).
❌ Keine Internetverbindung zum Server.|❌ No internet connection to the server.|❌ Nicio conexiune la server.|❌ Няма връзка със сървъра.|❌ Sunucuya bağlantı yok.|❌ Нет соединения с сервером.
🏆 DU HAST GEWONNEN!|🏆 YOU WON!|🏆 AI CÂȘTIGAT!|🏆 ТИ СПЕЧЕЛИ!|🏆 KAZANDIN!|🏆 ТЫ ПОБЕДИЛ!
🤝 Unentschieden!|🤝 Draw!|🤝 Egalitate!|🤝 Равенство!|🤝 Berabere!|🤝 Ничья!
gewinnt!|wins!|câștigă!|печели!|kazanır!|побеждает!
🔁 Nochmal|🔁 Again|🔁 Din nou|🔁 Отново|🔁 Tekrar|🔁 Ещё раз
(du)|(you)|(tu)|(ти)|(sen)|(ты)
Spieler|Player|Jucător|Играч|Oyuncu|Игрок`;
  const msgs = [
    [/^Rekord: (\d+)$/, ['Record: $1', 'Record: $1', 'Рекорд: $1', 'Rekor: $1', 'Рекорд: $1']],
    [/^Testmodus: Start bei (\d+)$/, ['Test mode: start at $1', 'Mod test: start la $1', 'Тестов режим: старт от $1', 'Test modu: $1 ile başla', 'Тест: старт с $1']]
  ];
  const css = `.lk-root{background:linear-gradient(180deg,#6b9cff,#9cc0ff 55%,#cfe2ff);font-family:'Trebuchet MS',Arial,sans-serif;flex-direction:column;padding:16px;transition:opacity .4s;image-rendering:pixelated}
.lk-root.lk-out{opacity:0}
.lk-root .lk-cl{position:fixed;background:#fff;opacity:.92;pointer-events:none}
.lk-root .lk-cl::after{content:'';position:absolute;background:#fff;left:28%;top:-50%;width:44%;height:50%}
.lk-root .lk-cl.a{left:8%;top:14%;width:120px;height:28px;animation:lkCl 30s linear infinite}.lk-root .lk-cl.b{left:62%;top:30%;width:90px;height:22px;animation:lkCl 24s linear infinite reverse}
@keyframes lkCl{to{transform:translateX(140px)}}
.lk-root .lk-ground{position:fixed;left:0;right:0;bottom:0;height:12%;background:repeating-linear-gradient(90deg,#6fae58 0 24px,#5a9a48 24px 48px);border-top:6px solid #8a5a32;pointer-events:none}
.lk-root .lk-t{position:relative;font-weight:900;font-size:clamp(32px,8vw,64px);color:#ffcf3a;-webkit-text-stroke:3px #3a2400;text-shadow:0 5px 0 #3a2400;letter-spacing:1px;text-align:center;line-height:1}
.lk-root .lk-s{position:relative;font-weight:800;color:#fff;-webkit-text-stroke:1px #3a2400;font-size:20px;margin:10px 0 18px;min-height:24px}
.lk-root .lk-g{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,190px));gap:12px}
.lk-root button{font-family:inherit;font-weight:900;font-size:21px;color:#3a2400;background:#ffcf3a;border:4px solid #3a2400;border-radius:0;padding:12px 8px;box-shadow:0 6px 0 #a87a10,0 6px 0 4px #3a2400;cursor:pointer;transition:transform .08s}
.lk-root button:hover,.lk-root button:focus-visible{transform:translateY(-3px);outline:none;background:#ffe27a}
.lk-root button:active{transform:translateY(4px);box-shadow:0 2px 0 #a87a10,0 2px 0 4px #3a2400}
.lk-root button.lk-cur{background:#7cff8a}
.lk-root .lk-bee{position:fixed;font-size:34px;animation:lkBee 6s ease-in-out infinite;pointer-events:none}
@keyframes lkBee{0%,100%{transform:translate(0,0)}25%{transform:translate(40px,-30px)}50%{transform:translate(90px,10px)}75%{transform:translate(40px,30px)}}
@media (max-width:640px){.lk-root .lk-g{grid-template-columns:repeat(2,minmax(0,1fr));width:100%}.lk-root button{font-size:18px}}
@media (max-height:460px){.lk-root .lk-t{font-size:30px}.lk-root .lk-s{margin:4px 0 8px}.lk-root button{padding:6px;font-size:16px}}`;
  const HEAD = ['Sprache wählen!', 'Choose a language!', 'Alege limba!', 'Избери език!', 'Dil seç!', 'Выбери язык!'];
  window.LANG = LangKit.create({
    key: 'summ', data, msgs, css,
    render(root, LANGS, cur, choose) {
      root.insertAdjacentHTML('beforeend', '<div class="lk-cl a"></div><div class="lk-cl b"></div><div class="lk-ground"></div><div class="lk-bee" style="left:12%;top:58%">🐔</div><div class="lk-t">Viktors<br>Flatter-Flug</div><div class="lk-s"></div><div class="lk-g"></div>');
      const g = root.querySelector('.lk-g'), s = root.querySelector('.lk-s');
      let k = 0; s.textContent = HEAD[0]; const iv = setInterval(() => { if (!root.isConnected) return clearInterval(iv); k = (k + 1) % HEAD.length; s.textContent = HEAD[k]; }, 1300);
      LANGS.forEach(([id, name, flag]) => { const b = document.createElement('button'); if (id === cur) b.className = 'lk-cur'; b.textContent = flag + ' ' + name; b.onclick = () => choose(id); g.appendChild(b); });
    },
    button() { const b = document.createElement('button'); b.textContent = '🌍'; b.title = 'Sprache'; b.style.cssText = 'position:fixed;left:10px;top:10px;z-index:30;font-size:22px;background:#ffcf3a;border:3px solid #3a2400;padding:4px 8px;cursor:pointer'; document.body.appendChild(b); return b; }
  });
})();
