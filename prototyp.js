/* Klikací prototyp Pojďme ven
   ------------------------------------------------------------
   Obrazovky jsou export z pen.dev (index.html). Skript je hledá
   podle id obrazovky a názvu vrstvy (data-pencil-name), proto
   vrstvy na plátně nepřejmenovávejte.

   1. W, L – údaje o vycházkách a vedoucích (jediné místo, kde se mění)
   2. M    – kam vede ťuknutí na vrstvu na dané obrazovce
   3. vyplnění obrazovek podle vybrané vycházky
   Klávesy: R = začít znovu, Z = ukázat změnu času (nebo index.html#zmena)
*/

/* ---------- 1. Údaje ---------- */
const L = {
  vera:  {name:'Věra Malá',      short:'Věra',  dat:'Věře',  gen:'Věry Malé',      meta:'★ 4,9 · 38 vycházek', tel:'777 000 000', verb:'dostala',
          photo:'img/photo-1771442843497-e69149f26fb2.jpg', profile:true},
  laura: {name:'Laura Nováková', short:'Laura', dat:'Lauře', gen:'Laury Novákové', meta:'★ 4,7 · 21 vycházek', tel:'777 000 001', verb:'dostala',
          photo:'img/photo-1718965018802-897e94ce7f15.jpg', profile:false},
  jiri:  {name:'Jiří Dvořák',    short:'Jiří',  dat:'Jiřímu',gen:'Jiřího Dvořáka', meta:'★ 4,8 · 15 vycházek', tel:'777 000 002', verb:'dostal',
          photo:'img/photo-1775757231072-30700ffb7e7b.jpg', profile:false},
};

// Dnes je čtvrtek 3. 12. (proto je Stromovka „zítra“).
const W = {
  pankrac: {name:'Central Park Pankrác', day:'Čtvrtek', d:'3. 12.', time:'15:30', rel:'Dnes',
    dist:'2 km', dur:'45 minut', durL:'asi 45 minut', tempo:'střední tempo', lead:'laura', n:6, cap:10,
    sraz:'Pankrác, u metra C', start:'Metro Pankrác (C), výstup k Arkádám', cil:'Zpět u metra Pankrác',
    route:'Okruh přes Centrální park', accS:'Zpevněné cesty · střední tempo',
    acc:['Zpevněné cesty, jedno mírné stoupání','Lavičky v parku','Střední tempo, kratší pauzy','WC v Arkádách u startu'],
    regular:'Zdarma', remT:'Připomenout 2 hodiny předem', remS:'Dnes ve 13:30',
    remNote:'Dvě hodiny předem vám pošleme připomínku', rem06:'Dvě hodiny předem vám to připomeneme.',
    inv:'Pojď se mnou na vycházku! Čtvrtek 3. 12. v 15:30, sraz u metra Pankrác. 2 km středním tempem po zpevněných cestách.'},
  stromovka: {name:'Stromovka po rovině', day:'Pátek', d:'4. 12.', time:'9:30', rel:'Zítra',
    dist:'3 km', dur:'1 hodina', durL:'asi 1 hodina', tempo:'pomalé tempo', lead:'vera', n:6, cap:10,
    sraz:'Stromovka, hlavní vchod', start:'Stromovka, hlavní vchod – u lavičky vedle stánku', cil:'Výstaviště, u Křižíkovy fontány',
    route:'Stromovka → Výstaviště', accS:'Bez schodů · pomalé tempo',
    acc:['Bez schodů, po rovině','Lavičky po cestě, časté pauzy','Pomalé tempo, vhodné pro 65+','WC u cíle'],
    regular:'Každý pátek · zdarma', remT:'Připomenout den předem', remS:'Dnes v 18:00',
    remNote:'Den předem vám pošleme připomínku', rem06:'Den předem vám to připomeneme.',
    inv:'Pojď se mnou na vycházku! Pátek 4. 12. v {time}, sraz u hlavního vchodu do Stromovky. 3 km pomalým tempem, bez schodů.'},
  riegrovy: {name:'Riegrovy sady', day:'Pondělí', d:'7. 12.', time:'9:30',
    dist:'1,5 km', dur:'1 hodina', durL:'asi 1 hodina', tempo:'velmi pomalé tempo', lead:'jiri', n:5, cap:10,
    sraz:'Riegrovy sady, vchod z Chopinovy', start:'Riegrovy sady, vchod z ulice Chopinova', cil:'Zpět u vchodu z Chopinovy',
    route:'Okruh parkem', accS:'Po rovině · velmi pomalé tempo',
    acc:['Rovná cesta horní částí parku','Hodně laviček po cestě','Velmi pomalé tempo, vhodné pro 70+','WC v restauraci u cíle'],
    regular:'Zdarma', remT:'Připomenout den předem', remS:'V neděli v 18:00',
    remNote:'Den předem vám pošleme připomínku', rem06:'Den předem vám to připomeneme.',
    inv:'Pojď se mnou na vycházku! Pondělí 7. 12. v 9:30, sraz v Riegrových sadech u vchodu z Chopinovy. 1,5 km velmi pomalým tempem.'},
  letna: {name:'Letná – vyhlídka', day:'Úterý', d:'8. 12.', time:'10:00',
    dist:'2 km', dur:'1 hodina', durL:'asi 1 hodina', tempo:'pomalé tempo', lead:'vera', n:8, cap:10,
    sraz:'Letná, u Metronomu', start:'Letenské sady, u Metronomu', cil:'Hanavský pavilon, vyhlídka na Prahu',
    route:'Metronom → Hanavský pavilon', accS:'Jedno mírné stoupání · pomalé tempo',
    acc:['Jedno mírné stoupání, jinak rovina','Lavičky u vyhlídky','Pomalé tempo, vhodné pro 65+','WC v restauraci u cíle'],
    regular:'Zdarma', remT:'Připomenout den předem', remS:'V pondělí v 18:00',
    remNote:'Den předem vám pošleme připomínku', rem06:'Den předem vám to připomeneme.',
    inv:'Pojď se mnou na vycházku! Úterý 8. 12. v 10:00, sraz na Letné u Metronomu. 2 km pomalým tempem s vyhlídkou na Prahu.'},
  vystaviste: {name:'Výstaviště – lapidárium', day:'Pátek', d:'11. 12.', time:'9:30',
    dist:'1,5 km', dur:'1,5 hodiny', durL:'asi 1,5 hodiny', tempo:'pomalé tempo', lead:'vera', n:3, cap:10,
    sraz:'Výstaviště, hlavní brána', start:'Výstaviště, hlavní brána u Průmyslového paláce', cil:'Lapidárium Národního muzea',
    route:'Výstaviště → lapidárium', accS:'Bez schodů · pomalé tempo',
    acc:['Bez schodů, bezbariérový vstup','Lavičky v areálu','Pomalé tempo, vhodné pro 65+','WC v lapidáriu'],
    regular:'Zdarma', remT:'Připomenout den předem', remS:'Ve čtvrtek 10. 12. v 18:00',
    remNote:'Den předem vám pošleme připomínku', rem06:'Den předem vám to připomeneme.',
    inv:'Pojď se mnou na vycházku! Pátek 11. 12. v 9:30, sraz u hlavní brány Výstaviště. 1,5 km pomalým tempem a prohlídka lapidária.'},
};
const ORDER = ['pankrac','stromovka','riegrovy','letna','vystaviste']; // podle data
// Pro filtry a mapu: číslo dne v prosinci, délka v km, čtvrť, vzdálenost od uživatele (km)
const F = {
  pankrac:    {den:3,  km:2,   misto:'Praha 4', od:'5'},
  stromovka:  {den:4,  km:3,   misto:'Praha 7', od:'1,5'},
  riegrovy:   {den:7,  km:1.5, misto:'Praha 2', od:'1,8'},
  letna:      {den:8,  km:2,   misto:'Praha 7', od:'2,2'},
  vystaviste: {den:11, km:1.5, misto:'Praha 7', od:'1,6'},
};
const NABIDKA = ['pankrac','stromovka','riegrovy','letna']; // Nové vycházky a mapa: tytéž čtyři podle data

