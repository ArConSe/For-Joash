const lawFn = law(["Dapat magkakaugnay ang mga", "serbisyo ng gobyerno sa", "internet, para hindi paulit-", "ulit ang papel."], "RA 12254 (E-Governance Act)");
const S = {
  o1: (d, t) => { phone(d, 790, 1130, 1.35, () => { spin(d, 790, 1080, 90, t); text_c(d, [790, 1270], 'SANDALI...', F(52), DARK, 0); }); head(d, 'NASA TELEPONO NA!', 'UMIIKOT NGA LANG!'); wd(d, 'tipid', 290, .8, t, { expr: 'happy', look: [.8, 0], arms: [150 + 8 * Math.sin(t * 8), 80, 12, 8], seed: 3 }); return { fy: 1000 }; },
  o2: say('juan', 'tired', [['UMIIKOT LANG PO!', 'r', .1]], 'open', { over: (d, t) => spin(d, 900, 760, 70, t) }),
  o3: say('tipid', 'happy', [['GUMAGANA IYAN!', 'g'], ['UMIIKOT, E!', 'y', .55]], 'up'),
  n1: info((d, t, u, D) => { calPage(d, 250, 640, 'ABRIL', '2026', YEL); phone(d, 700, 760, .95, () => spin(d, 700, 760, 70, t)); if (u > D * .5) stamp(d, 'BUMAGSAK', 700, 760, u - D * .5, -8, RED, 82); }, 'Philstar, GMA, Manila Bulletin (Abr 2026)'),
  j1: act('juan', 280, .78, 'tired', 'calm', (d, t) => { for (let i = 0; i < 4; i++) { folk(d, 560 + i * 130, 1562, 1.5, i, t); d.rounded_rectangle([535 + i * 130, 1330, 585 + i * 130, 1410], 8, DARK, OUT, 4); } }, [['PILA SA TELEPONO!', 'r', .2]]),
  p1: say('tipid', 'smug', [['MAS MAGINHAWA!', 'g'], ['NAKAUPO KA SA PILA!', 'y', .4]], 'point'),
  n2: info((d, t, u, D) => { text_c(d, [540, 480], '12 SISTEMA', F(110), WHITE, 9); for (let i = 0; i < 12; i++) { const off = u > D * (.3 + i * .025); const x = 180 + (i % 4) * 240, y = 610 + Math.floor(i / 4) * 130; card(d, x - 100, y, 200, 105, off ? [70, 72, 84] : [90, 220, 130]); text_c(d, [x, y + 54], off ? 'PATAY' : 'BUKAS', F(42), off ? [170, 170, 180] : DARK, 0); } if (u > D * .72) chip(d, 'KULANG ANG PONDO', 540, 1060, u - D * .72, WHITE, RED, 66); }, 'Philstar (Mayo 1, 2026)', 1130),
  j2: say('juan', 'shock', [['NAUBUSAN NG LOAD?', 'r', .1]], 'both'),
  p2: say('tipid', 'happy', [['MAY PAMASA-LOAD KA?', 'y', .1]], 'clasp'),
  j3: say('juan', 'happy', [['P20, TATLONG ARAW!', 'g', .1]], 'up'),
  p3: say('tipid', 'shock', [['MAS MATAGAL PA', 'd'], ['KAYSA SA AMIN!', 'r', .55]], 'both'),
  n3: info((d, t, u, D) => { lines(d, u, D, 'PARA PATAS', ['5 HANGGANG 6 NA ORAS LANG', 'SA DALAWANG ARAW', 'BUMALIK DIN', 'DINAGDAGAN ANG KAKAYAHAN'], 480); }, 'Philstar, Inquirer (Mayo 2026)'),
  j4: say('juan', 'smug', [['KAILANGAN PA NG KOPYA?', 'd', .1]], 'think'),
  p4: say('tipid', 'happy', [['HINDI NA!', 'g'], ['LARAWAN NG KOPYA!', 'r', .4]], 'both'),
  _law: lawShot(lawFn),
  q9: endCard('ANG TOTOONG BALITA', ["Abril 2026: bumagsak ang eGovPH app", "dahil sa dami ng gumagamit. Sinabi ng", "DICT sa Senado na 12 sistema ang", "pansamantalang pinatay dahil kulang ang", "pondo sa cloud. Bumalik din ang mga ito."], "Philstar, GMA, Inquirer (Abr at Mayo 2026)", "Opisina o telepono? Isulat sa komento!") };
run({ KEYS, topic: "NAUBUSAN NG LOAD", hookTxt: ['', '', ''], KW: ["TELEPONO", "UMIIKOT", "GUMAGANA", "BUMAGSAK", "PILA", "MAGINHAWA!", "LABINDALAWANG", "LOAD", "PAMASA-LOAD", "DALAWAMPUNG", "MATAGAL", "ORAS", "KOPYA?", "LARAWAN", "KOMENTO!"],
  bgs: {"o1": "sky", "o2": "warm", "o3": "green", "n1": "navy", "j1": "sky", "p1": "green", "n2": "navy", "j2": "warm", "p2": "green", "j3": "warm", "p3": "green", "n3": "navy", "l1": "navy", "j4": "warm", "p4": "green", "q9": "green"}, flashes: ["o2", "o3", "n1", "n2", "n3", "l1", "q9"], shots: S });
