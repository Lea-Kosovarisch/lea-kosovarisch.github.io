"use strict";
/* =====================================================================
   Mit Lea Kosovarisch lernen – Spiel-Motor (Version 3)
   Inhalte stehen in content.js. Fortschritt liegt nur auf dem Gerät.
   ===================================================================== */
const D = window.LEA, $ = id => document.getElementById(id);
const KEY = "lea-v1", VER = "3.0", SITE = "https://lea-kosovarisch.github.io/";

/* ---------- Texte: [Deutsch, English] ---------- */
const TX = {
  brand:["Mit <b>Lea</b> Kosovarisch lernen","Learn Kosovar with <b>Lea</b>"],
  tabHome:["Reise","Journey"], tabCult:["Kultur","Culture"], tabWords:["Wörter","Words"], tabMe:["Ich","Me"],
  stStreak:["Tage in Folge","day streak"], stXp:["Punkte","points"], stFreeze:["Streak-Retter","streak savers"],
  goal:["Tagesziel","Daily goal"], goalOf:["{0} von {1} Punkten","{0} of {1} points"], goalDone:["Tagesziel geschafft! 🎉","Daily goal reached! 🎉"],
  cont:["Weiter","Continue"], train:["Training","Training"], trainDue:["{0} fällig","{0} due"], trainFree:["frei üben","free practice"],
  trainNone:["Spiel erst eine Lektion – dann gibt es dein Training.","Play a lesson first – then training unlocks."],
  blitz:["Blitz-Runde","Blitz round"], rec:["Rekord {0}","Record {0}"],
  factLbl:["A E DIN? · WUSSTEST DU?","A E DIN? · DID YOU KNOW?"], factGot:["Verstanden! +5","Got it! +5"], factRead:["gelesen ✓","read ✓"], factNew:["neu · +5","new · +5"],
  factsTitle:["Wusstest du?","Did you know?"], factsCount:["{0} von {1} entdeckt","{0} of {1} discovered"], factLock:["Jeden Tag kommt eine neue Karte dazu.","A new card arrives every day."],
  wotd:["Wort des Tages","Word of the day"],
  quests:["Tagesaufgaben","Daily quests"], qLeft:["noch {0} offen","{0} to go"], qAll:["alle geschafft 🎉","all done 🎉"],
  q_lesson:["1 Lektion oder Prüfung spielen","Play 1 lesson or test"], q_correct:["25 richtige Antworten","25 correct answers"],
  q_train:["1 Training oder Blitz-Runde","1 training or blitz round"], q_fact:["„Wusstest du?“ lesen","Read “Did you know?”"],
  qDone:["🏅 Tagesaufgabe geschafft: +{0} Punkte","🏅 Daily quest done: +{0} points"],
  chest:["🎁 Tagestruhe öffnen","🎁 Open daily chest"], chestLock:["🎁 Truhe: erst alle Aufgaben schaffen","🎁 Chest: finish all quests first"],
  chestGot:["🎁 Truhe geöffnet – morgen gibt's eine neue","🎁 Chest opened – a new one tomorrow"], chestWin:["🎁 +{0} Punkte!","🎁 +{0} points!"], chestFreeze:[" + 🧊"," + 🧊"],
  journey:["Leas Reise durch den Kosovo","Lea's journey through Kosovo"], unit:["Reise {0}","Journey {0}"], chap:["Kapitel {0}","Chapter {0}"],
  chNow:["▶ Hier geht's weiter","▶ Continue here"], chLocked:["🔒 Erst das Kapitel davor","🔒 Finish the previous chapter"],
  lockToast:["🔒 Schaff erst das Kapitel davor","🔒 Finish the previous chapter first"],
  more:["Neue Kapitel folgen. Bis dahin hält dich das tägliche Training fit! 💪","New chapters are coming. Until then, daily training keeps you sharp! 💪"],
  stStory:["Geschichte","Story"], stL:["Lektion {0}","Lesson {0}"], stLsub:["{0} neue Wörter","{0} new words"], stBoss:["Prüfung · 30 Sekunden","Test · 30 seconds"],
  stCrown:["Meister-Runde","Master round"], stCrownSub:["Schreiben statt antippen","Typing instead of tapping"], stCard:["Kultur-Karte","Culture card"], stLock:["erst den Schritt davor","finish the previous step"],
  skip:["Überspringen","Skip"], next:["WEITER","CONTINUE"], go:["LOS GEHT'S! ⚔️","LET'S GO! ⚔️"], check:["PRÜFEN","CHECK"], done:["Fertig","Done"], later:["Später","Later"],
  again:["⚡ NOCHMAL","⚡ AGAIN"], close:["Schließen","Close"], ok:["Alles klar","Got it"],
  tipLbl:["💡 Leas Sprach-Tipp","💡 Lea's language tip"],
  askToK:["Wie sagt man das auf Kosovarisch?","How do you say this in Kosovar?"], askToD:["Was heißt das?","What does this mean?"],
  askDia:["Was antwortet Lea?","What does Lea reply?"], showTr:["👁️ Übersetzung zeigen","👁️ Show translation"],
  askPairs:["⚡ Finde die Paare – so schnell du kannst!","⚡ Match the pairs – as fast as you can!"], pairsHint:["Tippe ein Wort und seine Bedeutung","Tap a word and its meaning"],
  askBuild:["🧩 Bau den Satz auf Kosovarisch!","🧩 Build the sentence in Kosovar!"], askType:["✍️ Schreib es auf Kosovarisch!","✍️ Type it in Kosovar!"],
  typePh:["Hier schreiben …","Type here …"], hint:["Tipp","Hint"], askCloze:["Welches Wort fehlt?","Which word is missing?"],
  askTf:["Stimmt das?","Is this right?"], tfYes:["✓ Stimmt","✓ True"], tfNo:["✗ Stimmt nicht","✗ False"],
  wrong:["Fast! Richtig ist:","Almost! The answer is:"], near:["Fast perfekt – so schreibt man es:","Nearly perfect – this is the spelling:"],
  stdNote:["📚 Im Schulbuch (Standard): {0}","📚 Textbook (standard): {0}"], aiNote:["⚠️ KI-Vorschlag – wird noch geprüft","⚠️ AI suggestion – still being checked"],
  againNote:["Kein Problem – das kommt gleich nochmal.","No problem – it will come up again."],
  quitQ:["Abbrechen? Der Fortschritt dieser Runde geht verloren.","Quit? You'll lose this round's progress."],
  endLesson:["Lektion geschafft!","Lesson complete!"], endTrain:["Training geschafft!","Training complete!"],
  endCrownY:["Meister-Runde bestanden! 👑","Master round passed! 👑"], endCrownN:["Fast! Für die Krone brauchst du 80 %.","Almost! You need 80% for the crown."],
  pts:["Punkte","points"], acc:["richtig","correct"], bestCombo:["beste Combo","best combo"], streakUp:["Streak +1!","Streak +1!"], streak:["Streak","Streak"],
  toBoss:["⚡ ZUR PRÜFUNG","⚡ TAKE THE TEST"], toL2:["WEITER: LEKTION 2","NEXT: LESSON 2"],
  bossT:["Prüfung: {0}","Test: {0}"], bossFail:["Knapp daneben!","So close!"],
  bossFailX:["Nur {0} richtig – für den ersten Stern brauchst du 5. Hajt, nochmal! 💪","Only {0} correct – you need 5 for the first star. Hajt, try again! 💪"],
  chDoneT:["Kapitel geschafft!","Chapter complete!"], chGood:["Stark gespielt!","Well played!"], finale:["Lea hat es geschafft! 🏆","Lea did it! 🏆"],
  finaleX:["Am Flughafen umarmt sie alle: „Vitin tjetër kom me ardh prapë!“ Gjyshja weint und lacht zugleich. 🥹 Deine Reise geht weiter – mit dem täglichen Training.","At the airport she hugs everyone: “Vitin tjetër kom me ardh prapë!” Grandma cries and laughs at once. 🥹 Your journey goes on – with daily training."],
  nextOpen:["Das nächste Kapitel ist offen! 🗺️","The next chapter is unlocked! 🗺️"], newCard:["🎴 Neue Kultur-Karte!","🎴 New culture card!"], seeCard:["🎴 KARTE ANSEHEN","🎴 VIEW CARD"],
  blitzT:["Blitz-Runde","Blitz round"], toK:["→ auf Kosovarisch","→ in Kosovar"], toD:["→ Bedeutung","→ meaning"], timeUp:["Zeit um! ⏱️","Time's up! ⏱️"], newRec:["Neuer Rekord! 🏆","New record! 🏆"],
  album:["Kultur-Karten","Culture cards"], xOfY:["{0} von {1}","{0} of {1}"], secret:["Noch geheim","Still secret"],
  cardLock:["🔒 Besteh die Prüfung des Kapitels – dann gehört die Karte dir!","🔒 Pass the chapter test and the card is yours!"],
  cultSay:["Mein Kosovo! Sammle Karten und entdecke jeden Tag etwas Neues.","My Kosovo! Collect cards and discover something new every day."],
  quiz:["🧠 Kultur-Quiz","🧠 Culture quiz"], quizDone:["✓ gelöst","✓ solved"], quizPts:["+10 Punkte","+10 points"],
  wordsSay:["Meine Wörter. Je mehr Punkte ●, desto besser sitzt das Wort.","My words. The more dots ●, the better you know the word."],
  wStat:["{0} gelernt · {1} gemeistert · {2} fällig","{0} learned · {1} mastered · {2} due"], search:["Wort suchen …","Search words …"],
  wLocked:["🔒 Noch nicht freigespielt","🔒 Not unlocked yet"], copyRev:["📋 Prüf-Liste kopieren","📋 Copy review list"], copied:["📋 Kopiert – jetzt einfach einfügen","📋 Copied – just paste it"],
  revNote:["Prüf-Modus: 👍 = stimmt so, 👎 = falsch. ⚠️ = besonders unsicher.","Review mode: 👍 = correct, 👎 = wrong. ⚠️ = especially uncertain."], sentences:["Sätze & Dialoge","Sentences & dialogues"],
  meStats:["Deine Zahlen","Your numbers"], sWords:["Wörter gelernt","words learned"], sMaster:["gemeistert","mastered"], sAcc:["Trefferquote","accuracy"],
  sBest:["bester Streak","best streak"], sBlitz:["Blitz-Rekord","blitz record"], sStars:["Sterne","stars"], week:["Diese Woche","This week"], badges:["Abzeichen","Badges"],
  settings:["Einstellungen","Settings"], sLang:["Sprache","Language"], g20:["Locker","Casual"], g40:["Normal","Regular"], g70:["Fleißig","Serious"], g120:["Intensiv","Intense"],
  min:["{0} Min. am Tag","{0} min a day"], sSound:["Töne","Sound"], on:["An","On"], off:["Aus","Off"],
  remT:["Tägliche Erinnerung","Daily reminder"], remX:["Wann soll Lea dich erinnern?","When should Lea remind you?"],
  remCal:["📅 In meinen Kalender eintragen","📅 Add to my calendar"], remNotif:["🔔 Mitteilungen einschalten","🔔 Turn on notifications"], remOn:["🔔 Mitteilungen sind an ✓","🔔 Notifications are on ✓"],
  remNote:["Am zuverlässigsten ist der Kalender: Er erinnert dich jeden Tag, auch am iPhone. Mitteilungen gehen nur, wenn die App installiert ist, und nicht auf jedem Handy.","The calendar is the most reliable way: it reminds you every day, on iPhone too. Notifications only work when the app is installed, and not on every phone."],
  icsSum:["Lea: 5 Minuten Kosovarisch 💙","Lea: 5 minutes of Kosovar 💙"], icsDesc:["Hajt! Deine Tagesaufgaben warten:","Hajt! Your daily quests are waiting:"],
  icsDone:["📅 Datei geladen – antippen und zum Kalender hinzufügen","📅 File downloaded – tap it and add it to your calendar"],
  notifNo:["Dieses Gerät kann keine Mitteilungen. Nimm den Kalender. 📅","This device can't show notifications. Use the calendar. 📅"],
  notifDenied:["Mitteilungen sind blockiert. Nimm den Kalender. 📅","Notifications are blocked. Use the calendar. 📅"],
  notifT:["Lea wartet auf dich 💙","Lea is waiting for you 💙"], notifB:["Hajt! 5 Minuten Kosovarisch – dein Streak freut sich.","Hajt! 5 minutes of Kosovar – your streak will thank you."],
  notifTest:["So melde ich mich ab jetzt. Shihemi! 👋","This is how I'll remind you. Shihemi! 👋"],
  backup:["Fortschritt sichern","Back up progress"], bExp:["Sicherung kopieren","Copy backup"], bImp:["Sicherung einspielen","Restore backup"],
  bAsk:["Sicherungs-Code hier einfügen:","Paste your backup code here:"], bOk:["✓ Fortschritt eingespielt","✓ Progress restored"], bBad:["Der Code passt leider nicht.","That code doesn't work."],
  bNote:["Dein Fortschritt liegt nur auf diesem Gerät. Mit der Sicherung nimmst du ihn auf ein neues Handy mit.","Your progress is stored only on this device. Use a backup to move it to a new phone."],
  devT:["Prüf-Modus (für Muttersprachler)","Review mode (for native speakers)"], about:["Über die App","About the app"],
  aboutX:["Version {0}. Alle Inhalte wurden mit KI erstellt und werden von Muttersprachlern aus dem Kosovo geprüft. Kosovarisch ist gesprochene Sprache – je nach Stadt sagt man manches etwas anders. Deine Daten bleiben auf deinem Gerät: kein Konto, keine Werbung, kein Tracking.","Version {0}. All content was created with AI and is reviewed by native speakers from Kosovo. Kosovar is a spoken language – some things are said a little differently from town to town. Your data stays on your device: no account, no ads, no tracking."],
  reset:["Alles zurücksetzen","Reset everything"], resetQ:["Wirklich alles löschen? Punkte, Sterne und Streak sind dann weg.","Really delete everything? Points, stars and streak will be gone."],
  instT:["Lea aufs Handy holen","Put Lea on your phone"], instX:["Als App auf den Startbildschirm – geht auch ohne Internet.","As an app on your home screen – works offline too."],
  instB:["Holen","Install"], instDone:["🎉 Lea ist jetzt auf deinem Handy!","🎉 Lea is now on your phone!"], iosT:["📲 Lea aufs iPhone","📲 Lea on your iPhone"],
  ios1:["Unten in Safari auf <b>Teilen</b> tippen (Viereck mit Pfeil)","Tap <b>Share</b> at the bottom of Safari (square with arrow)"],
  ios2:["<b>„Zum Home-Bildschirm“</b> wählen","Choose <b>“Add to Home Screen”</b>"], ios3:["Oben rechts <b>„Hinzufügen“</b> – fertig! 🎉","Tap <b>“Add”</b> at the top right – done! 🎉"],
  freezeUsed:["🧊 Streak-Retter benutzt – dein Streak lebt!","🧊 Streak saver used – your streak lives on!"], freezeNew:["🧊 7 Tage! Neuer Streak-Retter","🧊 7 days! New streak saver"],
  lvlUp:["Level {0} erreicht!","You reached level {0}!"],
  o1:["Tung! Ich bin Lea.","Tung! I'm Lea."], o1x:["Kommst du mit auf meine Reise in den Kosovo? In welcher Sprache soll ich dir alles erklären?","Will you join me on my journey to Kosovo? Which language should I explain things in?"],
  o2:["Wie heißt du?","What's your name?"], o2ph:["Dein Vorname","Your first name"],
  o3:["Wie viel willst du am Tag lernen?","How much do you want to learn each day?"], o3x:["Das kannst du später jederzeit ändern.","You can change this any time."],
  o4:["Soll ich dich jeden Tag erinnern?","Shall I remind you every day?"], o4x:["Wer täglich ein paar Minuten übt, lernt am schnellsten – und bekommt Extra-Punkte.","A few minutes a day is the fastest way to learn – and earns bonus points."],
  start:["LOS GEHT'S! 🚀","LET'S GO! 🚀"],
  h0:["Hallo! Kommst du mit auf meine Reise in den Kosovo?","Hi! Will you join me on my journey to Kosovo?"], h1:["Los, weiter geht's! Deine Aufgaben warten.","Come on, let's continue! Your quests are waiting."],
  h2:["Gut gemacht! Für heute hast du geübt.","Well done! You've practised for today."], h3:["Tagesziel geschafft. Wir sehen uns morgen!","Daily goal reached. See you tomorrow!"]
};
const li = () => S.lang === "en" ? 1 : 0;
function t(k, ...a){ let s = (TX[k] || [k, k])[li()]; a.forEach((v, i) => s = s.replace("{" + i + "}", v)); return s; }
const L2 = a => a[li()];
const mean = x => S.lang === "en" ? x.en : x.d;
const pname = id => D.people[id][li()];
const PRAISE = ["Shumë mirë! 👏","Bravo! 🎉","T'lumtë! ⭐","Ashtu! 💪","Super! 💛"];
const LV = [["Fillim","Anfang","Beginning"],["Udhëtar","Reisender","Traveller"],["Mysafir","Gast","Guest"],["Mik","Freund","Friend"],["Familje","Familie","Family"],["Vendas","Einheimischer","Local"],["Mjeshtër","Meister","Master"],["Legjendë","Legende","Legend"]];

