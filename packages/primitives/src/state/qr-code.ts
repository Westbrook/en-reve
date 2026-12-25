/**
 * Pure, zero-dependency ISO/IEC 18004 QR Code encoder (UTF-8 byte mode, versions 1–10).
 * Deterministic across Node SSR and browsers with no DOM or global state.
 */

export type QrErrorCorrection = 'L' | 'M' | 'Q' | 'H';

export interface QrEncodeOptions {
	/** Error correction level: L (~7%), M (~15%, default), Q (~25%), H (~30%). */
	errorCorrection?: QrErrorCorrection;
}

export interface QrMatrix {
	readonly version: number;
	readonly size: number;
	readonly errorCorrection: QrErrorCorrection;
	readonly modules: readonly (readonly boolean[])[];
	/** Single SVG path combining all dark modules in module coordinates (0..size). */
	readonly path: string;
}

// ISO/IEC 18004 Table 9: [totalDataCodewords, ecCodewordsPerBlock, group1Blocks, group1Data, group2Blocks, group2Data]
type VersionSpec = readonly [number, number, number, number, number, number];

const VERSION_SPECS: Readonly<Record<QrErrorCorrection, readonly VersionSpec[]>> = {
	L: [
		[19, 7, 1, 19, 0, 0],
		[34, 10, 1, 34, 0, 0],
		[55, 15, 1, 55, 0, 0],
		[80, 20, 1, 80, 0, 0],
		[108, 26, 1, 108, 0, 0],
		[136, 18, 2, 68, 0, 0],
		[156, 20, 2, 78, 0, 0],
		[194, 24, 2, 97, 0, 0],
		[232, 30, 2, 116, 0, 0],
		[274, 18, 2, 68, 2, 69],
	],
	M: [
		[16, 10, 1, 16, 0, 0],
		[28, 16, 1, 28, 0, 0],
		[44, 26, 1, 44, 0, 0],
		[64, 18, 2, 32, 0, 0],
		[86, 24, 2, 43, 0, 0],
		[108, 16, 4, 27, 0, 0],
		[124, 18, 4, 31, 0, 0],
		[154, 22, 2, 38, 2, 39],
		[182, 22, 3, 36, 2, 37],
		[216, 26, 4, 43, 1, 44],
	],
	Q: [
		[13, 13, 1, 13, 0, 0],
		[22, 22, 1, 22, 0, 0],
		[34, 18, 2, 17, 0, 0],
		[48, 26, 2, 24, 0, 0],
		[62, 18, 2, 15, 2, 16],
		[76, 24, 4, 19, 0, 0],
		[88, 18, 2, 14, 4, 15],
		[110, 22, 4, 18, 2, 19],
		[132, 20, 4, 16, 4, 17],
		[154, 24, 6, 19, 2, 20],
	],
	H: [
		[9, 17, 1, 9, 0, 0],
		[16, 28, 1, 16, 0, 0],
		[26, 22, 2, 13, 0, 0],
		[36, 16, 4, 9, 0, 0],
		[46, 22, 2, 11, 2, 12],
		[60, 28, 4, 15, 0, 0],
		[66, 26, 4, 13, 1, 14],
		[86, 26, 4, 14, 2, 15],
		[100, 24, 4, 12, 4, 13],
		[122, 28, 6, 15, 2, 16],
	],
};

// ISO/IEC 18004 Annex E: alignment pattern center coordinates for versions 1–10.
const ALIGNMENT_CENTERS: readonly (readonly number[])[] = [
	[],
	[6, 18],
	[6, 22],
	[6, 26],
	[6, 30],
	[6, 34],
	[6, 22, 38],
	[6, 24, 42],
	[6, 26, 46],
	[6, 28, 50],
];

// Format indicator bits (ISO/IEC 18004 Table 12): L=01, M=00, Q=11, H=10.
const EC_FORMAT_BITS: Readonly<Record<QrErrorCorrection, number>> = { L: 1, M: 0, Q: 3, H: 2 };

// GF(256) with primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11d).
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
{
	let x = 1;
	for (let i = 0; i < 255; i++) {
		GF_EXP[i] = x;
		GF_LOG[x] = i;
		x <<= 1;
		if (x & 0x100) x ^= 0x11d;
	}
	for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255]!;
}

function gfMul(a: number, b: number): number {
	return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a]! + GF_LOG[b]!]!;
}

