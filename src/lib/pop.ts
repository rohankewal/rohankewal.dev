// Catppuccin accent hues as Tailwind classes, for icon tiles and dots. Written
// out in full so Tailwind's scanner sees every class name.
export type Tone = 'blue' | 'mauve' | 'peach' | 'green' | 'pink' | 'teal' | 'yellow' | 'sky';

/** Tinted square behind an icon: a wash of the hue, the icon in the hue. */
export const tile: Record<Tone, string> = {
	blue: 'bg-ctp-blue/12 text-ctp-blue',
	mauve: 'bg-ctp-mauve/12 text-ctp-mauve',
	peach: 'bg-ctp-peach/12 text-ctp-peach',
	green: 'bg-ctp-green/14 text-ctp-green',
	pink: 'bg-ctp-pink/16 text-ctp-pink',
	teal: 'bg-ctp-teal/14 text-ctp-teal',
	yellow: 'bg-ctp-yellow/16 text-ctp-yellow',
	sky: 'bg-ctp-sky/14 text-ctp-sky'
};

/** Solid dot in the hue. */
export const dot: Record<Tone, string> = {
	blue: 'bg-ctp-blue',
	mauve: 'bg-ctp-mauve',
	peach: 'bg-ctp-peach',
	green: 'bg-ctp-green',
	pink: 'bg-ctp-pink',
	teal: 'bg-ctp-teal',
	yellow: 'bg-ctp-yellow',
	sky: 'bg-ctp-sky'
};

export const cycle: Tone[] = ['blue', 'mauve', 'peach', 'green', 'pink', 'teal'];

export function toneAt(i: number): Tone {
	return cycle[i % cycle.length];
}