/* ---------- Hilfen ---------- */
const shuffle = a => { a = [...a]; for(let i = a.length - 1; i > 0; i--){ const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pd = d => new Date(d + "T12:00");
const today = () => new Date().toLocaleDateString("sv");
const dayN = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const dayDiff = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const addDays = (d, n) => { const x = pd(d); x.setDate(x.getDate() + n); return x.toLocaleDateString("sv"); };
const norm = s => s.toLowerCase().replace(/ë/g, "e").replace(/ç/g, "c").replace(/[.,!?…’'`´\-]/g, "").replace(/\s+/g, " ").trim();
const core = m => m.replace(/\(.*?\)/g, "").trim().toLowerCase();
function lev(a, b){ const m = []; for(let i = 0; i <= a.length; i++){ m[i] = [i]; } for(let j = 1; j <= b.length; j++) m[0][j] = j;
  for(let i = 1; i <= a.length; i++) for(let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i-1][j] + 1, m[i][j-1] + 1, m[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return m[a.length][b.length]; }

/* ---------- Inhalte aufbereiten ---------- */
const CH = D.ch.map((c, i) => Object.assign({}, c, { i,
  words: c.w.map(a => ({k:a[0], d:a[1], en:a[2], e:a[3], std:a[4] || "", q:a[5] || 0, ch:c.id})),
  sents: c.sen.map(a => ({k:a[0], d:a[1], en:a[2], std:a[3] || "", q:a[4] || 0, ch:c.id})),
  dias: c.dia.map(a => ({w:a[0], k:a[1], d:a[2], en:a[3], q:a[5] || 0, a:a[4].map((x, j) => ({k:x[0], d:x[1], en:x[2], ok:j === 0}))})) }));
const W = [], WK = {}, CHK = {};
CH.forEach(c => { CHK[c.id] = c; c.words.forEach(w => { if(!WK[w.k]){ WK[w.k] = w; W.push(w); } }); });
const typable = w => w.k.length <= 16 && !w.k.includes("…");

/* ---------- Speicher ---------- */
const DEF = () => ({v:3, lang:/^de/i.test(navigator.language || "de") ? "de" : "en", name:"", goal:100, xp:0, dxp:0, streak:0, last:null, freeze:1, best:0,
  day:null, q:{}, ch:{}, quiz:{}, facts:{}, blitzBest:0, sound:true, seen:{}, w:{}, review:{}, hist:{}, right:0, wrong:0, rem:{time:"19:00", on:false}, onb:false, dev:false});
function load(){
  let s = null; try{ s = JSON.parse(localStorage.getItem(KEY)); }catch(e){}
  const o = Object.assign(DEF(), s || {});
  Object.keys(o.ch).forEach(id => { const c = o.ch[id] = Object.assign({l:0, stars:0, plays:0, crown:0}, o.ch[id]); if(c.stars && c.l < 2) c.l = 2; });
  if(s && s.v === undefined){ CH.forEach(c => { if((o.ch[c.id] || {}).stars) c.words.forEach(w => { if(!o.w[w.k]) o.w[w.k] = {b:1, n:dayN(), t:0}; }); }); }
  return o;
}
let S = load();
if(/[?&]pruef=1/.test(location.search)) S.dev = true;
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} syncState(); }
const cs = id => S.ch[id] || (S.ch[id] = {l:0, stars:0, plays:0, crown:0});
const chDone = id => ((S.ch[id] || {}).stars || 0) >= 1;
const chOpen = i => i === 0 || chDone(CH[i - 1].id);
const levelOf = xp => Math.floor((Math.sqrt(1 + 4 * xp / 50) - 1) / 2);
const needXP = l => 50 * l * (l + 1);
const lvName = l => l < LV.length ? LV[l][0] + " · " + LV[l][li() + 1] : LV[LV.length - 1][0] + " ★" + (l - LV.length + 2);
const dueCount = () => { const d = dayN(); return W.filter(w => S.w[w.k] && S.w[w.k].n <= d).length; };

function checkDay(){
  const td = today();
  if(S.day !== td){ S.day = td; S.q = {}; S.dxp = 0; }
  if(S.last){ const gap = dayDiff(S.last, td);
    if(gap === 2 && S.freeze > 0){ S.freeze--; S.last = addDays(td, -1); setTimeout(() => toast(t("freezeUsed")), 900); }
    else if(gap > 1) S.streak = 0; }
  const keys = Object.keys(S.hist).sort(); while(keys.length > 60) delete S.hist[keys.shift()];
  save();
}
function countStreak(){
  const td = today(); if(S.last === td) return false;
  S.streak = (S.last && dayDiff(S.last, td) === 1) ? S.streak + 1 : 1; S.last = td;
  if(S.streak % 7 === 0){ S.freeze = Math.min(S.freeze + 1, 3); setTimeout(() => toast(t("freezeNew")), 1200); }
  S.best = Math.max(S.best, S.streak); badge(); return true;
}
let lvlPending = 0;
function gain(n){
  n = Math.round(n); if(n <= 0) return 0;
  const lv = levelOf(S.xp), td = today();
  S.xp += n; S.dxp += n; S.hist[td] = (S.hist[td] || 0) + n;
  if(S.dxp >= S.goal && !S.q.goalHit){ S.q.goalHit = 1; setTimeout(() => { toast(t("goalDone")); }, 1500); }
  if(levelOf(S.xp) > lv) lvlPending = levelOf(S.xp) + 1;
  return n;
}
const QUESTS = [{id:"lesson", ic:"🗺️", goal:1, xp:15}, {id:"correct", ic:"🎯", goal:25, xp:10}, {id:"train", ic:"🔁", goal:1, xp:10}, {id:"fact", ic:"💡", goal:1, xp:5}];
function questAdd(id, n = 1){
  const q = QUESTS.find(x => x.id === id), before = S.q[id] || 0; S.q[id] = before + n;
  if(before < q.goal && S.q[id] >= q.goal){ gain(q.xp); setTimeout(() => toast(t("qDone", q.xp)), 500); }
}
const questsDone = () => QUESTS.every(q => (S.q[q.id] || 0) >= q.goal);

/* ---------- Wiederholung mit Abständen (jedes Wort hat eine Stufe 0–7) ---------- */
const IV = [0, 1, 2, 4, 8, 16, 32, 64];
function srs(w, ok){
  const r = S.w[w.k] || (S.w[w.k] = {b:0, n:0, t:0}), d = dayN();
  if(ok){ S.right++; if(r.t !== d || r.b === 0){ r.b = Math.min(7, r.b + 1); r.t = d; } r.n = d + IV[r.b]; }
  else { S.wrong++; r.b = Math.max(1, r.b - 2); r.n = d; }
}

/* ---------- Kleinkram: Hinweis, Töne, Stimme, Konfetti ---------- */
function toast(m){ const el = $("toast"); el.textContent = m; el.classList.add("show"); clearTimeout(el._h); el._h = setTimeout(() => el.classList.remove("show"), 2800); }
function popText(m){ const p = document.createElement("div"); p.className = "pop"; p.textContent = m; document.body.appendChild(p); setTimeout(() => p.remove(), 1100); }
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let AC = null;
function tone(freqs, dur = .12, type = "sine", vol = .12, gap = .09){
  if(!S.sound) return;
  try{ AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + i * gap;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.001, s + dur);
      o.connect(g); g.connect(AC.destination); o.start(s); o.stop(s + dur + .02); });
  }catch(e){}
}
const buzz = p => { try{ if(navigator.vibrate) navigator.vibrate(p); }catch(e){} };
const sfx = {
  ok:() => { tone([660, 990], .14, "triangle"); buzz(12); }, bad:() => { tone([220, 165], .18, "sawtooth", .06); buzz([30, 40, 30]); },
  tap:() => tone([520], .05, "sine", .05), combo:() => tone([523, 659, 784, 1046], .12, "triangle", .1, .06),
  win:() => tone([523, 659, 784, 1046, 784, 1046], .2, "triangle", .12, .12), tick:() => tone([880], .04, "square", .03)
};
let voice = null;
function findVoice(){ voice = speechSynthesis.getVoices().find(x => /^sq/i.test(x.lang)) || null; }
if("speechSynthesis" in window){ findVoice(); speechSynthesis.onvoiceschanged = findVoice; }
function speak(x){ if(!voice) return; const u = new SpeechSynthesisUtterance(x); u.voice = voice; u.lang = voice.lang; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); }
function confetti(){
  if(calm()) return;
  const cv = $("confetti"), x = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#1a3a8f", "#e8b33f", "#d6333a", "#25a55f", "#ffffff", "#2b58c9"];
  const P = Array.from({length:140}, () => ({x:Math.random() * cv.width, y:-20 - Math.random() * cv.height * .5, r:4 + Math.random() * 6, c:pick(cols), vy:2 + Math.random() * 4, vx:-2 + Math.random() * 4, a:Math.random() * 6, va:-.2 + Math.random() * .4}));
  let f = 0; (function run(){ x.clearRect(0, 0, cv.width, cv.height);
    P.forEach(p => { p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6); x.restore(); });
    if(++f < 170) requestAnimationFrame(run); else x.clearRect(0, 0, cv.width, cv.height); })();
}

