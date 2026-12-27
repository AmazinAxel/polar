// The Snowboard v2 view of /keybinds: where each key sits, and which layer has it
// Positions: snowboard pcb/ergogen/config.yaml, the same as SW1-18 on the PCB; trackpad: docs/pcb.md § Key geometry
// Layers: v1's conifer/src/keymap.h fitted to 36 keys, plus NAV. v2 has no firmware yet: when it does, its keymap is the truth
import { MODS, chord, labels, rows, type Cell, type Chord } from './keybinds';

// Each half as it reads on the board: three rows of 5, then the thumbs. NONE: nothing there
// Bits of the index are the held layer keys: 1 SYM, 2 NUM, 3 both (NAV)
export const HOLDS = ['SYM', 'NUM'];
const layers: [left: string[], right: string[]][] = [
	[
		['q w e r t', 'a s d f g', 'z x c v b', 'Alt SYM Super'],
		['y u i o p', 'h j k l Shift', 'n m , . /', 'space NUM Ctrl']
	], [
		['! @ # $ %', 'esc tab backspace enter |', '\\ ; < > `', 'Alt SYM Super'],
		['^ & * - +', '( ) { } =', "[ ] _ \" '", 'space NUM Ctrl']
	], [
		['f1 f2 f3 f4 f5', 'left down up right f11', 'f6 f7 f8 f9 f10', 'Alt SYM Super'],
		['f12 7 8 9 -', '* 4 5 6 =', '/ 1 2 3 .', '0 NUM Ctrl']
	], [
		['power bright- bright+ NONE NONE', 'mute vol- vol+ NONE NONE', 'NONE NONE NONE NONE NONE', 'Alt SYM Super'],
		['print ins del NONE caps', 'home pgdn pgup end Shift', 'NONE NONE NONE NONE NONE', 'NONE NUM Ctrl']
	]
];

function cell(key: string): Cell {
	if (key === 'NONE') return { id: '', label: '' };
	if (HOLDS.includes(key)) return { id: key, label: key };
	const { mods, ids, caps } = chord(key);
	return { id: ids[0], label: key === 'backspace' ? 'Bksp' : caps[caps.length - 1], shift: mods === 'Shift' };
}
// By layer: the left half's 18 keys, then the right's
export const cells = layers.map((halves) => halves.flat().flatMap((row) => row.split(' ').map(cell)));
export const SHIFT_AT = cells[0].findIndex((c) => c.id === 'Shift');

// Millimeters from the pinky's bottom key, y down; the left half, outer to inner. The right one is the same PCB flipped
const COLUMNS = [0, 8.93, 14.59, 8.93, 6.66]; // how far up each column is
const THUMBS = [[39.46, 12.69, 0], [58.71, 13.83, 10], [77.37, 18.93, 23]];
const PAD = { x: 107, y: -3, turn: 23, w: 40, h: 43 };
const CAP = { w: 17, h: 16.5 };
// The board's box: from the pinky's cap to the trackpad's corner, and the same again after a gap
const LEFT = -CAP.w / 2, TOP = -34 - COLUMNS[2] - CAP.h / 2, BOTTOM = 30;
const WIDTH = 2 * (134 - LEFT) + 6, HEIGHT = BOTTOM - TOP;

export const ratio = WIDTH / HEIGHT;
type Box = { x: number; y: number; turn: number; w: number; h: number };
const flip = (b: Box): Box => ({ ...b, x: WIDTH + 2 * LEFT - b.x, turn: -b.turn });
const css = ({ x, y, turn, w, h }: Box) =>
	`left: ${(x - w / 2 - LEFT) / WIDTH * 100}%; top: ${(y - h / 2 - TOP) / HEIGHT * 100}%; width: ${w / WIDTH * 100}%; height: ${h / HEIGHT * 100}%; rotate: ${turn}deg`;

const half: Box[][] = [
	...[2, 1, 0].map((row) => COLUMNS.map((up, col) => ({ x: col * 17.5, y: -row * 17 - up, turn: 0, ...CAP }))),
	THUMBS.map(([x, y, turn]) => ({ x, y, turn, ...CAP }))
];
// In the order of the cells: the right half's rows start at its inner column
export const places = [...half.flat(), ...half.flatMap((row) => row.map(flip).reverse())].map(css);
export const pads = [PAD, flip(PAD)].map(css);

// How to press a chord: modifiers, and the layer keys to hold. Base first; then a key that types the shifted character by itself
export type Spot = { mods: string; held: number };
const on = (held: number, id: string, shift: boolean) => cells[held].some((c) => c.id === id && !!c.shift === shift);
export function spot(c: Chord): Spot {
	const held = [0, 1, 2, 3];
	if (!on(0, c.ids[0], false) && c.ids.length === 1 && c.mods.includes('Shift')) {
		const typed = held.find((h) => on(h, c.ids[0], true));
		if (typed !== undefined) return { mods: MODS.filter((m) => m !== 'Shift' && c.mods.includes(m)).join('+'), held: typed };
	}
	const plain = held.find((h) => c.ids.every((id) => on(h, id, false)));
	if (plain === undefined) throw new Error(`snowboard: no key for "${c.caps.join('+')}"`);
	return { mods: c.mods, held: plain };
}
export const holding = (held: number) => HOLDS.filter((_, i) => held & (1 << i));

// Every key of the normal board has to be somewhere
for (const [id] of rows.flat()) spot({ mods: '', ids: [id], caps: [labels.get(id)!] });
