/* CappyFeedbackBank – podstawianie imion i form, podpowiedzi, ton komentarza. Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const B = {}, IM = typeof module !== 'undefined' && module.exports ? require('./imiona.js') : g.IMIONA;
  /* skróty typowych końcówek: forma żeńska | męska */
  B.SKROTY = { 'ła': 'ła|ł', 'łaś': 'łaś|łeś', 'a': 'a|y', 'aś': 'aś|eś', 'ona': 'ona|on', 'jej': 'jej|jego', 'nią': 'nią|nim', 'she': 'she|he', 'her': 'her|his', 'herself': 'herself|himself' };
  const LIT = /[a-ząćęłńóśźż]/i, wspolne = (f, m) => { let i = 0; while (i < f.length && f[i] === m[i]) i++; return i; };
  /* bez podanej formy: „zrobił(a)”, „ciekawy(-a)”, „jego/jej” */
  const ONI = { she: 'they', her: 'their', herself: 'themselves' };
  B.obie = (f, m, przed) => { const o = ONI[f.toLowerCase()]; if (o) return /^[A-Z]/.test(f) ? o[0].toUpperCase() + o.slice(1) : o; if (!LIT.test(przed) && f.length > 1 && m.length > 1) { const i = wspolne(f, m); return m === f.slice(0, m.length) ? m + '(' + f.slice(m.length) + ')' : i ? m + '/' + f : m + '/' + f; } if (!m) return '(' + f + ')'; if (!f) return m; return f.startsWith(m) ? m + '(' + f.slice(m.length) + ')' : m + '(-' + f + ')'; };
  const PRZ = { 'imię': 'm', 'imie': 'm', 'name': 'm', 'imię!': 'w', 'imie!': 'w', 'name!': 'w', 'imię:kogo': 'd', 'imię:komu': 'c', 'imię:biernik': 'b' };
  /* o: {imie, plec, odmiana (poprawki ręczne), zmienne:{przedmiot,…}, odwrotnie}. Zwraca {tekst, braki:[nazwy pól do uzupełnienia]} */
  B.podstaw = (wzor, o = {}) => {
    const od = Object.assign(IM.odmien(o.imie || '', o.plec), Object.fromEntries(Object.entries(o.odmiana || {}).filter(([, v]) => v))), zm = o.zmienne || {}, braki = [];
    let t = String(wzor || '').replace(/[¦∣]/g, '|').replace(/\{([^{}]*)\}/g, (c, x, poz, cale) => { const k = x.trim(), kl = k.toLowerCase(); if (PRZ[kl]) { if (o.imie) return od[PRZ[kl]]; braki.push(k); return '[' + k + ']'; } let q = k; if (!k.includes('|') && B.SKROTY[kl]) { q = B.SKROTY[kl]; if (/^[A-ZŁ]/.test(k)) q = q.split('|').map(z => z[0].toUpperCase() + z.slice(1)).join('|'); } if (q.includes('|')) { let [f, m] = q.split('|'); if (o.odwrotnie && k.includes('|')) [f, m] = [m, f]; f = f.trim(); m = (m || '').trim(); return o.plec === 'f' ? f : o.plec === 'm' ? m : B.obie(f, m, cale[poz - 1] || ' '); } if (zm[kl]) return zm[kl]; braki.push(k); return '[' + k + ']'; });
    t = t.replace(/(^\s*|[.!?]\s*\n\s*|\n\s*\n\s*)([a-ząćęłńóśźż])/g, (c, a, z) => a + z.toUpperCase()).replace(/([.!?]\s+)([a-ząćęłńóśźż])/g, (c, a, z) => a + z.toUpperCase()); return { tekst: t.replace(/[ \t]{2,}/g, ' ').trim(), braki };
  };
  const bez = s => s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); B.bez = bez;
  /* kolejność: dokładny skrót, początek skrótu, słowo w treści; przy remisie częściej używane */
  B.szukaj = (frazy, q, ile = 8) => { q = bez(q.trim()); return frazy.map((f, i) => { const s = bez(f.short || ''), w = bez(f.text.replace(/\{[^}]*\}/g, ' ') + ' ' + (f.tags || []).join(' ') + ' ' + (f.subject || '')); const p = !q ? 1 : s === q ? 4 : s.startsWith(q) ? 3 : w.split(/[^a-z0-9]+/).some(x => x.startsWith(q)) ? 2 : w.includes(q) ? 1 : 0; return [p, f.used || 0, -i, f]; }).filter(x => x[0]).sort((a, b) => b[0] - a[0] || b[1] - a[1] || b[2] - a[2]).slice(0, ile).map(x => x[3]); };
  /* rdzeń słowa bez typowej końcówki, żeby „leniwy” znalazło też „leniwa” i „leniwego” */
  B.rdzen = s => { s = s.toLowerCase().trim(); if (/\*$/.test(s)) return s.slice(0, -1); if (/^(zawsze|nigdy)$/.test(s) || s.includes(' ')) return s; const r = s.replace(/(iego|iemu|ego|emu|ymi|imi|ych|ich|ość|ości|ie|ym|im|ą|ę|y|i|a|e|o|u)$/, ''); return r.length > 2 ? r : s; };
  B.ryzykowne = (tekst, slowa) => { const w = [], r = slowa.map(s => s.toLowerCase().trim()).filter(Boolean).flatMap(s => /^leni/.test(s) ? ['leniw', 'lenist', 'leń', 'leni'] : [B.rdzen(s)]); const re = /[a-ząćęłńóśźż]+/gi; let m; while ((m = re.exec(tekst))) { const x = m[0].toLowerCase(); if (r.some(q => !q.includes(' ') && (q.length < 4 || /^(zawsze|nigdy|leń)$/.test(q) ? x === q : x.startsWith(q)))) w.push([m.index, m[0].length]); } r.filter(q => q.includes(' ')).forEach(q => { const l = tekst.toLowerCase(); for (let i = l.indexOf(q); i >= 0; i = l.indexOf(q, i + q.length)) w.push([i, q.length]); }); return w.sort((a, b) => a[0] - b[0]).filter((x, i, a) => !i || x[0] >= a[i - 1][0] + a[i - 1][1]); };
  /* kategorie: pochwala, wskazowka, zacheta, informacja */
  B.ton = (kat, sa) => { const n = k => kat.filter(x => x === k).length, u = []; if (sa && kat.length && !n('pochwala') && n('wskazowka')) u.push('pochwala'); if (n('wskazowka') > 3) u.push('duzo'); return u; };
  /* ocena opisowa: wybrane poziomy (0–2) obszarów → jeden wzór tekstu. Imię tylko w pierwszym zdaniu i co trzecim następnym */
  B.opis = (obszary, poziomy, zaimek) => obszary.filter(o => o.texts[poziomy[o.id]]).map((o, i) => { const t = o.texts[poziomy[o.id]].trim(); return i % 3 === 0 ? '{imię} ' + t : (zaimek || '') + t; }).join(' ');
  if (typeof module !== 'undefined' && module.exports) module.exports = B; else g.FB = B;
})(typeof window !== 'undefined' ? window : globalThis);
