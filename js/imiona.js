/* Odmiana polskich imion: m – mianownik, d – dopełniacz (kogo?), c – celownik (komu?), b – biernik (widzę kogo?), w – wołacz. Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const I = {}, W = { bruno: 'Bruno,Brunona,Brunonowi,Brunona,Bruno', hugo: 'Hugo,Hugona,Hugonowi,Hugona,Hugo', iwo: 'Iwo,Iwona,Iwonowi,Iwona,Iwo', leo: 'Leo,Leona,Leonowi,Leona,Leo', otto: 'Otto,Ottona,Ottonowi,Ottona,Otto', kacper: 'Kacper,Kacpra,Kacprowi,Kacpra,Kacprze', aleksander: 'Aleksander,Aleksandra,Aleksandrowi,Aleksandra,Aleksandrze', aleksandr: 'Aleksandr,Aleksandra,Aleksandrowi,Aleksandra,Aleksandrze', paweł: 'Paweł,Pawła,Pawłowi,Pawła,Pawle', gaweł: 'Gaweł,Gawła,Gawłowi,Gawła,Gawle', luca: 'Luca,Luki,Luce,Lukę,Luca' };
  const FORMY = ['m', 'd', 'c', 'b', 'w'], RN = /^(ania|hania|frania|renia|monia|fania|henia|genia|tosienia|lonia|stenia|bronia|wania|jania|zenia|tenia|gienia|marcelinia|niunia|antosia|dania)$/, KROTKIE = /^(ola|ala|ela|pola|tola|mela|nela|lila|fela|hela|bela|jula|zula|tula|karola|marla|kala|lola|stela|adela|kornela)$/;
  /* spółgłoska twarda → miękka przed -e: Marta → Marcie, Hubert → Hubercie */
  const mie = t => { for (const [a, b] of [['st', 'ści'], ['ch', 'sz'], ['t', 'ci'], ['d', 'dzi'], ['r', 'rz'], ['ł', 'l'], ['k', 'c'], ['g', 'dz'], ['h', 'sz']]) if (t.endsWith(a)) return t.slice(0, -a.length) + b; return t + 'i'; };
  const zenskie = n => { const t = n.slice(0, -1), l = n.toLowerCase();
    if (/ia$/.test(l)) { const kr = /[szc]ia$/.test(l) || RN.test(l), x = t.slice(0, -1), d = x + (kr ? 'i' : 'ii'); return [n, d, d, t + 'ę', t + (kr ? 'u' : 'o')]; }
    if (/ja$/.test(l)) { const sam = /[aeiouyóąę]ja$/.test(l), d = sam ? n.slice(0, -2) + 'i' : t + 'i'; return [n, d, d, t + 'ę', t + (sam ? 'u' : 'o')]; }
    if (/la$/.test(l)) return [n, t + 'i', t + 'i', t + 'ę', t + (KROTKIE.test(l) && !/^(karola|adela|kornela|stela|bela)$/.test(l) ? 'u' : 'o')];
    if (/(sz|cz|rz|ż|c)a$/.test(l)) return [n, t + 'y', t + 'y', t + 'ę', t + 'o'];
    return [n, t + (/[kg]$/.test(t) ? 'i' : 'y'), mie(t) + 'e', t + 'ę', t + 'o']; };
  const meskie = n => { const l = n.toLowerCase();
    if (/a$/.test(l)) return zenskie(n); if (/[iy]$/.test(l)) { const t = /i$/.test(l) ? n : n.slice(0, -1); return [n, t + 'ego', t + 'emu', t + 'ego', n]; }
    if (/ko$/.test(l)) { const t = n.slice(0, -1); return [n, t + 'a', t + 'owi', t + 'a', t + 'u']; } if (/[eouóéáíú]$/.test(l)) return [n, n, n, n, n];
    if (/ek$/.test(l) && n.length > 3) { const t = n.slice(0, -2) + 'k'; return [n, t + 'a', t + 'owi', t + 'a', t + 'u']; }
    const mk = { ś: 'si', ć: 'ci', ń: 'ni', ź: 'zi' }[l.slice(-1)]; if (mk) { const t = n.slice(0, -1) + mk; return [n, t + 'a', t + 'owi', t + 'a', t + 'u']; } const t = /x$/.test(l) ? n.slice(0, -1) + 'ks' : n;
    return [n, t + 'a', t + 'owi', t + 'a', /(l|j|sz|cz|rz|ż|c|k|g|ch|h)$/.test(l) ? t + 'u' : mie(t) + 'e']; };
  /* plec: 'f', 'm' albo '' – bez niej imię na -a traktujemy jak żeńskie, poza kilkoma znanymi wyjątkami */
  I.odmien = (imie, plec) => { const n = String(imie || '').trim(), w = {}; let f; if (/^[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźżéáíúöüxvq]+$/.test(n) && n.length > 1) { const l = n.toLowerCase(); if (plec !== 'f' && W[l]) f = W[l].split(','); else if (plec === 'f' && !/a$/.test(l)) f = [n, n, n, n, n]; else f = plec === 'f' || (plec !== 'm' && /a$/.test(l) && !/^(kuba|barnaba|bonawentura|kosma|jarema)$/.test(l)) ? zenskie(n) : meskie(n); } else if (/^\S+[ -]\S+$/.test(n)) { const s = n.includes(' ') ? ' ' : '-', c = n.split(s).map(x => I.odmien(x, plec)); f = FORMY.map(k => c.map(x => x[k]).join(s)); } else f = [n, n, n, n, n]; FORMY.forEach((k, i) => { w[k] = f[i]; }); return w; };
  I.FORMY = FORMY; if (typeof module !== 'undefined' && module.exports) module.exports = I; else g.IMIONA = I;
})(typeof window !== 'undefined' ? window : globalThis);