/* ---------- Lea (im Programm gezeichnet) ---------- */
function leaSVG(mood = "happy", size = 84){
  const mouth = mood === "wow" ? '<ellipse cx="50" cy="64" rx="3.6" ry="4.2" fill="#9c3a32"/>'
    : mood === "sad" ? '<path d="M44 66 Q50 61 56 66" stroke="#9c3a32" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    : '<path d="M42.5 61 Q50 69 57.5 61" stroke="#9c3a32" stroke-width="2.6" fill="#fff" stroke-linecap="round"/>';
  return `<svg class="lea" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="Lea">
    <circle cx="50" cy="50" r="48" fill="#ffe7b0"/><path d="M70 30 Q92 34 86 62 Q84 72 76 74 Q82 56 70 44Z" fill="#3a2217"/>
    <circle cx="50" cy="46" r="30" fill="#3a2217"/><path d="M20 100 Q22 76 50 73 Q78 76 80 100Z" fill="#1a3a8f"/>
    <path d="M50 81 l2 4.2 4.6.6-3.3 3.2.8 4.5-4.1-2.2-4.1 2.2.8-4.5-3.3-3.2 4.6-.6z" fill="#e8b33f"/>
    <rect x="44" y="64" width="12" height="11" rx="4" fill="#eebd93"/><ellipse cx="50" cy="51" rx="21" ry="23" fill="#f7d1ac"/>
    <path d="M28 47 Q29 22 52 23 Q74 24 72 47 Q63 33 49 35 Q37 36 28 47Z" fill="#3a2217"/><circle cx="66" cy="27" r="5" fill="#d6333a"/>
    <ellipse cx="42" cy="53" rx="2.7" ry="3.1" fill="#24150e"/><ellipse cx="58" cy="53" rx="2.7" ry="3.1" fill="#24150e"/>
    <circle cx="43" cy="52" r=".9" fill="#fff"/><circle cx="59" cy="52" r=".9" fill="#fff"/>
    <circle cx="36.5" cy="60" r="3.2" fill="#f2a09b" opacity=".55"/><circle cx="63.5" cy="60" r="3.2" fill="#f2a09b" opacity=".55"/>${mouth}
    <circle cx="29.5" cy="58" r="1.9" fill="#e8b33f"/><circle cx="70.5" cy="58" r="1.9" fill="#e8b33f"/></svg>`;
}
function avatar(who, mood){
  if(who === "lea") return `<div class="av" style="background:#ffe7b0">${leaSVG(mood || "happy", 58)}</div>`;
  const p = D.people[who]; return `<div class="av" style="background:${p[3]}">${p[2]}</div>`;
}

/* =====================================================================
   SEITEN
   ===================================================================== */
let tab = "home";
function heroLine(){
  if(!S.xp) return ["Tung! Unë jam Lea.", t("h0")];
  if(S.dxp >= S.goal) return ["Shihemi nesër!", t("h3")];
  if(S.last === today()) return ["T'lumtë!", t("h2")];
  return ["Hajt, vazhdojmë!", t("h1")];
}
function nextStep(){ for(const c of CH){ if(!chOpen(c.i)) break; const s = cs(c.id); if(!s.stars) return {c, s:s.l < 1 ? "l1" : s.l < 2 ? "l2" : "boss"}; } return null; }
function factToday(){
  if(S.q.factI != null) return S.q.factI;
  const n = D.facts.length, st = dayN() % n; let r = st;
  for(let j = 0; j < n; j++){ const i = (st + j) % n; if(!S.facts[i]){ r = i; break; } }
  return S.q.factI = r;
}
const wotd = () => W[(dayN() * 7) % W.length];