function rsGenerator(degree: number): Uint8Array {
	let poly = new Uint8Array([1]);
	for (let i = 0; i < degree; i++) {
		const next = new Uint8Array(poly.length + 1);
		const root = GF_EXP[i]!;
		for (let j = 0; j < poly.length; j++) {
			next[j]! ^= poly[j]!;
			next[j + 1]! ^= gfMul(poly[j]!, root);
		}
		poly = next;
	}
	return poly;
}

function rsRemainder(data: Uint8Array, ecCount: number): Uint8Array {
	const gen = rsGenerator(ecCount);
	const rem = new Uint8Array(ecCount);
	for (const byte of data) {
		const factor = byte ^ rem[0]!;
		rem.copyWithin(0, 1);
		rem[ecCount - 1] = 0;
		if (factor !== 0) {
			for (let j = 0; j < ecCount; j++) rem[j]! ^= gfMul(gen[j + 1]!, factor);
		}
	}
	return rem;
}

function encodeFormatBits(ec: QrErrorCorrection, mask: number): number {
	const data = (EC_FORMAT_BITS[ec] << 3) | mask;
	let rem = data << 10;
	for (let i = 14; i >= 10; i--) {
		if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
	}
	return ((data << 10) | rem) ^ 0x5412;
}

function encodeVersionBits(version: number): number {
	let rem = version << 12;
	for (let i = 17; i >= 12; i--) {
		if ((rem >>> i) & 1) rem ^= 0x1f25 << (i - 12);
	}
	return (version << 12) | rem;
}

function encodeDataBytes(utf8: Uint8Array, version: number, totalDataCodewords: number): Uint8Array {
	const bits: number[] = [];
	const pushBits = (val: number, len: number) => {
		for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
	};
	// Byte mode indicator (0100) + character count (8 bits for versions 1–9, 16 bits for version 10).
	pushBits(0b0100, 4);
	pushBits(utf8.length, version <= 9 ? 8 : 16);
	for (const b of utf8) pushBits(b, 8);
	const maxBits = totalDataCodewords * 8;
	const terminator = Math.min(4, maxBits - bits.length);
	for (let i = 0; i < terminator; i++) bits.push(0);
	while (bits.length % 8 !== 0) bits.push(0);
	const out = new Uint8Array(totalDataCodewords);
	const written = bits.length / 8;
	for (let i = 0; i < written; i++) {
		let byte = 0;
		for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b]!;
		out[i] = byte;
	}
	for (let i = written, pad = 0; i < totalDataCodewords; i++, pad++) {
		out[i] = pad % 2 === 0 ? 0xec : 0x11;
	}
	return out;
}

function interleaveCodewords(data: Uint8Array, spec: VersionSpec): Uint8Array {
	const [, ecCount, g1Blocks, g1Data, g2Blocks, g2Data] = spec;
	const dataBlocks: Uint8Array[] = [];
	const ecBlocks: Uint8Array[] = [];
	let offset = 0;
	for (let i = 0; i < g1Blocks; i++) {
		const block = data.subarray(offset, offset + g1Data);
		offset += g1Data;
		dataBlocks.push(block);
		ecBlocks.push(rsRemainder(block, ecCount));
	}
	for (let i = 0; i < g2Blocks; i++) {
		const block = data.subarray(offset, offset + g2Data);
		offset += g2Data;
		dataBlocks.push(block);
		ecBlocks.push(rsRemainder(block, ecCount));
	}
	const maxData = Math.max(g1Data, g2Data);
	const out = new Uint8Array(data.length + (g1Blocks + g2Blocks) * ecCount);
	let cursor = 0;
	for (let i = 0; i < maxData; i++) {
		for (const block of dataBlocks) if (i < block.length) out[cursor++] = block[i]!;
	}
	for (let i = 0; i < ecCount; i++) {
		for (const block of ecBlocks) out[cursor++] = block[i]!;
	}
	return out;
}

function maskBit(mask: number, r: number, c: number): boolean {
	switch (mask) {
		case 0: return (r + c) % 2 === 0;
		case 1: return r % 2 === 0;
		case 2: return c % 3 === 0;
		case 3: return (r + c) % 3 === 0;
		case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
		case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
		case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
		default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
	}
}

