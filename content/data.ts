/*
  MuziekMeesterLuc: alle inhoud van de site staat in dit bestand.
  Iets toevoegen? Kopieer een blok tussen { } en pas de tekst aan.
  Zie README.md voor uitleg.
*/
import type { NoteName } from '@/lib/notes';

export type Liedje = {
  titel: string;
  info: string;
  tempo: number;
  /** noten met spaties, maten met |. C' = hoge do, G, = lage sol, :2 = twee tellen, _ = rust */
  melodie: string;
  /** optioneel: eigen opname in /public, bv. '/muziek/liedje.mp3' */
  audio?: string;
};

export type Lesplan = {
  titel: string;
  groep: '1-2' | '3-4' | '5-6' | '7-8';
  thema: string;
  duur: number;
  kleur: NoteName;
  kort: string;
  doel: string;
  materiaal: string[];
  stappen: string[];
  tip?: string;
  /** optioneel: download in /public, bv. '/materiaal/les.pdf' */
  pdf?: string;
};

export const LIEDJES: Liedje[] = [
  {
    titel: 'Vader Jacob',
    info: 'Traditioneel · groep 1–6 · ook als canon',
    tempo: 100,
    melodie: 'C D E C | C D E C | E F G:2 | E F G:2 | G:.5 A:.5 G:.5 F:.5 E C | G:.5 A:.5 G:.5 F:.5 E C | C G, C:2 | C G, C:2'
  },
  {
    titel: 'Altijd is Kortjakje ziek',
    info: 'Traditioneel · groep 1–4',
    tempo: 104,
    melodie: 'C C G G | A A G:2 | F F E E | D D C:2 | G G F F | E E D:2 | G G F F | E E D:2 | C C G G | A A G:2 | F F E E | D D C:2'
  },
  {
    titel: 'Ode aan de vreugde',
    info: 'Ludwig van Beethoven · groep 5–8',
    tempo: 112,
    melodie: 'E E F G | G F E D | C C D E | E:1.5 D:.5 D:2 | E E F G | G F E D | C C D E | D:1.5 C:.5 C:2'
  },
  {
    titel: 'Jingle Bells (refrein)',
    info: 'James Lord Pierpont · groep 3–8',
    tempo: 120,
    melodie: 'E E E:2 | E E E:2 | E G C:1.5 D:.5 | E:4 | F F F:1.5 F:.5 | F E E E:.5 E:.5 | E D D E | D:2 G:2'
  }
];

