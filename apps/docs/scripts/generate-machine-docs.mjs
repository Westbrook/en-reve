import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import { resolve, dirname } from 'node:path';

let tsHookInstalled = false;
function ensureTsResolutionHook() {
	if (tsHookInstalled) return;
	tsHookInstalled = true;
	registerHooks({
		resolve(specifier, context, nextResolve) {
			try {
				return nextResolve(specifier, context);
			} catch (error) {
				if (specifier.startsWith('.') && specifier.endsWith('.js')) {
					return nextResolve(specifier.slice(0, -3) + '.ts', context);
				}
				throw error;
			}
		},
	});
}

async function writeChanged(file, content) {
	if (await readFile(file, 'utf8').catch(() => null) === content) return false;
	await mkdir(dirname(file), { recursive: true });
	await writeFile(file, content);
	return true;
}

async function generatedData(file) {
	const source = await readFile(file, 'utf8');
	const marker = 'export default ';
	const offset = source.indexOf(marker);
	if (offset < 0) throw new Error(`Expected generated JSON module: ${file}`);
	return JSON.parse(source.slice(offset + marker.length).trim().replace(/;$/u, ''));
}

function formatComponentTitle(slug) {
	return slug
		.split('-')
		.map(part => (part === 'qr' || part === 'otp' ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1)))
		.join(' ');
}

function cleanCell(value) {
	return String(value ?? '—').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim() || '—';
}

function renderTable(headers, rows) {
	if (!rows.length) return '_None._\n';
	const head = `| ${headers.join(' | ')} |`;
	const sep = `| ${headers.map(() => '---').join(' | ')} |`;
	const body = rows.map(row => `| ${row.map(cleanCell).join(' | ')} |`).join('\n');
	return `${head}\n${sep}\n${body}\n`;
}

function renderComponentMarkdown(component, packageVersion, helpers) {
	const { getComponentStarter, extractDefineImports, buildComponentGuide } = helpers;
	const slug = component.tagName.replace(/^en-/, '');
	const title = formatComponentTitle(slug);
	const desc = component.description || `${component.tagName} custom element.`;
	const s = component.sections ?? {};
	const starter = getComponentStarter(component);
	const guide = buildComponentGuide(component, starter);
	const defineImports = extractDefineImports(starter.html, component.tagName);
	const importBlock = defineImports.map(spec => `import '${spec}';`).join('\n');

	const lines = [
		`# ${title} (\`${component.tagName}\`)`,
		'',
		`> ${desc}`,
		'',
		`- **Package**: \`@en-reve/elements@${packageVersion}\``,
		`- **HTML docs & live playground**: [/components/${slug}/](/components/${slug}/)`,
		`- **Explicit registration**: ${defineImports.map(spec => `\`import '${spec}';\``).join(', ')}`,
		`- **Class import (pure, registers nothing)**: \`import { ${component.className} } from '${component.classImport}';\``,
		'',
		'## Quick Start',
		'',
		'```js',
		`import '@en-reve/tokens/default.css';`,
		importBlock,
		...(starter.js?.trim()
			? ['', starter.js.trim().replace(/\bstage\.querySelector/g, 'document.querySelector')]
			: []),
		'```',
		'',
		'```html',
		starter.html,
		'```',
		'',
		'## When to Use',
		'',
		...guide.whenToUse.map(item => `- ${item}`),
		'',
		'## When Not to Use',
		'',
		...guide.whenNotToUse.map(item => `- ${item}`),
		'',
	];

	if (guide.nativeAlternative) {
		lines.push(
			`## Lighter Native CSS Option (\`${guide.nativeAlternative.stylesheet}\`)`,
			'',
			guide.nativeAlternative.summary,
			'',
			'```html',
			guide.nativeAlternative.code,
			'```',
			'',
		);
	}

	lines.push(
		'## Anatomy & Child Registration',
		'',
		`- **Semantic owner**: ${guide.anatomy.semanticOwner}`,
		`- **Child registration**: ${guide.anatomy.childRegistration}`,
		...(guide.anatomy.authoredChildren.length
			? [`- **Required authored child definitions**: ${guide.anatomy.authoredChildren.map(tag => `\`@en-reve/elements/define/${tag.replace(/^en-/, '')}.js\``).join(', ')}`]
			: []),
		'',
		'## Keyboard Interactions',
		'',
		renderTable(['Key', 'Interaction'], guide.keyboard.map(row => [`\`${row.keys}\``, row.behavior])),
	);

	const sections = [
		{
			heading: 'Attributes',
			items: s.attributes ?? [],
			headers: ['Attribute', 'Type', 'Default', 'Notes', 'Description'],
			mapRow: a => [`\`${a.name}\``, a.type ? `\`${a.type}\`` : '—', a.default ? `\`${a.default}\`` : '—', (a.notes ?? []).join('; '), a.description],
		},
		{
			heading: 'Properties',
			items: s.properties ?? [],
			headers: ['Property', 'Type', 'Default', 'Notes', 'Description'],
			mapRow: p => [`\`${p.name}\``, p.type ? `\`${p.type}\`` : '—', p.default ? `\`${p.default}\`` : '—', (p.notes ?? []).join('; '), p.description],
		},
		{
			heading: 'Events',
			items: s.events ?? [],
			headers: ['Event', 'Type', 'Description'],
			mapRow: e => [`\`${e.name}\``, e.type ? `\`${e.type}\`` : '—', e.description],
		},
		{
			heading: 'Slots',
			items: s.slots ?? [],
			headers: ['Slot', 'Description'],
			mapRow: slot => [slot.name ? `\`${slot.name}\`` : '(default)', slot.description],
		},
		{
			heading: 'CSS Parts',
			items: s.cssParts ?? [],
			headers: ['Part', 'Description'],
			mapRow: p => [`\`::part(${p.name})\``, p.description],
		},
		{
			heading: 'CSS Custom Properties',
			items: s.cssProperties ?? [],
			headers: ['Property', 'Default', 'Description'],
			mapRow: c => [`\`${c.name}\``, c.default ? `\`${c.default}\`` : '—', c.description],
		},
		{
			heading: 'Methods',
			items: s.methods ?? [],
			headers: ['Method', 'Description'],
			mapRow: m => [`\`${m.name}\``, m.description],
		},
	];

	for (const section of sections) {
		lines.push(`## ${section.heading}`, '');
		lines.push(renderTable(section.headers, section.items.map(section.mapRow)));
	}

	lines.push(
		'## Contracts & Accessibility Notes',
		'',
		'- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.',
		'- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).',
		'- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.',
		'- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.',
		'',
	);

	return lines.join('\n');
}