function heroHtml(lead, sub, mood){
  return `<header class="hero"><div class="brand">${t("brand")}</div>
    <div class="greet"><div>${leaSVG(mood || "happy")}</div><div class="say1"><b>${esc(lead)}</b><i>${esc(sub)}</i></div></div>`;
}
function vHome(){
  const ns = nextStep(), lv = levelOf(S.xp), a = needXP(lv), b = needXP(lv + 1), pct = Math.min(1, S.dxp / S.goal), due = dueCount(), C = 2 * Math.PI * 27;
  const hl = heroLine(), fi = factToday(), f = D.facts[fi], fRead = (S.q.fact || 0) >= 1, w = wotd();
  const left = QUESTS.filter(q => (S.q[q.id] || 0) < q.goal).length;
  const stepName = ns ? t("chap", ns.c.i + 1) + " · " + (ns.s === "boss" ? t("stBoss").split(" ·")[0] : t("stL", ns.s === "l1" ? 1 : 2)) : t("train");
  let map = "", u = -1;
  CH.forEach(c => {
    if(c.u !== u){ u = c.u; const inU = CH.filter(x => x.u === u), dn = inU.filter(x => chDone(x.id)).length;
      map += `<div class="unit"><span>${t("unit", u + 1)}</span><b>${D.units[u][0]}</b><i>${D.units[u][li() + 1]}</i><em>${dn}/${inU.length}</em></div>`; }
    const s = S.ch[c.id] || {}, done = chDone(c.id), open = chOpen(c.i), cur = ns && ns.c === c;
    map += `<button class="ch ${done ? "done" : open ? "open" : "locked"}${cur ? " cur" : ""}" style="--c:${c.c}" data-act="ch" data-i="${c.i}">
      <span class="node">${c.emo}${cur ? `<span class="here">${leaSVG("happy", 40)}</span>` : ""}${s.crown ? '<span class="crown">👑</span>' : ""}</span>
      <span class="info"><span class="tag">${t("chap", c.i + 1)}</span><b>${esc(L2(c.t))}</b><i>${esc(L2(c.s))}</i>
      <span class="prog">${done ? "⭐".repeat(s.stars) + "☆".repeat(3 - s.stars) : open ? (cur ? t("chNow") : "") : t("chLocked")}</span></span></button>`;
  });
  return heroHtml(S.name && S.xp ? hl[0].replace(/[.!]$/, "") + ", " + S.name + "!" : hl[0], hl[1], S.dxp >= S.goal ? "wow" : "happy") + `
      <div class="stats">
        <div class="stat"><b>${S.streak}🔥</b><span>${t("stStreak")}</span></div>
        <div class="stat"><b>${S.xp}</b><span>${t("stXp")}</span></div>
        <div class="stat"><b>${S.freeze}🧊</b><span>${t("stFreeze")}</span></div>
      </div>
      <div class="lvl"><div class="t"><span>Level ${lv + 1} · ${lvName(lv)}</span><span>${S.xp - a}/${b - a}</span></div><div class="bar"><i style="width:${(S.xp - a) / (b - a) * 100}%"></i></div></div>
    </header>
    <div class="wrap">
      <section class="card today">
        <div class="ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" class="rb"/><circle cx="32" cy="32" r="27" class="rf" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct)}" transform="rotate(-90 32 32)"/></svg><b>${pct >= 1 ? "✓" : Math.round(pct * 100) + "%"}</b></div>
        <div class="tt"><b>${t("goal")}</b><span>${t("goalOf", Math.min(S.dxp, S.goal), S.goal)}</span><span class="wd">${t("wotd")}: <u>${esc(w.k)}</u> – ${esc(mean(w))}</span></div>
        <button class="big gold" data-act="cont">▶ ${esc(stepName)}</button>
        <div class="two"><button class="mini" data-act="train">🔁 ${t("train")} <i>${due ? t("trainDue", due) : t("trainFree")}</i></button>
          <button class="mini hot" data-act="blitz">⚡ ${t("blitz")} <i>${S.blitzBest ? t("rec", S.blitzBest) : "60 s"}</i></button></div>
      </section>

      <button class="card fact${fRead ? " read" : ""}" data-act="fact"><span class="fe">${f[0]}</span>
        <span class="ft"><small>${t("factLbl")}</small><b>${esc(L2(f[1]))}</b></span><em>${fRead ? t("factRead") : t("factNew")}</em></button>

      <div class="card install hidden" id="installCard"><div class="ie">📲</div><div class="ix"><b>${t("instT")}</b><div class="note">${t("instX")}</div></div>
        <button class="ib" data-act="install">${t("instB")}</button><button class="close" data-act="installX" aria-label="${t("close")}">✕</button></div>

      <h2>☀️ ${t("quests")} <small>${left ? t("qLeft", left) : t("qAll")}</small></h2>
      <section class="card">${QUESTS.map(q => { const v = Math.min(S.q[q.id] || 0, q.goal), ok = v >= q.goal;
        return `<div class="quest${ok ? " ok" : ""}"><div class="ic">${ok ? "✅" : q.ic}</div><div class="t">${t("q_" + q.id)}<div class="pbar"><i style="width:${v / q.goal * 100}%"></i></div></div><div class="xp">${ok ? "✓" : v + "/" + q.goal}<br>+${q.xp}</div></div>`; }).join("")}
        <button class="chestb${questsDone() && !S.q.chest ? " go" : ""}" data-act="chest" ${questsDone() && !S.q.chest ? "" : "disabled"}>${S.q.chest ? t("chestGot") : questsDone() ? t("chest") : t("chestLock")}</button>
      </section>

      <h2>🗺️ ${t("journey")}</h2>
      <div class="map">${map}<p class="note more">${t("more")}</p></div>
    </div>`;
}

function vCult(){
  const nC = CH.filter(c => chDone(c.id)).length, seen = D.facts.map((f, i) => i).filter(i => S.facts[i]);
  return heroHtml("Kosova ime!", t("cultSay")) + `</header><div class="wrap">
    <h2>💡 ${t("factsTitle")} <small>${t("factsCount", seen.length, D.facts.length)}</small></h2>
    <div class="facts">${seen.map(i => `<button class="fc" data-act="factOpen" data-i="${i}"><span>${D.facts[i][0]}</span><b>${esc(L2(D.facts[i][1]))}</b></button>`).join("")}
      <div class="fc lock"><span>🔒</span><b>${t("factLock")}</b></div></div>
    <h2>🎴 ${t("album")} <small>${t("xOfY", nC, CH.length)}</small></h2>
    <div class="album">${CH.map(c => { const ok = chDone(c.id);
      return `<button class="kc${ok ? "" : " lock"}" data-act="card" data-i="${c.i}" style="background:linear-gradient(150deg,${c.c},#111a3a)"><span class="e">${ok ? c.card.e : "🔒"}</span>
        <span><small>${t("chap", c.i + 1)}${ok && S.quiz[c.id] ? " · ✓" : ""}</small><b>${ok ? esc(L2(c.card.t)) : t("secret")}</b></span></button>`; }).join("")}</div></div>`;
}

function vWords(){
  const known = W.filter(w => S.w[w.k]), mast = known.filter(w => S.w[w.k].b >= 5).length;
  return heroHtml("Fjalët e mia", t("wordsSay"), "wow") + `</header><div class="wrap">
    <p class="note wst">${t("wStat", known.length, mast, dueCount())}</p>
    <input id="wq" class="tin" type="search" placeholder="${t("search")}" autocomplete="off" aria-label="${t("search")}">
    ${S.dev ? `<p class="note">${t("revNote")}</p>` : ""}
    <div id="wordList"></div>
    ${S.dev ? `<div style="height:12px"></div><button class="big gold" data-act="copyRev">${t("copyRev")}</button>` : ""}</div>`;
}
function wRow(w, sent){
  const r = S.w[w.k], rv = S.review[w.k], dots = r ? Math.min(5, r.b) : 0;
  return `<div class="word"><div class="e">${w.e || (sent ? "💬" : "")}</div><div class="m"><b>${esc(w.k)}</b><span>${esc(mean(w))}${w.std ? ` · 📚 ${esc(w.std)}` : ""}</span>${S.dev && w.q ? `<div class="flag">⚠️</div>` : ""}</div>
    ${S.dev ? `<div class="chk"><button class="y${rv === "y" ? " on" : ""}" data-act="rev" data-k="${esc(w.k)}" data-v="y">👍</button><button class="n${rv === "n" ? " on" : ""}" data-act="rev" data-k="${esc(w.k)}" data-v="n">👎</button></div>`
      : sent ? "" : `<div class="dots" aria-label="${dots}/5">${"●".repeat(dots)}<i>${"●".repeat(5 - dots)}</i></div>`}</div>`;
}
const revItems = c => [...c.sents, ...c.dias.flatMap(d => [{k:d.k, d:d.d, en:d.en, q:d.q}, {k:d.a[0].k, d:d.a[0].d, en:d.a[0].en, q:d.q}])];
function drawWords(){
  const el = $("wordList"); if(!el) return; const q = norm(($("wq") || {}).value || "");
  el.innerHTML = CH.map(c => {
    const open = S.dev || chOpen(c.i); let ws = c.words;
    if(q) ws = ws.filter(w => norm(w.k).includes(q) || norm(mean(w)).includes(q));
    if(q && (!ws.length || !open)) return "";
    return `<h2>${c.emo} ${esc(L2(c.t))}</h2><div class="card">${open ? ws.map(w => wRow(w)).join("") + (S.dev && !q ? `<div class="sub">${t("sentences")}</div>` + revItems(c).map(s => wRow(s, 1)).join("") : "") : `<div class="note">${t("wLocked")}</div>`}</div>`;
  }).join("");
}

