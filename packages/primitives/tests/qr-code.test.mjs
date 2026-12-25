import test from 'node:test';
import assert from 'node:assert/strict';
import { encodeQrCode } from '../dist/state/qr-code.js';

test('encodeQrCode returns null for empty input', () => {
	assert.equal(encodeQrCode(''), null);
});

test('encodeQrCode generates valid ISO/IEC 18004 structural patterns across versions and EC levels', () => {
	const matrix = encodeQrCode('https://westbrook.github.io/en-reve/', { errorCorrection: 'M' });
	assert.ok(matrix);
	assert.equal(matrix.errorCorrection, 'M');
	assert.equal(matrix.size, 17 + matrix.version * 4);
	assert.equal(matrix.modules.length, matrix.size);
	assert.ok(matrix.modules.every(row => row.length === matrix.size));

	// Verify 7x7 finder patterns at all three corners.
	const checkFinder = (top, left) => {
		for (let r = 0; r < 7; r++) {
			for (let c = 0; c < 7; c++) {
				const expected = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
				assert.equal(matrix.modules[top + r][left + c], expected, `finder (${top + r},${left + c})`);
			}
		}
	};
	checkFinder(0, 0);
	checkFinder(0, matrix.size - 7);
	checkFinder(matrix.size - 7, 0);

	// Verify dark module at (4*version + 9, 8).
	assert.equal(matrix.modules[4 * matrix.version + 9][8], true);

	// Verify alternating timing patterns along row 6 and column 6.
	for (let i = 8; i < matrix.size - 8; i++) {
		assert.equal(matrix.modules[6][i], i % 2 === 0);
		assert.equal(matrix.modules[i][6], i % 2 === 0);
	}

	// Verify deterministic single SVG path output.
	assert.ok(matrix.path.startsWith('M0 0h7v1h-7z'));
	assert.deepEqual(encodeQrCode('https://westbrook.github.io/en-reve/', { errorCorrection: 'M' }), matrix);
});

test('encodeQrCode scales versions for UTF-8 payloads and EC levels, and rejects oversized input', () => {
	const short = encodeQrCode('hello', { errorCorrection: 'L' });
	const high = encodeQrCode('hello', { errorCorrection: 'H' });
	assert.equal(short.version, 1);
	assert.equal(high.version, 1);
	assert.notEqual(short.path, high.path);

	const longUtf8 = 'En Rêve — '.repeat(14); // multi-byte UTF-8 > 140 bytes -> version >= 7 (tests version bits)
	const large = encodeQrCode(longUtf8, { errorCorrection: 'M' });
	assert.ok(large.version >= 7);
	assert.equal(large.size, 17 + large.version * 4);

	assert.throws(() => encodeQrCode('x'.repeat(400), { errorCorrection: 'M' }), RangeError);
	assert.throws(() => encodeQrCode('abc', { errorCorrection: 'X' }), RangeError);
});