function penaltyScore(grid: boolean[][], size: number): number {
	let score = 0;
	// Rule 1: 5+ consecutive same-color modules in row/col.
	for (let r = 0; r < size; r++) {
		let runColor = grid[r]![0]!, runLen = 1;
		for (let c = 1; c < size; c++) {
			if (grid[r]![c] === runColor) {
				runLen++;
				if (runLen === 5) score += 3;
				else if (runLen > 5) score += 1;
			} else { runColor = grid[r]![c]!; runLen = 1; }
		}
	}
	for (let c = 0; c < size; c++) {
		let runColor = grid[0]![c]!, runLen = 1;
		for (let r = 1; r < size; r++) {
			if (grid[r]![c] === runColor) {
				runLen++;
				if (runLen === 5) score += 3;
				else if (runLen > 5) score += 1;
			} else { runColor = grid[r]![c]!; runLen = 1; }
		}
	}
	// Rule 2: 2x2 blocks of same color.
	for (let r = 0; r < size - 1; r++) {
		for (let c = 0; c < size - 1; c++) {
			const v = grid[r]![c];
			if (v === grid[r]![c + 1] && v === grid[r + 1]![c] && v === grid[r + 1]![c + 1]) score += 3;
		}
	}
	// Rule 3: finder-like 1:1:3:1:1 patterns with 4-module light margin.
	const matchFinder = (line: boolean[]) => {
		for (let i = 0; i <= size - 11; i++) {
			const a = line[i] && !line[i + 1] && line[i + 2] && line[i + 3] && line[i + 4] && !line[i + 5] && line[i + 6] && !line[i + 7] && !line[i + 8] && !line[i + 9] && !line[i + 10];
			const b = !line[i] && !line[i + 1] && !line[i + 2] && !line[i + 3] && line[i + 4] && !line[i + 5] && line[i + 6] && line[i + 7] && line[i + 8] && !line[i + 9] && line[i + 10];
			if (a || b) score += 40;
		}
	};
	for (let r = 0; r < size; r++) matchFinder(grid[r]!);
	const colBuf = new Array<boolean>(size);
	for (let c = 0; c < size; c++) {
		for (let r = 0; r < size; r++) colBuf[r] = grid[r]![c]!;
		matchFinder(colBuf);
	}
	// Rule 4: dark module balance deviation from 50%.
	let dark = 0;
	for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (grid[r]![c]) dark++;
	const k = Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size));
	score += k * 10;
	return score;
}

function buildMatrix(version: number, ec: QrErrorCorrection, codewords: Uint8Array): boolean[][] {
	const size = 17 + version * 4;
	const grid: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
	const reserved: boolean[][] = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
	const setFn = (r: number, c: number, dark: boolean) => {
		if (r >= 0 && r < size && c >= 0 && c < size) {
			grid[r]![c] = dark;
			reserved[r]![c] = true;
		}
	};

	// Finder patterns + 1-module separators.
	const drawFinder = (top: number, left: number) => {
		for (let r = -1; r <= 7; r++) {
			for (let c = -1; c <= 7; c++) {
				const inOuter = r >= 0 && r <= 6 && c >= 0 && c <= 6;
				const dark = inOuter && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
				setFn(top + r, left + c, dark);
			}
		}
	};
	drawFinder(0, 0);
	drawFinder(0, size - 7);
	drawFinder(size - 7, 0);

	// Alignment patterns (versions 2–10).
	const centers = ALIGNMENT_CENTERS[version - 1]!;
	for (const cr of centers) {
		for (const cc of centers) {
			if (reserved[cr]![cc]) continue;
			for (let dr = -2; dr <= 2; dr++) {
				for (let dc = -2; dc <= 2; dc++) {
					const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
					setFn(cr + dr, cc + dc, dark);
				}
			}
		}
	}

	// Timing patterns.
	for (let i = 8; i < size - 8; i++) {
		if (!reserved[6]![i]) setFn(6, i, i % 2 === 0);
		if (!reserved[i]![6]) setFn(i, 6, i % 2 === 0);
	}

	// Reserve format info strips + fixed dark module.
	for (let i = 0; i < 9; i++) {
		if (!reserved[8]![i]) setFn(8, i, false);
		if (!reserved[i]![8]) setFn(i, 8, false);
	}
	for (let i = 0; i < 8; i++) {
		if (!reserved[8]![size - 1 - i]) setFn(8, size - 1 - i, false);
		if (!reserved[size - 1 - i]![8]) setFn(size - 1 - i, 8, false);
	}
	setFn(size - 8, 8, true);

	// Version info (versions 7–10).
	if (version >= 7) {
		const bits = encodeVersionBits(version);
		for (let i = 0; i < 18; i++) {
			const dark = Boolean((bits >>> i) & 1);
			const a = Math.floor(i / 3);
			const b = size - 11 + (i % 3);
			setFn(a, b, dark);
			setFn(b, a, dark);
		}
	}

	// Place interleaved data + EC codewords in upward/downward 2-column zigzag.
	let bitIndex = 0;
	const totalBits = codewords.length * 8;
	for (let right = size - 1; right >= 1; right -= 2) {
		if (right === 6) right = 5;
		const upward = ((right + 1) & 2) === 0;
		for (let step = 0; step < size; step++) {
			const r = upward ? size - 1 - step : step;
			for (let dx = 0; dx < 2; dx++) {
				const c = right - dx;
				if (reserved[r]![c]) continue;
				const dark = bitIndex < totalBits ? Boolean((codewords[bitIndex >>> 3]! >>> (7 - (bitIndex & 7))) & 1) : false;
				grid[r]![c] = dark;
				bitIndex++;
			}
		}
	}

	const writeFormat = (target: boolean[][], mask: number) => {
		const bits = encodeFormatBits(ec, mask);
		for (let i = 0; i <= 5; i++) target[8]![i] = Boolean((bits >>> (14 - i)) & 1);
		target[8]![7] = Boolean((bits >>> 8) & 1);
		target[8]![8] = Boolean((bits >>> 7) & 1);
		target[7]![8] = Boolean((bits >>> 6) & 1);
		for (let i = 9; i < 15; i++) target[14 - i]![8] = Boolean((bits >>> (14 - i)) & 1);
		for (let i = 0; i < 8; i++) target[8]![size - 1 - i] = Boolean((bits >>> i) & 1);
		for (let i = 8; i < 15; i++) target[size - 15 + i]![8] = Boolean((bits >>> i) & 1);
	};

	// Evaluate all 8 masks and keep the lowest-penalty result.
	let bestGrid = grid;
	let bestPenalty = Infinity;
	for (let mask = 0; mask < 8; mask++) {
		const candidate = grid.map((row, r) => row.map((v, c) => (reserved[r]![c] ? v : v !== maskBit(mask, r, c))));
		writeFormat(candidate, mask);
		const score = penaltyScore(candidate, size);
		if (score < bestPenalty) {
			bestPenalty = score;
			bestGrid = candidate;
		}
	}
	return bestGrid;
}

