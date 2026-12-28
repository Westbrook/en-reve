export type SampleViewMode = 'dom' | 'imports' | 'js';

export interface CodeSampleInput {
	readonly imports: readonly string[];
	readonly html: string;
	readonly css?: string;
	readonly js?: string;
}

export interface CodeSampleFormats {
	readonly dom: string;
	readonly imports: string;
	readonly js: string;
}

export const SAMPLE_VIEW_ITEMS: readonly { value: SampleViewMode; label: string }[] = [
	{ value: 'dom', label: 'DOM' },
	{ value: 'imports', label: 'Imports' },
	{ value: 'js', label: 'Sample JS' },
];

/** Escape backslashes, backticks, and template interpolations for JS template literals. */
export function escapeTemplateLiteral(value: string): string {
	return value
		.replace(/\\/g, '\\\\')
		.replace(/`/g, '\\`')
		.replace(/\$\{/g, '\\${');
}

/** Format a copy/paste-able sample as standalone DOM, Imports, or Sample JS. */
export function buildCodeSampleFormats(sample: CodeSampleInput): CodeSampleFormats {
	const importLines = sample.imports
		.map(spec => spec.trim())
		.filter(Boolean)
		.map(spec => (spec.startsWith('import ') ? spec : `import '${spec}';`));
	const importsText = importLines.join('\n');

	const htmlText = sample.html.trim();
	const cssText = sample.css?.trim() ?? '';
	const jsText = sample.js?.trim()
		.replace(/\bstage\.querySelector/g, 'document.querySelector')
		.replace(/(?<!\.)\blog\(/g, 'console.log(') ?? '';

	const domParts: string[] = [];
	if (htmlText) domParts.push(htmlText);
	if (cssText) domParts.push(`<style>\n${cssText}\n</style>`);
	const dom = domParts.join('\n\n');

	const jsParts: string[] = [];
	if (importsText) jsParts.push(importsText);
	if (htmlText) {
		jsParts.push(`const template = \`${escapeTemplateLiteral(htmlText)}\`;`);
	}
	if (cssText) {
		jsParts.push(`const styles = \`${escapeTemplateLiteral(cssText)}\`;`);
	}
	if (jsText) {
		if (cssText) {
			jsParts.push(`const style = document.createElement('style');\nstyle.textContent = styles;\ndocument.head.append(style);`);
		}
		if (htmlText) {
			jsParts.push(`const tpl = document.createElement('template');\ntpl.innerHTML = template;\ndocument.body.append(tpl.content);`);
		}
		jsParts.push(jsText);
	}
	const js = jsParts.join('\n\n');

	return { dom, imports: importsText, js };
}

export function sampleFilename(baseName: string, mode: SampleViewMode): string {
	return mode === 'dom' ? `${baseName}.html` : `${baseName}.js`;
}