export const LESPLANNEN: Lesplan[] = [
  {
    titel: 'Hoog en laag op de toonladder-trap',
    groep: '1-2', thema: 'Luisteren', duur: 20,
    kleur: 'C',
    kort: 'Kleuters lopen, hurken en springen mee met hoge en lage tonen.',
    doel: 'De leerlingen horen het verschil tussen hoge en lage tonen en laten dat zien met hun lichaam.',
    materiaal: ['Speelhoek-klavier op het digibord', 'Ruimte om te bewegen'],
    stappen: [
      'Speel op het klavier een lage C en een hoge C. Vraag: welke klinkt als een beer, welke als een vogeltje?',
      'Afspraak: lage toon = hurken, hoge toon = op je tenen staan. Speel losse tonen door elkaar.',
      'Speel de hele toonladder omhoog. De kinderen “klimmen” langzaam mee van hurken naar staan.',
      'Laat een kind zelf op het digibord spelen. De groep beweegt mee.',
      'Afsluiting: zing samen do-re-mi omhoog en weer omlaag, met handen op de juiste hoogte.'
    ],
    tip: 'Gebruik de kleuren van het klavier: “de rode is laag, de rode aan het eind is hoog”.'
  },
  {
    titel: 'Alle kleuren zingen',
    groep: '1-2', thema: 'Zingen', duur: 20,
    kleur: 'F',
    kort: 'Kortjakje zingen met kleurkaarten en gebaren.',
    doel: 'De leerlingen zingen een kort lied mee en volgen de melodie aan de hand van kleuren.',
    materiaal: ['Liedje “Altijd is Kortjakje ziek” op deze site', 'Gekleurde kaarten of papiertjes in de boomwhacker-kleuren'],
    stappen: [
      'Luister samen naar het liedje en kijk mee naar de oplichtende bolletjes.',
      'Zing de eerste regel na, zin voor zin.',
      'Deel kleurkaarten uit. Wie een kleur heeft, steekt die omhoog als de kleur oplicht.',
      'Zing het hele lied terwijl de kaarten omhoog gaan.',
      'Wissel de kaarten en zing nog een keer.'
    ],
    tip: 'Begin langzaam: zet een vinger op het bolletje dat oplicht, zo blijft iedereen bij.'
  },
  {
    titel: 'Ritme-estafette met bodypercussie',
    groep: '3-4', thema: 'Ritme', duur: 30,
    kleur: 'D',
    kort: 'Klappen, stampen en tikken: een ritme gaat de kring rond.',
    doel: 'De leerlingen houden een vaste maat vast en spelen een eenvoudig ritme na.',
    materiaal: ['Ritmemaker uit de Speelhoek', 'Een kring'],
    stappen: [
      'Start de ritmemaker op 80 slagen per minuut met alleen de basdrum. Iedereen stampt mee op de tel.',
      'Voeg de klap toe op tel 2 en 4. Groep stampt én klapt.',
      'Estafette: kind 1 bedenkt een ritme van vier tellen, de buurman doet het na en verzint een nieuw ritme.',
      'Lukt het? Zet het tempo een stapje hoger.',
      'Afsluiten met een groepsritme: de ene helft stampt, de andere helft klapt.'
    ],
    tip: 'Laat kinderen die het spannend vinden eerst nadoen voordat ze zelf iets bedenken.'
  },
  {
    titel: 'Welk instrument hoor je?',
    groep: '3-4', thema: 'Luisteren', duur: 40,
    kleur: 'A',
    kort: 'Peter en de wolf: elk personage heeft een eigen instrument.',
    doel: 'De leerlingen herkennen vier instrumenten aan hun klank en koppelen ze aan een personage.',
    materiaal: ['Opname van “Peter en de wolf” (Prokofjev)', 'Plaatjes van de fluit, hobo, klarinet en hoorn'],
    stappen: [
      'Vertel kort het verhaal. Elk dier en elke persoon heeft een eigen instrument.',
      'Laat de vier thema’s los horen: vogel (fluit), eend (hobo), kat (klarinet), wolf (hoorns).',
      'Raadspel: speel een fragment. Wie het instrument weet, wijst het plaatje aan.',
      'Luister een langer stuk. De kinderen steken het juiste plaatje op als hun personage klinkt.',
      'Nabespreken: welk instrument vond je het mooist en waarom?'
    ],
    tip: 'Laat de kinderen bij elk dier een gebaar bedenken, dan onthouden ze de klank beter.'
  },
  {
    titel: 'Boomwhacker-orkest: Vader Jacob',
    groep: '5-6', thema: 'Instrumenten', duur: 45,
    kleur: 'G',
    kort: 'Samen een melodie spelen waarin iedereen één toon heeft.',
    doel: 'De leerlingen spelen hun eigen toon op het juiste moment en spelen het lied samen als canon.',
    materiaal: ['Boomwhackers (C tot C) of het Speelhoek-klavier', 'Liedje “Vader Jacob” op het digibord'],
    stappen: [
      'Verdeel de boomwhackers. Elk kind zoekt bij het liedje op welke kleur van hem of haar is.',
      'Speel het liedje af. Iedereen tikt mee als de eigen kleur oplicht.',
      'Zet het afspelen uit en speel zelf, met een dirigent die de maat aangeeft.',
      'Splits de klas in twee groepen en speel het lied als canon: groep 2 start na twee maten.',
      'Terugblik: wat was lastig, wat ging goed?'
    ],
    tip: 'Geen boomwhackers? Laat de kinderen bij hun kleur gaan staan en zingen, of tikken op tafel.'
  },
  {
    titel: 'Componeer je eigen beat',
    groep: '7-8', thema: 'Componeren', duur: 45,
    kleur: 'B',
    kort: 'In tweetallen een beat bouwen met de digitale ritmemaker.',
    doel: 'De leerlingen maken een eigen ritmepatroon en leggen uit hoe het is opgebouwd.',
    materiaal: ['Chromebooks of tablets met deze site', 'Koptelefoons (optioneel)'],
    stappen: [
      'Laat de voorbeeldbeat “Pop” horen. Waar hoor je de bas, de snare en de hihat?',
      'Bespreek de tellen: 8 vakjes zijn 4 tellen met steeds een “en” ertussen.',
      'Tweetallen bouwen een eigen beat. Eis: minimaal drie instrumenten en een vast tempo.',
      'Geef de beat een naam en schrijf het patroon over op papier (x = slag, – = stil).',
      'Presentatie: een paar tweetallen spelen hun beat, de klas klapt het ritme van de klap mee.'
    ],
    tip: 'Daag snelle groepen uit om een beat te maken die past bij een liedje dat ze kennen.'
  }
];