/* ---------- stav ---------- */
let sel = 'stromovka';            // vycházka, na kterou člověk ťukl
const joined = new Set();         // vycházky, na které je přihlášen
const cal = new Set();            // přidané do kalendáře
let pending = false;              // změna času: oznámení ještě nepotvrzené
let cur = 'e8lnb', hist = [];
// filtry: použité (FD) a rozpracované v okně (draft)
let FD = {misto:null, den:null, delka:null}, draft = {...FD}, filtFrom = 'mOSOh';
let li = 0, mapSel = 'stromovka';  // pořadí karty v Seznamu, vybraný špendlík na mapě
// proběhlá vycházka
let stars = 0, ratedStars = 0, rated = false, tags = new Set();
let photos = 6, picked = new Set(), shareTo = null, channel = null;
const remindOff = new Set();      // vycházky, u kterých člověk vypnul připomínku (06)

/* ---------- pomocné ---------- */
const N = n => `[data-pencil-name="${n}"]`;
const P = path => path.split('>').map(n => N(n.trim())).join('>');
const scr = id => document.querySelector(`[data-pencil-id="${id}"]`);
const all = (root, path) => root ? [...root.querySelectorAll(P(path))] : [];
const one = (root, path) => all(root, path)[0];
const txt = (root, path, t) => all(root, path).forEach(e => e.textContent = t);
const html = (root, path, h) => all(root, path).forEach(e => e.innerHTML = h);
const cap1 = s => s[0].toUpperCase() + s.slice(1);
const css = (e, prop, v) => e && e.style.setProperty(prop, v, 'important');
const G = '#1f6b4f', INK = '#1f2a2e', GREY = '#46565a', OFF = '#d6dfd9';
const paint = (e, bg, fg, outline) => { if (!e) return; css(e, 'background-color', bg);
  if (outline) css(e, 'outline', outline);
  all(e, 'Label').concat(all(e, 'I')).forEach(l => css(l, 'color', fg));
  e.querySelectorAll('svg path').forEach(p => p.setAttribute('fill', fg)); };

const btnState = (b, ok) => { if (!b) return; b.classList.toggle('neaktivni', !ok); b.setAttribute('aria-disabled', !ok);
  paint(b, ok ? G : OFF, ok ? '#ffffff' : GREY, `2px solid ${ok ? G : OFF}`); };
const signed = k => W[k].n + (joined.has(k) ? 1 : 0);
const free = k => W[k].cap - signed(k);
const volna = n => n === 1 ? 'Volné 1 místo' : n < 5 ? `Volná ${n} místa` : `Volných ${n} míst`;
const zbyva = n => n === 1 ? 'Zbývá 1 volné místo' : n < 5 ? `Zbývají ${n} volná místa` : `Zbývá ${n} volných míst`;
const vychazek = n => n === 1 ? '1 vycházku' : n > 1 && n < 5 ? `${n} vycházky` : `${n} vycházek`;
const fotek = n => n === 1 ? '1 fotku' : n > 1 && n < 5 ? `${n} fotky` : `${n} fotek`;
const dt = w => `${w.day} ${w.d} · ${w.time}`;
const dtV = w => `${w.day.toLowerCase()} ${w.d} v ${w.time}`; // uprostřed věty malým
const dtMine = w => w.rel ? `${w.rel}, ${w.day.toLowerCase()} ${w.d} · ${w.time}` : dt(w);
const infoLines = k => `Přihlášeno ${signed(k)} z ${W[k].cap} míst<br>Vedoucí: ${L[W[k].lead].short}<br>Sraz: ${W[k].sraz}`;
const mapa = (k, druh) => `url('img/mapy/${k}-${druh}.png')`;

/* ---------- hlášení jen pro ukázku ---------- */
let noteEl;
function note(t) { noteEl.querySelector('p').innerHTML = '<b>Ukázka:</b> ' + t; noteEl.classList.add('ukaz'); return null; }
const hideNote = () => noteEl && noteEl.classList.remove('ukaz');

/* ---------- filtry ---------- */
const SEKCE = {"Sekce Místo":"misto", "Sekce Den":"den", "Sekce Délka vycházky":"delka"};
const CHIP = {misto:["Filtr Místo","Místo"], den:["Filtr Den","Den"], delka:["Filtr Délka","Délka"]};
const KRATCE = {"V mém okolí":"V okolí"};
function matches(k, f) {
  const x = F[k];
  const m = !f.misto || (f.misto === 'V mém okolí' ? parseFloat(x.od.replace(',', '.')) <= 2 : x.misto === f.misto);
  const d = !f.den || f.den === 'Kdykoli' || ({Dnes:x.den === 3, Zítra:x.den === 4, Víkend:x.den === 5 || x.den === 6, 'Tento týden':x.den <= 6})[f.den];
  const l = !f.delka || ({'Do 2 km':x.km <= 2, '2–4 km':x.km > 2 && x.km <= 4, 'Nad 4 km':x.km > 4})[f.delka];
  return m && d && l;
}
const vysledky = (f = FD) => NABIDKA.filter(k => matches(k, f));
const aktivni = f => Object.values(f).some(v => v && v !== 'Kdykoli');

