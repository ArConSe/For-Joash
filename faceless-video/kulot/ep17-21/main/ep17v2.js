// Balitang Kulot #17 v2 (watch-time rework) "Bise sa Pasko" (90 s, 23 Dec 2026). Fictional cast: Senador Biro (nominee stand-in, no likeness),
// Kongresista Antok, Juan. Joke on the process (fast holiday confirmation next to the budget), never on anyone's honesty.
import { run, rehook, law, endCard, sign, src, YEL, GREEN, BLUE, charW, closeUp, chip, stamp, shadow, text_c, factCard, shake, ease, F, FX, WHITE, RED, DARK, OUT, HONEY, IVORY, FEET, clamp, lerp, ease_out } from './epkit.js';
const VOTE = false;   // set true once Congress confirms on 23 Dec (also swap n2 voice and end card)
const KEYS = ['o1','o2','n1','n2','j1','b1','r1','n3','j2','a2','l1','l2','l3','j3','q9'];
function chair(d, x, y, s, label = 'BISE') {     // big empty office chair with a name plate
  d.rounded_rectangle([x - 120 * s, y - 330 * s, x + 120 * s, y - 60 * s], 30 * s, [120, 30, 40], OUT, 6);
  d.rounded_rectangle([x - 150 * s, y - 90 * s, x + 150 * s, y - 10 * s], 20 * s, [140, 40, 50], OUT, 6);
  d.line([[x, y - 10 * s], [x, y + 90 * s]], OUT, 12 * s); d.line([[x - 100 * s, y + 100 * s], [x + 100 * s, y + 100 * s]], OUT, 12 * s);
  d.rounded_rectangle([x - 110 * s, y - 300 * s, x + 110 * s, y - 230 * s], 10, GOLDY, OUT, 4); text_c(d, [x, y - 265 * s], label, F(Math.floor(44 * s)), DARK, 0);
}
const GOLDY = [255, 210, 80];
function gift(d, x, y, w, h, txt, c = RED) {      // wrapped present with a tag
  d.rounded_rectangle([x - w / 2, y - h / 2, x + w / 2, y + h / 2], 12, c, OUT, 6);
  d.rectangle([x - 14, y - h / 2, x + 14, y + h / 2], YEL, OUT, 3); d.rectangle([x - w / 2, y - 14, x + w / 2, y + 14], YEL, OUT, 3);
  d.ellipse([x - 60, y - h / 2 - 50, x, y - h / 2 + 5], YEL, OUT, 4); d.ellipse([x, y - h / 2 - 50, x + 60, y - h / 2 + 5], YEL, OUT, 4);
  chip(d, txt, x, y + h / 2 + 50, 1, WHITE, DARK, 36);
}
run({ KEYS, topic: 'BISE SA PASKO', hookTxt: ['', 'ISANG BUDGET, ISANG BISE', 'BISE'],
  KW: ['BISE', 'BAKANTE', 'BUNDLE', 'PASKO', 'NOMINA', 'SENADOR', 'BUDGET', 'RATIPIKASYON', 'KONGRESO', 'BOBOTO', 'KOMENTO', 'SALIGANG', 'MAYORYA', 'HUNYO', 'BOTANTE', 'PALAKPAKAN', 'MABILIS'],
  bgs: { o1: 'sky', o2: 'red', n1: 'navy', n2: 'paper', j1: 'warm', b1: 'sky', r1: 'red', n3: 'navy', j2: 'warm', a2: 'red', l1: 'navy', l2: 'navy', l3: 'navy', j3: 'green', q9: 'green' },
  flashes: ['o2', 'n1', 'b1', 'r1', 'n3', 'a2', 'l1', 'j3', 'q9'],
  shots: {
    o1: (d, t, u, D) => { chair(d, 760, 1350, 1.0); const x = 220 + 80 * Math.min(u / 1.2, 1); shadow(d, x, FEET + 6, 110); charW(d, 'juan', x, .75, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0, dy: -Math.abs(Math.sin(u * 7)) * 12 }); return { fy: 1000 }; },
    b1: (d, t, u, D) => { shadow(d, 540, FEET + 6, 170); charW(d, 'biro', 540, .85, t, { expr: 'happy', arms: [150, 8, 12, 12], seed: 2 }); if (u < 2.6) chip(d, 'SENADOR BIRO (kathang-isip)', 540, 1690, u, WHITE, DARK, 36); if (u > D * .5) chip(d, 'UMAGA PA PO!', 540, 520, u - D * .5, YEL, DARK, 52); return { fy: 950 }; },
    n1: (d, t, u, D) => { factCard(d, u, 'ANG BALITA', ['21 Dis 2026: nagnomina ang Pangulo', 'ng isang beteranong senador', 'bilang bagong Bise Presidente.', 'Tinanggap niya ang nominasyon.'], 'Manila Bulletin, GMA, PNA (21 Dis)', 450); },
    n2: (d, t, u, D) => { gift(d, 360, 900, 300, 260, 'BUDGET P7.2T', GREEN); if (u > D * .3) gift(d, 740, 900, 300, 260, 'KUMPIRMASYON NG BISE', BLUE); if (u > D * .55) stamp(d, VOTE ? 'KINUMPIRMA: 23 DIS' : 'TARGET: 23 DIS', 540, 620, u - D * .55, -6, RED, 90); },
    j1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.2, { expr: 'shock', look: [.3, 0], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .5) chip(d, 'ISANG ARAW LANG?', 540, 470, u - D * .5, YEL, DARK, 54); return { fy: 850 }; },
    o2: (d, t, u, D) => { closeUp(d, 'antok', t, 2.2, { expr: 'happy', arms: [150 + 12 * Math.sin(u * 6), 150, 12, 12], seed: 3 }); if (u > D * .35) stamp(d, 'PAMASKONG BUNDLE!', 540, 480, u - D * .35, -8, RED, 86); return { sh: shake(u, D * .35, .2, 8), fy: 850 }; },
    r1: (d, t, u, D) => { closeUp(d, 'juan', t, 2.0, { expr: 'shock', look: [0, -.3], arms: [150, 150, -10, -10], seed: 0, talk: false }); chip(d, 'MABILIS O TAMA LANG?', 540, 470, u, YEL, DARK, 52); if (u > D * .55) stamp(d, 'PERO TEKA...', 540, 640, u - D * .55, -6, WHITE, 100); return { sh: shake(u, D * .55, .25, 10), fy: 850 }; },
    n3: (d, t, u, D) => { factCard(d, u, 'PAANO PINIPILI', ['Hindi ito halalan ng taumbayan.', 'Ang Pangulo ang magnonomina', 'mula sa Senado o Kamara.', 'Kongreso ang magkukumpirma.'], '1987 Konstitusyon, Art. VII Sek. 9', 450); },
    j2: (d, t, u, D) => { shadow(d, 300, FEET + 6, 120); shadow(d, 760, FEET + 6, 140); charW(d, 'juan', 300, .78, t, { expr: 'tired', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); charW(d, 'antok', 760, .8, t, { expr: 'smug', look: [-1, 0], seed: 3, talk: false }); if (u > D * .4) chip(d, 'SAAN KAMI BOBOTO?', 540, 520, u - D * .4, YEL, DARK, 54); return { fy: 1000 }; },
    a2: (d, t, u, D) => { closeUp(d, 'antok', t, 2.3, { expr: 'smug', arms: [150 + 12 * Math.sin(u * 6), 8, -10, 12], seed: 3 }); if (u > D * .3) stamp(d, 'SA KOMENTO, IHO!', 540, 470, u - D * .3, -6, YEL, 80); return { sh: shake(u, D * .3 + .1, .3, 12), zoom: 1 + .05 * ease(u / D), fy: 850 }; },
    _law: law(['1987 Konstitusyon, Art. VII, Sek. 9:', '- Bakanteng Bise: magnonomina ang', '  Pangulo mula sa Senado o Kamara.', '- Kumpirmasyon: mayorya ng LAHAT', '  ng kasapi, magkahiwalay na boto.', '- Tatapusin lang ang natitirang', '  termino (hanggang 30 Hunyo 2028).'], '1987 Const. Art. VII Sek. 9; termino: GMA, MB (21 Dis)'),
    j3: (d, t, u, D) => { shadow(d, 400, FEET + 6, 120); charW(d, 'juan', 400, .8, t, { expr: 'happy', look: [1, 0], arms: [150, 8, 12, 12], seed: 0 }); if (u > D * .4) chip(d, 'KONGRESO ANG BOTANTE', 560, 620, u - D * .4, YEL, DARK, 50); return { fy: 1000 }; },
    q9: endCard('ANG TOTOONG BALITA', ['Nominasyon: 21 Dis 2026; tinanggap.', 'Botohan sa Kongreso: target 23 Dis,', 'kasabay ng ratipikasyon ng budget.', 'Minorya sa Senado: mag-a-abstain.', 'Termino: hanggang 30 Hunyo 2028.'], 'GMA, Manila Bulletin, PNA, Tribune (21-22 Dis)', 'Mabilis ba o tama lang? Isulat sa komento!'),
  } });
