export interface FilePickerAcceptType {
	readonly description?: string;
	readonly accept: Readonly<Record<string, readonly string[]>>;
}

export interface FileSystemWritableLike {
	write(data: string | Blob | BufferSource): Promise<void>;
	close(): Promise<void>;
	abort?(reason?: unknown): Promise<void>;
}

export interface FileSystemFileHandleLike {
	readonly name: string;
	getFile(): Promise<File>;
	createWritable(): Promise<FileSystemWritableLike>;
}

export interface FileSystemPickerWindow {
	showOpenFilePicker?(options?: {
		multiple?: boolean;
		excludeAcceptAllOption?: boolean;
		types?: readonly FilePickerAcceptType[];
	}): Promise<FileSystemFileHandleLike[]>;
	showSaveFilePicker?(options?: {
		suggestedName?: string;
		excludeAcceptAllOption?: boolean;
		types?: readonly FilePickerAcceptType[];
	}): Promise<FileSystemFileHandleLike>;
}

export interface OpenedFileHandle {
	readonly handle: FileSystemFileHandleLike;
	readonly file: File;
}

export interface SavedFileHandle {
	readonly handle: FileSystemFileHandleLike;
	readonly name: string;
	readonly inPlace: boolean;
}

export const JSON_FILE_TYPES: readonly FilePickerAcceptType[] = [
	{ description: 'En Reve Theme JSON', accept: { 'application/json': ['.json'] } },
];

type PickerHost = Window | FileSystemPickerWindow | null | undefined;

function asPickerWindow(view: PickerHost): FileSystemPickerWindow | undefined {
	return view ? (view as FileSystemPickerWindow) : undefined;
}

/** Pure capability check; never touches browser globals unless explicitly passed a Window. */
export function supportsFileSystemAccess(view: PickerHost): boolean {
	const host = asPickerWindow(view);
	return Boolean(host && typeof host.showOpenFilePicker === 'function' && typeof host.showSaveFilePicker === 'function');
}

export function isAbortError(error: unknown): boolean {
	return Boolean(error && typeof error === 'object' && 'name' in error && (error as { name?: unknown }).name === 'AbortError');
}

export async function openFileWithPicker(
	view: PickerHost,
	types: readonly FilePickerAcceptType[] = JSON_FILE_TYPES,
): Promise<OpenedFileHandle | undefined> {
	const host = asPickerWindow(view);
	if (!host || typeof host.showOpenFilePicker !== 'function') return undefined;
	try {
		const handles = await host.showOpenFilePicker({ multiple: false, excludeAcceptAllOption: false, types });
		const handle = handles[0];
		if (!handle) return undefined;
		const file = await handle.getFile();
		return { handle, file };
	} catch (error) {
		if (isAbortError(error)) return undefined;
		throw error;
	}
}

export async function writeTextToHandle(handle: FileSystemFileHandleLike, text: string): Promise<void> {
	const writable = await handle.createWritable();
	try {
		await writable.write(text);
		await writable.close();
	} catch (error) {
		await writable.abort?.(error).catch(() => {});
		throw error;
	}
}

export async function saveTextWithPicker(
	view: PickerHost,
	options: {
		readonly text: string;
		readonly suggestedName: string;
		readonly types?: readonly FilePickerAcceptType[];
		readonly handle?: FileSystemFileHandleLike;
	},
): Promise<SavedFileHandle | undefined> {
	if (options.handle) {
		await writeTextToHandle(options.handle, options.text);
		return { handle: options.handle, name: options.handle.name, inPlace: true };
	}
	const host = asPickerWindow(view);
	if (!host || typeof host.showSaveFilePicker !== 'function') return undefined;
	try {
		const handle = await host.showSaveFilePicker({
			suggestedName: options.suggestedName,
			excludeAcceptAllOption: false,
			types: options.types ?? JSON_FILE_TYPES,
		});
		await writeTextToHandle(handle, options.text);
		return { handle, name: handle.name, inPlace: false };
	} catch (error) {
		if (isAbortError(error)) return undefined;
		throw error;
	}
}
