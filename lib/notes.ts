export type NoteName = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';

export const NOTES: Record<string, { f: number; c: NoteName; label: string }> = {
  'G,': { f: 196.0, c: 'G', label: 'G' },
  C: { f: 261.63, c: 'C', label: 'C' },
  D: { f: 293.66, c: 'D', label: 'D' },
  E: { f: 329.63, c: 'E', label: 'E' },
  F: { f: 349.23, c: 'F', label: 'F' },
  G: { f: 392.0, c: 'G', label: 'G' },
  A: { f: 440.0, c: 'A', label: 'A' },
  B: { f: 493.88, c: 'B', label: 'B' },
  "C'": { f: 523.25, c: 'C', label: 'C' },
};

export const SCALE = ['C', 'D', 'E', 'F', 'G', 'A', 'B', "C'"] as const;
export const SOLFA = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
export const KEYS = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k'];

export const noteColor = (n: string) => `var(--n${NOTES[n]?.c ?? 'G'})`;

export type Tok = { n: string; beats: number };
export function parseMelody(mel: string): Tok[][] {
  return mel.split('|').map((bar) =>
    bar
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((tok) => {
        const [n, d] = tok.split(':');
        return { n, beats: d ? parseFloat(d) : 1 };
      }),
  );
}

/** index op de notenbalk (0..7) voor een noot, of -1 */
export const scaleIndex = (n: string) => (n === 'G,' ? 4 : (SCALE as readonly string[]).indexOf(n));
