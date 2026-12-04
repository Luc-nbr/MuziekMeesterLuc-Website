/*
  MuziekMeesterLuc: alle inhoud staat in de JSON-bestanden in deze map
  (teksten.json, liedjes.json, lesplannen.json, singles.json).
  Je bewerkt ze het makkelijkst via het beheer op /admin. Dit bestand leest ze in
  en zet ze om naar wat de onderdelen van de site nodig hebben.
*/
import type { NoteName } from '@/lib/notes';
import teksten from './teksten.json';
import liedjesData from './liedjes.json';
import lesplannenData from './lesplannen.json';
import singlesData from './singles.json';

export type Liedje = {
  titel: string;
  info: string;
  tempo: number;
  /** noten met spaties, maten met |. C' = hoge do, G, = lage sol, :2 = twee tellen, _ = rust */
  melodie: string;
  /** optioneel: eigen opname, bv. '/muziek/liedje.mp3' */
  audio?: string;
};

export type Groep = '1-2' | '3-4' | '5-6' | '7-8';

export type Lesplan = {
  titel: string;
  groep: Groep;
  thema: string;
  duur: number;
  kleur: NoteName;
  kort: string;
  doel: string;
  materiaal: string[];
  stappen: string[];
  tip?: string;
  /** optioneel: download, bv. '/materiaal/les.pdf' */
  pdf?: string;
};

export type Single = {
  titel: string;
  datum: string; // JJJJ-MM-DD
  duur: string;
  genre: string;
  hoes: string;
  /** link naar het nummer op Apple Music */
  apple: string;
  /** id's voor de Apple Music-speler, uit de link gehaald */
  appleAlbum: string;
  appleTrack: string;
};

export const TEKST = teksten;
export const EMAIL = teksten.contact.email;

export const LIEDJES: Liedje[] = liedjesData.liedjes.filter((l) => l.titel && l.melodie) as Liedje[];

export const LESPLANNEN: Lesplan[] = (lesplannenData.lesplannen as Partial<Lesplan>[])
  .filter((p) => p.titel)
  .map((p) => ({
    ...p,
    materiaal: (p.materiaal ?? []).filter(Boolean),
    stappen: (p.stappen ?? []).filter(Boolean),
    tip: p.tip || undefined,
    pdf: p.pdf || undefined,
  })) as Lesplan[];

export const ARTIEST = singlesData.artiest;

/** Haalt album- en nummer-id uit een Apple Music-link: .../album/naam/<album>?i=<nummer> */
function appleIds(link: string) {
  const m = link.match(/\/(\d+)(?:\?i=(\d+))?/);
  return { appleAlbum: m?.[1] ?? '', appleTrack: m?.[2] ?? '' };
}

/** Singles, nieuwste bovenaan (op datum gesorteerd) */
export const SINGLES: Single[] = (singlesData.singles as Omit<Single, 'appleAlbum' | 'appleTrack'>[])
  .filter((s) => s.titel && s.hoes)
  .map((s) => ({ ...s, datum: String(s.datum).slice(0, 10), ...appleIds(s.apple || '') }))
  .sort((a, b) => b.datum.localeCompare(a.datum));
