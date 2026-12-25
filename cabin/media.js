// Images and videos in this repo must not say where or with what they were taken. The build stops on one that does;
// scripts/optimize-media.sh strips them. `bun cabin/media.js [file...]` checks by hand (no args: everything)
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const DIRS = ['static', 'src', 'cabin', 'borealis/imgs', 'borealis/static', 'borealis/src'];
const MEDIA = /\.(avif|gif|hei[cf]|jpe?g|png|tiff?|webp|m4v|mov|mp4|mkv|webm)$/i;

// Block names, spelled out in the file whatever its format
const EVERYWHERE = {
	'ns.adobe.com/xap/': 'XMP', '<x:xmpmeta': 'XMP', 'application/rdf+xml': 'XMP', 'XML:com.adobe.xmp': 'XMP',
	'Photoshop 3.0\0': 'IPTC',
	'Raw profile type': 'Exif',
	'com.apple.quicktime.location': 'location', LOCATION: 'location'
};
const IN_BOXES = { '\xa9xyz': 'location', 'loci\0\0\0\0': 'location', gpmd: 'GPS track', mebx: 'metadata track', camm: 'metadata track' };

// How to show the picture: orientation, resolution, chroma position
const SHOW = [0x112, 0x11a, 0x11b, 0x128, 0x213];

/** Whether the Exif data at `at` holds anything more than that. @param {Buffer} b @param {number} at */
function tells(b, at) {
	const head = b.toString('latin1', at, at + 4), le = head === 'II*\0';
	if (!le && head !== 'MM\0*') return false;
	const u16 = (/** @type {number} */ i) => (i + 2 > b.length ? 0 : le ? b.readUInt16LE(i) : b.readUInt16BE(i));
	const ifd = at + (at + 8 > b.length ? 0 : le ? b.readUInt32LE(at + 4) : b.readUInt32BE(at + 4));
	for (let n = u16(ifd), i = ifd + 2; n > 0; n--, i += 12) if (!SHOW.includes(u16(i))) return true;
	return false;
}

/** What `b` still tells about where, when or with what it was made. @param {Buffer} b @returns {string[]} */
export function metadata(b) {
	const found = new Set();
	/** @param {Buffer} part @param {Record<string, string>} names */
	const search = (part, names) => {
		for (const [bytes, what] of Object.entries(names)) if (part.includes(Buffer.from(bytes, 'latin1'))) found.add(what);
	};
	search(b, EVERYWHERE);
	const each = (/** @type {string} */ bytes, /** @type {(at: number) => void} */ f) => {
		for (let i = -1; (i = b.indexOf(bytes, i + 1, 'latin1')) >= 0; ) f(i);
	};
	const exif = (/** @type {number} */ at) => void (tells(b, at) && found.add('Exif'));
	each('Exif\0\0', (i) => exif(i + 6));
	const tag = (/** @type {number} */ i) => b.toString('latin1', i, i + 4);

	if (tag(4) === 'ftyp') { // AVIF, HEIC, MP4, MOV: boxes, all but the pictures themselves
		for (let i = 0; i + 8 <= b.length; ) {
			let size = b.readUInt32BE(i);
			if (size === 1 && i + 16 <= b.length) size = Number(b.readBigUInt64BE(i + 8));
			if (size < 8) size = b.length - i;
			if (tag(i + 4) !== 'mdat') {
				const box = b.subarray(i, i + size);
				search(box, IN_BOXES);
				if (/infe[^]{8,10}Exif/.test(box.toString('latin1'))) for (const h of ['II*\0', 'MM\0*']) each(h, exif);
			}
			i += size;
		}
	} else if (tag(0) === '\x89PNG') {
		for (let i = 8; i + 8 <= b.length; i += b.readUInt32BE(i) + 12) if (tag(i + 4) === 'eXIf') exif(i + 8);
	} else if (tag(0) === 'RIFF') { // WebP
		for (let i = 12; i + 8 <= b.length; i += 8 + b.readUInt32LE(i + 4) + (b.readUInt32LE(i + 4) & 1)) {
			if (tag(i) === 'EXIF') exif(i + 8);
			if (tag(i) === 'XMP ') found.add('XMP');
		}
	} else if (tag(0) === 'II*\0' || tag(0) === 'MM\0*') found.add('TIFF tags');
	else if (b.includes('ftypmp4') || b.includes('ftypisom')) found.add('video'); // a motion photo's
	return [...found];
}

/** "file: what" for each file that still has something. @param {string[]} [files] */
export function checkMedia(files) {
	files ??= DIRS.flatMap((d) => readdirSync(join(root, d), { recursive: true }).map((f) => join(d, String(f))));
	return files.filter((f) => MEDIA.test(f)).flatMap((f) => {
		const found = metadata(readFileSync(resolve(root, f)));
		return found.length ? [`${f}: ${found.join(', ')}`] : [];
	});
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
	const bad = checkMedia(process.argv.length > 2 ? process.argv.slice(2).map((f) => resolve(f)) : undefined);
	if (bad.length) {
		console.error(`metadata left, run scripts/optimize-media.sh:\n${bad.join('\n')}`);
		process.exit(1);
	}
}