/** Merge contiguous horizontal dark runs into one crisp SVG path string. */
function modulesToPath(modules: readonly (readonly boolean[])[]): string {
	const parts: string[] = [];
	for (let r = 0; r < modules.length; r++) {
		const row = modules[r]!;
		let c = 0;
		while (c < row.length) {
			if (!row[c]) { c++; continue; }
			const start = c;
			while (c < row.length && row[c]) c++;
			parts.push(`M${start} ${r}h${c - start}v1h-${c - start}z`);
		}
	}
	return parts.join('');
}

/**
 * Encode a UTF-8 string into an ISO/IEC 18004 QR Code matrix (versions 1–10).
 * Returns null for empty input; throws RangeError if the UTF-8 payload exceeds version 10 capacity.
 */
export function encodeQrCode(value: string, options: QrEncodeOptions = {}): QrMatrix | null {
	if (typeof value !== 'string' || value.length === 0) return null;
	const errorCorrection: QrErrorCorrection = options.errorCorrection ?? 'M';
	const specs = VERSION_SPECS[errorCorrection];
	if (!specs) throw new RangeError(`Unsupported QR error correction level: ${String(errorCorrection)}.`);
	const utf8 = new TextEncoder().encode(value);
	let version = 0;
	let spec: VersionSpec | undefined;
	for (let v = 1; v <= specs.length; v++) {
		const candidate = specs[v - 1]!;
		const headerBytes = v <= 9 ? 2 : 3; // 4-bit mode + 8/16-bit count + 4-bit terminator fits in 2 or 3 bytes
		if (utf8.length + headerBytes <= candidate[0]) {
			version = v;
			spec = candidate;
			break;
		}
	}
	if (!spec) {
		throw new RangeError(`QR payload (${utf8.length} UTF-8 bytes) exceeds version 10 capacity for error correction level ${errorCorrection}.`);
	}
	const data = encodeDataBytes(utf8, version, spec[0]);
	const codewords = interleaveCodewords(data, spec);
	const grid = buildMatrix(version, errorCorrection, codewords);
	const modules = Object.freeze(grid.map(row => Object.freeze(row)));
	return Object.freeze({
		version,
		size: grid.length,
		errorCorrection,
		modules,
		path: modulesToPath(modules),
	});
}