const SKILLS = [
	['en-reve-consume', 'Install and integrate En Reve components using explicit registration, transactional en-change, and slots.'],
	['en-reve-theme', 'Author compiled themes, partial patches, scoped subtrees, --en-* hooks, and ::part() overrides.'],
	['en-reve-accessibility', 'Audit FACE, referenceTarget, keyboard focus, reduced motion, and manual vs. automated AT evidence.'],
	['en-reve-app', 'Compose full creative workflows with Signals, routing, SSR/DSD hydration parity, and service adapters.'],
	['en-reve-test', 'Plan and run reproducible Playwright, unit, and SSR qualification suites across browsers.'],
	['en-reve-component', 'Author or extend En Reve library components, primitives, styles, and CEM metadata.'],
	['en-reve-document', 'Maintain source-bound docs, examples, CEM manifests, and machine-readable contracts.'],
];

/** Generate /llms.txt, /llms-full.txt, and 98 /components/<slug>.md sibling markdown contracts. */
export async function generateMachineDocs({ workspaceRoot, docsRoot = resolve(workspaceRoot, 'apps/docs') }) {
	ensureTsResolutionHook();
	const [{ getComponentStarter, extractDefineImports }, { buildComponentGuide }] = await Promise.all([
		import('../src/site/playground-presets.ts'),
		import('../src/site/component-guides.ts'),
	]);
	const helpers = { getComponentStarter, extractDefineImports, buildComponentGuide };

	const generatedRoot = resolve(docsRoot, 'src/generated');
	const publicRoot = resolve(docsRoot, 'public');
	const reference = await generatedData(resolve(generatedRoot, 'api-reference.js'));
	const presetItems = await generatedData(resolve(generatedRoot, 'showcase-items.js'));
	const definitions = JSON.parse(await readFile(resolve(workspaceRoot, 'tooling/theme-candidates/definitions.json'), 'utf8'));

	const changedFiles = [];
	const pending = [];
	const write = (file, content) => pending.push({ file, content });

	const mdFiles = [];
	for (const component of reference.components) {
		const slug = component.tagName.replace(/^en-/, '');
		const rel = `components/${slug}.md`;
		mdFiles.push({ slug, tagName: component.tagName, path: `/${rel}` });
		write(resolve(publicRoot, rel), renderComponentMarkdown(component, reference.packageVersion, helpers));
	}

	const llmsTxt = [
		'# En Reve',
		'',
		`> En Reve (${reference.packageVersion}) is a standards-native Lit + Signals design system of ${reference.components.length} custom elements with explicit registration, zero-CLS SSR/Declarative Shadow DOM, transactional cancelable \`en-change\` events, ${presetItems.length} compiled light/dark themes, and live WebMCP (\`document.modelContext\`) tooling. Note: \`@en-reve/*\` packages are consumed from a local checkout or workspace tarballs and are not yet published to the public npm registry.`,
		'',
		'## Start Here',
		'',
		'- [Home](/): Interactive multi-theme hero, benchmark summary, and three-tier theming overview.',
		`- [Components Directory](/components/): Searchable catalog of all ${reference.components.length} custom elements with live playgrounds, behavioral guides, and framework snippets.`,
		'- [Pattern Blocks](/blocks/): 6 realistic, copy-pasteable workflow compositions.',
		`- [Themes Gallery](/themes/): All ${presetItems.length} compiled themes (Default + 8 Originals + 9 Inspired) and the interactive 3-tier theming guide.`,
		'- [Theme Studio](/themes/studio/): Live token editor with CSS/JSON export and File System Access API.',
		'- [Agents & WebMCP Hub](/agents/): Agent skills (`npx skills add Westbrook/en-reve`), machine contracts, and live `document.modelContext` tool inspector.',
		'- [Benchmarks](/benchmarks/): Promoted 2026-12-24 Linux x86_64 n=30 Chromium baseline (Desktop Cold LCP 404.0 ms, Warm LCP 236.0 ms, Desktop INP 80.0 ms, 0.0000 max CLS, 93.5 KiB JS + 5.9 KiB CSS Brotli) and 9-system peer comparison.',
		'- [Accessibility](/accessibility/): FACE, `referenceTarget`, roving focus, modal locking, reduced motion, and interactive verification labs.',
		'- [Guides & Handbook](/guides/): Explicit registration, local/tarball installation, SSR/DSD hydration, `en-change` transactions, and React 19 `onen-change` integration.',
		'',
		'## Machine Contracts & Full Context',
		'',
		'- [llms-full.txt](/llms-full.txt): Single-file consolidated reference covering architecture, theming, benchmarks, and all 98 components.',
		'- [custom-elements.json](/custom-elements.json): Verified Custom Elements Manifest.',
		'- [public-api.json](/public-api.json): Public package entrypoint graph.',
		'- [public-types.json](/public-types.json): Public TypeScript declaration snapshot.',
		'- [guides/contract-index.json](/guides/contract-index.json): SHA-256 contract digest index for docs artifacts and skills.',
		'',
		'## Agent Skills (`npx skills add Westbrook/en-reve`)',
		'',
		...SKILLS.map(([id, summary]) => `- [${id}](/guides/skills/${id}/SKILL.md): ${summary}`),
		'',
		`## Components (${reference.components.length})`,
		'',
		...reference.components.map(c => {
			const slug = c.tagName.replace(/^en-/, '');
			const title = formatComponentTitle(slug);
			const desc = (c.description || `${c.tagName} custom element.`).replace(/\s+/g, ' ').trim();
			return `- [${title} (\`${c.tagName}\`)](/components/${slug}.md): ${desc}`;
		}),
		'',
	].join('\n');

	write(resolve(publicRoot, 'llms.txt'), llmsTxt);

	const llmsFullTxt = [
		`# En Reve ${reference.packageVersion} — Consolidated Machine Reference`,
		'',
		'## Core Architecture Rules',
		'',
		'1. **Installation**: `@en-reve/*` packages are not yet published to the public npm registry; install from a local checkout or `npm pack` tarballs (`@en-reve/tokens`, `@en-reve/styles`, `@en-reve/primitives`, `@en-reve/elements`, `@en-reve/ssr`).',
		'2. **Explicit Registration**: Importing classes, definitions, or barrels registers nothing. Register elements explicitly via `import \'@en-reve/elements/define/<slug>.js\';`, including authored child tags (`en-tab`, `en-tab-panel`, `en-menu-item`, `en-select-option`, `en-choice-option`, `en-segmented-item`, etc.).',
		'3. **Transactional `en-change`**: Interactive controls fire synchronous, cancelable `en-change` events carrying `{ previous, proposed, source }`. Call `event.preventDefault()` to roll back cleanly. Authoritative programmatic property writes are silent. In React 19 JSX, listen with lowercase `onen-change={(e) => ...}` (never `onEnChange`, which maps to `EnChange`).',
		'4. **SSR & Declarative Shadow DOM**: Render with `@en-reve/ssr` (`renderToString`). Components keep state instance-local (no mutable module-level Signals) and hydrate without layout shift (0.0000 max CLS).',
		'5. **Three-Tier Theming**: (1) Systematic full themes via `resolveTheme({ mode, density, pins })` / `createThemePair` / `emitThemePairCSS`, (2) Precision partial patches & `--en-*` custom properties, (3) Explicit `::part()` selectors and native CSS helper classes (`@en-reve/styles/*.css`).',
		'6. **WebMCP (`document.modelContext`)**: All docs pages feature-detect `document.modelContext` (Chrome 152–160 spec, `registerTool` with `AbortSignal`, `outputSchema`, and `readOnlyHint`) exposing 8 live tools including `search_components`, `get_component_contract`, `list_themes`, `export_theme_snippet`, `get_performance_benchmarks`, `get_skill_routing`, `apply_preview_theme`, and sandboxed `run_playground_code`.',
		'7. **Tag-Name-Independent Capabilities (Scoped Registries)**: Components match sibling controls, children, and triggers through the versioned capability symbol `Symbol.for(\'@en-reve/elements/kind/v1\')` rather than DOM tag names, with `ChildUpgrades` watching pre-upgrade references. `en-tooltip` accepts native `<button>`, `en-button`, `en-toggle-button`, and aliased button capability holders, while popovers, dialogs, menus, and color pickers intentionally exclude `toggle-button` so `aria-pressed` never mixes with `aria-haspopup`/`aria-expanded`.',
		'',
		'## Promoted Performance Baseline (2026-12-24, Ubuntu 24.04 Linux x86_64, Chromium 153, n=30)',
		'',
		'- **Desktop Cold LCP**: 404.0 ms (median, n=30; Warm LCP 236.0 ms)',
		'- **Mobile Cold LCP**: 1830.0 ms (median, n=30; Warm LCP 1128.0 ms)',
		'- **Desktop INP**: 80.0 ms (Mobile INP 308.0 ms)',
		'- **Max CLS**: 0.0000 across 180/180 promoted samples',
		'- **Workflow Bundle**: 93.5 KiB JS + 5.9 KiB CSS Brotli (116.6 KiB JS gzip)',
		'- Note: Measured in a single Linux x86_64 cohort (commit `f92f1058`, protocol digest `764099c6a8fa6b6a`); never pool with historical macOS runs.',
		'',
		`## Compiled Themes (${presetItems.length} Total: Default + ${definitions.length} Compiled Pairs)`,
		'',
		'- `default` (En Reve Default): Balanced ink, crisp hairlines, optical contrast, light + dark.',
		...definitions.map(d => `- \`${d.id}\` (${d.label ?? d.title.split(' · ')[0]} · ${d.density}): ${d.rationale}`),
		'',
		`## Component Contracts (${reference.components.length} Elements)`,
		'',
		...reference.components.map(c => {
			const slug = c.tagName.replace(/^en-/, '');
			const starter = getComponentStarter(c);
			const imports = extractDefineImports(starter.html, c.tagName);
			const s = c.sections ?? {};
			const attrs = (s.attributes ?? []).map(a => a.name).join(', ') || 'none';
			const events = (s.events ?? []).map(e => e.name).join(', ') || 'none';
			const slots = (s.slots ?? []).map(slot => slot.name || '(default)').join(', ') || 'none';
			const parts = (s.cssParts ?? []).map(p => p.name).join(', ') || 'none';
			return [
				`### \`${c.tagName}\` — ${formatComponentTitle(slug)}`,
				`- **Markdown contract**: \`/components/${slug}.md\` | **HTML playground**: \`/components/${slug}/\``,
				`- **Register**: ${imports.map(spec => `\`import '${spec}';\``).join(', ')}`,
				`- **Summary**: ${(c.description || `${c.tagName} custom element.`).replace(/\s+/g, ' ').trim()}`,
				`- **Attributes**: ${attrs}`,
				`- **Events**: ${events}`,
				`- **Slots**: ${slots}`,
				`- **CSS Parts**: ${parts}`,
				'',
			].join('\n');
		}),
	].join('\n');

	write(resolve(publicRoot, 'llms-full.txt'), llmsFullTxt);

	await Promise.all(pending.map(async ({ file, content }) => {
		if (await writeChanged(file, content)) changedFiles.push(file);
	}));

	return { markdownFiles: mdFiles, changedFiles };
}