function vMe(){
  const lv = levelOf(S.xp), known = W.filter(w => S.w[w.k]), mast = known.filter(w => S.w[w.k].b >= 5).length;
  const acc = S.right + S.wrong ? Math.round(S.right / (S.right + S.wrong) * 100) : 0, stars = CH.reduce((a, c) => a + ((S.ch[c.id] || {}).stars || 0), 0);
  const crowns = CH.filter(c => (S.ch[c.id] || {}).crown).length;
  const days = Array.from({length:7}, (x, i) => addDays(today(), i - 6)), mx = Math.max(S.goal, ...days.map(d => S.hist[d] || 0));
  const BD = [...CH.map(c => [c.emo, L2(c.t), chDone(c.id)]), ["🔥", "7", S.best >= 7], ["🔥", "30", S.best >= 30], ["⚡", "300+", S.blitzBest >= 300], ["👑", "×3", crowns >= 3], ["🧠", "50", mast >= 50], ["🎴", "12/12", CH.every(c => S.quiz[c.id])]];
  const seg = (act, list, cur) => `<div class="seg">${list.map(o => `<button data-act="${act}" data-v="${o[0]}" class="${String(cur) === String(o[0]) ? "on" : ""}">${o[1]}</button>`).join("")}</div>`;
  return heroHtml(S.name || "Lea", `Level ${lv + 1} · ${lvName(lv)}`) + `</header><div class="wrap">
    <h2>📊 ${t("meStats")}</h2>
    <div class="grid3">${[[S.xp, t("stXp")], [known.length, t("sWords")], [mast, t("sMaster")], [acc + "%", t("sAcc")], [S.best + "🔥", t("sBest")], [stars + "⭐", t("sStars")]].map(x => `<div class="card st"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>
    <h2>📅 ${t("week")}</h2>
    <div class="card wk">${days.map(d => { const v = S.hist[d] || 0; return `<div class="wb"><div class="col"><i class="${v >= S.goal ? "full" : ""}" style="height:${Math.max(4, v / mx * 100)}%"></i></div><span>${pd(d).toLocaleDateString(S.lang, {weekday:"short"}).slice(0, 2)}</span></div>`; }).join("")}</div>
    <h2>🏅 ${t("badges")}</h2>
    <div class="card bdg">${BD.map(b => `<div class="${b[2] ? "" : "off"}"><span>${b[0]}</span><small>${esc(b[1])}</small></div>`).join("")}</div>
    <h2>⚙️ ${t("settings")}</h2>
    <div class="card set">
      <div class="row"><b>${t("sLang")}</b>${seg("lang", [["de", "Deutsch"], ["en", "English"]], S.lang)}</div>
      <div class="row col"><b>${t("goal")}</b>${seg("goal", [[50, t("g20")], [100, t("g40")], [200, t("g70")], [300, t("g120")]], S.goal)}</div>
      <div class="row"><b>🔊 ${t("sSound")}</b>${seg("snd", [[1, t("on")], [0, t("off")]], S.sound ? 1 : 0)}</div>
    </div>
    <h2>⏰ ${t("remT")}</h2>
    <div class="card set">
      <div class="row"><b>${t("remX")}</b><input type="time" id="remTime" class="tin sm" value="${S.rem.time}" aria-label="${t("remX")}"></div>
      <button class="big" data-act="remCal">${t("remCal")}</button>
      <button class="big ghost" data-act="remNotif">${S.rem.on ? t("remOn") : t("remNotif")}</button>
      <p class="note">${t("remNote")}</p>
    </div>
    <h2>💾 ${t("backup")}</h2>
    <div class="card set"><p class="note">${t("bNote")}</p><div class="two"><button class="big ghost" data-act="bExp">${t("bExp")}</button><button class="big ghost" data-act="bImp">${t("bImp")}</button></div></div>
    <h2>ℹ️ ${t("about")}</h2>
    <div class="card set"><p class="note">${t("aboutX", VER)}</p>
      <div class="row"><b>${t("devT")}</b>${seg("dev", [[1, t("on")], [0, t("off")]], S.dev ? 1 : 0)}</div>
      <button class="big ghost" data-act="reset">${t("reset")}</button></div>
  </div>`;
}

function render(){
  $("view").innerHTML = ({home:vHome, cult:vCult, words:vWords, me:vMe})[tab]();
  $("nav").innerHTML = [["home", "🗺️", "tabHome"], ["cult", "🎴", "tabCult"], ["words", "📖", "tabWords"], ["me", "🙋", "tabMe"]]
    .map(n => `<button data-act="tab" data-tab="${n[0]}" class="${tab === n[0] ? "act" : ""}"${tab === n[0] ? ' aria-current="page"' : ""}><div>${n[1]}</div>${t(n[2])}</button>`).join("");
  document.documentElement.lang = S.lang;
  if(tab === "words") drawWords();
  showInstallCard();
  if(lvlPending && $("stage").classList.contains("hidden") && !document.querySelector(".sheet")){ const lv = lvlPending; lvlPending = 0; setTimeout(() => levelSheet(lv), 350); }
}

/* ---------- Fenster von unten ---------- */
function sheet(html){
  const s = document.createElement("div"); s.className = "sheet";
  s.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}</div>`;
  s.addEventListener("click", e => { if(e.target === s || e.target.closest("[data-close]")){ s.remove(); render(); } });
  document.body.appendChild(s); return s;
}
function levelSheet(lv){
  confetti(); sfx.win();
  sheet(`<div class="end">${leaSVG("wow", 110)}<h3>${t("lvlUp", lv)}</h3><div class="lvn">${lvName(lv - 1)}</div></div><button class="big gold" data-close>${t("next")}</button>`);
}
function chSheet(c){
  const s = cs(c.id), half = Math.ceil(c.words.length / 2);
  const rows = [["story", "📖", t("stStory"), "", !!S.seen[c.id], true], ["l1", "①", t("stL", 1), t("stLsub", half), s.l >= 1, true],
    ["l2", "②", t("stL", 2), t("stLsub", c.words.length - half), s.l >= 2, s.l >= 1],
    ["boss", "⚡", t("stBoss"), s.stars ? "⭐".repeat(s.stars) + "☆".repeat(3 - s.stars) : "", s.stars > 0, s.l >= 2],
    ["crown", "👑", t("stCrown"), t("stCrownSub"), !!s.crown, s.stars > 0], ["card", "🎴", t("stCard"), esc(L2(c.card.t)), !!S.quiz[c.id], s.stars > 0]];
  sheet(`<div class="scene sm" style="background:${c.bg}"><div class="big-e">${c.scene}</div><div class="chno">${t("chap", c.i + 1)}</div><div class="place">${c.emo} ${esc(c.place)}</div></div>
    <h3 class="sh">${esc(L2(c.t))}</h3><div class="note">${esc(L2(c.s))}</div>
    <div class="steps">${rows.map(r => `<button class="step${r[4] ? " ok" : ""}" data-act="step" data-i="${c.i}" data-s="${r[0]}"${r[5] ? "" : " disabled"}><span class="si">${r[1]}</span><span class="stt"><b>${r[2]}</b><i>${r[5] ? r[3] : "🔒 " + t("stLock")}</i></span><span class="sc">${r[4] ? "✓" : r[5] ? "▸" : ""}</span></button>`).join("")}</div>
    <div class="tipbox"><b>${t("tipLbl")}</b>${esc(L2(c.tip))}</div><button class="big ghost" data-close>${t("close")}</button>`);
}
function openFact(i, daily){
  const f = D.facts[i], fresh = daily && !(S.q.fact >= 1);
  const s = sheet(`<div class="kbig" style="background:linear-gradient(150deg,#1a3a8f,#111a3a)"><div class="e">${f[0]}</div><small>${t("factLbl")}</small><h3>${esc(L2(f[1]))}</h3></div>
    <div class="ktext">${esc(L2(f[2]))}</div><button class="big gold" id="factOk" data-close>${fresh ? t("factGot") : t("close")}</button>`);
  s.querySelector("#factOk").addEventListener("click", () => { S.facts[i] = 1; if(fresh){ questAdd("fact"); sfx.ok(); } save(); }, true);
}
function openCard(c){
  if(!chDone(c.id)){ sfx.bad(); return toast(t("cardLock")); }
  const qz = c.card, opts = shuffle(qz.a), done = S.quiz[c.id];
  const s = sheet(`<div class="kbig flip" style="background:linear-gradient(150deg,${c.c},#111a3a)"><div class="e">${qz.e}</div><small>${t("stCard")} · ${esc(c.place)}</small><h3>${esc(L2(qz.t))}</h3></div>
    <div class="ktext">${esc(L2(qz.x))}</div>
    <div class="card qz"><div class="ask">${t("quiz")} · ${done ? t("quizDone") : t("quizPts")}</div><div class="qq">${esc(L2(qz.q))}</div>
      <div class="opts">${opts.map((o, j) => `<button class="opt" data-j="${j}">${esc(L2(o))}</button>`).join("")}</div></div>
    <button class="big ghost" data-close>${t("close")}</button>`);
  s.querySelectorAll(".opt").forEach(b => b.onclick = () => { const ok = opts[+b.dataset.j] === qz.a[0];
    s.querySelectorAll(".opt").forEach(x => { x.disabled = true; if(opts[+x.dataset.j] === qz.a[0]) x.classList.add("right"); });
    if(ok){ sfx.ok(); if(!S.quiz[c.id]){ S.quiz[c.id] = 1; gain(10); popText("🧠 +10!"); save(); } } else { b.classList.add("wrong"); sfx.bad(); } });
}
function openChest(){
  if(!questsDone() || S.q.chest) return;
  S.q.chest = 1; const xp = 25 + (Math.random() * 26 | 0); let fz = "";
  if(S.freeze < 3 && Math.random() < .25){ S.freeze++; fz = t("chestFreeze"); }
  gain(xp); save(); confetti(); sfx.win(); popText(t("chestWin", xp) + fz); render();
}

/* =====================================================================
   BÜHNE: Geschichte, Lektion, Training, Blitz
   ===================================================================== */
let L = null, B = null, timer = null;
function openStage(){ $("stage").classList.remove("hidden"); document.body.style.overflow = "hidden"; setBar(0); $("combo").textContent = ""; $("sbarW").className = "bar"; }
function closeStage(){ clearInterval(timer); timer = null; if(L) clearTimeout(L.to); L = null; B = null; $("stage").classList.add("hidden"); document.body.style.overflow = ""; save(); render(); }
function setBar(p){ $("sbar").style.width = Math.max(0, Math.min(100, p)) + "%"; }
$("quit").onclick = () => { if(!L && !B){ closeStage(); return; } if(confirm(t("quitQ"))) closeStage(); };

function runStep(c, s){
  document.querySelectorAll(".sheet").forEach(x => x.remove());
  if(s === "story") return story(c, closeStage);
  if(s === "l1") return S.seen[c.id] ? lesson(c, 1) : story(c, () => lesson(c, 1));
  if(s === "l2") return lesson(c, 2);
  if(s === "boss") return boss(c);
  if(s === "crown") return lesson(c, 3);
  if(s === "card") return openCard(c);
}

function story(c, next){
  openStage(); $("sbarW").classList.add("hidden"); L = null; B = null;
  const lines = c.intro, seenBefore = !!S.seen[c.id]; let i = 0;
  const show = () => {
    if(i >= lines.length) return next();
    const l = lines[i], me = l[0] === "lea", last = i === lines.length - 1;
    $("sb").innerHTML = `<div class="scene" style="background:${c.bg}"><div class="big-e">${c.scene}</div><div class="chno">${t("chap", c.i + 1)} / ${CH.length}</div><div class="place">${c.emo} ${esc(c.place)}</div></div>
      <div class="brow${me ? " me" : ""}">${avatar(l[0], last ? "wow" : "happy")}<div class="bub"><div class="who">${esc(pname(l[0]))}</div>
        ${l[1] ? `<div class="bk">${esc(l[1])}</div><div class="bd">${esc(l[2 + li()])}</div>` : `<div class="bt">${esc(l[2 + li()])}</div>`}</div></div>`;
    $("sf").innerHTML = `<div class="two">${seenBefore ? `<button class="big ghost" id="skip">${t("skip")}</button>` : ""}<button class="big${last ? " gold" : ""}" id="nx">${last ? t("go") : t("next") + " ▸"}</button></div>`;
    $("nx").onclick = () => { sfx.tap(); i++; show(); };
    if($("skip")) $("skip").onclick = () => next();
    if(l[1]) speak(l[1]);
  };
  S.seen[c.id] = 1; save(); show();
}

