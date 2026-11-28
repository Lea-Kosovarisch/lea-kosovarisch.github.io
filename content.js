/* =====================================================================
   Mit Lea Kosovarisch lernen – INHALTE (Deutsch + Englisch)
   Alle albanischen Texte sind KI-erstellt und müssen von Muttersprachlern
   geprüft werden. Letzte Stelle 1 = besonders unsicher.
   Wort:   [kosovarisch, deutsch, englisch, emoji, standard?, unsicher?]
   Satz:   [kosovarisch, deutsch, englisch, standard?, unsicher?]
   Dialog: [wer, kosovarisch, deutsch, englisch, [[richtig],[falsch],[falsch]], unsicher?]
   Story:  [wer, kosovarisch|null, deutsch, englisch]
   ===================================================================== */
window.LEA = {
people: {
  lea:["Lea","Lea","",""], narr:["Erzähler","Narrator","📖","#eef0f6"],
  daja:["Daja Avdi","Uncle Avdi","🧔","#d9e8ff"], nana:["Nana","Mum","👩","#ffe1e6"],
  gjyshja:["Gjyshja","Grandma","👵","#f2e6ff"], arber:["Arbër (Cousin)","Arbër (cousin)","👦","#dff6e8"],
  drita:["Drita (Cousine)","Drita (cousin)","👧","#fff0d6"], kamarier:["Kamarieri","Waiter","🤵","#e8ecf3"],
  shitesi:["Shitësi","Market seller","👨‍🌾","#e6f4d9"], bari:["Bariu (Hirte)","Shepherd","🧑‍🦳","#e3efe0"],
  shoferi:["Shoferi","Bus driver","🧑‍✈️","#dfe7f5"], doktori:["Doktori","Doctor","👨‍⚕️","#e0f3f1"]
},
units: [
  ["Mirë se vjen","Ankommen","Arriving"],
  ["Jeta në Kosovë","Alltag im Kosovo","Everyday life"],
  ["Zemra","Herz & Heimat","Heart & home"]
],
ch: [
/* ------------------------------ 1 ------------------------------ */
{ id:"c1", u:0, emo:"✈️", scene:"🛬", c:"#2b58c9", bg:"linear-gradient(160deg,#9cc4ff,#e9f2ff 70%)", place:"Aeroporti i Prishtinës",
  t:["Ankunft in Prishtina","Arriving in Prishtina"], s:["Begrüßen & vorstellen","Greetings & introductions"],
  intro:[
    ["lea",null,"Endlich! Mein erster Sommer allein im Kosovo. Diesmal will ich mit allen Kosovarisch reden – nicht nur Deutsch!","Finally! My first summer alone in Kosovo. This time I want to speak Kosovar with everyone!"],
    ["narr",null,"Am Flughafen Prishtina wartet schon Daja Avdi mit einem riesigen Strauß Blumen.","At Prishtina airport, Uncle Avdi is already waiting with a huge bunch of flowers."],
    ["daja","Mirë se vjen, Lea! Qysh je?","Willkommen, Lea! Wie geht's dir?","Welcome, Lea! How are you?"],
    ["lea",null,"Oh nein … was sag ich jetzt? Hilfst du mir? 🙏","Oh no … what do I say now? Will you help me? 🙏"]
  ],
  tip:["Im Kosovo fragt man „Qysh je?“. Im Schulbuch steht „Si je?“ – verstanden wird beides.","In Kosovo people ask “Qysh je?”. Textbooks say “Si je?” – both are understood."],
  w:[
    ["Tung!","Hallo!","Hi!","👋"], ["Mirëdita!","Guten Tag!","Good day!","🌤️"], ["Mirë se vjen!","Willkommen!","Welcome!","🤗"],
    ["Qysh je?","Wie geht's?","How are you?","🙂","Si je?"], ["Mirë jam.","Mir geht's gut.","I'm fine.","😊"],
    ["Falemnderit!","Danke!","Thank you!","🙏","Faleminderit!"], ["Rrofsh!","Danke! (herzlich)","Thanks! (heartfelt)","❤️"],
    ["Po","Ja","Yes","✅"], ["Jo","Nein","No","❌"], ["Ku je?","Wo bist du?","Where are you?","📍"],
    ["Hajt!","Los! / Komm!","Come on! / Let's go!","🏃"], ["Mirupafshim!","Auf Wiedersehen!","Goodbye!","🫡"],
    ["Unë jam Lea.","Ich bin Lea.","I am Lea.","🙋‍♀️"]
  ],
  sen:[
    ["Tung, qysh je?","Hallo, wie geht's?","Hi, how are you?"],
    ["Mirë jam, falemnderit.","Mir geht's gut, danke.","I'm fine, thank you."],
    ["Unë jam Lea nga Gjermania.","Ich bin Lea aus Deutschland.","I am Lea from Germany."]
  ],
  dia:[
    ["daja","Mirë se vjen, Lea! Qysh je?","Willkommen, Lea! Wie geht's?","Welcome, Lea! How are you?",
      [["Mirë jam, falemnderit!","Mir geht's gut, danke!","I'm fine, thank you!"],["Mirupafshim!","Auf Wiedersehen!","Goodbye!"],["Jo, unë jam Lea.","Nein, ich bin Lea.","No, I am Lea."]]],
    ["daja","Hajt, Lea! Ku je?","Los, Lea! Wo bist du?","Come on, Lea! Where are you?",
      [["Qe ku jam!","Hier bin ich!","Here I am!"],["Rrofsh!","Danke!","Thanks!"],["Tung, qysh je?","Hallo, wie geht's?","Hi, how are you?"]],1]
  ],
  card:{e:"🌟", t:["Jüngster Staat Europas","Europe's youngest state"],
    x:["Der Kosovo ist seit dem 17. Februar 2008 unabhängig und damit einer der jüngsten Staaten Europas. Die sechs Sterne auf der Flagge stehen für die Volksgruppen im Land. Bezahlt wird mit dem Euro. Fast jede Familie hat Verwandte im Ausland – im Sommer kommen alle „heim“.","Kosovo has been independent since 17 February 2008, making it one of Europe's youngest states. The six stars on the flag stand for the country's communities. People pay in euros. Almost every family has relatives abroad – and in summer everyone comes “home”."],
    q:["Seit wann ist der Kosovo unabhängig?","Since when has Kosovo been independent?"], a:[["2008","2008"],["1999","1999"],["2015","2015"]]}
},
/* ------------------------------ 2 ------------------------------ */
{ id:"c2", u:0, emo:"🏡", scene:"🏡", c:"#d6333a", bg:"linear-gradient(160deg,#ffc9b8,#fff1ea 70%)", place:"Te shpia e gjyshes",
  t:["Bei Nana & Gjyshja","At Mum's & Grandma's"], s:["Die Familie","The family"],
  intro:[
    ["narr",null,"Im Dorf steht die ganze Familie vor dem Haus. Schuhe aus, Hausschuhe an – und schon gibt's Umarmungen.","In the village the whole family is standing outside the house. Shoes off, slippers on – and the hugging begins."],
    ["gjyshja","O zemër, a je mirë?","Oh, mein Herz, geht's dir gut?","Oh sweetheart, are you well?"],
    ["lea",null,"So viele Verwandte! Ich muss mir alle merken …","So many relatives! I have to remember them all …"]
  ],
  tip:["Kosovaren verschlucken gern das „ë“: shtëpi → shpi, vëlla → vlla.","Kosovars love to swallow the “ë”: shtëpi → shpi, vëlla → vlla."],
  w:[
    ["nana","Mama","mum","👩","nëna"], ["baba","Papa","dad","👨","babai"], ["gjyshja","Oma","grandma","👵"], ["gjyshi","Opa","grandpa","👴"],
    ["vlla","Bruder","brother","👦","vëlla"], ["motra","Schwester","sister","👧"],
    ["daja","Onkel (Mamas Seite)","uncle (mum's side)","🧔"], ["tezja","Tante (Mamas Seite)","aunt (mum's side)","👩‍🦱"],
    ["axha","Onkel (Papas Seite)","uncle (dad's side)","👨‍🦰","xhaxhai",1], ["halla","Tante (Papas Seite)","aunt (dad's side)","👩‍🦰"],
    ["shpi","Haus / Zuhause","house / home","🏡","shtëpi"], ["A je mirë?","Geht's dir gut?","Are you well?","💬"],
    ["Çka po bon?","Was machst du gerade?","What are you doing?","🤔","Çfarë po bën?"], ["Kurgjo.","Nichts.","Nothing.","🤷","Asgjë."],
    ["zemër","Schatz (wörtlich: Herz)","sweetheart (lit. heart)","💛"]
  ],
  sen:[
    ["Çka po bon, vlla?","Was machst du, Bruder?","What are you doing, brother?"],
    ["Du me shku n'shpi.","Ich will nach Hause gehen.","I want to go home.","Dua të shkoj në shtëpi.",1],
    ["Nana po bon kafe.","Mama macht Kaffee.","Mum is making coffee.","",1]
  ],
  dia:[
    ["gjyshja","O zemër, a je mirë?","Oh Schatz, geht's dir gut?","Oh sweetheart, are you well?",
      [["Po, jam shumë mirë!","Ja, mir geht's sehr gut!","Yes, I'm very well!"],["Kurgjo.","Nichts.","Nothing."],["Hajt!","Los!","Let's go!"]]],
    ["arber","Çka po bon, Lea?","Was machst du, Lea?","What are you doing, Lea?",
      [["Kurgjo, po pushoj.","Nichts, ich ruhe mich aus.","Nothing, I'm resting."],["Po, falemnderit.","Ja, danke.","Yes, thank you."],["Ku je?","Wo bist du?","Where are you?"]],1]
  ],
  card:{e:"🫖", t:["Der Gast ist heilig","The guest is sacred"],
    x:["Gastfreundschaft (mikpritja) ist im Kosovo Ehrensache. Gäste bekommen den besten Platz, sofort Kaffee, Saft oder Tee und etwas Süßes. An der Tür zieht man die Schuhe aus – meist stehen Hausschuhe bereit. Ein altes Wort sagt: Das Haus gehört Gott und dem Gast.","Hospitality (mikpritja) is a matter of honour in Kosovo. Guests get the best seat and are served coffee, juice or tea and something sweet right away. You take your shoes off at the door – slippers are usually waiting. An old saying goes: the house belongs to God and the guest."],
    q:["Was machst du an der Haustür?","What do you do at the front door?"], a:[["Schuhe ausziehen","Take off my shoes"],["Dreimal klopfen","Knock three times"],["Ein Lied singen","Sing a song"]]}
},
/* ------------------------------ 3 ------------------------------ */
{ id:"c3", u:0, emo:"☕", scene:"☕", c:"#8a5a2b", bg:"linear-gradient(160deg,#e6c7a4,#fbf2e8 70%)", place:"Kafe në Prishtinë",
  t:["Makiato mit den Cousins","Macchiato with the cousins"], s:["Bestellen & Zahlen 1–3","Ordering & numbers 1–3"],
  intro:[
    ["narr",null,"Abends in Prishtina: Auf dem Boulevard Nëna Terezë sind alle unterwegs. Arbër und Drita nehmen Lea mit ins Café.","Evening in Prishtina: everyone is out on Nëna Terezë boulevard. Arbër and Drita take Lea to a café."],
    ["arber","Hajt me pi kafe!","Komm, lass uns Kaffee trinken!","Come on, let's have coffee!"],
    ["lea",null,"Heute bestelle ICH – ganz allein, auf Kosovarisch! 💪","Today I'm ordering – all by myself, in Kosovar! 💪"]
  ],
  tip:["„Du me …“ heißt „Ich will …“: Du me pi kafe = Ich will Kaffee trinken. Im Schulbuch: Dua të pi kafe.","“Du me …” means “I want to …”: Du me pi kafe = I want to drink coffee. Textbook: Dua të pi kafe."],
  w:[
    ["kafe","Kaffee","coffee","☕"], ["makiato","Macchiato","macchiato","🥛"], ["ujë","Wasser","water","💧"], ["çaj","Tee","tea","🍵"],
    ["sheqer","Zucker","sugar","🍬"], ["ni","eins / ein","one / a","1️⃣","një",1], ["dy","zwei","two","2️⃣"], ["tre","drei","three","3️⃣"],
    ["A don?","Willst du?","Do you want?","❓","A do?",1], ["Po du.","Ja, ich will.","Yes, I do.","👍","Po dua.",1],
    ["Ju lutem.","Bitte.","Please.","🙇"], ["Sa kushton?","Wie viel kostet das?","How much is it?","💶"],
    ["kushëri","Cousin","cousin","🧑"], ["llogaria","die Rechnung","the bill","🧾"]
  ],
  sen:[
    ["Dy makiato, ju lutem.","Zwei Macchiato, bitte.","Two macchiatos, please."],
    ["Sa kushton kafja?","Wie viel kostet der Kaffee?","How much is the coffee?"],
    ["Ni çaj pa sheqer.","Einen Tee ohne Zucker.","A tea without sugar.","",1]
  ],
  dia:[
    ["kamarier","Çka don me pi?","Was willst du trinken?","What would you like to drink?",
      [["Ni makiato, ju lutem.","Einen Macchiato, bitte.","A macchiato, please."],["Mirë se vjen!","Willkommen!","Welcome!"],["Kurgjo, gjyshja.","Nichts, Oma.","Nothing, grandma."]],1],
    ["drita","A don sheqer?","Willst du Zucker?","Do you want sugar?",
      [["Po, pak. Falemnderit!","Ja, ein bisschen. Danke!","Yes, a little. Thanks!"],["Unë jam Lea.","Ich bin Lea.","I am Lea."],["Ku je, nana?","Wo bist du, Mama?","Where are you, mum?"]],1]
  ],
  card:{e:"☕", t:["Makiato-Hauptstadt","Macchiato capital"],
    x:["In Prishtina trifft man sich ständig im Café – zum Reden, Arbeiten, Flirten. Der Makiato gilt als einer der besten Europas und kostet oft nur wenig. Abends flaniert die halbe Stadt über den Boulevard Nëna Terezë. Das Denkmal „NEWBORN“ wird jedes Jahr neu bemalt.","In Prishtina people meet in cafés all the time – to talk, work or flirt. The macchiato is said to be among Europe's best and often costs very little. In the evening half the city strolls along Nëna Terezë boulevard. The “NEWBORN” monument is repainted every year."],
    q:["Was bestellt man in Prishtina am liebsten?","What's the favourite order in Prishtina?"], a:[["Makiato","Macchiato"],["Cola","Cola"],["Kakao","Cocoa"]]}
},
/* ------------------------------ 4 ------------------------------ */
{ id:"c4", u:0, emo:"🍅", scene:"🧺", c:"#2a9d55", bg:"linear-gradient(160deg,#bfeccd,#f0fbf3 70%)", place:"Pazari në Prizren",
  t:["Markt in Prizren","Market in Prizren"], s:["Essen & Handeln","Food & haggling"],
  intro:[
    ["narr",null,"Prizren! Steinbrücke, Moscheen, Kirchen und oben die Festung. Gjyshja schickt Lea mit einer Liste auf den Markt.","Prizren! Stone bridge, mosques, churches and the fortress above. Grandma sends Lea to the market with a list."],
    ["gjyshja","Merr bukë, djathë e speca!","Hol Brot, Käse und Paprika!","Get bread, cheese and peppers!"],
    ["lea",null,"Und Arbër sagt: Auf dem Markt muss man handeln! 😅","And Arbër says: at the market you have to haggle! 😅"]
  ],
  tip:["„ni“ ist im Kosovo „ein/eins“ (Schulbuch: një). Nach dem Preis fragt man oft kurz: „Sa bon?“","In Kosovo “ni” means “one / a” (textbook: një). People often ask the price with a short “Sa bon?”"],
  w:[
    ["bukë","Brot","bread","🍞"], ["djathë","Käse","cheese","🧀"], ["speca","Paprika","peppers","🫑"], ["domate","Tomaten","tomatoes","🍅"],
    ["mollë","Apfel","apple","🍎"], ["mish","Fleisch","meat","🥩"], ["tamël","Milch","milk","🥛","qumësht",1],
    ["flija","Flija (Schicht-Gebäck)","flija (layered pastry)","🥞"], ["Ma jep …","Gib mir …","Give me …","🤲","Më jep …",1],
    ["shtrejt","teuer","expensive","💸","shtrenjtë",1], ["lirë","billig","cheap","🏷️"], ["pesë","fünf","five","5️⃣"], ["dhjetë","zehn","ten","🔟"],
    ["Sa bon?","Was macht das?","How much is that?","🧮","Sa kushton?",1]
  ],
  sen:[
    ["Ma jep ni bukë, ju lutem.","Gib mir ein Brot, bitte.","Give me a loaf of bread, please.","",1],
    ["Sa kushtojnë specat?","Wie viel kosten die Paprika?","How much are the peppers?"],
    ["Shumë shtrejt, bre!","Viel zu teuer, Mann!","Way too expensive, man!","",1]
  ],
  dia:[
    ["shitesi","Çka t'duhet, moj çikë?","Was brauchst du, Mädchen?","What do you need, girl?",
      [["Ma jep speca, ju lutem.","Gib mir Paprika, bitte.","Give me peppers, please."],["Mirupafshim, baba.","Tschüss, Papa.","Goodbye, dad."],["Unë jam kafe.","Ich bin Kaffee.","I am coffee."]],1],
    ["shitesi","Pesë euro.","Fünf Euro.","Five euros.",
      [["Shumë shtrejt! Tre euro?","Zu teuer! Drei Euro?","Too expensive! Three euros?"],["Po du flija.","Ja, ich will Flija.","Yes, I want flija."],["Qysh je?","Wie geht's?","How are you?"]],1]
  ],
  card:{e:"🏰", t:["Prizren & Flija","Prizren & flija"],
    x:["Prizren gilt als kulturelle Hauptstadt: Altstadt mit Steinbrücke, Moscheen und Kirchen nebeneinander, darüber die Festung (Kalaja). Jeden Sommer kommt die Filmwelt zum DokuFest. Und Flija? Hauchdünne Teigschichten mit Sahne, stundenlang unter dem heißen Deckel (saç) gebacken – ein echtes Fest-Essen.","Prizren is seen as the cultural capital: an old town with a stone bridge, mosques and churches side by side, and the fortress (Kalaja) above. Every summer the film world comes for DokuFest. And flija? Paper-thin layers of batter with cream, baked for hours under a hot lid (saç) – a true feast."],
    q:["Was ist Flija?","What is flija?"], a:[["Ein Schicht-Gebäck","A layered pastry"],["Ein Tanz","A dance"],["Ein Fluss","A river"]]}
},
/* ------------------------------ 5 ------------------------------ */
{ id:"c5", u:1, emo:"⛰️", scene:"🏞️", c:"#0f8a8a", bg:"linear-gradient(160deg,#a6e3dd,#eefbf9 70%)", place:"Gryka e Rugovës",
  t:["Abenteuer in Rugova","Adventure in Rugova"], s:["Natur & Richtungen","Nature & directions"],
  intro:[
    ["narr",null,"Bei Peja beginnt die Rugova-Schlucht: Felsen, Wasserfälle, Klettersteige. Drita will mit Lea ganz nach oben.","Near Peja the Rugova gorge begins: cliffs, waterfalls, climbing routes. Drita wants to take Lea all the way up."],
    ["drita","Hajt, Lea! Shpejt, n'mal!","Los, Lea! Schnell, auf den Berg!","Come on, Lea! Quick, up the mountain!"],
    ["lea",null,"Okay … aber wo geht's lang? Links? Rechts? 🧭","Okay … but which way? Left? Right? 🧭"]
  ],
  tip:["„osht“ (oft nur „o“) heißt „ist“: Ku osht? = Wo ist? Im Schulbuch: është.","“osht” (often just “o”) means “is”: Ku osht? = Where is? Textbook: është."],
  w:[
    ["mali","der Berg","the mountain","⛰️"], ["lumi","der Fluss","the river","🏞️"], ["dielli","die Sonne","the sun","☀️"], ["shiu","der Regen","the rain","🌧️"],
    ["majtas","links","left","⬅️"], ["djathtas","rechts","right","➡️"], ["drejt","geradeaus","straight ahead","⬆️"],
    ["afër","nah","near","📌"], ["larg","weit weg","far","🔭"], ["Kujdes!","Vorsicht!","Careful!","⚠️"], ["Shpejt!","Schnell!","Quick!","💨"],
    ["kadale","langsam","slowly","🐢","ngadalë",1], ["Ku osht …?","Wo ist …?","Where is …?","🗺️","Ku është …?",1]
  ],
  sen:[
    ["Shko majtas, pastaj drejt.","Geh links, dann geradeaus.","Go left, then straight ahead."],
    ["Kujdes, lumi osht afër!","Vorsicht, der Fluss ist nah!","Careful, the river is near!","",1],
    ["Mali osht shumë i bukur.","Der Berg ist sehr schön.","The mountain is very beautiful.","",1]
  ],
  dia:[
    ["bari","Kujdes! Shiu po vjen.","Vorsicht! Der Regen kommt.","Careful! Rain is coming.",
      [["Falemnderit! Hajt shpejt!","Danke! Los, schnell!","Thanks! Come on, quick!"],["Po du makiato.","Ja, ich will Macchiato.","Yes, I want a macchiato."],["Tung, nana!","Hallo, Mama!","Hi, mum!"]]],
    ["bari","Ku po shkoni?","Wohin geht ihr?","Where are you going?",
      [["N'mal! A osht larg?","Auf den Berg! Ist es weit?","Up the mountain! Is it far?"],["Shumë shtrejt!","Viel zu teuer!","Way too expensive!"],["Mirë jam.","Mir geht's gut.","I'm fine."]],1]
  ],
  card:{e:"⛰️", t:["Die Rugova-Schlucht","The Rugova gorge"],
    x:["Gleich hinter Peja ragen die Felsen der Rugova-Schlucht in den Himmel – mit Klettersteig (Via Ferrata), Zipline und Bergdörfern. Berühmt ist auch der Rugova-Tanz: ein kraftvoller Kriegertanz der Männer. Weitere Natur-Schätze: die Mirusha-Wasserfälle und die Marmorhöhle von Gadime.","Right behind Peja the cliffs of the Rugova gorge rise into the sky – with a via ferrata, a zipline and mountain villages. The Rugova dance is famous too: a powerful warrior dance performed by men. More natural treasures: the Mirusha waterfalls and the marble cave of Gadime."],
    q:["Bei welcher Stadt liegt die Rugova-Schlucht?","Which town is the Rugova gorge near?"], a:[["Peja","Peja"],["Prizren","Prizren"],["Gjilan","Gjilan"]]}
},
/* ------------------------------ 6 ------------------------------ */
{ id:"c6", u:1, emo:"💃", scene:"💃", c:"#b0218f", bg:"linear-gradient(160deg,#f7b6e2,#fff0fa 70%)", place:"Dasma e Arbërit",
  t:["Die große Hochzeit","The big wedding"], s:["Feiern, tanzen, gratulieren","Celebrating, dancing, congratulating"],
  intro:[
    ["narr",null,"Der große Tag: Arbër heiratet! Tagelang wird gefeiert – mit Kana-Abend, Musik und Hunderten Gästen.","The big day: Arbër is getting married! The party lasts for days – with a henna night, music and hundreds of guests."],
    ["nana","Lea, sot ti flet për familjen!","Lea, heute sprichst du für die Familie!","Lea, today you speak for the family!"],
    ["lea",null,"Ich soll eine Rede halten?! Jetzt zeigt sich, was ich gelernt habe … 😳","I'm supposed to give a speech?! Now we'll see what I've learned … 😳"]
  ],
  tip:["Wünsche enden oft auf „-fsh“: Rrofsh! U trashëgofshin! Das ist eine eigene Wunsch-Form.","Wishes often end in “-fsh”: Rrofsh! U trashëgofshin! It's a special verb form just for wishes."],
  w:[
    ["dasma","die Hochzeit","the wedding","💒"], ["nusja","die Braut","the bride","👰"], ["dhëndri","der Bräutigam","the groom","🤵"],
    ["vallja","der Reigen-Tanz","the circle dance","💃"], ["kënga","das Lied","the song","🎶"], ["Gëzuar!","Prost! / Zum Wohl!","Cheers!","🥂"],
    ["Me fat!","Viel Glück!","Good luck!","🍀"], ["U trashëgofshin!","Glückwunsch dem Brautpaar!","Congratulations to the couple!","💐"],
    ["T'lumtë!","Gut gemacht!","Well done!","👏","Të lumtë!"], ["e bukur","schön (sie)","beautiful (she)","✨"],
    ["kana","Henna","henna","🖐️"], ["familja","die Familie","the family","👨‍👩‍👧‍👦"]
  ],
  sen:[
    ["Nusja osht shumë e bukur.","Die Braut ist sehr schön.","The bride is very beautiful.","",1],
    ["Gëzuar, për familjen!","Prost, auf die Familie!","Cheers, to the family!","",1],
    ["Hajde n'valle!","Komm zum Tanz!","Come and dance!","",1]
  ],
  dia:[
    ["arber","Lea, hajde n'valle!","Lea, komm zum Tanz!","Lea, come and dance!",
      [["Hajt, po vij!","Los, ich komme!","Okay, I'm coming!"],["Sa kushton?","Wie viel kostet das?","How much is it?"],["Kujdes, shiu!","Vorsicht, Regen!","Careful, rain!"]],1],
    ["nana","Çka i thu nuses?","Was sagst du der Braut?","What do you say to the bride?",
      [["U trashëgofshin, me shumë fat!","Glückwunsch und viel Glück!","Congratulations and lots of luck!"],["Ma jep djathë.","Gib mir Käse.","Give me cheese."],["Majtas, pastaj drejt.","Links, dann geradeaus.","Left, then straight ahead."]],1]
  ],
  card:{e:"💃", t:["Die Kosovo-Hochzeit","The Kosovo wedding"],
    x:["Eine Hochzeit dauert oft mehrere Tage. Am Kana-Abend bekommt die Braut Henna auf die Hand. Getanzt wird die Valle im großen Kreis und die schnelle Shota – begleitet von Çifteli (zweisaitige Laute) und Tupan (große Trommel). Die meisten Hochzeiten sind im Sommer, wenn die Diaspora zu Hause ist.","A wedding often lasts several days. On henna night the bride gets henna on her hand. People dance the valle in a big circle and the fast shota – to the sound of the çifteli (two-stringed lute) and the tupan (big drum). Most weddings are in summer, when the diaspora is home."],
    q:["Was bekommt die Braut am Kana-Abend?","What does the bride get on henna night?"], a:[["Henna auf die Hand","Henna on her hand"],["Einen Hut","A hat"],["Ein Auto","A car"]]}
},
/* ------------------------------ 7 ------------------------------ */
{ id:"c7", u:1, emo:"🥧", scene:"🍲", c:"#c2571a", bg:"linear-gradient(160deg,#ffd9a8,#fff6ea 70%)", place:"Sofra e gjyshes",
  t:["Essen bei Gjyshja","Dinner at Grandma's"], s:["Hunger, satt, lecker","Hungry, full, delicious"],
  intro:[
    ["narr",null,"Nach der Hochzeit kocht Gjyshja für alle. Die Sofra, der niedrige runde Tisch, biegt sich: Pite, Pasul, Ajvar, Kos …","After the wedding Grandma cooks for everyone. The sofra, the low round table, is groaning: pite, bean stew, ajvar, yoghurt …"],
    ["gjyshja","Bujrum, zemër! Hajde me hangër!","Greif zu, Schatz! Komm essen!","Help yourself, sweetheart! Come and eat!"],
    ["lea",null,"Es riecht so gut! Aber wie sage ich höflich, dass ich satt bin? Gjyshja legt immer nach … 😅","It smells so good! But how do I politely say I'm full? Grandma keeps refilling my plate … 😅"]
  ],
  tip:["Viele Kosovaren sagen „jom“ statt „jam“ (ich bin): Jom ngi = Ich bin satt. „Boll!“ heißt „Genug!“ (Schulbuch: mjaft).","Many Kosovars say “jom” instead of “jam” (I am): Jom ngi = I'm full. “Boll!” means “Enough!” (textbook: mjaft)."],
  w:[
    ["Bujrum!","Bitte, greif zu!","Help yourself!","🤲"], ["Ju bëftë mirë!","Guten Appetit!","Enjoy your meal!","🍽️"],
    ["pite","Pite (gefüllter Blätterteig)","pite (savoury pie)","🥧"], ["tavë","Auflauf aus dem Tontopf","clay-pot bake","🍲"],
    ["pasul","Bohnen-Eintopf","bean stew","🫘","fasule"], ["ajvar","Ajvar (Paprika-Mus)","ajvar (pepper relish)","🌶️"], ["kos","Joghurt","yoghurt","🥣"],
    ["e unshme","hungrig (sie)","hungry (she)","😋","e uritur",1], ["Jom ngi.","Ich bin satt.","I'm full.","😌","U ngopa.",1],
    ["Shumë e mirë!","Sehr lecker!","Very tasty!","👌"], ["edhe pak","noch ein bisschen","a bit more","➕"],
    ["Boll!","Genug!","Enough!","✋","Mjaft!"], ["lugë","Löffel","spoon","🥄"], ["Hajde me hangër!","Komm essen!","Come and eat!","📣","Eja të hamë!",1]
  ],
  sen:[
    ["Pitja osht shumë e mirë.","Die Pite ist sehr lecker.","The pite is very tasty.","",1],
    ["A don edhe pak pasul?","Willst du noch ein bisschen Bohnen-Eintopf?","Do you want a bit more bean stew?","",1],
    ["Jo, falemnderit, jom ngi.","Nein danke, ich bin satt.","No thanks, I'm full.","",1]
  ],
  dia:[
    ["gjyshja","Hajde me hangër! A je e unshme?","Komm essen! Hast du Hunger?","Come and eat! Are you hungry?",
      [["Po, shumë! Çka ka sot?","Ja, sehr! Was gibt's heute?","Yes, very! What's for dinner today?"],["Shko majtas.","Geh links.","Go left."],["Sa kushton?","Wie viel kostet das?","How much is it?"]],1],
    ["gjyshja","A don edhe pak?","Willst du noch ein bisschen?","Do you want a bit more?",
      [["Boll, gjyshe! Jom ngi.","Genug, Oma! Ich bin satt.","Enough, grandma! I'm full."],["Mirë se vjen!","Willkommen!","Welcome!"],["Kujdes, lumi!","Vorsicht, der Fluss!","Careful, the river!"]],1]
  ],
  card:{e:"🍲", t:["Die Sofra","The sofra"],
    x:["Die Sofra ist der niedrige runde Tisch, um den früher die ganze Familie am Boden saß. Bis heute gilt: Niemand steht hungrig auf – und wer „nein danke“ sagt, bekommt trotzdem nachgelegt. Im Herbst rösten ganze Nachbarschaften Paprika für den Ajvar des Winters.","The sofra is the low round table the whole family used to sit around on the floor. To this day nobody leaves hungry – and if you say “no thanks”, you get a second helping anyway. In autumn whole neighbourhoods roast peppers to make ajvar for the winter."],
    q:["Was ist eine Sofra?","What is a sofra?"], a:[["Ein niedriger runder Esstisch","A low round dining table"],["Ein Tanz","A dance"],["Ein Gewürz","A spice"]]}
},
/* ------------------------------ 8 ------------------------------ */
{ id:"c8", u:1, emo:"🕰️", scene:"🕌", c:"#6d4bc3", bg:"linear-gradient(160deg,#d9ccff,#f6f2ff 70%)", place:"Çarshia e Gjakovës",
  t:["Pläne in Gjakova","Plans in Gjakova"], s:["Zeit, Tage & Wetter","Time, days & weather"],
  intro:[
    ["narr",null,"Drita will Lea die Çarshia zeigen, den großen alten Basar von Gjakova. Aber wann? Und bei welchem Wetter?","Drita wants to show Lea the Çarshia, Gjakova's big old bazaar. But when? And in what weather?"],
    ["drita","Nesër shkojmë n'Gjakovë!","Morgen fahren wir nach Gjakova!","Tomorrow we're going to Gjakova!"],
    ["lea",null,"Morgen, heute, gestern … Zeit, dass ich die Zeit lerne! ⏰","Tomorrow, today, yesterday … time for me to learn the time! ⏰"]
  ],
  tip:["Im Kosovo sagt man „tash“ für „jetzt“ (Schulbuch: tani) und „mramje“ für „Abend“ (Schulbuch: mbrëmje).","In Kosovo people say “tash” for “now” (textbook: tani) and “mramje” for “evening” (textbook: mbrëmje)."],
  w:[
    ["sot","heute","today","📅"], ["nesër","morgen","tomorrow","⏭️"], ["dje","gestern","yesterday","⏮️"], ["tash","jetzt","now","⏰","tani"],
    ["Mirëmëngjes!","Guten Morgen!","Good morning!","🌅"], ["mëngjes","Morgen (früh)","morning","🐓"], ["mramje","Abend","evening","🌆","mbrëmje",1],
    ["natë","Nacht","night","🌙"], ["Natën e mirë!","Gute Nacht!","Good night!","😴"], ["Sa osht ora?","Wie spät ist es?","What time is it?","🕒","Sa është ora?",1],
    ["nxehtë","heiß","hot","🥵"], ["ftoftë","kalt","cold","🥶"], ["javë","Woche","week","🗓️"], ["vonë","spät","late","🌃"]
  ],
  sen:[
    ["Nesër shkojmë n'Gjakovë.","Morgen fahren wir nach Gjakova.","Tomorrow we're going to Gjakova.","",1],
    ["Sot osht shumë nxehtë.","Heute ist es sehr heiß.","It's very hot today.","",1],
    ["Sa osht ora tash?","Wie spät ist es jetzt?","What time is it now?","",1]
  ],
  dia:[
    ["drita","Kur shkojmë n'Gjakovë?","Wann fahren wir nach Gjakova?","When are we going to Gjakova?",
      [["Nesër n'mëngjes!","Morgen früh!","Tomorrow morning!"],["Shumë shtrejt!","Viel zu teuer!","Way too expensive!"],["Jom ngi.","Ich bin satt.","I'm full."]],1],
    ["arber","Sa osht ora?","Wie spät ist es?","What time is it?",
      [["Ora osht dy.","Es ist zwei Uhr.","It's two o'clock."],["Dje n'mramje.","Gestern Abend.","Yesterday evening."],["Natën e mirë!","Gute Nacht!","Good night!"]],1]
  ],
  card:{e:"🕌", t:["Gjakova – die Çarshia","Gjakova – the Çarshia"],
    x:["Die Çarshia e Madhe in Gjakova ist einer der ältesten und längsten Basare des Balkans: Hunderte kleine Läden von Holzschnitzern, Schmieden und Schneidern. 1999 brannte sie nieder – und wurde Stein für Stein wieder aufgebaut. Hier entsteht auch der Plis, die weiße Filzkappe der Männer.","The Çarshia e Madhe in Gjakova is one of the oldest and longest bazaars in the Balkans: hundreds of small shops run by woodcarvers, smiths and tailors. It burned down in 1999 – and was rebuilt stone by stone. It is also where the plis, the men's white felt cap, is made."],
    q:["Was ist ein Plis?","What is a plis?"], a:[["Eine weiße Filzkappe","A white felt cap"],["Ein Gebäck","A pastry"],["Ein Fluss","A river"]]}
},
/* ------------------------------ 9 ------------------------------ */
{ id:"c9", u:2, emo:"🚌", scene:"🚌", c:"#455a8a", bg:"linear-gradient(160deg,#c5d2ee,#f1f5fd 70%)", place:"Stacioni i autobusëve",
  t:["Unterwegs durchs Land","On the road"], s:["Bus, Auto & Reisen","Bus, car & travel"],
  intro:[
    ["narr",null,"Lea will allein mit dem Bus nach Peja. Am Busbahnhof rufen die Fahrer ihre Ziele: „Pejë! Pejë! Gjakovë!“","Lea wants to take the bus to Peja on her own. At the station the drivers shout their destinations: “Pejë! Pejë! Gjakovë!”"],
    ["shoferi","Ku po shkon, moj çikë?","Wohin fährst du, Mädchen?","Where are you going, girl?"],
    ["lea",null,"Ganz ruhig, Lea. Fahrkarte kaufen, einsteigen – das schaffe ich! 🎫","Stay calm, Lea. Buy a ticket, get on – I can do this! 🎫"]
  ],
  tip:["„po“ vor dem Verb heißt „gerade dabei“: Po shkoj = Ich gehe gerade. Po vij = Ich komme (gleich).","“po” before a verb means “right now”: Po shkoj = I'm going. Po vij = I'm coming."],
  w:[
    ["autobus","Bus","bus","🚌"], ["kerr","Auto","car","🚗","makinë"], ["biletë","Fahrkarte","ticket","🎫"], ["rruga","die Straße","the road","🛣️"],
    ["stacion","Haltestelle / Bahnhof","station / stop","🚏"], ["Kur niset?","Wann fährt er ab?","When does it leave?","🕐"],
    ["Ku po shkon?","Wohin gehst du?","Where are you going?","🧭"], ["Po shkoj n'Pejë.","Ich fahre nach Peja.","I'm going to Peja.","📍","Po shkoj në Pejë.",1],
    ["taksi","Taxi","taxi","🚕"], ["kufi","Grenze","border","🛂"], ["pasaportë","Reisepass","passport","📘"],
    ["Ndalu!","Halt an!","Stop!","🛑"], ["Rrugë të mbarë!","Gute Reise!","Have a good trip!","🍀"]
  ],
  sen:[
    ["Ni biletë për Pejë, ju lutem.","Eine Fahrkarte nach Peja, bitte.","One ticket to Peja, please.","",1],
    ["Kur niset autobusi?","Wann fährt der Bus ab?","When does the bus leave?"],
    ["Kerri osht afër stacionit.","Das Auto steht nahe der Haltestelle.","The car is near the station.","",1]
  ],
  dia:[
    ["shoferi","Ku po shkon, moj çikë?","Wohin fährst du, Mädchen?","Where are you going, girl?",
      [["Po shkoj n'Pejë. Sa kushton bileta?","Ich fahre nach Peja. Was kostet die Fahrkarte?","I'm going to Peja. How much is the ticket?"],["Jom ngi, falemnderit.","Ich bin satt, danke.","I'm full, thanks."],["Nusja osht e bukur.","Die Braut ist schön.","The bride is beautiful."]],1],
    ["daja","A e ke pasaportën?","Hast du den Pass?","Have you got your passport?",
      [["Po, qe ku osht!","Ja, hier ist er!","Yes, here it is!"],["Jo, du çaj.","Nein, ich will Tee.","No, I want tea."],["Nesër n'mramje.","Morgen Abend.","Tomorrow evening."]],1]
  ],
  card:{e:"🚗", t:["Der Sommer der Schatzis","The summer of the “Schatzis”"],
    x:["Jeden Sommer kommen Hunderttausende aus der Diaspora heim. Die Straßen sind voll mit Autos aus Deutschland, der Schweiz und Österreich. Die Einheimischen nennen die Besucher liebevoll „Schatzis“ – weil sie so oft „Schatzi“ sagen. Dann sind die Cafés voll und fast jeden Abend ist irgendwo Hochzeit.","Every summer hundreds of thousands of people from the diaspora come home. The roads fill with cars from Germany, Switzerland and Austria. Locals fondly call the visitors “Schatzis” – because they say the German word “Schatzi” (darling) so often. Cafés are packed and there's a wedding somewhere almost every night."],
    q:["Wie nennt man die Sommer-Besucher liebevoll?","What are the summer visitors fondly called?"], a:[["Schatzis","Schatzis"],["Kapitäne","Captains"],["Touristen-Könige","Tourist kings"]]}
},
/* ------------------------------ 10 ------------------------------ */
{ id:"c10", u:2, emo:"🩺", scene:"🤒", c:"#d1497a", bg:"linear-gradient(160deg,#ffc6da,#fff3f7 70%)", place:"Te doktori",
  t:["Beim Arzt","At the doctor's"], s:["Körper & Gesundheit","Body & health"],
  intro:[
    ["narr",null,"Zu viel Sonne in Peja, zu viel Pite bei Gjyshja: Lea hat Kopfweh und Bauchweh. Daja Avdi fährt sie zum Arzt.","Too much sun in Peja, too much pite at Grandma's: Lea has a headache and a stomach ache. Uncle Avdi drives her to the doctor."],
    ["doktori","Çka po t'dhemb?","Was tut dir weh?","What hurts?"],
    ["lea",null,"Aua. Wie sage ich das bloß? 🤕","Ouch. How on earth do I say this? 🤕"]
  ],
  tip:["Im Kosovo fällt beim Erzählen das Ende weg: Jom lodh = Ich bin müde (Schulbuch: Jam lodhur). Jom smu = Ich bin krank geworden.","In Kosovo the ending drops off: Jom lodh = I'm tired (textbook: Jam lodhur). Jom smu = I've fallen ill."],
  w:[
    ["kryt","der Kopf","the head","🧠","koka",1], ["barku","der Bauch","the belly","🫃"], ["dhëmbi","der Zahn","the tooth","🦷"],
    ["kama","das Bein / der Fuß","the leg / foot","🦵","këmba",1], ["dora","die Hand","the hand","✋"],
    ["Po m'dhemb …","Mir tut … weh","My … hurts","🤕","Më dhemb …"], ["i smutë","krank (er)","ill (he)","🤒","i sëmurë",1],
    ["doktori","der Arzt","the doctor","👨‍⚕️"], ["barna","Medikamente","medicine","💊","ilaçe"], ["Shnet!","Gesundheit!","Bless you!","🤧","Shëndet!"],
    ["T'kaloftë!","Gute Besserung!","Get well soon!","💐","Të kaloftë!",1], ["Jom lodh.","Ich bin müde.","I'm tired.","😮‍💨","Jam lodhur.",1], ["pushim","Pause / Ruhe","rest / break","🛌"]
  ],
  sen:[
    ["Po m'dhemb kryt.","Mir tut der Kopf weh.","My head hurts.","Më dhemb koka.",1],
    ["Daja osht i smutë sot.","Der Onkel ist heute krank.","Uncle is ill today.","",1],
    ["Pi çaj e bon pushim!","Trink Tee und ruh dich aus!","Drink tea and get some rest!","",1]
  ],
  dia:[
    ["doktori","Çka po t'dhemb?","Was tut dir weh?","What hurts?",
      [["Po m'dhemb barku.","Mir tut der Bauch weh.","My belly hurts."],["Po shkoj n'Pejë.","Ich fahre nach Peja.","I'm going to Peja."],["Dy makiato, ju lutem.","Zwei Macchiato, bitte.","Two macchiatos, please."]]],
    ["gjyshja","Je lodh, zemër?","Bist du müde, Schatz?","Are you tired, sweetheart?",
      [["Po, pak. Du me pushu.","Ja, ein bisschen. Ich will mich ausruhen.","Yes, a little. I want to rest."],["Sa kushton?","Wie viel kostet das?","How much is it?"],["Rrugë të mbarë!","Gute Reise!","Have a good trip!"]],1]
  ],
  card:{e:"🍵", t:["Çaj rusi & çaj mali","Çaj rusi & çaj mali"],
    x:["Tee trinkt man im Kosovo aus kleinen bauchigen Gläsern. In der Çajtore (Teestube) gibt es „çaj rusi“: starken, süßen Schwarztee. Und gegen fast jedes Wehwehchen hat Gjyshja ihr Hausmittel: „çaj mali“, Bergtee aus getrockneten Kräutern von den Bergen.","In Kosovo tea is served in small tulip-shaped glasses. In a çajtore (tea house) you get “çaj rusi”: strong, sweet black tea. And for almost every ache Grandma has her home remedy: “çaj mali”, mountain tea made from dried herbs picked in the mountains."],
    q:["Was hilft laut Gjyshja gegen fast alles?","What does Grandma say helps with almost everything?"], a:[["Çaj mali – Bergtee","Çaj mali – mountain tea"],["Eiswasser","Ice water"],["Ajvar","Ajvar"]]}
},
/* ------------------------------ 11 ------------------------------ */
{ id:"c11", u:2, emo:"💙", scene:"📱", c:"#b7791f", bg:"linear-gradient(160deg,#ffe2a6,#fffaf0 70%)", place:"N'telefon me nanën",
  t:["Heimweh & Herz","Homesick & heart"], s:["Gefühle sagen","Talking about feelings"],
  intro:[
    ["narr",null,"Abends auf dem Balkon. Die Grillen zirpen, das Handy klingelt: Nana ruft aus Deutschland an.","Evening on the balcony. Crickets are chirping, the phone rings: Mum is calling from Germany."],
    ["nana","Qysh je, zemër? M'ka marr malli!","Wie geht's dir, Schatz? Ich vermisse dich!","How are you, sweetheart? I miss you!"],
    ["lea",null,"Ich will ihr sagen, wie schön es hier ist … und dass ich sie auch vermisse. 🥹","I want to tell her how lovely it is here … and that I miss her too. 🥹"]
  ],
  tip:["„du“ heißt „ich will“ UND „ich liebe“: Du kafe = Ich will Kaffee. Të du = Ich hab dich lieb. (Schulbuch: dua)","“du” means both “I want” AND “I love”: Du kafe = I want coffee. Të du = I love you. (textbook: dua)"],
  w:[
    ["M'ka marr malli.","Ich habe Sehnsucht.","I miss you / it.","🥹","Më ka marrë malli."], ["Të du.","Ich hab dich lieb.","I love you.","❤️","Të dua."],
    ["e lumtur","glücklich (sie)","happy (she)","😄"], ["Jom mërzit.","Ich bin traurig.","I'm sad.","😔","Jam mërzitur.",1],
    ["Mos u mërzit!","Sei nicht traurig!","Don't be sad!","🤗"], ["zemra","das Herz","the heart","💙"], ["shoqe","Freundin","friend (female)","👭"],
    ["shok","Freund","friend (male)","👬"], ["dashni","Liebe","love","💞","dashuri"], ["Qysh e ki emrin?","Wie heißt du?","What's your name?","🏷️","Si e ke emrin?",1],
    ["A po t'pëlqen?","Gefällt es dir?","Do you like it?","👀","A të pëlqen?",1], ["Shumë po m'pëlqen!","Es gefällt mir sehr!","I like it a lot!","😍","Më pëlqen shumë!",1],
    ["gjithmonë","immer","always","♾️"]
  ],
  sen:[
    ["M'ka marr malli për ty.","Ich vermisse dich.","I miss you.","Më ka marrë malli për ty."],
    ["Kosova po m'pëlqen shumë.","Der Kosovo gefällt mir sehr.","I like Kosovo a lot.","",1],
    ["Të du shumë, nanë!","Ich hab dich sehr lieb, Mama!","I love you very much, mum!","",1]
  ],
  dia:[
    ["nana","A po t'pëlqen Kosova?","Gefällt dir der Kosovo?","Do you like Kosovo?",
      [["Shumë po m'pëlqen, nanë!","Er gefällt mir sehr, Mama!","I like it a lot, mum!"],["Ni biletë, ju lutem.","Eine Fahrkarte, bitte.","One ticket, please."],["Boll, jom ngi.","Genug, ich bin satt.","Enough, I'm full."]],1],
    ["nana","M'ka marr malli për ty!","Ich vermisse dich!","I miss you!",
      [["Edhe mu, nanë. Të du!","Ich dich auch, Mama. Hab dich lieb!","Me too, mum. I love you!"],["Kur niset autobusi?","Wann fährt der Bus ab?","When does the bus leave?"],["Po m'dhemb dhëmbi.","Mir tut der Zahn weh.","My tooth hurts."]],1]
  ],
  card:{e:"🤝", t:["Besa – das gegebene Wort","Besa – the given word"],
    x:["Besa heißt: Ein Versprechen wird gehalten, egal was passiert. „Me dhanë besën“ bedeutet, sein Wort zu geben. Die Besa ist einer der ältesten Werte der Albaner. Dank ihr haben im Zweiten Weltkrieg albanische Familien viele verfolgte Juden versteckt und gerettet.","Besa means: a promise is kept, no matter what. “Me dhanë besën” means to give your word. Besa is one of the oldest Albanian values. Thanks to it, Albanian families hid and saved many persecuted Jews during the Second World War."],
    q:["Was bedeutet Besa?","What does besa mean?"], a:[["Ein Ehrenwort, das man hält","A word of honour that is kept"],["Ein Musikinstrument","A musical instrument"],["Ein Berg","A mountain"]]}
},
/* ------------------------------ 12 ------------------------------ */
{ id:"c12", u:2, emo:"🧳", scene:"🛫", c:"#1a3a8f", bg:"linear-gradient(160deg,#a9bff5,#eef3ff 70%)", place:"Aeroporti – kthimi",
  t:["Abschied – bis nächsten Sommer","Goodbye – until next summer"], s:["Verabschieden & Zukunft","Farewells & the future"],
  intro:[
    ["narr",null,"Der letzte Tag. Der Koffer ist voller Geschenke, Ajvar und Flija. Die ganze Familie bringt Lea zum Flughafen.","The last day. The suitcase is full of gifts, ajvar and flija. The whole family takes Lea to the airport."],
    ["gjyshja","Kur po vjen prapë, zemër?","Wann kommst du wieder, Schatz?","When are you coming back, sweetheart?"],
    ["lea",null,"Nicht weinen, Lea. Diesmal kann ich alles sagen, was ich fühle – auf Kosovarisch. 💙","Don't cry, Lea. This time I can say everything I feel – in Kosovar. 💙"]
  ],
  tip:["Die Zukunft im Kosovo: „kom me“ + Verb. Kom me ardh = Ich werde kommen (Schulbuch: Do të vij).","The future in Kosovo: “kom me” + verb. Kom me ardh = I will come (textbook: Do të vij)."],
  w:[
    ["Shihemi!","Wir sehen uns!","See you!","👋"], ["Kalofsh mirë!","Mach's gut!","Take care!","🌟"], ["T'fala!","Liebe Grüße!","Regards!","💌","Të fala!"],
    ["Mos harro!","Vergiss nicht!","Don't forget!","☝️"], ["vera","der Sommer","the summer","🌞"], ["dimri","der Winter","the winter","❄️"],
    ["vitin tjetër","nächstes Jahr","next year","📆"], ["Kom me ardh.","Ich werde kommen.","I will come.","🛬","Do të vij.",1], ["prapë","wieder","again","🔁"],
    ["valixhe","Koffer","suitcase","🧳"], ["dhuratë","Geschenk","gift","🎁"], ["lot","Tränen","tears","😢"],
    ["Ju du krejtve!","Ich hab euch alle lieb!","I love you all!","🫶","Ju dua të gjithëve!",1]
  ],
  sen:[
    ["Vitin tjetër kom me ardh prapë.","Nächstes Jahr komme ich wieder.","Next year I'll come again.","",1],
    ["T'fala krejt familjes!","Grüße an die ganze Familie!","Regards to the whole family!","",1],
    ["Mos harro me m'thirr!","Vergiss nicht, mich anzurufen!","Don't forget to call me!","",1]
  ],
  dia:[
    ["gjyshja","Kur po vjen prapë, zemër?","Wann kommst du wieder, Schatz?","When are you coming back, sweetheart?",
      [["Vitin tjetër, n'verë!","Nächstes Jahr, im Sommer!","Next year, in summer!"],["Ora osht dy.","Es ist zwei Uhr.","It's two o'clock."],["Po m'dhemb kama.","Mir tut das Bein weh.","My leg hurts."]],1],
    ["daja","Rrugë të mbarë, Lea!","Gute Reise, Lea!","Have a good trip, Lea!",
      [["Falemnderit për krejt! Shihemi!","Danke für alles! Wir sehen uns!","Thanks for everything! See you!"],["Bujrum!","Greif zu!","Help yourself!"],["Ma jep ni bukë.","Gib mir ein Brot.","Give me a loaf of bread."]],1]
  ],
  card:{e:"🌍", t:["Mërgata – Kosovo überall","Mërgata – Kosovo everywhere"],
    x:["Sehr viele Kosovaren leben im Ausland, die meisten in Deutschland und der Schweiz. Man nennt sie „mërgata“ – die Diaspora. Das Geld, das sie nach Hause schicken, trägt viele Familien. Und jeden Sommer zeigt sich: Man kann weit weg wohnen und trotzdem dazugehören.","A great many Kosovars live abroad, most of them in Germany and Switzerland. They are called the “mërgata” – the diaspora. The money they send home supports many families. And every summer proves it: you can live far away and still belong."],
    q:["Wo leben die meisten Kosovaren im Ausland?","Where do most Kosovars abroad live?"], a:[["Deutschland und Schweiz","Germany and Switzerland"],["Japan und Korea","Japan and Korea"],["Brasilien","Brazil"]]}
}
],
/* ------------------------------------------------------------------
   A E DIN? – WUSSTEST DU?   [emoji, [Titel de,en], [Text de,en]]
   Nur Dinge, die stimmen. Bitte ebenfalls gegenlesen.
   ------------------------------------------------------------------ */
facts: [
  ["🎓",["Studieren & me studju","Study & me studju"],["„Studieren“ und das kosovarische „me studju“ sind Geschwister: Beide stammen vom lateinischen „studere“ (sich bemühen). Deutsch und Albanisch haben sich das Wort beide bei den Römern geborgt.","English “study” and Kosovar “me studju” are siblings: both come from Latin “studere” (to strive). English and Albanian each borrowed the word from the Romans."]],
  ["🌳",["Ein eigener Ast","A branch of its own"],["Albanisch ist ein ganz eigener Zweig der indogermanischen Sprachfamilie. Es hat keine enge Schwester-Sprache – so wie Griechisch und Armenisch.","Albanian is a branch of its own in the Indo-European language family. It has no close sister language – just like Greek and Armenian."]],
  ["👩‍👧",["Motër = Mutter?","Motër = mother?"],["„motër“ heißt Schwester – ist aber mit „Mutter“ verwandt! Forscher vermuten: Vor Jahrtausenden meinte das Wort die große Schwester, die sich wie eine Mutter kümmerte.","“motër” means sister – yet it is related to “mother”! Researchers think that thousands of years ago the word meant the older sister who cared for you like a mother."]],
  ["🌙",["Natë, Nacht, night","Natë, Nacht, night"],["Uralte gemeinsame Wurzeln: natë – Nacht, dy – zwei, tre – drei, derë – Tür, emër – Name. Albanisch und Deutsch sind entfernte Verwandte.","Ancient shared roots: natë – night, dy – two, tre – three, derë – door, emër – name. Albanian and English are distant relatives."]],
  ["👋",["Tung = langes Leben","Tung = long life"],["„Tung!“ ist die Kurzform von „Tungjatjeta“. Wörtlich heißt das: „Möge dein Leben lang sein.“ Ein ganzer Segenswunsch in vier Buchstaben.","“Tung!” is short for “Tungjatjeta”. Literally: “May your life be long.” A whole blessing in four letters."]],
  ["🙏",["Was Falemnderit bedeutet","What falemnderit means"],["„Faleminderit“ heißt wörtlich etwa: „Ich verneige mich vor deiner Ehre.“ Im Kosovo sagt man kürzer „falemnderit“.","“Faleminderit” literally means something like “I bow to your honour”. In Kosovo people say the shorter “falemnderit”."]],
  ["✍️",["Der älteste Satz","The oldest sentence"],["Der älteste bekannte albanische Satz ist eine Taufformel aus dem Jahr 1462, aufgeschrieben von Bischof Pal Engjëlli: „Un'të paghesont …“ – „Ich taufe dich …“","The oldest known Albanian sentence is a baptismal formula from 1462, written down by Bishop Pal Engjëlli: “Un'të paghesont …” – “I baptise you …”"]],
  ["📖",["Das erste Buch war gegisch","The first book was Gheg"],["Das älteste bekannte albanische Buch ist das „Meshari“ von Gjon Buzuku (1555). Es ist auf Gegisch geschrieben – dem Dialekt, zu dem auch Kosovarisch gehört.","The oldest known Albanian book is the “Meshari” by Gjon Buzuku (1555). It is written in Gheg – the dialect that Kosovar belongs to."]],
  ["🔤",["36 Buchstaben","36 letters"],["Das albanische Alphabet hat 36 Buchstaben, festgelegt 1908 auf dem Kongress von Manastir. Neun davon sind Doppelzeichen und zählen als ein Buchstabe: dh, gj, ll, nj, rr, sh, th, xh, zh.","The Albanian alphabet has 36 letters, agreed in 1908 at the Congress of Manastir. Nine of them are pairs that count as one letter: dh, gj, ll, nj, rr, sh, th, xh, zh."]],
  ["🦅",["Woher kommt „shqip“?","Where does “shqip” come from?"],["Albaner nennen ihre Sprache „shqip“. Viele sagen: „Sprache der Adler“ (shqiponjë = Adler). Sprachforscher vermuten eher „shqiptoj“ – deutlich aussprechen.","Albanians call their language “shqip”. Many say it means “language of the eagles” (shqiponjë = eagle). Linguists think it more likely comes from “shqiptoj” – to pronounce clearly."]],
  ["🗣️",["Zwei große Dialekte","Two big dialects"],["Gegisch spricht man im Norden (Kosovo, Nordalbanien), Toskisch im Süden. Die Grenze ist der Fluss Shkumbin. Das Schulbuch-Albanisch baut vor allem auf Toskisch auf – darum klingt Kosovarisch anders.","Gheg is spoken in the north (Kosovo, northern Albania), Tosk in the south. The border is the river Shkumbin. Textbook Albanian is based mainly on Tosk – that's why Kosovar sounds different."]],
  ["🎤",["Dua heißt Liebe","Dua means love"],["Der Vorname von Dua Lipa bedeutet „Liebe“. Ihre Eltern stammen aus Prishtina. Im Kosovo sagt man kurz „du“: „Të du“ – ich hab dich lieb.","Dua Lipa's first name means “love”. Her parents come from Prishtina. In Kosovo people say the short form “du”: “Të du” – I love you."]],
  ["🏛️",["Wörter von den Römern","Words from the Romans"],["Viele alte Wörter kamen aus dem Lateinischen: mik (Freund, von amicus), qytet (Stadt, von civitas), mbret (König, von imperator), peshk (Fisch, von piscis).","Many old words came from Latin: mik (friend, from amicus), qytet (city, from civitas), mbret (king, from imperator), peshk (fish, from piscis)."]],
  ["🫖",["Wörter von den Osmanen","Words from the Ottomans"],["Aus dem Türkischen kamen Wörter wie çaj (Tee), sheqer (Zucker), jastëk (Kissen), çorap (Socke), hajde und bre. Viele davon versteht man auf dem ganzen Balkan.","Turkish gave words such as çaj (tea), sheqer (sugar), jastëk (pillow), çorap (sock), hajde and bre. Many of them are understood all over the Balkans."]],
  ["✨",["Die Wunsch-Form","The wish form"],["Albanisch hat eine eigene Verbform nur für Wünsche: Rrofsh! (Mögest du leben), Qofsh! U trashëgofshin! In Europa haben das nur noch ganz wenige Sprachen.","Albanian has a verb form just for wishes: Rrofsh! (May you live), Qofsh! U trashëgofshin! Very few languages in Europe still have this."]],
  ["😲",["Die Staune-Form","The surprise form"],["Es gibt sogar eine Verbform für Überraschung: „Qenka e mirë!“ heißt „Oh, das IST ja gut!“ – statt dem normalen „osht e mirë“.","There is even a verb form for surprise: “Qenka e mirë!” means “Oh, it IS good!” – instead of the plain “osht e mirë”."]],
  ["🎶",["Hymne ohne Worte","Anthem without words"],["Die Hymne des Kosovo heißt „Europa“ und hat keinen Text. So können sich alle Volksgruppen des Landes darin wiederfinden.","Kosovo's anthem is called “Europe” and has no lyrics, so that all of the country's communities can feel included."]],
  ["💶",["Euro ohne EU","Euro without the EU"],["Im Kosovo bezahlt man seit 2002 mit dem Euro – obwohl das Land nicht in der EU ist.","Kosovo has used the euro since 2002 – even though the country is not in the EU."]],
  ["🕊️",["Mutter Teresa","Mother Teresa"],["Mutter Teresa war Albanerin: Anjezë Gonxhe Bojaxhiu, geboren 1910 in Skopje. „Gonxhe“ heißt „Knospe“. Der Boulevard in Prishtina trägt ihren Namen: Nëna Terezë.","Mother Teresa was Albanian: Anjezë Gonxhe Bojaxhiu, born in Skopje in 1910. “Gonxhe” means “bud”. The boulevard in Prishtina bears her name: Nëna Terezë."]],
  ["🧩",["Der Artikel hängt hinten","The article goes at the end"],["Im Albanischen hängt „der/die/das“ hinten am Wort: mal = Berg, mali = der Berg. shpi = Haus, shpia = das Haus.","In Albanian “the” is attached to the end of the word: mal = mountain, mali = the mountain. shpi = house, shpia = the house."]],
  ["🤝",["Was Mirupafshim bedeutet","What mirupafshim means"],["„Mirupafshim“ heißt wörtlich: „Mögen wir uns gut wiedersehen.“ Im Kosovo sagt man oft einfach: „Shihemi!“","“Mirupafshim” literally means “May we meet again in good health.” In Kosovo people often just say “Shihemi!”"]],
  ["⚽",["Kosovo in der Welt","Kosovo around the world"],["Die Schweizer Fußballer Xherdan Shaqiri und Granit Xhaka haben kosovarische Wurzeln. Die Sängerin Rita Ora wurde in Prishtina geboren.","Swiss footballers Xherdan Shaqiri and Granit Xhaka have Kosovar roots. Singer Rita Ora was born in Prishtina."]],
  ["🤫",["Das verschluckte ë","The swallowed ë"],["„ë“ ist der häufigste Buchstabe im Albanischen. Im Kosovo wird er oft verschluckt: shtëpi → shpi, vëlla → vlla, të lumtë → t'lumtë.","“ë” is the most common letter in Albanian. In Kosovo it is often swallowed: shtëpi → shpi, vëlla → vlla, të lumtë → t'lumtë."]],
  ["🏝️",["Albanisch in Italien","Albanian in Italy"],["In Süditalien leben seit über 500 Jahren die Arbëreshë. Sie sprechen bis heute ein altes Albanisch aus der Zeit von Skanderbeg.","The Arbëreshë have lived in southern Italy for more than 500 years. To this day they speak an old form of Albanian from the time of Skanderbeg."]],
  ["👶",["Ein junges Land","A young country"],["Der Kosovo hat eine der jüngsten Bevölkerungen Europas. Darum sind die Cafés voll, die Straßen laut und die Ideen frisch.","Kosovo has one of the youngest populations in Europe. That's why the cafés are full, the streets are lively and the ideas are fresh."]]
]
};
