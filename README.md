# MuziekMeesterLuc

De website voor **muziekmeesterluc.nl**: liedjes om mee te spelen, lesplannen en digitaal lesmateriaal voor muziekles op de basisschool.

Het is een statische site (HTML, CSS en JavaScript) zonder build-stap of database. Je kunt hem dus overal hosten, bijvoorbeeld gratis op GitHub Pages.

## Wat zit erin

| Onderdeel | Wat het doet |
|---|---|
| Notenbalk (bovenaan) | Acht noten in boomwhacker-kleuren. Klik erop of speel met de toetsen A t/m K |
| Liedjes | Melodieën die oplichten terwijl ze spelen, zodat de klas kan meespelen |
| Lesplannen | Filter per groep, open een les en print hem uit |
| Speelhoek | Boomwhacker-klavier en een ritmemaker met voorbeeldbeats |
| Over Luc en Contact | Foto's, korte bio en een contactformulier dat je mailprogramma opent |

## Inhoud aanpassen

Alle liedjes en lesplannen staan in **`js/data.js`**. Je hoeft geen andere code aan te raken.

**Nieuw liedje:** kopieer een blok in `LIEDJES` en pas het aan:

```js
{
  titel: 'Mijn liedje',
  info: 'Luc · groep 3–6',
  tempo: 100,
  melodie: 'C D E C | E F G:2',
  audio: 'muziek/mijn-liedje.mp3'   // optioneel: een eigen opname
}
```

Zo schrijf je de melodie:

- `C D E F G A B` zijn de noten, `C'` is de hoge do en `G,` de lage sol
- `:2` is twee tellen, `:.5` een halve tel en `_` een rust
- `|` zet een maatstreep

**Nieuw lesplan:** kopieer een blok in `LESPLANNEN`. Gebruik bij `groep` `'1-2'`, `'3-4'`, `'5-6'` of `'7-8'` en bij `kleur` een noot (`C` tot `B`). Met `pdf: 'materiaal/les.pdf'` verschijnt er een downloadknop.

Eigen mp3's en pdf's zet je in een map `muziek/` of `materiaal/` naast `index.html`.

**Teksten en foto's:** de bio, het e-mailadres (`hallo@muziekmeesterluc.nl`) en de foto's staan in `index.html`. Het e-mailadres komt ook voor in `js/main.js`. De foto's staan in `img/` in twee formaten (600 en 1000 px breed, jpg en webp).

## Lokaal bekijken

```bash
python3 -m http.server 8000
```

Open daarna http://localhost:8000.

## Online zetten met GitHub Pages en muziekmeesterluc.nl

1. Ga in GitHub naar *Settings → Pages* en kies de branch met de site, map `/ (root)`.
2. Het bestand `CNAME` bevat al `muziekmeesterluc.nl`.
3. Zet bij je domeinregistrar deze DNS-records:
   - `A`-records voor `@` naar `185.199.108.153`, `185.199.109.153`, `185.199.110.153` en `185.199.111.153`
   - een `CNAME`-record voor `www` naar `<jouw-github-gebruikersnaam>.github.io`
4. Zet *Enforce HTTPS* aan zodra GitHub het certificaat heeft aangemaakt.
