/* node tools/test.js – odmiana imion, formy, podpowiedzi, ton */
'use strict';
const I = require('../js/imiona.js'), B = require('../js/frazy.js'); let ile = 0, bad = 0; const eq = (a, b, n) => { ile++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('BŁĄD ' + n + ': ' + JSON.stringify(a) + ' zamiast ' + JSON.stringify(b)); } };
const F = `Anna Anny Annie Annę Anno
Ola Oli Oli Olę Olu
Ala Ali Ali Alę Alu
Kasia Kasi Kasi Kasię Kasiu
Hania Hani Hani Hanię Haniu
Julia Julii Julii Julię Julio
Maria Marii Marii Marię Mario
Natalia Natalii Natalii Natalię Natalio
Stefania Stefanii Stefanii Stefanię Stefanio
Zofia Zofii Zofii Zofię Zofio
Maja Mai Mai Maję Maju
Alicja Alicji Alicji Alicję Alicjo
Patrycja Patrycji Patrycji Patrycję Patrycjo
Weronika Weroniki Weronice Weronikę Weroniko
Olga Olgi Oldze Olgę Olgo
Iga Igi Idze Igę Igo
Marta Marty Marcie Martę Marto
Magda Magdy Magdzie Magdę Magdo
Barbara Barbary Barbarze Barbarę Barbaro
Michalina Michaliny Michalinie Michalinę Michalino
Gabriela Gabrieli Gabrieli Gabrielę Gabrielo
Urszula Urszuli Urszuli Urszulę Urszulo
Ewa Ewy Ewie Ewę Ewo
Róża Róży Róży Różę Różo
Justyna Justyny Justynie Justynę Justyno
Beata Beaty Beacie Beatę Beato
Zuzanna Zuzanny Zuzannie Zuzannę Zuzanno
Oliwia Oliwii Oliwii Oliwię Oliwio
Nicole Nicole Nicole Nicole Nicole
Noemi Noemi Noemi Noemi Noemi`, M = `Jan Jana Janowi Jana Janie
Marek Marka Markowi Marka Marku
Bartek Bartka Bartkowi Bartka Bartku
Paweł Pawła Pawłowi Pawła Pawle
Michał Michała Michałowi Michała Michale
Piotr Piotra Piotrowi Piotra Piotrze
Kacper Kacpra Kacprowi Kacpra Kacprze
Aleksander Aleksandra Aleksandrowi Aleksandra Aleksandrze
Jakub Jakuba Jakubowi Jakuba Jakubie
Kuba Kuby Kubie Kubę Kubo
Antoni Antoniego Antoniemu Antoniego Antoni
Jerzy Jerzego Jerzemu Jerzego Jerzy
Ignacy Ignacego Ignacemu Ignacego Ignacy
Tomasz Tomasza Tomaszowi Tomasza Tomaszu
Maciej Macieja Maciejowi Macieja Macieju
Staś Stasia Stasiowi Stasia Stasiu
Dawid Dawida Dawidowi Dawida Dawidzie
Hubert Huberta Hubertowi Huberta Hubercie
Ernest Ernesta Ernestowi Ernesta Erneście
Kamil Kamila Kamilowi Kamila Kamilu
Dominik Dominika Dominikowi Dominika Dominiku
Wojciech Wojciecha Wojciechowi Wojciecha Wojciechu
Oskar Oskara Oskarowi Oskara Oskarze
Szymon Szymona Szymonowi Szymona Szymonie
Hugo Hugona Hugonowi Hugona Hugo
Mieszko Mieszka Mieszkowi Mieszka Mieszku
Feliks Feliksa Feliksowi Feliksa Feliksie
Oliwier Oliwiera Oliwierowi Oliwiera Oliwierze
Franciszek Franciszka Franciszkowi Franciszka Franciszku`;
[[F, 'f'], [M, 'm']].forEach(([t, p]) => t.split('\n').forEach(w => { const l = w.split(' '); eq(Object.values(I.odmien(l[0], p)), l, l[0]); })); eq(I.odmien('Kuba', '').c, 'Kubie', 'Kuba bez formy'); eq(I.odmien('Anna Maria', 'f').c, 'Annie Marii', 'dwa imiona'); eq(I.odmien('X-Æ', 'm').c, 'X-Æ', 'nietypowe imię bez zmian'); eq(I.odmien('', '').m, '', 'puste');
const w = '{imię}, teza jest ciekaw{a|a}. {imię!}, zrobił{a|} to sam{a|} i był{aś|eś} dzieln{a|y}.', P = (t, o) => B.podstaw(t, o).tekst;
eq(P(w, { imie: 'Ola', plec: 'f' }), 'Ola, teza jest ciekawa. Olu, zrobiła to sama i byłaś dzielna.', 'forma żeńska'); eq(P(w, { imie: 'Jan', plec: 'm' }), 'Jan, teza jest ciekawa. Janie, zrobił to sam i byłeś dzielny.', 'forma męska'); eq(P('zrobił{a|} dzieln{a|y} {jej} {ona}', { imie: 'Sasza' }), 'Zrobił(a) dzielny(-a) jego/jej on(a)', 'bez formy'); eq(P('Praca{ła} {łaś}', { plec: 'f' }), 'Pracała łaś', 'skróty'); eq(P('ciekaw{y|a}', { plec: 'f', odwrotnie: true }), 'Ciekawa', 'odwrócona kolejność');
eq(P('Dla {imię:kogo}. daję {imię:komu} książkę', { imie: 'Iga', plec: 'f' }), 'Dla Igi. Daję Idze książkę', 'przypadki'); eq(P('{imię!}', { imie: 'Xavier', plec: 'm', odmiana: { w: 'Ksawery', d: '' } }), 'Ksawery', 'poprawka ręczna'); eq(B.podstaw('Nieobecności: {daty}, {przedmiot}', { zmienne: { przedmiot: 'chemia' } }), { tekst: 'Nieobecności: [daty], chemia', braki: ['daty'] }, 'pola do uzupełnienia'); eq(P('{she} did {her} best', { plec: 'm' }), 'He did his best', 'angielski');
const fr = [{ short: 'brawo', text: 'Świetna praca' }, { short: 'teza', text: 'Ciekawa teza' }, { short: 'tempo', text: 'Dobre tempo', used: 5 }, { short: 'zad', text: 'Zadanie z tezą', used: 9 }]; eq(B.szukaj(fr, 'te').map(f => f.short), ['tempo', 'teza', 'zad'], 'podpowiedzi'); eq(B.szukaj(fr, 'teza')[0].short, 'teza', 'dokładny skrót'); eq(B.szukaj(fr, 'swie')[0].short, 'brawo', 'bez polskich znaków'); eq(B.szukaj(fr, '').length, 4, 'puste szukanie');
const R = (t, s) => B.ryzykowne(t, s).map(([i, n]) => t.slice(i, i + n)); eq(R('Leniwa, leniwy, lenistwo i lenia. Zawsze! Zawszeć.', ['zawsze', 'leniwy']), ['Leniwa', 'leniwy', 'lenistwo', 'lenia', 'Zawsze'], 'słowa ryzykowne'); eq(R('To beznadziejne, on nie potrafi czytać', ['beznadziejny', 'nie potrafi']), ['beznadziejne', 'nie potrafi'], 'formy i dwa słowa'); eq(R('Głupia uwaga', ['głupi']), ['Głupia'], 'głupi'); eq(R('Dobra praca', []), [], 'nic'); eq([B.ton(['wskazowka'], 1), B.ton(['pochwala', 'wskazowka'], 1), B.ton(Array(4).fill('wskazowka').concat('pochwala'), 1)], [['pochwala'], [], ['duzo']], 'ton');
eq(B.podstaw(B.opis([{ id: 'a', texts: ['czyta płynnie.', '', ''] }, { id: 'b', texts: ['pisze ładnie.', 'x', ''] }, { id: 'c', texts: ['liczy.', '', ''] }], { a: 0, b: 0 }), { imie: 'Ola', plec: 'f' }).tekst, 'Ola czyta płynnie. Pisze ładnie.', 'ocena opisowa');
{ const X = require('../js/paczki.js'), znane = /^(imię|imię!|name|data|date|sprawa|daty|termin|zadania|podpis|matter|dates|time|tasks|signature)$/; for (const j of ['pl', 'en']) for (const id in X.P[j]) { const l = X.lista(j, id); eq(new Set(l.map(f => f.short)).size, l.length, 'różne skróty ' + id); l.forEach(f => { (f.text.match(/\{[^}|]*\}/g) || []).forEach(z => eq(znane.test(z.slice(1, -1)), true, 'pole ' + z)); for (const plec of ['f', 'm', '']) { const t = P(f.text, { imie: 'Ola', plec }); eq(/[{}|]|\(\)|  /.test(t), false, f.short + ': ' + t); } }); } eq(P(X.lista('pl', 'ogolne').find(f => f.short === 'pomysl').text, { plec: 'm' }).includes('rozwinąłeś'), true, 'rozwinąłeś'); }
console.log(bad ? `BŁĘDY: ${bad} z ${ile}` : `Wszystko w porządku (${ile})`); process.exit(bad ? 1 : 0);