/* ---------- EIGEN MUZIEK ----------
   Singles van Muziek Meester Luc. Nieuwe release? Zet de hoes in public/img/singles
   en voeg een blok toe (nieuwste bovenaan). apple = link naar het nummer op Apple Music.
*/
export type Single = {
  titel: string;
  datum: string; // JJJJ-MM-DD
  duur: string;
  genre: string;
  hoes: string;
  apple: string;
  /** id's voor de Apple Music-speler: album en nummer */
  appleAlbum: string;
  appleTrack: string;
};

export const ARTIEST = {
  naam: 'Muziek Meester Luc',
  apple: 'https://music.apple.com/nl/artist/muziek-meester-luc/1813228514',
  youtube: 'https://www.youtube.com/channel/UCUqone8cadKISEW_BwoXS3A',
  spotify: 'https://open.spotify.com/search/Muziek%20Meester%20Luc',
};

export const SINGLES: Single[] = [
  {
    titel: 'Hey waar gaan we heen!',
    datum: '2026-06-15',
    duur: '3:02',
    genre: 'Kindermuziek · Dance',
    hoes: '/img/singles/hey-waar-gaan-we-heen.jpg',
    apple: 'https://music.apple.com/nl/album/hey-waar-gaan-we-heen/6780252239?i=6780252240',
    appleAlbum: '6780252239',
    appleTrack: '6780252240',
  },
  {
    titel: 'Welkom Sint en Piet!',
    datum: '2025-11-21',
    duur: '1:38',
    genre: 'Kindermuziek · Rock',
    hoes: '/img/singles/welkom-sint-en-piet.jpg',
    apple: 'https://music.apple.com/nl/album/welkom-sint-en-piet/1855423036?i=1855423037',
    appleAlbum: '1855423036',
    appleTrack: '1855423037',
  },
  {
    titel: 'Spet, spet, spat!',
    datum: '2025-09-11',
    duur: '2:12',
    genre: 'Kindermuziek',
    hoes: '/img/singles/spet-spet-spat.jpg',
    apple: 'https://music.apple.com/nl/album/spet-spet-spat/1839585183?i=1839585184',
    appleAlbum: '1839585183',
    appleTrack: '1839585184',
  },
  {
    titel: 'Eindelijk Zomer',
    datum: '2025-07-04',
    duur: '2:18',
    genre: 'Kindermuziek',
    hoes: '/img/singles/eindelijk-zomer.jpg',
    apple: 'https://music.apple.com/nl/album/eindelijk-zomer/1824594849?i=1824594850',
    appleAlbum: '1824594849',
    appleTrack: '1824594850',
  },
  {
    titel: 'Hé Ho Okido',
    datum: '2025-05-12',
    duur: '1:09',
    genre: 'Kindermuziek',
    hoes: '/img/singles/he-ho-okido.jpg',
    apple: 'https://music.apple.com/nl/album/h%C3%A9-ho-okido/1813480869?i=1813480870',
    appleAlbum: '1813480869',
    appleTrack: '1813480870',
  },
];
