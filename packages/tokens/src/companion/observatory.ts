import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

export const observatoryTargets = {
	'observatory-canvas': ['[data-en-theme]'],
	'observatory-surface': ['en-card', 'en-dialog', 'en-popover', '.en-card', '.en-dialog', '.en-popover'],
	'observatory-control': [
		'en-button', 'en-toggle-button', 'en-segmented-control', 'en-badge', 'en-tag',
		'en-text-field', 'en-select', 'en-textarea', 'en-combobox', 'en-search-input', 'en-number-field',
	],
} as const;

export const observatoryPresentations = {
	'observatory-canvas': {
		'atmospheric-field': {
			roles: {},
			render(ctx) {
				const isDark = ctx.mode === 'dark';
				const bg = isDark
					? [
						'background-color: #090d15;',
						'background-image:',
						'  radial-gradient(ellipse 75% 50% at 82% 10%, rgba(96, 126, 244, 0.28), transparent 62%),',
						'  radial-gradient(ellipse 60% 48% at 14% 78%, rgba(44, 134, 152, 0.22), transparent 58%),',
						'  radial-gradient(ellipse 45% 40% at 52% 42%, rgba(124, 147, 248, 0.12), transparent 65%),',
						'  linear-gradient(to right, rgba(232, 237, 245, 0.04) 1px, transparent 1px),',
						'  linear-gradient(to bottom, rgba(232, 237, 245, 0.04) 1px, transparent 1px);',
						'background-size: 100% 100%, 100% 100%, 100% 100%, 64px 64px, 64px 64px;',
					].join(' ')
					: [
						'background-color: #ece2d0;',
						'background-image:',
						'  radial-gradient(ellipse 80% 55% at 78% 6%, rgba(255, 252, 244, 0.92), transparent 60%),',
						'  radial-gradient(ellipse 65% 55% at 14% 84%, rgba(186, 162, 122, 0.34), transparent 60%),',
						'  radial-gradient(ellipse 45% 38% at 50% 42%, rgba(45, 70, 150, 0.06), transparent 64%),',
						'  linear-gradient(to right, rgba(23, 26, 31, 0.045) 1px, transparent 1px),',
						'  linear-gradient(to bottom, rgba(23, 26, 31, 0.045) 1px, transparent 1px);',
						'background-size: 100% 100%, 100% 100%, 100% 100%, 64px 64px, 64px 64px;',
					].join(' ');
				return authorPaint(ctx.style(ctx.selectors, bg));
			},
		},
	},
	'observatory-surface': {
		'refractive-glass': {
			roles: {},
			render(ctx) {
				const isDark = ctx.mode === 'dark';
				const hosts = ctx.selectors.filter(s => !/:where\(\.en-/.test(s));
				const natives = ctx.selectors.filter(s => /:where\(\.en-/.test(s));
				const surfaceParts = hosts.flatMap(s =>
					/\ben-card\b/.test(s) ? [`${s}::part(base)`] : [`${s}::part(surface)`],
				);
				const allSurfaces = [...surfaceParts, ...natives];
				const tick = isDark ? 'rgba(232, 237, 245, 0.36)' : 'rgba(23, 26, 31, 0.28)';
				const glass = isDark
					? [
						`background: linear-gradient(to right, ${tick}, ${tick}) top left / 10px 1px no-repeat,`,
						`  linear-gradient(to bottom, ${tick}, ${tick}) top left / 1px 10px no-repeat,`,
						`  linear-gradient(to left, ${tick}, ${tick}) bottom right / 10px 1px no-repeat,`,
						`  linear-gradient(to top, ${tick}, ${tick}) bottom right / 1px 10px no-repeat,`,
						'  linear-gradient(155deg, rgba(255, 255, 255, 0.13) 0%, rgba(255, 255, 255, 0.025) 42%, rgba(124, 147, 248, 0.11) 100%),',
						'  rgba(16, 22, 36, 0.54);',
						'border: 1px solid rgba(232, 237, 245, 0.16);',
						'box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 rgba(0, 0, 0, 0.45), 0 22px 48px -14px rgba(3, 6, 14, 0.72);',
					].join(' ')
					: [
						`background: linear-gradient(to right, ${tick}, ${tick}) top left / 10px 1px no-repeat,`,
						`  linear-gradient(to bottom, ${tick}, ${tick}) top left / 1px 10px no-repeat,`,
						`  linear-gradient(to left, ${tick}, ${tick}) bottom right / 10px 1px no-repeat,`,
						`  linear-gradient(to top, ${tick}, ${tick}) bottom right / 1px 10px no-repeat,`,
						'  linear-gradient(155deg, rgba(255, 255, 255, 0.78) 0%, rgba(248, 243, 233, 0.56) 52%, rgba(218, 204, 178, 0.36) 100%);',
						'border: 1px solid rgba(23, 26, 31, 0.14);',
						'box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 -1px 0 rgba(107, 100, 87, 0.18), 0 16px 36px -12px rgba(34, 28, 18, 0.18);',
					].join(' ');
				return authorPaint(
					ctx.style(allSurfaces, glass)
					+ `\n@supports (backdrop-filter: blur(1px)) { ${ctx.style(allSurfaces, 'backdrop-filter: blur(22px) saturate(1.5); -webkit-backdrop-filter: blur(22px) saturate(1.5);')} }`,
				);
			},
		},
	},
	'observatory-control': {
		'tactile-telemetry': {
			roles: {},
			render(ctx) {
				const isDark = ctx.mode === 'dark';
				const buttons = ctx.selectors.filter(s => /\ben-button\b/.test(s));
				const toggles = ctx.selectors.filter(s => /\ben-toggle-button\b/.test(s));
				const segmented = ctx.selectors.filter(s => /\ben-segmented-control\b/.test(s));
				const meta = ctx.selectors.filter(s => /\ben-(?:badge|tag)\b/.test(s));
				const fields = ctx.selectors.filter(s => /\ben-(?:text-field|select|textarea|combobox|search-input|number-field)\b/.test(s));
				const primaryBtn = buttons.map(s => `${s}:not([variant="secondary"]):not([variant="ghost"]):not([variant="danger"])::part(control)`);
				const secondaryBtn = [...buttons.map(s => `${s}[variant="secondary"]::part(control)`), ...toggles.map(s => `${s}::part(control)`)];
				return authorPaint([
					primaryBtn.length ? ctx.style(primaryBtn, [
						'background-image: radial-gradient(120% 140% at 24% 0%, rgba(255, 255, 255, 0.34), transparent 58%);',
						'border-color: color-mix(in oklab, white 26%, var(--en-color-action));',
						'box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 0 rgba(0, 0, 0, 0.24), 0 8px 22px -6px color-mix(in oklab, var(--en-color-action) 62%, transparent);',
					].join(' ')) : '',
					secondaryBtn.length ? ctx.style(secondaryBtn, isDark
						? 'background: linear-gradient(180deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.03)); border-color: rgba(232, 237, 245, 0.2); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22);'
						: 'background: linear-gradient(180deg, rgba(255, 255, 255, 0.78), rgba(242, 234, 220, 0.56)); border-color: rgba(23, 26, 31, 0.18); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);') : '',
					segmented.length ? [
						ctx.style(
							segmented.map(s => `${s}::part(options)`),
							isDark
								? 'background: rgba(10, 14, 24, 0.56); border: 1px solid rgba(232, 237, 245, 0.16); border-radius: 999px; padding: 0.22rem; box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.36);'
								: 'background: rgba(226, 214, 194, 0.55); border: 1px solid rgba(23, 26, 31, 0.14); border-radius: 999px; padding: 0.22rem; box-shadow: inset 0 2px 4px rgba(34, 28, 18, 0.1);',
						),
						ctx.style(
							segmented.map(s => `${s}::part(option)`),
							'border-radius: 999px; border-color: transparent;',
						),
						ctx.style(
							segmented.map(s => `${s}::part(option-selected)`),
							'background: radial-gradient(120% 140% at 30% 0%, rgba(255, 255, 255, 0.3), transparent 60%), var(--en-color-action); color: var(--en-color-on-action); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 4px 14px -3px color-mix(in oklab, var(--en-color-action) 55%, transparent);',
						),
					].join('\n') : '',
					meta.length ? ctx.style(
						meta.map(s => `${s}::part(base)`),
						isDark
							? 'font-family: var(--en-font-metadata-family); letter-spacing: 0.08em; text-transform: uppercase; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(232, 237, 245, 0.18); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);'
							: 'font-family: var(--en-font-metadata-family); letter-spacing: 0.08em; text-transform: uppercase; background: rgba(255, 255, 255, 0.62); border: 1px solid rgba(23, 26, 31, 0.16); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);',
					) : '',
					fields.length ? ctx.style(
						fields.map(s => `${s}::part(control)`),
						isDark
							? 'background: rgba(8, 12, 21, 0.52); border-color: rgba(232, 237, 245, 0.18); box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.38), 0 1px 0 rgba(255, 255, 255, 0.08);'
							: 'background: rgba(255, 253, 248, 0.68); border-color: rgba(23, 26, 31, 0.2); box-shadow: inset 0 2px 4px rgba(34, 28, 18, 0.08), 0 1px 0 rgba(255, 255, 255, 0.85);',
					) : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