function fillChips(s) {
  Object.entries(CHIP).forEach(([key, [layer, label]]) => all(s, layer).forEach(ch => {
    const v = FD[key] && FD[key] !== 'Kdykoli' ? FD[key] : null;
    ch.classList.toggle('aktivni', !!v);
    css(ch, 'background-color', v ? G : '#ffffff');
    css(ch, 'outline', v ? `2px solid ${G}` : '2px solid #768880');
    all(ch, 'Label').forEach(l => css(l, 'color', v ? '#ffffff' : INK));
    txt(ch, 'Label', v ? (KRATCE[v] || v) : label);
  }));
}
// 02e: proč nic není a co zkusit místo toho
function fillEmpty(s) {
  const vals = Object.values(FD).filter(v => v && v !== 'Kdykoli');
  const jenVikend = vals.length === 1 && FD.den === 'Víkend';
  txt(s, 'Nic jsme nenašli>Text', jenVikend ? 'O víkendu 5. a 6. 12. žádná vycházka není. Zkuste jiný den.'
    : `Pro výběr „${vals.join(' · ')}“ teď žádná vycházka není. Zkuste jeden filtr zrušit.`);
  const volnejsi = NABIDKA.filter(k => matches(k, {...FD, den:null}) && (FD.den !== 'Víkend' || F[k].den > 6));
  const k = volnejsi[0] || NABIDKA.find(k => F[k].den > 6) || NABIDKA[0];
  all(s, 'Nejbližší vycházka').forEach(e => e.dataset.walk = k);
  html(s, 'Nejbližší vycházka>Název', `${W[k].name}<br>${dt(W[k])}`);
}
function fillSheet(s) {
  all(s, 'Volba').forEach(v => {
    const key = SEKCE[v.closest('[data-pencil-name^="Sekce "]').dataset.pencilName];
    const lab = one(v, 'Label').textContent.trim();
    v.classList.toggle('vyb', draft[key] === lab);
    v.setAttribute('aria-pressed', draft[key] === lab);
  });
  const n = vysledky(draft).length;
  txt(s, 'Zobrazit vycházky>Label', n ? `Zobrazit ${vychazek(n)}` : 'Nic jsme nenašli');
}
const openFilters = () => { filtFrom = cur === 'T9Bq56' ? 'T9Bq56' : 'mOSOh'; draft = {...FD}; return 'ah2ec'; };
const applyFilters = () => { FD = {...draft}; li = 0; hist = hist.filter(h => h[0] !== 'ah2ec');
  if (!vysledky().length) return 's0FgO';
  if (filtFrom === 'T9Bq56' && !vysledky().includes(mapSel)) mapSel = vysledky()[0];
  return filtFrom; };
const clearFilters = () => { FD = {misto:null, den:null, delka:null}; draft = {...FD}; li = 0; return 'mOSOh'; };

/* ---------- 2. Navigace ---------- */
const tabs = {"Tab Nabídka":() => { li = 0; return "mOSOh"; }, "Tab Proběhlé":"IDgPL", "Tab Jdu":"ukScY"};
const GL = {
  "Domů": "ukScY",
  "Nástroj Nápověda": "U0SKm",
  "Nástroj Nastavení": () => note('Nastavení v ukázce není.'),
};
const filtry = {"Filtr Místo":openFilters, "Filtr Den":openFilters, "Filtr Délka":openFilters};

const join = () => { if (joined.has(sel)) return null; joined.add(sel); return 'X8NKU'; };
const unjoin = () => {
  const w = W[sel], l = L[w.lead];
  joined.delete(sel); hist = [];
  return {to: joined.size ? 'ukScY' : 'e8lnb', banner: `Odhlásili jste se z vycházky ${w.name}. ${l.short} ${l.verb} zprávu.`};
};
const profile = k => L[k].profile ? 'h5mek' : note(`Profil ${L[k].gen} v ukázce není.`);
const leaderOfSel = () => profile(W[sel].lead);
const noSend = () => note('Zpráva se v ukázce neodesílá.');
const step = d => () => { li += d; return li === 0 ? 'mOSOh' : 'lIm2V'; };
const pin = k => () => { mapSel = k; fillMap(scr('T9Bq56')); return null; };

const upload = () => {
  if (!picked.size) return null;
  const n = picked.size; photos += n; picked.clear();
  ['JDKzX','hxvVB','NmjE7','XxEbF'].forEach(id => {
    txt(scr(id), 'Fotky hlavička>L', `Fotky z vycházky (${photos})`);
    txt(scr(id), 'Fotka +3>Překryv>T', `+${photos - 3}`);
  });
  txt(scr('IDgPL'), 'Štítek 6 fotek>Label', `${photos} fotek`);
  return {to:'JDKzX', banner:`Nahráli jste ${fotek(n)}. Uvidí je ostatní účastníci vycházky.`};
};
const KOMU = {"Petra":["Petře","dostane"], "Tomáš":["Tomášovi","dostane"], "Eva":["Evě","dostane"]};
const JAK = {"SMS":"přes SMS", "WhatsApp":"přes WhatsApp", "E-mail":"e-mailem", "Odkaz":"odkazem"};
const send = () => {
  if (!shareTo || !channel) return null;
  const msg = `Odesláno. ${shareTo} dostane ${channel === 'E-mail' ? 'e-mail' : channel === 'Odkaz' ? 'odkaz' : 'zprávu ' + JAK[channel]} s fotkami z vycházky.`;
  shareTo = channel = null;
  return {to:'JDKzX', banner: msg};
};
const rate = () => { if (!stars) return null; rated = true; ratedStars = stars; return 'XxEbF'; };
const ack = () => { pending = false; hist = []; return 'ukScY'; };
const toRoute = () => 'MZwhE';

const seznam = {"Seg Mapa":"T9Bq56", ...filtry, "Seg Vedoucí":"aBRwb", "Info":"yczjP", "Přidat se":join, "Mapa":toRoute,
                "Další":step(1), "Předchozí":step(-1), ...tabs};