/* ---------- Aufgaben einer Lektion ---------- */
function lessonEx(c, part){
  const n = c.words.length, half = Math.ceil(n / 2), A = c.words.slice(0, half), Bw = c.words.slice(half);
  if(part === 3){
    const ex = shuffle(c.words.filter(typable)).slice(0, 7).map(w => ({type:"type", w}));
    c.sents.forEach(s => ex.push({type:"build", s})); c.dias.forEach(d => ex.push({type:"dialog", d})); ex.push({type:"cloze", s:pick(c.sents)});
    return shuffle(ex);
  }
  const set = part === 1 ? A : Bw, ex = set.map((w, i) => ({type:i % 2 ? "toD" : "toK", w}));
  ex.splice(3, 0, {type:"dialog", d:c.dias[part - 1]});
  ex.splice(6, 0, {type:"pairs", items:shuffle(set).slice(0, 4)});
  shuffle(set).slice(0, 2).forEach(w => ex.push({type:"tf", w}));
  shuffle(set).slice(0, 3).forEach(w => ex.push({type:"toK", w}));
  ex.push({type:"cloze", s:c.sents[part - 1]}, {type:"build", s:c.sents[part === 1 ? 0 : 2]});
  const tw = shuffle((part === 1 ? A : c.words).filter(typable))[0]; if(tw) ex.push({type:"type", w:tw});
  return ex;
}
function runSet(o){ L = Object.assign({i:0, right:0, wrong:0, xp:0, combo:0, maxCombo:0}, o); openStage(); showEx(); }
function lesson(c, part){ runSet({c, part, hard:part === 3, ex:lessonEx(c, part), onEnd:lessonEnd}); }
function startTrain(){
  const known = W.filter(w => S.w[w.k]); if(known.length < 4){ sfx.bad(); return toast(t("trainNone")); }
  const d = dayN(), byBox = (a, b) => S.w[a.k].b - S.w[b.k].b;
  const due = shuffle(known.filter(w => S.w[w.k].n <= d)).sort(byBox), rest = shuffle(known.filter(w => S.w[w.k].n > d)).sort(byBox);
  const set = [...due, ...rest].slice(0, 10);
  const ex = set.map(w => { const b = S.w[w.k].b; return {type:b >= 4 && typable(w) ? "type" : b >= 2 ? (Math.random() < .5 ? "toK" : "tf") : (Math.random() < .5 ? "toD" : "toK"), w}; });
  ex.splice(4, 0, {type:"pairs", items:shuffle(set).slice(0, 4)});
  const ss = CH.filter(c => (S.ch[c.id] || {}).l >= 1).flatMap(c => c.sents); if(ss.length) ex.push({type:Math.random() < .5 ? "cloze" : "build", s:pick(ss)});
  runSet({ex, train:1, onEnd:trainEnd});
}

function distract(w, n, pool){
  const seen = new Set([core(mean(w))]), out = [];
  for(const x of [...shuffle(pool), ...shuffle(W)]){ if(x.k === w.k || seen.has(core(mean(x)))) continue; seen.add(core(mean(x))); out.push(x); if(out.length === n) break; }
  return out;
}
function comboUp(){
  L.combo++; L.maxCombo = Math.max(L.maxCombo, L.combo);
  const m = L.combo >= 6 ? 3 : L.combo >= 3 ? 2 : 1;
  if(L.combo === 3 || L.combo === 6){ popText(`🔥 Combo x${m}!`); sfx.combo(); } else sfx.ok();
  $("combo").textContent = L.combo >= 3 ? `🔥x${m}` : ""; return m;
}
function shakeIt(){ const q = $("sb"); q.classList.remove("shake"); void q.offsetWidth; q.classList.add("shake"); }
function comboBreak(){ L.combo = 0; $("combo").textContent = ""; sfx.bad(); shakeIt(); }
function pickOne(qb, opts, right, cb){
  qb.querySelectorAll(".opt").forEach(b => b.onclick = () => { const ok = opts[+b.dataset.j] === right;
    qb.querySelectorAll(".opt").forEach(x => { x.disabled = true; if(opts[+x.dataset.j] === right) x.classList.add("right"); });
    if(!ok) b.classList.add("wrong"); cb(ok); });
}
const optsHtml = (list, cls = "") => `<div class="opts ${cls}">${list.map((x, j) => `<button class="opt" data-j="${j}">${x}</button>`).join("")}</div>`;

