'use client';
/* Eén plek die bijhoudt welke noot er geraakt wordt, zodat notenbalk, klavier en toetsenbord samen bewegen. */
import { tone } from './audio';
import { NOTES, SCALE } from './notes';

type Listener = (i: number) => void;
const listeners = new Set<Listener>();

export function onNoteHit(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** speelt noot i (0..7) van de toonladder en laat alle onderdelen meebewegen */
export function hitNote(i: number, sound = true) {
  if (sound) tone(NOTES[SCALE[i]].f);
  listeners.forEach((l) => l(i));
}
