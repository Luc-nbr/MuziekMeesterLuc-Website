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
content/        alle teksten, liedjes, lesplannen en singles (JSON)
lib/            geluid (Web Audio), noten en de gedeelde 'noot geraakt'-bus
cms/            het beheer voor cms.muziekmeesterluc.nl
public/         foto's, singlehoezen, logo en app-iconen, CNAME en robots.txt
```

## Inhoud aanpassen

Alle inhoud staat in vier bestanden in `content/`:

| Bestand | Wat erin staat |
|---|---|
| `teksten.json` | Alle teksten en de twee grote foto's: hero, lint, tegels, koppen en intro's, Over Luc, contact (met e-mailadres) en footer |
| `lesplannen.json` | De lesplannen |
| `liedjes.json` | De meespeel-liedjes |
| `singles.json` | Je eigen singles en de links naar Apple Music, YouTube en Spotify |

`content/data.ts` leest ze in. Je bewerkt ze het makkelijkst via het beheer (hieronder), maar het mag ook direct in de bestanden.

### Beheer op cms.muziekmeesterluc.nl

Het beheer is een aparte site in de map `cms/` (gemaakt met [Sveltia CMS](https://sveltiacms.app), gratis). Je bewerkt er teksten, foto's, lesplannen, liedjes en singles via formulieren. Bij **Opslaan** zet het beheer je wijziging als commit op `main` in deze repository; de workflow bouwt de site dan opnieuw en na 1 à 2 minuten staat het live.

**Inloggen:** kies *Sign In Using Access Token*. Het venster heeft een link naar GitHub waar je een token maakt met de juiste rechten; plak die en je bent binnen. De browser onthoudt de token. Alleen mensen met schrijfrechten op deze repository kunnen inloggen.

**Online zetten** (eenmalig, bijvoorbeeld op Netlify, gratis):

1. Maak op [netlify.com](https://www.netlify.com) een nieuwe site via *Import an existing project* en kies deze repository.
2. Zet *Base directory* op `cms`, laat *Build command* leeg en zet *Publish directory* op `cms`. Het bestand `cms/netlify.toml` zorgt dat het beheer alleen opnieuw publiceert als er in `cms/` iets verandert.
3. Voeg onder *Domain management* het domein `cms.muziekmeesterluc.nl` toe.
4. Maak bij je domeinregistrar een `CNAME`-record voor `cms` naar het adres dat Netlify geeft (iets als `jouw-site.netlify.app`).

Cloudflare Pages of Vercel werken ook: wijs ze naar de map `cms` zonder bouwstap.

Wil je inloggen met een knop *Sign In with GitHub* in plaats van een token? Op Netlify kan dat met een GitHub OAuth-app; zie [de uitleg van Sveltia CMS](https://sveltiacms.app/en/docs/backends/github).

**Wat waar komt:** geüploade foto's, hoezen, pdf's en mp3's komen in `public/img`. De velden staan in `cms/config.yml`.

### Melodie schrijven

Bij een liedje schrijf je de melodie zo:

- `C D E F G A B` zijn de noten, `C'` is de hoge do en `G,` de lage sol
- `:2` is twee tellen, `:.5` een halve tel en `_` een rust
- `|` zet een maatstreep

Voorbeeld: `C D E C | E F G:2`. Het eerste liedje in de lijst speelt ook in de speler bovenaan de site.

### Singles

Plak bij een single de link van het nummer op Apple Music (in Apple Music: *Delen > Kopieer link*). De speler op de site haalt de rest uit die link. De volgorde maakt niet uit: de nieuwste single staat vanzelf bovenaan.

### Logo

Het logo is een cartoon van Luc in `public/img/logo/luc-cartoon.webp` (ook als `.png`). Het eerdere gitaarlogo staat er nog naast als `logo-gitaar.webp`, met twee varianten (`-alt2` en `-alt3`); wisselen doe je in `components/Logo.tsx`. De naam naast het logo staat in drie kleuren: *Muziek* blauw, *Meester* donkerblauw en *Luc* oranje (in de footer lichtblauw, wit en geel); dat regel je in `components/Logo.tsx` en de klassen `.wm1`–`.wm3` in `app/globals.css`. Het logo met tekst als losse afbeelding staat in `public/img/logo/logo-met-tekst.png`; de favicon en app-iconen staan in `public/`.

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
