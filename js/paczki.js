/* CappyFeedbackBank – gotowe paczki fraz i obszary oceny opisowej. Wiersz: skrót | kategoria (p pochwała, w wskazówka, z zachęta, i informacja) | tekst */
(function (g) {
  'use strict';
  const K = { p: 'pochwala', w: 'wskazowka', z: 'zacheta', i: 'informacja' }, P = {
    pl: { ogolne: ['Ogólne', '', `brawo#p#Brawo, {imię!}! Widać, ile pracy w to włożył{aś|eś}.
super#p#{imię}, to jest bardzo dobra praca: dokładna i przemyślana.
postep#p#{imię}, od ostatniej pracy zrobił{aś|eś} duży postęp.
pomysl#p#Podoba mi się Twój pomysł. Jest Twój własny i ciekawie go rozwin{ęłaś|ąłeś}.
starannie#p#Praca jest staranna i łatwo się ją czyta.
sam#p#Poradził{aś|eś} sobie sam{a|}, bez podpowiedzi. Tak trzymaj!
polecenie#w#Przeczytaj polecenie jeszcze raz i sprawdź, czy odpowiedział{aś|eś} na każdą jego część.
sprawdz#w#Zostaw sobie pod koniec dwie minuty na sprawdzenie całej pracy.
przyklad#w#Dodaj przykład, który pokaże, o co Ci chodzi.
rozwin#w#Rozwiń tę myśl o jedno lub dwa zdania.
popraw#z#Popraw zaznaczone miejsca i pokaż mi pracę. Chętnie zerknę.
pytaj#z#Jeśli coś jest niejasne, zapytaj. Znajdziemy sposób.
krok#z#Jesteś blisko, {imię!}. Został Ci jeden krok.
termin#i#Poprawę można oddać do: {data}.`], polski: ['Język polski', 'polski', `teza#w#{imię}, teza jest ciekawa. Warto wrócić do niej w zakończeniu.
akap#w#Podziel tekst na akapity: każda nowa myśl zaczyna nowy akapit.
argument#w#Do każdego argumentu dopisz przykład z lektury.
przecinek#w#Przed „że”, „który” i „ponieważ” stawiamy przecinek. Sprawdź te miejsca.
powtorzenia#w#Kilka słów często się powtarza. Poszukaj dla nich zamienników.
styl#p#Masz swój styl. Tekst czyta się z przyjemnością.
slownictwo#p#Świetny dobór słów. Opis działa na wyobraźnię.
cytat#p#Cytat jest trafny i dobrze wpleciony w wypowiedź.
czytaj#z#Przeczytaj swój tekst na głos. Od razu usłyszysz, co poprawić.`], mat: ['Matematyka', 'matematyka', `metoda#p#Wybrał{aś|eś} dobrą metodę i jasno ją zapisał{aś|eś}.
wynik#p#Wynik jest poprawny, a obliczenia łatwo prześledzić.
sprytnie#p#Sprytny sposób, {imię!}! Pokaż go klasie.
zapis#w#Zapisuj kolejne kroki, a nie tylko wynik. Łatwiej wtedy znaleźć pomyłkę.
jednostki#w#Pamiętaj o jednostkach przy wyniku.
rachunek#w#Metoda jest dobra, pomyłka jest w rachunkach. Sprawdź działanie jeszcze raz.
odpowiedz#w#Dopisz odpowiedź całym zdaniem.
rysunek#w#Zrób rysunek pomocniczy. Dużo wyjaśni.
cwicz#z#Zrób jeszcze trzy podobne zadania, a pójdzie Ci szybciej.`], przyroda: ['Przyroda', 'przyroda', `wniosek#w#Wniosek ma odpowiadać na pytanie badawcze. Dopisz jedno zdanie.
obserw#p#Obserwacje są dokładne i dobrze opisane.
pytanie#p#Zadał{aś|eś} świetne pytanie badawcze.
wykres#w#Podpisz osie wykresu i dodaj jednostki.
proba#w#Dodaj próbę kontrolną, żeby było z czym porównać wynik.
zrodlo#w#Podaj, skąd pochodzą informacje.
ciekawosc#z#Widać, że ten temat Cię ciekawi. Poszukaj, co było dalej.`], wych: ['Wychowawcze', 'wychowanie', `pomoc#p#{imię} chętnie pomaga innym w klasie.
wspolpraca#p#{imię} dobrze współpracuje w grupie i słucha innych.
kultura#p#{imię} dba o miłą atmosferę na lekcji.
odwaga#p#{imię} coraz odważniej zabiera głos.
glos#w#{imię} czasem odzywa się bez czekania na swoją kolej. Pracujemy nad tym razem.
spoznienia#w#{imię} spóźnia się na pierwsze lekcje. Ustaliliśmy wspólnie, jak to zmienić.
dogadamy#z#{imię!}, wierzę, że sobie z tym poradzisz.`], rodzic: ['Do rodziców', 'rodzice', `dzien#i#Dzień dobry,
piszę w sprawie: {sprawa}.
nieob#i#{imię} ma nieobecności do wyjaśnienia: {daty}. Proszę o ich usprawiedliwienie.
spotkanie#i#Zapraszam na krótką rozmowę: {termin}. Jeśli to nie pasuje, proszę zaproponować inny termin.
dobrawiesc#p#Mam dobrą wiadomość: {imię} zrobił{a|} w tym miesiącu duży postęp.
zadania#i#{imię} nie oddał{a|} zadań: {zadania}. Można je uzupełnić do: {data}.
wdomu#z#W domu pomoże 10 minut spokojnego czytania dziennie.
pozdrawiam#i#Dziękuję za współpracę i pozdrawiam
{podpis}`] },
    en: { ogolne: ['General', '', `well#p#Well done, {name}! I can see how much work you put in.
great#p#{name}, this is very good work: careful and well thought out.
progress#p#{name}, you have made great progress since your last piece.
idea#p#I like your idea. It is your own and you developed it well.
neat#p#Your work is neat and easy to read.
task#w#Read the task again and check that you answered every part of it.
check#w#Leave two minutes at the end to check your work.
example#w#Add an example to show what you mean.
more#w#Develop this thought with one or two more sentences.
redo#z#Fix the marked places and show me. I will gladly take a look.
ask#z#If something is unclear, just ask. We will find a way.
close#z#You are close, {name}. One more step to go.
deadline#i#You can hand in corrections until: {date}.`], jez: ['Writing', 'English', `thesis#w#Your main idea is interesting. Come back to it in the ending.
para#w#Split the text into paragraphs: one idea, one paragraph.
evidence#w#Support each argument with an example from the text.
repeat#w#A few words repeat often. Look for other words.
voice#p#You have a clear voice. This is a pleasure to read.
words#p#Great choice of words. I could picture the scene.
aloud#z#Read your text aloud. You will hear what to improve.`], mat: ['Maths', 'maths', `method#p#You chose a good method and wrote it down clearly.
smart#p#A smart way to solve it, {name}! Show it to the class.
steps#w#Write down the steps, not only the answer. It is easier to find a slip.
units#w#Remember the units.
slip#w#The method is right, the slip is in the arithmetic. Check it again.
practise#z#Try three more problems like this and it will go faster.`], sci: ['Science', 'science', `observe#p#Your observations are accurate and well described.
question#p#You asked a great research question.
conclude#w#Your conclusion should answer the research question. Add one sentence.
graph#w#Label the axes and add units.
source#w#Say where the information comes from.`], wych: ['Behaviour', 'class life', `helps#p#{name} is happy to help others in class.
team#p#{name} works well in a group and listens to others.
brave#p#{name} speaks up more and more bravely.
turn#w#{name} sometimes speaks out of turn. We are working on it together.
believe#z#{name}, I believe you can do it.`], rodzic: ['To parents', 'parents', `hello#i#Hello,
I am writing about: {matter}.
absent#i#{name} has unexplained absences: {dates}. Please let me know the reason.
meet#i#I would like to invite you for a short talk: {time}. If it does not suit you, please suggest another time.
goodnews#p#I have good news: {name} has made great progress this month. {She|He} can be proud.
missing#i#{name} has not handed in: {tasks}. {She|He} can still do it until: {date}.
regards#i#Thank you and best regards,
{signature}`] }
  };
  /* fraza zaczyna się od „skrót#kategoria#”; kolejne wiersze bez tego początku należą do poprzedniej */
  const lista = (jez, id) => { const [, subject, tekst] = P[jez][id], w = []; tekst.split('\n').forEach(l => { const m = l.match(/^([a-z]+)#([pwzi])#(.*)$/); if (m) w.push({ id: 'g-' + jez + '-' + id + '-' + m[1], short: m[1], cat: K[m[2]], subject, tags: [], text: m[3] }); else w[w.length - 1].text += '\n' + l; }); return w; };
  /* obszary oceny opisowej: samodzielnie | z niewielką pomocą | potrzebuje wsparcia. Zdania są bez podmiotu, imię dodaje program */
  const O = { pl: [['czytanie', 'Czytanie', 'czyta płynnie i rozumie przeczytany tekst.', 'czyta poprawnie, a dłuższe teksty z niewielką pomocą.', 'uczy się czytać ze zrozumieniem. Pomaga codzienne czytanie krótkich tekstów.'], ['pisanie', 'Pisanie', 'pisze starannie i układa ciekawe zdania.', 'pisze coraz staranniej i ćwiczy układanie zdań.', 'ćwiczy kształtne pisanie liter i potrzebuje przy tym spokoju i czasu.'], ['matematyka', 'Matematyka', 'sprawnie liczy i samodzielnie rozwiązuje zadania z treścią.', 'dobrze liczy, a przy zadaniach z treścią korzysta czasem z podpowiedzi.', 'liczy z pomocą przedmiotów i rysunków. Warto ćwiczyć liczenie w codziennych sytuacjach.'], ['swiat', 'Świat wokół nas', 'z ciekawością poznaje przyrodę i dzieli się wiedzą z innymi.', 'chętnie poznaje przyrodę i zadaje pytania.', 'poznaje przyrodę najlepiej przez obserwacje i doświadczenia.'], ['klasa', 'W klasie', 'zgodnie współpracuje i pomaga innym.', 'zwykle dobrze współpracuje, a czekania na swoją kolej jeszcze się uczy.', 'uczy się współpracy w grupie i korzysta przy tym ze wsparcia dorosłych.'], ['samodzielnosc', 'Samodzielność', 'sam{a|} organizuje swoją pracę i kończy ją na czas.', 'pracuje samodzielnie, gdy polecenie jest krótkie i jasne.', 'potrzebuje zachęty, żeby zacząć i dokończyć pracę.']],
    en: [['czytanie', 'Reading', 'reads fluently and understands the text.', 'reads well and needs a little help with longer texts.', 'is learning to read with understanding. Reading short texts every day helps.'], ['pisanie', 'Writing', 'writes neatly and makes interesting sentences.', 'writes more and more neatly and practises making sentences.', 'practises forming letters and needs time and calm for it.'], ['matematyka', 'Maths', 'counts well and solves word problems independently.', 'counts well and sometimes uses hints with word problems.', 'counts with the help of objects and drawings. It is worth practising counting in daily life.'], ['swiat', 'The world around us', 'explores nature with curiosity and shares knowledge with others.', 'likes exploring nature and asks questions.', 'learns about nature best through observation and experiments.'], ['klasa', 'In class', 'cooperates well and helps others.', 'usually cooperates well and is still learning to wait for a turn.', 'is learning to work in a group with support from adults.'], ['samodzielnosc', 'Independence', 'organises work alone and finishes on time.', 'works independently when the task is short and clear.', 'needs encouragement to start and finish work.']] };
  const X = { P, lista, obszary: jez => O[jez].map(([id, name, ...texts]) => ({ id, name, texts })) }; if (typeof module !== 'undefined' && module.exports) module.exports = X; else g.PACZKI = X;
})(typeof window !== 'undefined' ? window : globalThis);
