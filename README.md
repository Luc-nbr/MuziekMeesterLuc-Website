# MuziekMeesterLuc

De website voor **muziekmeesterluc.nl**: liedjes om mee te spelen, lesplannen en digitaal lesmateriaal voor muziekles op de basisschool.

Gebouwd met [Next.js](https://nextjs.org) (App Router, TypeScript) en [Motion](https://motion.dev) voor de animaties. De site wordt als statische website geëxporteerd, zodat je hem gratis op GitHub Pages kunt hosten.

## Wat zit erin

| Onderdeel | Wat het doet |
|---|---|
| Hero | Titel die woord voor woord binnenkomt, foto in een ademende vorm met parallax, zwevende noten, een mini-speler met equalizer en cijfers die optellen |
| Golvende notenbalk | Een levende notenbalk: tik een noot aan (of toets A t/m K), hij springt, geeft een ring en er stijgt een noot uit de gitaar op |
| Lint | Schuin lint met thema's dat eindeloos voorbij schuift |
| Mijn muziek | Je eigen singles met hoes, draaiende plaat, Apple Music-speler en knoppen naar Apple Music, YouTube Music en Spotify |
| Liedjes | Melodieën die oplichten terwijl ze spelen, zodat de klas kan meespelen |
| Lesplannen | Filter per groep met animatie, open een les in een venster en print hem uit |
| Speelhoek | Boomwhacker-klavier en een ritmemaker met voorbeeldbeats |
| Over Luc en Contact | Foto's, korte bio en een contactformulier dat je mailprogramma opent |

Bezoekers die op hun apparaat "minder beweging" hebben ingesteld, krijgen een rustige versie zonder animaties.

## Projectstructuur

```
app/            layout, pagina, stijlen (globals.css) en sitemap
components/     alle onderdelen van de pagina (Hero, Staff, Songs, Lessons, ...)
content/data.ts alle liedjes en lesplannen
lib/            geluid (Web Audio), noten en de gedeelde 'noot geraakt'-bus
public/         foto's, singlehoezen, logo en app-iconen, CNAME en robots.txt
```

## Inhoud aanpassen

Alle liedjes, singles en lesplannen staan in **`content/data.ts`**.

**Nieuwe single:** zet de hoes (vierkant, bijv. 600×600) in `public/img/singles` en voeg bovenaan `SINGLES` een blok toe. De nummers `appleAlbum` en `appleTrack` haal je uit de Apple Music-link van het nummer: `music.apple.com/nl/album/…/<appleAlbum>?i=<appleTrack>`. De bovenste single in de lijst wordt als nieuwste getoond.

**Nieuw liedje:** voeg een blok toe aan `LIEDJES`:

```ts
{
  titel: 'Mijn liedje',
  info: 'Luc · groep 3–6',
  tempo: 100,
  melodie: 'C D E C | E F G:2',
  audio: '/muziek/mijn-liedje.mp3', // optioneel: eigen opname in public/muziek
}
```

Zo schrijf je de melodie:

- `C D E F G A B` zijn de noten, `C'` is de hoge do en `G,` de lage sol
- `:2` is twee tellen, `:.5` een halve tel en `_` een rust
- `|` zet een maatstreep

**Nieuw lesplan:** voeg een blok toe aan `LESPLANNEN`. Gebruik bij `groep` `'1-2'`, `'3-4'`, `'5-6'` of `'7-8'` en bij `kleur` een noot (`C` tot `B`). Met `pdf: '/materiaal/les.pdf'` verschijnt er een downloadknop (zet het bestand in `public/materiaal`).

**Teksten en foto's:** de bio staat in `components/About.tsx`, het e-mailadres in `components/Contact.tsx` en de hero-teksten in `components/Hero.tsx`. Foto's staan in `public/img`. Het logo is een speelse cartoongitaar in `public/img/logo/logo-gitaar.webp` (twee andere varianten staan ernaast als `-alt2` en `-alt3`). De naam naast het logo staat in drie kleuren: *Muziek* blauw, *Meester* donkerblauw en *Luc* oranje (in de footer lichtblauw, wit en geel); dat regel je in `components/Logo.tsx` en de klassen `.wm1`–`.wm3` in `app/globals.css`. Het logo met tekst als losse afbeelding staat in `public/img/logo/logo-met-tekst.png`; de favicon en app-iconen (`favicon-48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) staan in `public/`.

## Lokaal werken

```bash
npm install
```

```bash
npm run dev
```

Open daarna http://localhost:3000. Met `npm run build` maak je de statische site in de map `out/`.

## Online zetten op muziekmeesterluc.nl

De workflow in `.github/workflows/deploy.yml` bouwt en publiceert de site automatisch bij elke push naar `main`.

1. Ga in GitHub naar *Settings → Pages* en kies bij *Source* voor **GitHub Actions**.
2. Het bestand `public/CNAME` bevat al `muziekmeesterluc.nl`.
3. Zet bij je domeinregistrar deze DNS-records:
   - `A`-records voor `@` naar `185.199.108.153`, `185.199.109.153`, `185.199.110.153` en `185.199.111.153`
   - een `CNAME`-record voor `www` naar `<jouw-github-gebruikersnaam>.github.io`
4. Zet *Enforce HTTPS* aan zodra GitHub het certificaat heeft aangemaakt.

Liever Vercel? Importeer de repository daar; het werkt zonder extra instellingen.
