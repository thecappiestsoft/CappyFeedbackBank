# CappyFeedbackBank – bank komentarzy i ocen opisowych

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyFeedbackBank na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappyfeedbackbank/)

**Aplikacja: https://app.cappysoft.pl/CappyFeedbackBank/**

Narzędzie dla nauczyciela. Budujesz komentarz z gotowych fraz, a imię i końcówki same dopasowują się do ucznia lub uczennicy.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Komentarz:** wpisz `/` i skrót, naciśnij Enter i fraza jest na miejscu. Ctrl+Enter kopiuje gotowy tekst.
- **Odmiana:** „Brawo, Olu!”, „włożyłaś”, „włożyłeś”. Odmianę imienia można poprawić, a formy zapisać razem: „włożyłeś(-aś)”.
- **Podpowiedzi:** aplikacja zaznacza słowa, które mogą zaboleć, puste pola i frazy użyte już u tej osoby.
- **Frazy:** gotowe paczki, własne frazy i wymiana paczek plikiem z innymi nauczycielami.
- **Ocena opisowa:** wybierasz poziom w każdym obszarze, poprawiasz tekst i drukujesz dla jednej osoby albo całej klasy.
- **Historia:** co i komu już napisano, z zapisem do CSV.

## Dane

Komentarze i listy klas zostają w przeglądarce na tym komputerze. Nic nie jest wysyłane. Na inny komputer przenosi się je plikiem, który można zabezpieczyć hasłem.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyFeedbackBank/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