const M = {
  e8lnb: {"Najít vycházku":"mOSOh", ...tabs},
  mOSOh: seznam, lIm2V: seznam, lse6y: seznam,
  s0FgO: {"Seg Mapa":"T9Bq56", ...filtry, "Seg Vedoucí":"aBRwb", "Zrušit filtry":clearFilters, "Změnit filtry":openFilters,
          "Nejbližší vycházka":"yczjP", ...tabs},
  T9Bq56: {"Seg Vycházky":"mOSOh", "Seg Vedoucí":"aBRwb", "Podrobnosti":"yczjP", ...filtry,
           "Špendlík Stromovka":pin('stromovka'), "Špendlík Letná":pin('letna'), "Špendlík Pankrác":pin('pankrac'),
           "Špendlík Riegrovy sady":pin('riegrovy'), ...tabs},
  ah2ec: {"Zavřít":"back", "Ztmavení":"back", "Zrušit filtry":() => { draft = {misto:null, den:null, delka:null}; fillSheet(scr('ah2ec')); return null; },
          "Zobrazit vycházky":applyFilters},
  aBRwb: {"Seg Mapa":"T9Bq56", "Seg Vycházky":"mOSOh", "Vedoucí řádek":e => profile(e.dataset.lead), ...tabs},
  yczjP: {"Top":"back", "Vedoucí karta":leaderOfSel, "Přidat se":join, "Map image":toRoute},
  C2fPiw: {"Top":"back", "Vedoucí karta":leaderOfSel, "Pozvat kamaráda":"wvNbz", "Odhlásit se":"Qp2YS", "Map image":toRoute},
  MZwhE: {"Top":"back"},
  wvNbz: {"Zavřít":"back", "Ztmavení":"back", "SMS":noSend, "WhatsApp":noSend, "E-mail":noSend, "Odkaz":noSend,
          "Přihlásit za něj":()=>note('Přihlášení za někoho jiného v ukázce není.')},
  Qp2YS: {"Ano, odhlásit":unjoin, "Zůstat přihlášen":"back", "Ztmavení":"back"},
  h5mek: {"Top":"back", "Seg Vedoucí":"o1NHxC", "Podrobnosti":"yczjP", "Procházka":"yczjP",
          "Hodnocení link":()=>note('Hodnocení účastníků v ukázce není.')},
  SwZUC: {"Top":"back", "Seg Vedoucí":"o1NHxC", "Podrobnosti":"yczjP", "Procházka":"yczjP",
          "Hodnocení link":()=>note('Hodnocení účastníků v ukázce není.')},
  o1NHxC: {"Top":"back", "Seg Vycházky":"h5mek", "Hodnocení link":()=>note('Hodnocení účastníků v ukázce není.')},
  X8NKU: {"Hotovo":"ukScY"},
  ukScY: {"Info":"yczjP", "Mapa":toRoute, "Doporučení Věra":"yczjP", "Doporučení podobné":"yczjP", ...tabs},
  vqOAm: {"Info":"yczjP", "Mapa":toRoute, "Beru na vědomí":ack, ...tabs},
  IDgPL: {"Zobrazit vycházku":"JDKzX", "Proběhlá karta":"JDKzX", ...tabs},
  JDKzX: {"Top":"IDgPL", "Přidat fotky":"hxvVB", "Hvězda":e => { stars = e.dataset.i * 1 + 1; return 'Oh5Yr'; },
          "Hodnocení":() => { stars = 0; return 'Oh5Yr'; }, "Sdílet":"NmjE7", ...tabs},
  XxEbF: {"Top":"IDgPL", "Přidat fotky":"hxvVB", "Změnit hodnocení":() => { stars = ratedStars; return 'Oh5Yr'; }, "Sdílet":"NmjE7"},
  hxvVB: {"Zavřít":"back", "Ztmavení":"back", "Nahrát":upload,
          "Vyfotit":()=>note('Fotoaparát v ukázce není. Vyberte fotky níže.'),
          "Z galerie":()=>note('Galerie v ukázce není. Vyberte fotky níže.')},
  NmjE7: {"Zavřít":"back", "Ztmavení":"back", "Odeslat":send},
  Oh5Yr: {"Top":"back", "Odeslat hodnocení":rate},
  U0SKm: {"Top":"back"},
};

// Ťuknutí, které nikam nevede, ale něco změní na místě.
const SPECIAL = {
  "Sekce hlavička": e => e.parentElement.classList.toggle('open'),
  "Do kalendáře": e => { cal.add(sel); txt(e, 'Label', '✓ Přidáno do kalendáře'); },
  "Přepínač zapnuto": () => toggleRemind(),
  "Připomínka": e => remindRow(e, cur) ? toggleRemind() : false,   // 04b: reaguje celý řádek, ne jen přepínač
  "Volba": e => {   // okno filtrů: v každé skupině jedna volba, druhým ťuknutím se zruší
    const key = SEKCE[e.closest('[data-pencil-name^="Sekce "]').dataset.pencilName];
    const lab = one(e, 'Label').textContent.trim();
    draft[key] = draft[key] === lab ? null : lab;
    fillSheet(scr('ah2ec'));
  },
  "Rozumím": e => { const b = e.closest(N('Potvrzení')); if (!b) return false; b.classList.remove('ukaz'); },
  "Zavolat": () => {
    const k = ['h5mek','SwZUC','o1NHxC'].includes(cur) ? 'vera' : W[sel].lead;
    note(`Tady by se vytáčelo číslo ${L[k].tel} (${L[k].name}). V ukázce se nevolá.`);
  },
  "Zavolat do klubu": () => note('Tady by se vytáčelo číslo klubu 777 123 456. V ukázce se nevolá.'),
  // 09b
  "Hvězda": e => { if (cur !== 'Oh5Yr') return false; stars = e.dataset.i * 1 + 1; tags.clear(); fillRating(scr('Oh5Yr')); },
  "Štítek": e => { const t = one(e, 'Label').textContent.trim(); tags.has(t) ? tags.delete(t) : tags.add(t); fillRating(scr('Oh5Yr')); },
  "Nadiktovat": () => note('Diktování v ukázce není.'),
  "Pole vzkaz": () => note('Psaní vzkazu v ukázce není.'),
  // 09a
  "Vybraná fotka": e => { const i = e.dataset.i; picked.has(i) ? picked.delete(i) : picked.add(i); fillPhotos(scr('hxvVB')); },
  // 09c
  "Kontakt": e => { const j = one(e, 'Jméno').textContent.trim().split(/\s/)[0];
    if (!KOMU[j]) return note('Další kontakty v ukázce nejsou.'); shareTo = shareTo === j ? null : j; fillShare(scr('NmjE7')); },
};
['SMS','WhatsApp','E-mail','Odkaz'].forEach(c => {
  SPECIAL[c] = e => { if (cur !== 'NmjE7') return false; channel = channel === c ? null : c; fillShare(scr('NmjE7')); };
});

function toggleRemind() { remindOff.has(sel) ? remindOff.delete(sel) : remindOff.add(sel); fill04(scr('C2fPiw'), sel); }
// řádek připomínky v akcích na 04b (ne stejnojmenný text v „Stav přihlášení“)
const remindRow = (e, id) => id === 'C2fPiw' && e.parentElement && e.parentElement.dataset.pencilName === 'Akce';

/* ---------- 3. Vyplnění obrazovek ---------- */
let ST = {}; // styly tlačítka a stavu „přihlášeni“, převzaté z exportu

function setStatus(btn, isJoined, s, labelText) {
  if (!btn) return;
  btn.setAttribute('style', isJoined ? s.on : s.off);
  const lab = one(btn, 'Label');
  if (lab) { lab.setAttribute('style', isJoined ? s.onL : s.offL); lab.textContent = isJoined ? s.onT : labelText; }
}

function fillCard(card, k, mine) {
  const w = W[k];
  card.dataset.walk = k;
  txt(card, 'Datum>Text', mine ? dtMine(w) : dt(w));
  txt(card, 'Název', w.name);
  html(card, 'Parametry', mine ? `${w.dist} · ${w.durL} · ${w.tempo}` : `${w.dist} · ${w.durL}<br>${cap1(w.tempo)}`);
  html(card, 'Info řádky', infoLines(k));
  all(card, 'Mapa').forEach(m => css(m, 'background-image', mapa(k, 'karta')));
  setStatus(one(card, 'Akce>Přidat se'), joined.has(k), ST.card, 'Přidat se');
}

