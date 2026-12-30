#!/usr/bin/env node
// Counts and lists the distinct library components each native showcase delivers,
// so the docs benchmark charts can show how much surface each system is carrying.
//
// Method (kept deliberately simple and auditable):
// - Web components: one per side-effect definition import from the library in
//   `src/main.js` (each registers one custom element tag). CSS and the shared
//   showcase harness are excluded.
// - React: one per distinct JSX tag rendered in `src/ui.jsx` that resolves to a
//   library import (named, aliased, or namespace member such as `<D.Content>`).
//   Theme/provider and layout/text wrappers are excluded so composite parts
//   (DialogTitle, MenuItem…) count like their custom-element counterparts.
//
// Usage: node tooling/benchmarks/count-showcase-components.mjs [--json] [--list]
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const showcases = fileURLToPath(new URL('../../showcases/', import.meta.url));
const SYSTEMS = {
	'fluent-wc': 'fluent-web-components',
	'en-reve': 'en-reve',
	'web-awesome': 'web-awesome',
	'spectrum-wc': 'spectrum-web-components',
	'fluent-react': 'fluent-react',
	'shadcn-react': 'shadcn-react',
	'radix-react': 'radix-react',
	'astryx-react': 'astryx-react',
	'spectrum-react': 'spectrum-react',
};
const NON_COMPONENTS = new Set(['Theme', 'FluentProvider', 'Provider', 'Flex', 'Text', 'Fragment']);

function webLabel(spec) {
	return spec
		.replace(/^@[^/]+\/[^/]+\//, '')
		.replace(/^(dist\/components\/|components\/|define\/)/, '')
		.replace(/\/define\.js$/, '')
		.replace(/\.js$/, '')
		.replace(/^([^/]+)\/\1$/, '$1');
}

function listWeb(source) {
	const imports = [...source.matchAll(/^import\s+["']([^"']+)["'];?/gm)].map((m) => m[1]);
	const unique = [...new Set(imports.filter((s) => !s.endsWith('.css') && !s.includes('shared/')))];
	return unique.map(webLabel).sort((a, b) => a.localeCompare(b));
}

function listReact(source) {
	const local = new Map(); // local name -> { kind: 'named' | 'namespace', name: string }
	for (const m of source.matchAll(/^import\s+([\s\S]*?)\s+from\s+["']([^"']+)["']/gm)) {
		const [, clause, spec] = m;
		if (spec === 'react' || spec.startsWith('react/') || spec.endsWith('.css')) continue;
		const ns = clause.match(/\*\s+as\s+(\w+)/);
		if (ns) {
			const file = spec.split('/').pop().replace(/\.[^.]+$/, '');
			local.set(ns[1], { kind: 'namespace', name: file });
			continue;
		}
		const named = clause.match(/\{([\s\S]*)\}/);
		for (const part of named ? named[1].split(',') : []) {
			const [imported, alias] = part.trim().split(/\s+as\s+/);
			if (imported && /^[A-Z]/.test(imported) && !NON_COMPONENTS.has(imported)) {
				local.set((alias ?? imported).trim(), { kind: 'named', name: imported.trim() });
			}
		}
	}
	const tags = new Set();
	for (const m of source.matchAll(/<([A-Z]\w*)(?:\.(\w+))?[\s/>]/g)) {
		const [, base, member] = m;
		const info = local.get(base);
		if (!info) continue;
		if (info.kind === 'named') tags.add(member ? `${info.name}.${member}` : info.name);
		else if (info.kind === 'namespace' && member && !NON_COMPONENTS.has(member)) tags.add(`${info.name}.${member}`);
	}
	return [...tags].sort((a, b) => a.localeCompare(b));
}

const lists = {};
for (const [id, folder] of Object.entries(SYSTEMS)) {
	const main = join(showcases, folder, 'src/main.js');
	const ui = join(showcases, folder, 'src/ui.jsx');
	if (existsSync(ui)) lists[id] = listReact(readFileSync(ui, 'utf8'));
	else if (existsSync(main)) lists[id] = listWeb(readFileSync(main, 'utf8'));
}

if (process.argv.includes('--list')) {
	console.log(JSON.stringify(lists, null, 2));
} else if (process.argv.includes('--json')) {
	console.log(JSON.stringify(Object.fromEntries(Object.entries(lists).map(([k, v]) => [k, v.length])), null, 2));
} else {
	for (const [id, items] of Object.entries(lists)) console.log(`${id.padEnd(16)} ${items.length}`);
}