function showEx(){
  if(!L) return; setBar(L.i / L.ex.length * 100);
  if(L.i >= L.ex.length) return L.onEnd(L);
  const e = L.ex[L.i], qb = $("sb"), sf = $("sf"); sf.innerHTML = ""; qb.scrollTop = 0;
  const pool = e.w ? CHK[e.w.ch].words : W;

  if(e.type === "toK" || e.type === "toD"){
    const toK = e.type === "toK", w = e.w, opts = shuffle([w, ...distract(w, 3, pool)]);
    qb.innerHTML = `<div class="ask">${t(toK ? "askToK" : "askToD")}</div><div class="prompt"><div class="emo">${w.e}</div><div class="txt">${esc(toK ? mean(w) : w.k)}</div></div>` + optsHtml(opts.map(o => esc(toK ? o.k : mean(o))));
    pickOne(qb, opts, w, ok => result(ok, w, e));
  }
  else if(e.type === "tf"){
    const w = e.w, other = distract(w, 1, pool)[0] || w, shown = Math.random() < .5 ? w : other;
    qb.innerHTML = `<div class="ask">${t("askTf")}</div><div class="tfc"><div class="bk">${esc(w.k)}</div><div class="eq">=</div><div class="txt">${esc(mean(shown))}</div></div>
      <div class="tfb"><button class="opt yes" data-v="1">${t("tfYes")}</button><button class="opt no" data-v="0">${t("tfNo")}</button></div>`;
    qb.querySelectorAll(".opt").forEach(b => b.onclick = () => { const ok = (b.dataset.v === "1") === (shown === w);
      qb.querySelectorAll(".opt").forEach(x => x.disabled = true); b.classList.add(ok ? "right" : "wrong"); result(ok, w, e); });
  }
  else if(e.type === "dialog"){
    const d = e.d, opts = shuffle(d.a), right = d.a[0];
    qb.innerHTML = `<div class="ask">${t("askDia")}</div><div class="brow">${avatar(d.w)}<div class="bub"><div class="who">${esc(pname(d.w))}</div><div class="bk">${esc(d.k)}</div>
      <div class="bd hidden" id="trans">${esc(mean(d))}</div>${L.hard ? "" : `<button class="reveal" id="rev">${t("showTr")}</button>`}</div></div>` + optsHtml(opts.map(o => "💬 " + esc(o.k)), "mt");
    const rv = $("rev"); if(rv) rv.onclick = () => { $("trans").classList.remove("hidden"); rv.remove(); };
    speak(d.k); pickOne(qb, opts, right, ok => result(ok, {k:right.k, d:right.d, en:right.en, q:d.q}, e));
  }
  else if(e.type === "pairs"){
    const left = shuffle(e.items), rightL = shuffle(e.items);
    qb.innerHTML = `<div class="ask">${t("askPairs")}</div><div class="pairs">${left.map((w, i) => `<button class="opt" data-s="L" data-w="${W.indexOf(WK[w.k])}">${esc(w.k)}</button><button class="opt" data-s="R" data-w="${W.indexOf(WK[rightL[i].k])}">${rightL[i].e} ${esc(mean(rightL[i]))}</button>`).join("")}</div>`;
    sf.innerHTML = `<button class="big" disabled>${t("pairsHint")}</button>`;
    let sel = null, rest = e.items.length; const t0 = Date.now();
    qb.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if(!sel || sel.dataset.s === b.dataset.s){ qb.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); sel = b; b.classList.add("sel"); sfx.tap(); return; }
      const a = sel; sel = null;
      if(a.dataset.w === b.dataset.w){
        [a, b].forEach(x => { x.classList.remove("sel"); x.classList.add("right"); x.disabled = true; }); setTimeout(() => { a.classList.add("gone"); b.classList.add("gone"); }, 220);
        rest--; L.xp += comboUp(); questAdd("correct");
        if(rest === 0){ L.right++; const sec = Math.round((Date.now() - t0) / 1000); if(sec <= 10){ L.xp += 5; popText(`⚡ ${sec} s! +5`); } const idx = L.i; setTimeout(() => { if(L && L.i === idx){ L.i++; showEx(); } }, 600); }
      } else { comboBreak(); [a, b].forEach(x => x.classList.add("wrong")); setTimeout(() => { a.classList.remove("wrong", "sel"); b.classList.remove("wrong"); }, 450); }
    });
  }
  else if(e.type === "build"){
    const s = e.s, parts = s.k.split(" "), cl = x => x.replace(/[.,!?…]/g, "");
    const extra = shuffle(CHK[s.ch].sents.filter(x => x !== s).flatMap(x => x.k.split(" ")).map(cl)).filter(x => x && !parts.map(cl).includes(x)).slice(0, 2);
    const tiles = shuffle([...parts, ...extra]), ans = [];
    qb.innerHTML = `<div class="ask">${t("askBuild")}</div><div class="prompt"><div class="emo">💬</div><div class="txt sm">${esc(mean(s))}</div></div>
      <div class="answer" id="ans"></div><div class="tiles">${tiles.map((x, i) => `<button class="tile" data-i="${i}">${esc(x)}</button>`).join("")}</div>`;
    sf.innerHTML = `<button class="big" id="checkBtn" disabled>${t("check")}</button>`;
    const draw = () => { $("ans").innerHTML = ans.map((i, p) => `<button class="tile" data-p="${p}">${esc(tiles[i])}</button>`).join("");
      $("ans").querySelectorAll(".tile").forEach(b => b.onclick = () => { const i = ans.splice(+b.dataset.p, 1)[0]; qb.querySelector(`.tiles [data-i="${i}"]`).classList.remove("used"); draw(); });
      $("checkBtn").disabled = !ans.length; };
    qb.querySelectorAll(".tiles .tile").forEach(b => b.onclick = () => { if(b.classList.contains("used")) return; sfx.tap(); b.classList.add("used"); ans.push(+b.dataset.i); draw(); });
    $("checkBtn").onclick = () => { const ok = norm(ans.map(i => tiles[i]).join(" ")) === norm(s.k); qb.querySelectorAll(".tile").forEach(b => b.disabled = true); result(ok, s, e); };
  }
  else if(e.type === "cloze"){
    const s = e.s, toks = s.k.split(" "), cl = x => x.replace(/[.,!?…]/g, "");
    let cand = toks.map((x, i) => i).filter(i => i === 0 || /^[a-zëç']/.test(toks[i]));
    const kn = cand.filter(i => CHK[s.ch].words.some(w => norm(w.k) === norm(toks[i]))); if(kn.length) cand = kn;
    const bi = cand.reduce((m, i) => cl(toks[i]).length > cl(toks[m]).length ? i : m, cand[0]);
    const fix = x => bi === 0 ? x.charAt(0).toLowerCase() + x.slice(1) : x, right = fix(cl(toks[bi])), tail = toks[bi].slice(cl(toks[bi]).length);
    const bank = shuffle([...CHK[s.ch].words.filter(w => !w.k.includes(" ")).map(w => cl(w.k)), ...CHK[s.ch].sents.flatMap(x => x.k.split(" ")).map(cl)].map(x => x.charAt(0).toLowerCase() + x.slice(1)));
    const opts = [right]; for(const x of bank){ if(opts.length === 4) break; if(x && !opts.some(o => norm(o) === norm(x))) opts.push(x); }
    const sh = shuffle(opts);
    qb.innerHTML = `<div class="ask">${t("askCloze")}</div><div class="cloze">${toks.map((x, i) => i === bi ? `<span class="gap" id="gap">＿＿＿</span>${esc(tail)}` : esc(x)).join(" ")}</div><div class="bd ctr">${esc(mean(s))}</div>` + optsHtml(sh.map(esc), "g2");
    pickOne(qb, sh, right, ok => { $("gap").textContent = bi === 0 ? cl(toks[bi]) : right; $("gap").classList.add(ok ? "okc" : "badc"); result(ok, s, e); });
  }
  else if(e.type === "type"){
    const w = e.w;
    qb.innerHTML = `<div class="ask">${t("askType")}</div><div class="prompt"><div class="emo">${w.e}</div><div class="txt">${esc(mean(w))}</div></div>
      <input id="ti" class="tin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${t("typePh")}" aria-label="${t("askType")}">
      <div class="keys"><button data-c="ë">ë</button><button data-c="ç">ç</button><button class="hintb" id="hintB">💡 ${t("hint")}</button></div>`;
    sf.innerHTML = `<button class="big" id="checkBtn" disabled>${t("check")}</button>`;
    const inp = $("ti"); setTimeout(() => { try{ inp.focus({preventScroll:true}); }catch(x){} }, 50);
    inp.oninput = () => $("checkBtn").disabled = !inp.value.trim();
    qb.querySelectorAll(".keys [data-c]").forEach(b => b.onclick = () => { inp.value += b.dataset.c; inp.focus(); inp.oninput(); });
    $("hintB").onclick = () => { inp.placeholder = w.k.charAt(0) + " " + w.k.slice(1).replace(/[^\s'.!?]/g, "_ ").trim(); inp.value = ""; inp.focus(); inp.oninput(); };
    const go = () => { const v = norm(inp.value); if(!v) return; const tg = [w.k, w.std].filter(Boolean).map(norm);
      let ok = tg.includes(v), near = false; if(!ok && v.length >= 4 && tg.some(x => lev(v, x) <= 1)){ ok = true; near = true; }
      inp.disabled = true; inp.classList.add(ok ? "okc" : "badc"); result(ok, w, e, near || (ok && inp.value.trim() !== w.k && norm(w.k) !== norm(w.std || "") && v !== norm(w.k))); };
    $("checkBtn").onclick = go; inp.onkeydown = ev => { if(ev.key === "Enter") go(); };
  }
}

function result(ok, info, e, near){
  if(e.w) srs(e.w, ok);
  if(ok){ L.right++; L.xp += 2 * comboUp(); questAdd("correct"); speak(info.k); }
  else { L.wrong++; e.re = (e.re || 0) + 1; if(e.re < 2) L.ex.push(e); comboBreak(); }
  const std = info.std && (!e.w || ((S.w[e.w.k] || {}).b || 0) <= 2) ? info.std : "", flag = S.dev && info.q, slow = !ok || std || flag || near;
  $("sf").innerHTML = `<div class="fb ${ok ? "ok" : "bad"}"><b>${ok ? (near ? t("near") : pick(PRAISE)) : t("wrong")}</b><span class="fk">${esc(info.k)}</span> = ${esc(mean(info))}
    ${std ? `<div class="std">${t("stdNote", "<i>" + esc(std) + "</i>")}</div>` : ""}${flag ? `<div class="flag">${t("aiNote")}</div>` : ""}${!ok && e.re < 2 ? `<div class="std">${t("againNote")}</div>` : ""}</div>
    <button class="big${ok ? "" : " gold"}" id="nextBtn">${t("next")}</button>`;
  const idx = L.i, go = () => { if(!L || L.i !== idx) return; clearTimeout(L.to); L.i++; showEx(); };
  $("nextBtn").onclick = go; if(!slow) L.to = setTimeout(go, 1000);
}

const endHtml = (mood, title, stats, extra = "") => `<div class="end">${leaSVG(mood, 104)}<h3>${title}</h3>
  <div class="row">${stats.map(s => `<div class="s"><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>${extra}</div>`;
function lessonEnd(o){
  setBar(100); sfx.win(); $("combo").textContent = "";
  const c = o.c, s = cs(c.id), acc = Math.round(o.right / Math.max(1, o.right + o.wrong) * 100);
  let xp = o.xp + 10, title = t("endLesson"), pass = true;
  if(o.part === 3){ pass = acc >= 80; title = t(pass ? "endCrownY" : "endCrownN"); if(pass){ if(!s.crown){ s.crown = 1; xp += 30; } confetti(); } }
  else s.l = Math.max(s.l, o.part);
  gain(xp); questAdd("lesson"); const up = countStreak(); save(); L = null;
  const nx = o.part === 1 ? "l2" : o.part === 2 && !s.stars ? "boss" : null;
  $("sb").innerHTML = endHtml(pass ? "wow" : "sad", title, [["+" + xp, t("pts")], [acc + "%", t("acc")], [S.streak + "🔥", up ? t("streakUp") : t("streak")]], o.part < 3 ? `<div class="tipbox"><b>${t("tipLbl")}</b>${esc(L2(c.tip))}</div>` : "");
  $("sf").innerHTML = nx ? `<div class="two"><button class="big ghost" id="fin">${t("done")}</button><button class="big gold" id="nxb">${t(nx === "l2" ? "toL2" : "toBoss")}</button></div>` : `<button class="big gold" id="fin">${t("next")}</button>`;
  $("fin").onclick = closeStage; if(nx) $("nxb").onclick = () => runStep(c, nx);
}
function trainEnd(o){
  setBar(100); sfx.win(); $("combo").textContent = "";
  const acc = Math.round(o.right / Math.max(1, o.right + o.wrong) * 100), xp = o.xp + 5;
  gain(xp); questAdd("train"); const up = countStreak(); save(); L = null;
  $("sb").innerHTML = endHtml("wow", t("endTrain"), [["+" + xp, t("pts")], [acc + "%", t("acc")], [S.streak + "🔥", up ? t("streakUp") : t("streak")]]);
  $("sf").innerHTML = `<div class="two"><button class="big ghost" id="fin">${t("done")}</button><button class="big gold" id="ag">🔁 ${t("train")}</button></div>`;
  $("fin").onclick = closeStage; $("ag").onclick = startTrain;
}

/* ---------- Blitz (Prüfung + freie Runde) ---------- */
function boss(c){ blitz({secs:30, pool:c.words, title:t("bossT", L2(c.t)), onEnd:r => bossEnd(c, r)}); }
function freeBlitz(){ const known = W.filter(w => S.w[w.k]); blitz({secs:60, pool:known.length >= 6 ? known : CH[0].words, title:t("blitzT"), onEnd:blitzEnd}); }
function blitz(o){
  L = null; openStage(); $("sbarW").classList.add("time"); setBar(100);
  B = {o, score:0, right:0, wrong:0, combo:0, maxCombo:0, last:null, lock:false};
  let n = 3; const me = B;
  const cd = () => { $("sb").innerHTML = `<div class="ask ctr">${esc(o.title)}</div><div class="count">${n || "Hajt!"}</div>`; $("sf").innerHTML = ""; n ? tone([440], .1, "triangle", .1) : tone([880], .2, "triangle", .12); };
  cd(); const ci = setInterval(() => { n--; if(B !== me){ clearInterval(ci); return; } if(n < 0){ clearInterval(ci); startBlitz(); } else cd(); }, 750);
}
function startBlitz(){
  const t0 = Date.now(), total = B.o.secs * 1000;
  timer = setInterval(() => { if(!B) return; const left = total - (Date.now() - t0); setBar(left / total * 100);
    if(left <= 5000 && Math.ceil(left / 1000) !== B.tick){ B.tick = Math.ceil(left / 1000); sfx.tick(); }
    if(left <= 0){ clearInterval(timer); timer = null; const r = B; B = null; r.o.onEnd(r); } }, 100);
  blitzQ();
}
function blitzQ(){
  if(!B) return;
  let w; do{ w = pick(B.o.pool); }while(B.o.pool.length > 1 && w === B.last);
  B.last = w; B.lock = false;
  const toK = Math.random() < .5, opts = shuffle([w, ...distract(w, 2, CHK[w.ch].words)]), m0 = B.combo >= 8 ? 3 : B.combo >= 4 ? 2 : 1;
  $("combo").textContent = m0 > 1 ? `🔥x${m0}` : "";
  $("sb").innerHTML = `<div class="bscore"><span>⭐ ${B.score}</span><span>✅ ${B.right}</span></div><div class="bq">${w.e} ${esc(toK ? mean(w) : w.k)}</div><div class="bsub">${t(toK ? "toK" : "toD")}</div>` + optsHtml(opts.map(o => esc(toK ? o.k : mean(o))), "ctr");
  $("sf").innerHTML = "";
  $("sb").querySelectorAll(".opt").forEach(b => b.onclick = () => {
    if(!B || B.lock) return; B.lock = true;
    if(opts[+b.dataset.j] === w){ b.classList.add("right"); B.right++; B.combo++; B.maxCombo = Math.max(B.maxCombo, B.combo);
      const m = B.combo >= 8 ? 3 : B.combo >= 4 ? 2 : 1; B.score += 10 * m; questAdd("correct");
      if(B.combo === 4 || B.combo === 8){ popText(`🔥 Combo x${m}!`); sfx.combo(); } else sfx.ok();
      setTimeout(blitzQ, 180);
    } else { b.classList.add("wrong"); B.wrong++; B.combo = 0; sfx.bad(); shakeIt();
      $("sb").querySelectorAll(".opt").forEach(x => { if(opts[+x.dataset.j] === w) x.classList.add("right"); }); setTimeout(blitzQ, 700); }
  });
}
function bossEnd(c, r){
  const stars = r.right >= 12 ? 3 : r.right >= 8 ? 2 : r.right >= 5 ? 1 : 0; setBar(0); $("combo").textContent = "";
  if(!stars){ sfx.bad();
    $("sb").innerHTML = `<div class="end">${leaSVG("sad", 104)}<h3>${t("bossFail")}</h3><div class="note">${t("bossFailX", r.right)}</div></div>`;
    $("sf").innerHTML = `<div class="two"><button class="big ghost" id="fin">${t("later")}</button><button class="big gold" id="ag">${t("again")}</button></div>`;
    $("ag").onclick = () => boss(c); $("fin").onclick = closeStage; return; }
  const s = cs(c.id), first = !s.stars, last = c.i === CH.length - 1; s.stars = Math.max(s.stars, stars); s.plays++; s.l = 2;
  c.words.forEach(w => { if(!S.w[w.k]) S.w[w.k] = {b:1, n:dayN() + 1, t:0}; });
  const xp = Math.min(60, Math.floor(r.score / 5)) + (first ? 20 : 0);
  gain(xp); questAdd("lesson"); const up = countStreak(); save(); confetti(); sfx.win();
  $("sb").innerHTML = `<div class="end"><div class="bigstars">${[1, 2, 3].map(i => `<i class="${i <= stars ? "" : "off"}" style="animation-delay:${i * .2}s">⭐</i>`).join("")}</div>
    <h3>${last && first ? t("finale") : first ? t("chDoneT") : t("chGood")}</h3>
    <div class="note">${last && first ? t("finaleX") : esc(L2(c.t)) + (first && !last ? " – " + t("nextOpen") : "")}</div>
    <div class="row"><div class="s"><b>+${xp}</b><span>${t("pts")}</span></div><div class="s"><b>${r.right}</b><span>${t("acc")}</span></div><div class="s"><b>${S.streak}🔥</b><span>${up ? t("streakUp") : t("streak")}</span></div></div>
    ${first ? `<div class="note"><b>${t("newCard")}</b></div><div class="kc newcard" style="background:linear-gradient(150deg,${c.c},#111a3a)"><span class="e">${c.card.e}</span><span><small>${t("chap", c.i + 1)}</small><b>${esc(L2(c.card.t))}</b></span></div>` : ""}</div>`;
  $("sf").innerHTML = first ? `<button class="big gold" id="fin">${t("seeCard")}</button>` : `<button class="big gold" id="fin">${t("next")}</button>`;
  $("fin").onclick = () => { closeStage(); if(first) openCard(c); };
}
function blitzEnd(r){
  setBar(0); $("combo").textContent = ""; const recd = r.score > S.blitzBest && r.score > 0; if(recd) S.blitzBest = r.score;
  const xp = Math.min(40, Math.floor(r.score / 10)); gain(xp); questAdd("train"); countStreak(); save(); if(recd) confetti(); sfx.win();
  $("sb").innerHTML = endHtml(recd ? "wow" : "happy", t(recd ? "newRec" : "timeUp"), [[r.score, "⭐"], [r.right, t("acc")], ["🔥" + r.maxCombo, t("bestCombo")]], `<div class="note">+${xp} ${t("pts")} · ${t("rec", S.blitzBest)}</div>`);
  $("sf").innerHTML = `<div class="two"><button class="big ghost" id="fin">${t("done")}</button><button class="big gold" id="ag">${t("again")}</button></div>`;
  $("fin").onclick = closeStage; $("ag").onclick = freeBlitz;
}

/* =====================================================================
   ERINNERUNG, SICHERUNG, INSTALLIEREN
   ===================================================================== */
function icsFile(){
  const [h, m] = S.rem.time.split(":"), d = new Date(), p = n => String(n).padStart(2, "0");
  const ds = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(h)}${p(m)}00`, st = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const txt = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mit Lea Kosovarisch lernen//DE", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT", "UID:lea-" + Date.now() + "@lea-kosovarisch.github.io",
    "DTSTAMP:" + st, "DTSTART:" + ds, "DURATION:PT10M", "RRULE:FREQ=DAILY", "SUMMARY:" + t("icsSum"), "DESCRIPTION:" + t("icsDesc") + " " + SITE, "URL:" + SITE,
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + t("icsSum"), "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  return new Blob([txt], {type:"text/calendar;charset=utf-8"});
}
function remCal(){
  const a = document.createElement("a"); a.href = URL.createObjectURL(icsFile()); a.download = "lea-erinnerung.ics";
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast(t("icsDone"));
}
async function remNotif(){
  if(!("Notification" in window)) return toast(t("notifNo"));
  let p = "denied"; try{ p = await Notification.requestPermission(); }catch(e){}
  if(p !== "granted") return toast(t("notifDenied"));
  S.rem.on = true; save(); render();
  try{ const reg = await navigator.serviceWorker.ready;
    if("periodicSync" in reg){ try{ await reg.periodicSync.register("lea-daily", {minInterval:6 * 3600e3}); }catch(e){} }
    reg.showNotification(t("notifT"), {body:t("notifTest"), icon:"icon-192.png", badge:"icon-192.png", tag:"lea-test"});
  }catch(e){}
}
let syncT = 0;
function syncState(){
  if(!S.rem.on || !("caches" in window)) return; clearTimeout(syncT);
  syncT = setTimeout(() => { caches.open("lea-state").then(c => c.put("state", new Response(JSON.stringify({on:1, time:S.rem.time, done:S.last === today() ? today() : "", title:t("notifT"), body:t("notifB")})))).catch(() => {}); }, 600);
}
function badge(){ try{ if(navigator.setAppBadge){ S.last === today() ? navigator.clearAppBadge() : navigator.setAppBadge(1); } }catch(e){} }
function copyText(x){ return (navigator.clipboard ? navigator.clipboard.writeText(x) : Promise.reject()).then(() => toast(t("copied")), () => prompt("Copy:", x)); }

let installEvt = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function showInstallCard(){ const el = $("installCard"); if(!el || isStandalone()) return; let no = false; try{ no = localStorage.getItem("lea-noinstall") === today(); }catch(e){} if(!no && (installEvt || isIOS)) el.classList.remove("hidden"); }
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; showInstallCard(); });
addEventListener("appinstalled", () => { const el = $("installCard"); if(el) el.classList.add("hidden"); toast(t("instDone")); });

/* ---------- Start-Assistent ---------- */
function onboard(){
  const el = $("onb"); el.classList.remove("hidden"); let st = 0;
  const goals = [[50, "g20", 3], [100, "g40", 5], [200, "g70", 10], [300, "g120", 15]];
  const draw = () => {
    const head = (mood, a, b) => `<div class="oh">${leaSVG(mood, 120)}<h2>${a}</h2><p>${b}</p></div>`;
    el.innerHTML = `<div class="in"><div class="odots">${[0, 1, 2, 3].map(i => `<i class="${i <= st ? "on" : ""}"></i>`).join("")}</div>` + (
      st === 0 ? head("happy", "Tung! 👋", TX.o1x[0] + "<br><br>" + TX.o1x[1]) + `<div class="ob"><button class="big" data-l="de">Deutsch</button><button class="big ghost" data-l="en">English</button></div>`
    : st === 1 ? head("happy", t("o2"), "") + `<div class="ob"><input id="oname" class="tin" maxlength="20" placeholder="${t("o2ph")}" value="${esc(S.name)}" autocomplete="given-name"><button class="big" id="onx">${t("next")}</button></div>`
    : st === 2 ? head("wow", t("o3"), t("o3x")) + `<div class="ob">${goals.map(g => `<button class="big ${S.goal === g[0] ? "" : "ghost"}" data-g="${g[0]}">${t(g[1])} · ${t("min", g[2])}</button>`).join("")}</div>`
    : head("happy", t("o4"), t("o4x")) + `<div class="ob"><input type="time" id="remTime" class="tin" value="${S.rem.time}" aria-label="${t("remX")}"><button class="big ghost" data-act="remCal">${t("remCal")}</button><button class="big gold" id="onx">${t("start")}</button></div>`) + `</div>`;
    el.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { S.lang = b.dataset.l; st = 1; draw(); });
    el.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { S.goal = +b.dataset.g; st = 3; draw(); });
    const nx = el.querySelector("#onx"); if(nx) nx.onclick = () => { sfx.tap();
      if(st === 1){ S.name = (el.querySelector("#oname").value || "").trim(); st = 2; draw(); }
      else { S.onb = true; save(); el.classList.add("hidden"); el.innerHTML = ""; render(); } };
  };
  draw();
}