function fillList(s) {
  const r = vysledky();
  if (!r.length) return;
  li = Math.max(0, Math.min(li, r.length - 1));
  fillCard(one(s, 'Obsah>Karta vycházky'), r[li]);
  txt(s, 'Počet', `Vycházka ${li + 1} ${r.length === 1 ? 'z' : 'ze'} ${r.length}`);
  all(s, 'Předchozí').forEach(e => css(e, 'visibility', li === 0 ? 'hidden' : 'visible'));
  all(s, 'Další').forEach(e => css(e, 'visibility', li === r.length - 1 ? 'hidden' : 'visible'));
  all(s, 'Předchozí').concat(all(s, 'Další')).forEach(e => css(e, 'opacity', '1'));
}

function fillMap(s) {
  const r = vysledky();
  const PIN = {stromovka:'Špendlík Stromovka', letna:'Špendlík Letná', pankrac:'Špendlík Pankrác', riegrovy:'Špendlík Riegrovy sady'};
  Object.entries(PIN).forEach(([k, n]) => all(s, n).forEach(p => {
    css(p, 'display', r.includes(k) ? 'flex' : 'none');
    paint(p, k === mapSel ? G : '#ffffff', k === mapSel ? '#ffffff' : G);
    p.setAttribute('aria-pressed', k === mapSel);
  }));
  const nh = one(s, 'Náhled vycházky'), w = W[mapSel];
  if (nh) { nh.dataset.walk = mapSel; txt(nh, 'Datum', dt(w)); txt(nh, 'Název', w.name);
    txt(nh, 'Meta', `${w.dist} · ${w.tempo} · ${F[mapSel].od} km od vás`); }
}

function fill04(s, k) {
  const w = W[k], l = L[w.lead];
  txt(s, 'Title', w.name);
  const f = all(s, 'Facts>Fact>Text');
  [dt(w), `${w.dist} · ${w.durL} · ${w.tempo}`, `Sraz: ${w.sraz}`, w.regular].forEach((t, i) => f[i] && (f[i].textContent = t));
  all(s, 'Fact změna').forEach(e => e.classList.toggle('ukaz', pending && k === 'stromovka'));
  txt(s, 'Řádek vedoucí>Col>Name', l.name);
  all(s, 'Fotka vedoucí').forEach(e => e.style.backgroundImage = `url('${l.photo}')`);
  txt(s, 'Sekce Mapa>Sekce hlavička>Col>S', `${w.accS.split(' · ')[0]} · ${w.route}`);
  all(s, 'Map image').forEach(m => css(m, 'background-image', mapa(k, 'detail')));
  txt(s, 'Start (sraz)>Col>Value', w.start);
  txt(s, 'Cíl>Col>Value', w.cil);
  all(s, 'Sekce Mapa>Sekce obsah>Bod>T').forEach((e, i) => e.textContent = w.acc[i] || '');
  txt(s, 'Kapacita>Row>L', `Přihlášeno ${signed(k)} z ${w.cap} míst`);
  // dílky: obsazené zelené, volné bílé s obrysem (kontrast 3 : 1)
  all(s, 'Kapacita>Bar>Seg').forEach((e, i) => { const on = i < signed(k);
    css(e, 'background-color', on ? G : '#ffffff'); css(e, 'outline', on ? 'none' : '1.5px solid #768880'); css(e, 'outline-offset', '-0.75px'); });
  all(s, 'Kapacita').forEach(e => e.setAttribute('aria-label', `Přihlášeno ${signed(k)} z ${w.cap} míst, ${volna(free(k)).toLowerCase()}`));
  txt(s, 'Akce>Připomínka>Col>T', w.remT);
  txt(s, 'Akce>Připomínka>Col>S', remindOff.has(k) ? 'Vypnuto' : w.remS);
  all(s, 'Akce>Připomínka>Přepínač zapnuto').forEach(p => { p.classList.toggle('off', remindOff.has(k)); p.setAttribute('aria-checked', !remindOff.has(k)); });
  txt(s, 'Stav přihlášení>Col>Připomínka', remindOff.has(k) ? 'Připomínku jste vypnuli' : w.remNote);
  txt(s, 'Akce>Do kalendáře>Label', cal.has(k) ? '✓ Přidáno do kalendáře' : 'Přidat do kalendáře');
  txt(s, 'Dialog>Popis', `${w.name} · ${dtV(w)}. ${l.short} dostane zprávu, že nepřijdete. Přihlásit se můžete znovu, dokud budou volná místa.`);
  txt(s, 'Panel Pozvat>Zpráva>Text', w.inv.replace('{time}', w.time));
  txt(s, 'Panel Pozvat>Volná místa', zbyva(free(k)));
}

function fillRoute(s, k) {
  const w = W[k];
  txt(s, 'Title', w.name);
  txt(s, 'Podnadpis trasy', `${w.route} · ${w.dist}`);
  all(s, 'Velká mapa').forEach(m => css(m, 'background-image', mapa(k, 'trasa')));
  txt(s, 'Start (sraz)>Col>Value', w.start);
  txt(s, 'Cíl>Col>Value', w.cil);
}

function fill06(s, k) {
  const w = W[k];
  txt(s, 'Vycházka>Název', w.name);
  txt(s, 'Vycházka>Datum', dt(w));
  txt(s, 'Vycházka>Sraz', `Sraz: ${w.sraz}`);
  txt(s, 'Připomínka info', w.rem06);
}

// 07: jedna karta za každou vycházku, na kterou je člověk přihlášen
function fillMine(s) {
  const tpl = one(s, 'Obsah>Karta vycházky');
  all(s, 'Obsah>Karta vycházky').forEach(c => c !== tpl && c.remove());
  const mine = ORDER.filter(k => joined.has(k));
  if (!mine.length) return;
  fillCard(tpl, mine[0], true);
  let prev = tpl;
  mine.slice(1).forEach(k => { const c = tpl.cloneNode(true); fillCard(c, k, true); prev.after(c); prev = c; });
}

function fillProfile(s) {
  all(s, 'Nadcházející>Procházka').forEach(row => {
    const k = row.dataset.walk, w = W[k];
    txt(row, 'Col>Date', dt(w));
    txt(row, 'Col>Name', w.name);
    txt(row, 'Col>Free', volna(free(k)));
    setStatus(one(row, 'Podrobnosti'), joined.has(k), ST.row, 'Podrobnosti');
  });
}

