import assert from 'node:assert/strict';
import test from 'node:test';
import {
	isAbortError,
	openFileWithPicker,
	saveTextWithPicker,
	supportsFileSystemAccess,
	writeTextToHandle,
} from './file-system-access.ts';

function fakeHandle(name, initial = '', { failWrite = false } = {}) {
	let content = initial;
	let aborted = false;
	let closed = false;
	let writes = 0;
	return {
		name,
		get content() { return content; },
		get aborted() { return aborted; },
		get closed() { return closed; },
		get writes() { return writes; },
		async getFile() {
			return new File([content], name, { type: 'application/json' });
		},
		async createWritable() {
			let staged = '';
			return {
				async write(data) {
					writes++;
					if (failWrite) throw new Error('disk full');
					staged += String(data);
				},
				async close() {
					content = staged;
					closed = true;
				},
				async abort() {
					aborted = true;
				},
			};
		},
	};
}

test('supportsFileSystemAccess requires both open and save pickers', () => {
	assert.equal(supportsFileSystemAccess(undefined), false);
	assert.equal(supportsFileSystemAccess(null), false);
	assert.equal(supportsFileSystemAccess({}), false);
	assert.equal(supportsFileSystemAccess({ showOpenFilePicker: async () => [] }), false);
	assert.equal(supportsFileSystemAccess({
		showOpenFilePicker: async () => [],
		showSaveFilePicker: async () => fakeHandle('a.json'),
	}), true);
});

test('isAbortError identifies DOMException and plain AbortError objects', () => {
	assert.equal(isAbortError(new DOMException('cancelled', 'AbortError')), true);
	assert.equal(isAbortError(Object.assign(new Error('cancelled'), { name: 'AbortError' })), true);
	assert.equal(isAbortError(new Error('other')), false);
	assert.equal(isAbortError(null), false);
});

test('openFileWithPicker returns handle and file or undefined on AbortError', async () => {
	const handle = fakeHandle('studio.json', '{"ok":true}');
	const opened = await openFileWithPicker({
		showOpenFilePicker: async () => [handle],
	});
	assert.equal(opened?.handle, handle);
	assert.equal(await opened?.file.text(), '{"ok":true}');

	const cancelled = await openFileWithPicker({
		showOpenFilePicker: async () => { throw new DOMException('cancelled', 'AbortError'); },
	});
	assert.equal(cancelled, undefined);
});

test('saveTextWithPicker writes via picker on first save and in-place when handle is provided', async () => {
	const handle = fakeHandle('draft.json');
	let pickerCalls = 0;
	const view = {
		showSaveFilePicker: async (options) => {
			pickerCalls++;
			assert.equal(options?.suggestedName, 'draft.json');
			return handle;
		},
	};

	const first = await saveTextWithPicker(view, { text: '{"v":1}', suggestedName: 'draft.json' });
	assert.equal(pickerCalls, 1);
	assert.equal(first?.inPlace, false);
	assert.equal(first?.name, 'draft.json');
	assert.equal(handle.content, '{"v":1}');

	const second = await saveTextWithPicker(view, { text: '{"v":2}', suggestedName: 'draft.json', handle: first?.handle });
	assert.equal(pickerCalls, 1);
	assert.equal(second?.inPlace, true);
	assert.equal(handle.content, '{"v":2}');
});

test('writeTextToHandle aborts writable stream and preserves previous content on write error', async () => {
	const handle = fakeHandle('draft.json', '{"prev":true}', { failWrite: true });
	await assert.rejects(() => writeTextToHandle(handle, '{"next":true}'), /disk full/);
	assert.equal(handle.aborted, true);
	assert.equal(handle.closed, false);
	assert.equal(handle.content, '{"prev":true}');
});