/* ---------- Klicks ---------- */
const ACT = {
  tab:b => { tab = b.dataset.tab; render(); scrollTo(0, 0); },
  cont:() => { const n = nextStep(); n ? runStep(n.c, n.s) : startTrain(); },
  train:() => startTrain(), blitz:() => freeBlitz(),
  ch:b => { const c = CH[+b.dataset.i]; if(!chOpen(c.i)){ sfx.bad(); return toast(t("lockToast")); } chSheet(c); },
  step:b => runStep(CH[+b.dataset.i], b.dataset.s),
  fact:() => openFact(factToday(), true), factOpen:b => openFact(+b.dataset.i, false),
  chest:() => openChest(), card:b => openCard(CH[+b.dataset.i]),
  lang:b => { S.lang = b.dataset.v; save(); render(); }, goal:b => { S.goal = +b.dataset.v; save(); render(); },
  snd:b => { S.sound = b.dataset.v === "1"; save(); render(); }, dev:b => { S.dev = b.dataset.v === "1"; save(); render(); },
  remCal:() => remCal(), remNotif:() => remNotif(),
  bExp:() => copyText(btoa(unescape(encodeURIComponent(JSON.stringify(S))))),
  bImp:() => { const c = prompt(t("bAsk")); if(!c) return;
    try{ const o = JSON.parse(decodeURIComponent(escape(atob(c.trim())))); if(typeof o.xp !== "number") throw 0; localStorage.setItem(KEY, JSON.stringify(o)); S = load(); checkDay(); render(); toast(t("bOk")); }catch(e){ toast(t("bBad")); } },
  reset:() => { if(confirm(t("resetQ"))){ const lang = S.lang; try{ localStorage.removeItem(KEY); }catch(e){} S = load(); S.lang = lang; checkDay(); tab = "home"; render(); onboard(); } },
  install:async () => {
    if(installEvt){ installEvt.prompt(); const r = await installEvt.userChoice; installEvt = null; if(r.outcome === "accepted") $("installCard").classList.add("hidden"); return; }
    sheet(`<h3 class="sh">${t("iosT")}</h3><ol class="ol"><li>${t("ios1")}</li><li>${t("ios2")}</li><li>${t("ios3")}</li></ol><button class="big" data-close>${t("ok")}</button>`); },
  installX:() => { try{ localStorage.setItem("lea-noinstall", today()); }catch(e){} $("installCard").classList.add("hidden"); },
  rev:b => { const k = b.dataset.k, v = b.dataset.v; S.review[k] = S.review[k] === v ? undefined : v; save(); drawWords(); },
  copyRev:() => { const out = ["Lea – Prüf-Liste (" + today() + ")"];
    CH.forEach(c => { out.push("", "== " + (c.i + 1) + ". " + c.t[0] + " =="); [...c.words, ...revItems(c)].forEach(w => { const r = S.review[w.k]; out.push((r === "y" ? "👍" : r === "n" ? "👎" : "❔") + " " + w.k + " = " + w.d); }); });
    copyText(out.join("\n")); }
};
document.addEventListener("click", e => { const b = e.target.closest("[data-act]"); if(!b || b.disabled) return; const f = ACT[b.dataset.act]; if(f){ sfx.tap(); f(b, e); } });
document.addEventListener("change", e => { if(e.target.id === "remTime" && e.target.value){ S.rem.time = e.target.value; save(); } });
document.addEventListener("input", e => { if(e.target.id === "wq") drawWords(); });
document.addEventListener("visibilitychange", () => { if(document.hidden) badge(); else { const d = S.day; checkDay(); if(d !== S.day && $("stage").classList.contains("hidden")) render(); } });
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});

checkDay(); render(); badge();
if(!S.onb) onboard();