// hvězdy: vybraná = celá zlatá (výplň i obrys #9a7400), nevybraná = jen šedý obrys #6b7a7e (kontrast ≥ 3 : 1)
const STAR = 'M12 2.6 L14.9 8.5 L21.4 9.4 L16.7 14 L17.8 20.5 L12 17.4 L6.2 20.5 L7.3 14 L2.6 9.4 L9.1 8.5 Z';
const starPaint = (list, n) => list.forEach((h, i) => {
  const on = i < n, w = parseFloat(h.style.width) >= 40 ? 2.5 : 1.75;
  h.setAttribute('viewBox', '0 0 24 24');
  h.innerHTML = `<path d="${STAR}" fill="${on ? '#9a7400' : 'none'}" stroke="${on ? '#9a7400' : '#6b7a7e'}" stroke-width="${w}" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
});
const zPeti = n => `${n} z 5<span class="sr"> hvězd</span>`;   // čtečka přečte „4 z 5 hvězd“
const TAGS = {dobre:['Příjemné tempo','Hezká trasa','Skvělá vedoucí','Milá parta'],
              zlepsit:['Moc rychlé tempo','Málo laviček','Dlouhá trasa','Špatně se hledal sraz']};
function fillRating(s) {
  starPaint(all(s, 'Hvězdy>Hvězda'), stars);
  all(s, 'Hvězdy>Hvězda').forEach((h, i) => h.setAttribute('aria-pressed', i + 1 === stars));
  all(s, 'Počet hvězd').forEach(e => { css(e, 'display', stars ? 'block' : 'none'); e.innerHTML = stars ? zPeti(stars) : '';
    e.setAttribute('role', 'status'); e.setAttribute('aria-live', 'polite'); });
  const set = stars && stars <= 3 ? TAGS.zlepsit : TAGS.dobre;
  txt(s, 'Co se líbilo', stars && stars <= 3 ? 'Co by se dalo zlepšit?' : 'Co se vám líbilo?');
  all(s, 'Štítek').forEach((t, i) => { txt(t, 'Label', set[i]); t.classList.toggle('vyb', tags.has(set[i])); t.setAttribute('aria-pressed', tags.has(set[i])); });
  const b = one(s, 'Odeslat hodnocení');
  btnState(b, !!stars);
  txt(b, 'Label', 'Odeslat hodnocení');
  hint(s, stars ? '' : 'Nejdřív vyberte počet hvězd.');
}
// proč tlačítko nejde stisknout – text u tlačítka (prázdný = skrýt)
function hint(s, t) { all(s, 'Proč nelze odeslat').forEach(h => { css(h, 'display', t ? 'flex' : 'none'); txt(h, 'Text', t); }); }
function fillPast() {
  starPaint(all(scr('JDKzX'), 'Hodnocení>Hvězdy>Hvězda'), 0);
  starPaint(all(scr('XxEbF'), 'Hodnocení hotovo>Řada>Hvězdy>Hvězda'), ratedStars);
  html(scr('XxEbF'), 'Hodnocení hotovo>Řada>L', `Vaše hodnocení: ${zPeti(ratedStars)}`);
  all(scr('XxEbF'), 'Hodnocení hotovo>Řada>Hvězdy').forEach(h => h.setAttribute('aria-hidden', 'true'));   // číslo už je v textu
  txt(scr('IDgPL'), 'Štítek Ohodnoťte>Label', rated ? `Hodnoceno ★ ${ratedStars}` : 'Ohodnoťte');
  txt(scr('IDgPL'), 'Zobrazit vycházku>Label', rated ? 'Zobrazit fotky a hodnocení' : 'Zobrazit fotky a hodnotit');
}
function fillPhotos(s) {
  all(s, 'Vybraná fotka').forEach(f => { f.classList.toggle('vyb', picked.has(f.dataset.i)); f.setAttribute('aria-pressed', picked.has(f.dataset.i)); });
  const b = one(s, 'Nahrát');
  btnState(b, picked.size > 0);
  txt(b, 'Label', picked.size ? `Nahrát ${fotek(picked.size)}` : 'Vyberte fotky');
}
function fillShare(s) {
  all(s, 'Kontakt').forEach(c => { const j = one(c, 'Jméno').textContent.trim().split(/\s/)[0];
    const on = j === shareTo; paint(one(c, 'Kruh'), on ? G : '#e3ece6', on ? '#ffffff' : G); c.setAttribute('aria-pressed', on); });
  Object.keys(JAK).forEach(c => all(s, 'Kanály>' + (c === 'SMS' || c === 'WhatsApp' ? 'Řada 1' : 'Řada 2') + '>' + c).forEach(e => {
    e.classList.toggle('vyb', channel === c); e.setAttribute('aria-pressed', channel === c); }));
  const b = one(s, 'Odeslat'), ok = shareTo && channel;
  btnState(b, !!ok);
  txt(b, 'Label', ok ? `Poslat ${KOMU[shareTo][0]} ${JAK[channel]}` : 'Poslat');
  hint(s, ok ? '' : !shareTo && !channel ? 'Nejdřív vyberte, komu a jak poslat.' : !shareTo ? 'Nejdřív vyberte, komu poslat.' : 'Nejdřív vyberte, jak poslat.');
}

function fillAll() {
  ['yczjP','wvNbz','C2fPiw','Qp2YS'].forEach(id => fill04(scr(id), sel));
  fillRoute(scr('MZwhE'), sel);
  fill06(scr('X8NKU'), sel);
  fillMine(scr('ukScY'));
  ['mOSOh','lIm2V','lse6y'].forEach(id => fillList(scr(id)));
  ['mOSOh','lIm2V','lse6y','T9Bq56','s0FgO'].forEach(id => fillChips(scr(id)));
  ['h5mek','SwZUC'].forEach(id => fillProfile(scr(id)));
  fillMap(scr('T9Bq56'));
  fillEmpty(scr('s0FgO'));
  fillSheet(scr('ah2ec'));
  fillRating(scr('Oh5Yr')); fillPast(); fillPhotos(scr('hxvVB')); fillShare(scr('NmjE7'));
}

/* ---------- přepínání obrazovek ---------- */
function resolve(id) {
  const j = joined.has(sel), r = vysledky();
  if (['mOSOh','lIm2V','lse6y'].includes(id)) {
    if (!r.length) return 's0FgO';
    li = Math.min(li, r.length - 1);
    id = li === 0 ? 'mOSOh' : joined.has(r[li]) ? 'lse6y' : 'lIm2V';
  }
  if (id === 's0FgO' && r.length) return 'mOSOh';
  if (id === 'T9Bq56' && !r.length) return 's0FgO';
  if (id === 'yczjP' && j) return 'C2fPiw';
  if (id === 'C2fPiw' && !j) return 'yczjP';
  if (id === 'h5mek' && joined.has('stromovka')) return 'SwZUC';
  if (id === 'SwZUC' && !joined.has('stromovka')) return 'h5mek';
  if (id === 'JDKzX' && rated) return 'XxEbF';
  if (id === 'ukScY' && pending) return 'vqOAm';
  if (id === 'ukScY' && !joined.size) return 'e8lnb';
  if (id === 'e8lnb' && joined.size) return pending ? 'vqOAm' : 'ukScY';
  return id;
}

function show(id, push = true) {
  id = resolve(id);
  if (push && cur !== id) hist.push([cur, sel]);
  cur = id;
  hideNote();
  fillAll();
  document.querySelectorAll('body>div>div').forEach(e => e.classList.toggle('active', e.dataset.pencilId === id));
  document.querySelectorAll('.hot').forEach(e => e.classList.remove('hot'));
  document.querySelectorAll('.open').forEach(x => x.classList.remove('open'));
  document.querySelectorAll(N('Potvrzení') + '.ukaz').forEach(x => x.classList.remove('ukaz'));
  const s = scr(id), map = M[id] || {};
  s.querySelectorAll('[data-pencil-name]').forEach(e => {
    const n = e.dataset.pencilName;
    if (n === 'Připomínka' && !remindRow(e, id)) return;
    if (n === 'Přepínač zapnuto' && id !== 'C2fPiw') return;         // na 04a a 04c je přepínač jen v pozadí
    if (n === 'Hvězda' && !['JDKzX','Oh5Yr'].includes(id)) return;   // jinde jsou hvězdy jen k zobrazení
    if (JAK[n] && id !== 'NmjE7' && map[n] == null) return;          // „Odkaz“ apod. jinde jen jako text
    if (map[n] != null || GL[n] != null || SPECIAL[n]) e.classList.add('hot');
  });
  a11y(s);
  s.scrollTop = 0;
  placeMaps();
}

/* mapa přes celou obrazovku: obrázek se ořízne na střed (cover), špendlíky jdou s ním */
function placeMaps() {
  document.querySelectorAll('body>div>div.active [data-w0]').forEach(m => {
    const w0 = +m.dataset.w0, h0 = +m.dataset.h0, W = m.clientWidth, H = m.clientHeight;
    if (!W || !H) return;
    const k = Math.max(W / w0, H / h0), ox = (W - w0 * k) / 2, oy = (H - h0 * k) / 2;
    m.querySelectorAll(':scope>[data-mx]').forEach(c => {
      css(c, 'left', (ox + c.dataset.mx * k - c.offsetWidth / 2) + 'px');
      css(c, 'top', (oy + c.dataset.my * k - c.offsetHeight / 2) + 'px');
    });
  });
}

/* ---------- přístupnost: čtečka obrazovky a klávesnice ---------- */
// Vrstvy bez textu (ikona, fotka, mapa) dostanou slovní popis.
const POPIS = {
  "Zavřít":"Zavřít", "Top":"Zpět", "Domů":"Domů", "Mapa":"Zobrazit mapu trasy", "Map image":"Zobrazit mapu trasy",
  "Hvězda":e => `${e.dataset.i * 1 + 1} z 5 hvězd`,
  "Vybraná fotka":e => `Fotka ${e.dataset.i * 1 + 1} z galerie`,
  "Přepínač zapnuto":"Připomínka",
};
const OBRAZEK = {
  "Velká mapa":() => `Mapa trasy: ${W[sel].route}, ${W[sel].dist}`,
  "Mapa":() => cur === 'T9Bq56' ? 'Mapa Prahy s místy vycházek' : 'Mapa trasy',
  "Fotka vedoucí":() => `Fotka: ${L[W[sel].lead].name}`,
  "Avatar":e => { const r = e.closest('[data-lead]'); return `Fotka: ${L[r ? r.dataset.lead : 'vera'].name}`; },
  "Fotka velká":"Fotka z vycházky", "Fotka +3":"Další fotky z vycházky",
  "Fotka":e => e.closest(N('Doporučení Věra')) ? 'Fotka: Věra Malá'
    : e.closest(N('Doporučení podobné')) ? 'Fotka: Riegrovy sady' : 'Fotka z vycházky Stromovka – kolem rybníka',
};
function a11y(s) {
  s.querySelectorAll('svg').forEach(v => v.setAttribute('aria-hidden', 'true'));
  s.querySelectorAll('[data-pencil-name]').forEach(e => {
    const n = e.dataset.pencilName;
    if (n === 'Ztmavení') { e.setAttribute('aria-hidden', 'true'); return; }
    if (n === 'Potvrzení') { e.setAttribute('role', 'status'); e.setAttribute('aria-live', 'polite'); }
    if (OBRAZEK[n] && !e.classList.contains('hot') && getComputedStyle(e).backgroundImage !== 'none') {
      e.setAttribute('role', 'img'); e.setAttribute('aria-label', typeof OBRAZEK[n] === 'function' ? OBRAZEK[n](e) : OBRAZEK[n]);
    }
    if (!e.classList.contains('hot')) return;
    e.removeAttribute('aria-hidden');   // ikona, která je sama tlačítkem (hvězda), musí být vidět i pro čtečku
    e.setAttribute('role', n === 'Přepínač zapnuto' ? 'switch' : 'button');
    e.tabIndex = 0;
    e.setAttribute('aria-disabled', e.classList.contains('neaktivni'));
    const p = POPIS[n];
    if (p && (!e.textContent.trim() || n === 'Top' || n === 'Hvězda')) e.setAttribute('aria-label', typeof p === 'function' ? p(e) : p);
  });
}
// Enter a mezerník fungují jako ťuknutí
document.addEventListener('keydown', ev => {
  const e = ev.target;
  if ((ev.key === 'Enter' || ev.key === ' ') && e.matches && e.matches('[role=button],[role=switch]')) { ev.preventDefault(); e.click(); }
});

function go(t, el) {
  if (typeof t === 'function') t = t(el);
  if (t == null) return;
  let banner = null;
  if (typeof t === 'object') { banner = t.banner; t = t.to; }
  if (t === 'back') {
    const h = hist.pop();
    if (h) { sel = h[1]; show(h[0], false); } else show('e8lnb', false);
  } else show(t);
  if (banner) {
    const b = one(scr(cur), 'Potvrzení');
    if (b) { txt(b, 'Řádek>Text', banner); b.classList.add('ukaz'); }
  }
}

document.addEventListener('click', ev => {
  if (ev.target.closest('#note')) return;
  let e = ev.target;
  const map = M[cur] || {};
  const walkEl = e.closest && e.closest('[data-walk]');
  while (e && e.dataset) {
    const n = e.dataset.pencilName;
    if (n && SPECIAL[n] && SPECIAL[n](e) !== false) return;
    const t = map[n] != null ? map[n] : GL[n];
    if (n && t != null) {
      if (walkEl) sel = walkEl.dataset.walk;
      go(t, e);
      return;
    }
    if (e.dataset.pencilId === cur) return;
    e = e.parentElement;
  }
});

// Změna času: nový čas platí hned všude, v detailu je vidět i původní čas, dokud ho člověk nepotvrdí.
function startChange() { W.stromovka.time = '10:30'; joined.add('stromovka'); pending = true; hist = []; sel = 'stromovka'; show('vqOAm', false); }

// Aplikace na ploše: když ji telefon obnoví z paměti, začne znovu od 01
window.addEventListener('pageshow', e => { if (e.persisted) location.replace(location.pathname); });
window.addEventListener('hashchange', () => { if (location.hash === '#zmena') startChange(); });
document.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input,textarea')) return;
  if (e.key === 'r' || e.key === 'R') location.href = location.pathname;
  if (e.key === 'z' || e.key === 'Z') startChange();
});

/* ---------- start ---------- */
(function init() {
  noteEl = document.createElement('section'); // ne div: obrazovky jsou div a skrývají se
  noteEl.id = 'note';
  noteEl.setAttribute('role', 'status');
  noteEl.innerHTML = '<p></p><button type="button">Rozumím</button>';
  noteEl.querySelector('button').onclick = hideNote;
  document.querySelector('body>div').appendChild(noteEl);

  // styly tlačítka a stavu „přihlášeni“ si vezmeme z obrazovek, kde jsou nakreslené
  const b0 = one(scr('lIm2V'), 'Obsah>Karta vycházky>Akce>Přidat se'), b1 = one(scr('lse6y'), 'Obsah>Karta vycházky>Akce>Přidat se');
  ST.card = {off:b0.getAttribute('style'), offL:one(b0,'Label').getAttribute('style'),
             on:b1.getAttribute('style'), onL:one(b1,'Label').getAttribute('style'), onT:one(b1,'Label').textContent.trim()};
  const r0 = one(scr('h5mek'), 'Nadcházející>Procházka>Podrobnosti'), r1 = one(scr('SwZUC'), 'Nadcházející>Procházka>Podrobnosti');
  ST.row = {off:r0.getAttribute('style'), offL:one(r0,'Label').getAttribute('style'),
            on:r1.getAttribute('style'), onL:one(r1,'Label').getAttribute('style'), onT:one(r1,'Label').textContent.trim()};

  // tlačítka, řádky do 64 px a bloky s čárou na jedné straně (export jim dá pevnou výšku):
  // pevná výška → minimální, aby se při větším písmu text vešel
  document.querySelectorAll('body>div>div [data-pencil-name]').forEach(e => {
    const h = parseFloat(e.style.height);
    const okno = ['Panel','Panel Pozvat','Ukotvená akce'].includes(e.dataset.pencilName);
    if (e.style.height.endsWith('px') && (h <= 64 || okno || e.style.boxSizing === 'content-box') && e.textContent.trim()) {
      if (!(okno && e.closest('[data-pencil-id="NmjE7"]'))) e.style.minHeight = okno ? `min(${e.style.height}, 100%)` : e.style.height;   // okno nesmí být vyšší než telefon   // 09c: okno se smí zmenšit, když text u tlačítka zmizí
      css(e, 'height', 'auto'); }
  });

  // pevné šířky z exportu (390, 358, 350 px) → pružné, aby obrazovka seděla na telefonu 360–430 px
  const siroke = [...document.querySelectorAll('body>div>div [data-pencil-name]')]
    .filter(e => e.style.width.endsWith('px') && parseFloat(e.style.width) >= 300 && e.dataset.pencilName !== 'Ukotvená akce')
    .map(e => ({e, w: parseFloat(e.style.width), l: parseFloat(e.style.left) || 0,
                pw: e.parentElement.style.width.endsWith('px') ? parseFloat(e.parentElement.style.width) : null,
                abs: e.style.position === 'absolute'}));
  siroke.forEach(({e, w, l, pw, abs}) => {
    if (abs) {   // okraj vpravo stejný jako v návrhu (bez známé šířky rodiče souměrně s levým)
      css(e, 'left', l + 'px'); css(e, 'right', (pw ? Math.max(0, pw - l - w) : l) + 'px'); css(e, 'width', 'auto');
      if (e.dataset.pencilName === 'Ztmavení') { css(e, 'top', '0'); css(e, 'bottom', '0'); css(e, 'height', 'auto'); }
    } else {
      css(e, 'width', 'auto'); css(e, 'max-width', '100%');
      if (getComputedStyle(e.parentElement).flexDirection.startsWith('row')) css(e, 'flex', '1 1 auto'); else css(e, 'align-self', 'stretch');
    }
  });

  // mapy s pevnou výškou drží poměr stran obrázku (špendlíky v procentech); mapa, která vyplňuje obrazovku,
  // zůstane „cover“ a špendlíky se přepočítají podle výřezu (placeMaps). Náhled a „Otevřít mapu“ drží spodní okraj.
  const MAPY = {prehled:[358, 536], detail:[322, 120], karta:[326, 100], trasa:[350, 440]};
  document.querySelectorAll(N('Mapa') + ',' + N('Map image') + ',' + N('Velká mapa')).forEach(m => {
    const k = m.style.backgroundImage.match(/(prehled|karta|detail|trasa)\.png/); if (!k) return;
    const [w0, h0] = MAPY[k[1]], obr = m.closest('body>div>div'), byla = obr.classList.contains('active');
    const pevna = /px$/.test(m.style.height);
    obr.classList.add('active');
    [...m.children].filter(c => c.style.position === 'absolute').forEach(c => {
      const b = c.getBoundingClientRect(), l = parseFloat(c.style.left) || 0, t = parseFloat(c.style.top) || 0;
      if (c.dataset.pencilName === 'Náhled vycházky') { css(c, 'bottom', (h0 - t - b.height) + 'px'); css(c, 'top', 'auto'); }
      else if (c.dataset.pencilName === 'Otevřít mapu') { css(c, 'right', (w0 - l - b.width) + 'px'); css(c, 'bottom', (h0 - t - b.height) + 'px'); css(c, 'left', 'auto'); css(c, 'top', 'auto'); }
      else if (pevna) { css(c, 'left', l / w0 * 100 + '%'); css(c, 'top', t / h0 * 100 + '%'); }
      else { c.dataset.mx = l + b.width / 2; c.dataset.my = t + b.height / 2; }
    });
    if (!byla) obr.classList.remove('active');
    if (pevna) { css(m, 'aspect-ratio', `${w0} / ${h0}`); css(m, 'height', 'auto'); css(m, 'min-height', '0'); css(m, 'flex', 'none'); css(m, 'background-size', '100% 100%'); }
    else { m.dataset.w0 = w0; m.dataset.h0 = h0; }
  });
  window.addEventListener('resize', placeMaps);

  // která vycházka nebo vedoucí patří ke které kartě a řádku
  ['h5mek','SwZUC'].forEach(id => all(scr(id), 'Nadcházející>Procházka').forEach((r, i) => r.dataset.walk = ['stromovka','letna','vystaviste'][i]));
  all(scr('aBRwb'), 'Seznam vedoucích>Vedoucí řádek').forEach((r, i) => r.dataset.lead = ['vera','laura','jiri'][i]);
  all(scr('ukScY'), 'Doporučení Věra').forEach(e => e.dataset.walk = 'letna');
  all(scr('ukScY'), 'Doporučení podobné').forEach(e => e.dataset.walk = 'riegrovy');
  all(scr('vqOAm'), 'Obsah>Karta vycházky').forEach(e => e.dataset.walk = 'stromovka');
  document.querySelectorAll(N('Hvězdy')).forEach(h => all(h, 'Hvězda').forEach((s, i) => s.dataset.i = i));
  all(scr('hxvVB'), 'Vybraná fotka').forEach((f, i) => f.dataset.i = i);

  if (location.hash === '#zmena') startChange(); else show('e8lnb', false);
})();
