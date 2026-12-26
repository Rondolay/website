/**
 * The song of the first screen: three notes, and each is a window into a real match.
 * A note is [x and y of its tip, width, up, down], counted from the beak: x in --w (the way to the right edge), y in --t.
 * All three are one outline, so that one film shines through them.
 */
type Note = [x: number, y: number, w: number, up: number, down: number];
type Song = [Note, Note, Note];

const at = (x: number, y: number) => `calc(var(--bx) + ${x.toFixed(3)}*var(--w)) calc(var(--by) + ${y.toFixed(3)}*var(--t))`;
function outline(notes: Song) {
  const tips = notes.map(([x, y]) => at(x, y));
  const around = notes.flatMap(([x, y, w, up, down], i) => [tips[i], at(x + w, y - up), at(x + w, y + down), tips[i]]);
  return `polygon(${[...around, tips[1], tips[0]].join(',')})`;
}

const none: Note = [0, 0, 0, 0, 0];
const grow = ([x, y, ...size]: Note, by: number) => [x, y, ...size.map((v) => v * by)] as Note;
/** The beak shuts, the notes vanish, and they come out again one after the other. */
function sing(name: string, [a, b, c]: Song) {
  const steps: [number, Song, string][] = [
    [0, [a, b, c], 'ease-in'],
    [14, [none, none, none], 'ease-out'],
    [30, [grow(a, 1.25), a, none], 'ease-out'],
    [50, [a, grow(b, 1.2), b], 'cubic-bezier(.2,.8,.3,1)'],
    [80, [a, b, grow(c, 1.05)], 'ease-in-out'],
    [100, [a, b, c], 'linear'],
  ];
  return `@keyframes ${name}{${steps.map(([p, notes, ease]) => `${p}%{clip-path:${outline(notes)};animation-timing-function:${ease}}`).join('')}}`;
}

const wide: Song = [
  [0, 0, 0.08, 0.085, 0.03],
  [0.1, -0.01, 0.145, 0.16, 0.055],
  [0.265, -0.03, 1.05, 1.2, 0.36],
];
const upright: Song = [
  [0, 0, 0.08, 0.11, 0.06],
  [0.1, -0.01, 0.13, 0.2, 0.11],
  [0.25, -0.03, 1.05, 1.75, 0.74],
];
/** The notes when the film fills the screen. It has as many corners as the others, so that one can turn into the other. */
const open = `polygon(${[...Array(3).fill('-60% 66%,110% -125%,110% 165%,-60% 66%'), '-60% 66%', '-60% 66%'].join(',')})`;

export const songCss =
  `.win{clip-path:${outline(wide)}}@media(max-width:860px),(max-aspect-ratio:1/1){.win{clip-path:${outline(upright)}}}` +
  `@keyframes open{to{clip-path:${open}}}${sing('sing-wide', wide)}${sing('sing-upright', upright)}`;
