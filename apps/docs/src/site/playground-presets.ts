import type { APIComponent } from '../api-reference/model.js';
import type { APIControlDescriptor, APIControlValue } from '../api-example/controls.js';
import { formatComponentTitle, stripTagPrefix } from './catalog-data.js';

export interface ComponentStarter {
	/** Default live HTML rendered inside the interactive playground stage. */
	readonly html: string;
	/** Optional scoped CSS applied inside the stage (wrapped in @scope (.pg-stage-canvas)). */
	readonly css: string;
	/** Optional JS executed with (stage, log) when the playground runs. */
	readonly js: string;
	/** Selector for the primary interactive element inside the stage controlled by the Inspector. */
	readonly targetSelector: string;
	/** Short realistic usage note displayed beside the playground. */
	readonly note?: string;
}

export type FrameworkSnippetId = 'html' | 'lit' | 'react' | 'vue' | 'svelte' | 'ai';

export interface FrameworkSnippet {
	readonly id: FrameworkSnippetId;
	readonly label: string;
	readonly filename: string;
	readonly code: string;
}

/** Extract all unique `en-*` custom element tags referenced in HTML markup in deterministic order. */
export function extractEnTags(htmlMarkup: string, primaryTag?: string): readonly string[] {
	const seen = new Set<string>();
	if (primaryTag && /^en-[a-z0-9-]+$/u.test(primaryTag)) {
		seen.add(primaryTag);
	}
	for (const match of htmlMarkup.matchAll(/<(en-[a-z0-9-]+)\b/giu)) {
		seen.add(match[1].toLowerCase());
	}
	return [...seen];
}

/** Emit explicit `@en-reve/elements/define/<slug>.js` specifiers for all `en-*` tags in markup. */
export function extractDefineImports(htmlMarkup: string, primaryTag?: string): readonly string[] {
	return extractEnTags(htmlMarkup, primaryTag).map(tag => `@en-reve/elements/define/${stripTagPrefix(tag)}.js`);
}

export const CURATED_STARTERS: Readonly<Record<string, Partial<ComponentStarter>>> = Object.freeze({
	'en-button': {
		html: `<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">
  <en-button id="demo-target" variant="primary">Publish release</en-button>
  <en-button variant="secondary">Save draft</en-button>
  <en-button variant="ghost">Cancel</en-button>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-button-group': {
		html: `<en-button-group id="demo-target" label="Canvas tools" joined>
  <en-toggle-button variant="secondary" pressed>Bold</en-toggle-button>
  <en-toggle-button variant="secondary">Italic</en-toggle-button>
  <en-toggle-button variant="secondary">Underline</en-toggle-button>
</en-button-group>`,
		targetSelector: '#demo-target',
	},
	'en-toggle-button': {
		html: `<en-toggle-button id="demo-target" variant="secondary" pressed>Grid snap</en-toggle-button>`,
		targetSelector: '#demo-target',
	},
	'en-toggle-group': {
		html: `<en-toggle-group id="demo-target" label="Text formatting" joined value='["bold"]'></en-toggle-group>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'bold', label: 'Bold' },
    { value: 'italic', label: 'Italic' },
    { value: 'code', label: 'Code' },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-action-overflow': {
		html: `<en-action-overflow id="demo-target" label="Asset actions" style="inline-size:min(100%,24rem)"></en-action-overflow>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'download', label: 'Download SVG' },
    { value: 'share', label: 'Copy share link' },
    { value: 'duplicate', label: 'Duplicate layer' },
    { value: 'archive', label: 'Move to archive' },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-link': {
		html: `<en-link id="demo-target" href="#api-reference">Inspect accessibility contract</en-link>`,
		targetSelector: '#demo-target',
	},
	'en-text-field': {
		html: `<en-text-field id="demo-target" label="Document title" value="Monograph · Issue 04" description="Shown in share links and exports." style="inline-size:min(100%,22rem)"></en-text-field>`,
		targetSelector: '#demo-target',
	},
	'en-textarea': {
		html: `<en-textarea id="demo-target" label="Release notes" rows="3" value="Zero-CLS SSR/DSD hydration verified across 180 samples." style="inline-size:min(100%,24rem)"></en-textarea>`,
		targetSelector: '#demo-target',
	},
	'en-search-input': {
		html: `<en-search-input id="demo-target" label="Filter tokens" placeholder="Search color, radius, or motion…" style="inline-size:min(100%,22rem)"></en-search-input>`,
		targetSelector: '#demo-target',
	},
	'en-number-field': {
		html: `<en-number-field id="demo-target" label="Grid columns" value="12" min="1" max="24" step="1"></en-number-field>`,
		targetSelector: '#demo-target',
	},
	'en-otp-field': {
		html: `<en-otp-field id="demo-target" label="Verification code" length="6"></en-otp-field>`,
		targetSelector: '#demo-target',
	},
	'en-checkbox': {
		html: `<en-checkbox id="demo-target" label="Include accessible alt-text metadata" checked></en-checkbox>`,
		targetSelector: '#demo-target',
	},
	'en-checkbox-group': {
		html: `<en-checkbox-group id="demo-target" label="Export targets" value='["svg"]'>
  <en-choice-option value="svg">Vector SVG</en-choice-option>
  <en-choice-option value="png">2× Raster PNG</en-choice-option>
  <en-choice-option value="pdf">Print PDF</en-choice-option>
</en-checkbox-group>`,
		targetSelector: '#demo-target',
	},
	'en-choice-option': {
		html: `<en-checkbox-group label="Review disciplines" cards value='["a11y"]' style="inline-size:min(100%,24rem)">
  <en-choice-option id="demo-target" value="a11y" description="Verify keyboard focus, labels, and contrast.">Accessibility review</en-choice-option>
  <en-choice-option value="perf" description="Check cold LCP, INP, and zero-CLS hydration.">Performance gate</en-choice-option>
</en-checkbox-group>`,
		targetSelector: '#demo-target',
	},
	'en-switch': {
		html: `<en-switch id="demo-target" label="Sync design tokens automatically" checked></en-switch>`,
		targetSelector: '#demo-target',
	},
	'en-radio-group': {
		html: `<en-radio-group id="demo-target" label="Color profile" value="p3">
  <en-radio value="srgb" label="sRGB (Standard web)"></en-radio>
  <en-radio value="p3" label="Display P3 (Wide gamut)"></en-radio>
  <en-radio value="cmyk" label="CMYK Proof"></en-radio>
</en-radio-group>`,
		targetSelector: '#demo-target',
	},
	'en-radio': {
		html: `<en-radio-group label="Publish cadence" value="weekly">
  <en-radio id="demo-target" value="weekly" label="Weekly release"></en-radio>
  <en-radio value="manual" label="Manual approval"></en-radio>
</en-radio-group>`,
		targetSelector: '#demo-target',
	},
	'en-slider': {
		html: `<en-slider id="demo-target" label="Layer opacity" min="0" max="100" value="78" show-value style="inline-size:min(100%,22rem)"></en-slider>`,
		targetSelector: '#demo-target',
	},
	'en-range-slider': {
		html: `<en-range-slider id="demo-target" label="Frame range" min="0" max="120" start="24" end="96" style="inline-size:min(100%,22rem)"></en-range-slider>`,
		targetSelector: '#demo-target',
	},
	'en-rating': {
		html: `<en-rating id="demo-target" label="Review clarity" value="4" max="5"></en-rating>`,
		targetSelector: '#demo-target',
	},
	'en-select': {
		html: `<en-select id="demo-target" label="Density preset" value="comfortable" style="inline-size:min(100%,18rem)">
  <en-select-option value="compact">Compact</en-select-option>
  <en-select-option value="comfortable">Comfortable</en-select-option>
  <en-select-option value="spacious">Spacious</en-select-option>
</en-select>`,
		targetSelector: '#demo-target',
	},
	'en-select-option': {
		html: `<en-select label="Export codec" value="avif" style="inline-size:min(100%,18rem)">
  <en-select-option id="demo-target" value="avif">AVIF</en-select-option>
  <en-select-option value="webp">WebP</en-select-option>
  <en-select-option value="png">PNG</en-select-option>
</en-select>`,
		targetSelector: '#demo-target',
	},
	'en-combobox': {
		html: `<en-combobox id="demo-target" label="Assign reviewer" placeholder="Type a name…" style="inline-size:min(100%,20rem)"></en-combobox>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'ada', label: 'Ada Lovelace' },
    { value: 'grace', label: 'Grace Hopper' },
    { value: 'alan', label: 'Alan Turing' },
    { value: 'margaret', label: 'Margaret Hamilton' },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-multiselect': {
		html: `<en-multiselect id="demo-target" label="Target platforms" style="inline-size:min(100%,22rem)"></en-multiselect>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'web', label: 'Web' },
    { value: 'ios', label: 'iOS' },
    { value: 'android', label: 'Android' },
    { value: 'desktop', label: 'Desktop' },
  ];
  el.value = ['web'];
}`,
		targetSelector: '#demo-target',
	},
	'en-segmented-control': {
		html: `<en-segmented-control id="demo-target" label="Canvas view" value="design">
  <en-segmented-item value="design">Design</en-segmented-item>
  <en-segmented-item value="prototype">Prototype</en-segmented-item>
  <en-segmented-item value="inspect">Inspect</en-segmented-item>
</en-segmented-control>`,
		targetSelector: '#demo-target',
	},
	'en-segmented-item': {
		html: `<en-segmented-control label="Alignment" value="start">
  <en-segmented-item id="demo-target" value="start">Start</en-segmented-item>
  <en-segmented-item value="center">Center</en-segmented-item>
  <en-segmented-item value="end">End</en-segmented-item>
</en-segmented-control>`,
		targetSelector: '#demo-target',
	},
	'en-tabs': {
		html: `<en-tabs id="demo-target" label="Asset inspector" value="tokens" style="inline-size:min(100%,28rem)">
  <en-tab id="pg-tab-tokens" slot="tab" value="tokens">Tokens</en-tab>
  <en-tab id="pg-tab-layers" slot="tab" value="layers">Layers</en-tab>
  <en-tab id="pg-tab-export" slot="tab" value="export">Export</en-tab>
  <en-tab-panel id="pg-panel-tokens" slot="panel" value="tokens"><p style="margin:0.75rem 0 0">Semantic accent, radius, and motion pairs resolved cleanly.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-layers" slot="panel" value="layers"><p style="margin:0.75rem 0 0">3 visible artboards aligned to the 4px baseline grid.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-export" slot="panel" value="export"><p style="margin:0.75rem 0 0">Ready to export SVG, PNG, and CSS custom properties.</p></en-tab-panel>
</en-tabs>`,
		targetSelector: '#demo-target',
	},
	'en-tab': {
		html: `<en-tabs label="Inspector" value="design" style="inline-size:min(100%,24rem)">
  <en-tab id="demo-target" slot="tab" value="design">Design</en-tab>
  <en-tab id="pg-tab-code" slot="tab" value="code">Code</en-tab>
  <en-tab-panel id="pg-panel-design" slot="panel" value="design"><p style="margin:0.75rem 0 0">Design panel content.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-code" slot="panel" value="code"><p style="margin:0.75rem 0 0">Generated CSS &amp; HTML output.</p></en-tab-panel>
</en-tabs>`,
		targetSelector: '#demo-target',
	},
	'en-tab-panel': {
		html: `<en-tabs label="Inspector" value="details" style="inline-size:min(100%,24rem)">
  <en-tab id="pg-tab-details" slot="tab" value="details">Details</en-tab>
  <en-tab id="pg-tab-history" slot="tab" value="history">History</en-tab>
  <en-tab-panel id="demo-target" slot="panel" value="details"><p style="margin:0.75rem 0 0">Active tab panel associated via ARIA controls.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-history" slot="panel" value="history"><p style="margin:0.75rem 0 0">3 revisions recorded.</p></en-tab-panel>
</en-tabs>`,
		targetSelector: '#demo-target',
	},
	'en-accordion': {
		html: `<en-accordion id="demo-target" label="Release checklist" style="inline-size:min(100%,28rem)">
  <en-accordion-item value="tokens" open><span slot="heading">Token compilation</span><p style="margin:0">Both light and dark appearances pass AA contrast checks.</p></en-accordion-item>
  <en-accordion-item value="ssr"><span slot="heading">SSR/DSD parity</span><p style="margin:0">Declarative Shadow DOM renders with 0.0000 CLS before hydration.</p></en-accordion-item>
</en-accordion>`,
		targetSelector: '#demo-target',
	},
	'en-accordion-item': {
		html: `<en-accordion label="Details" style="inline-size:min(100%,28rem)">
  <en-accordion-item id="demo-target" value="a" open><span slot="heading">Keyboard contract</span><p style="margin:0">Arrow keys, Home, and End move focus cleanly between triggers.</p></en-accordion-item>
</en-accordion>`,
		targetSelector: '#demo-target',
	},
	'en-dialog': {
		html: `<div style="display:flex;gap:0.6rem;align-items:center">
  <en-button id="demo-dialog-opener" variant="primary">Open dialog</en-button>
  <en-dialog id="demo-target" for="demo-dialog-opener" label="Archive project snapshot">
    <p style="margin:0 0 1rem;max-inline-size:40ch">This modal uses native <code>&lt;dialog&gt;</code> top-layer promotion and restores focus to its trigger when closed.</p>
    <div slot="footer" style="display:flex;gap:0.5rem;justify-content:flex-end">
      <en-button variant="secondary" id="demo-dialog-close">Cancel</en-button>
      <en-button variant="primary" id="demo-dialog-confirm">Archive</en-button>
    </div>
  </en-dialog>
</div>`,
		js: `const dlg = stage.querySelector('#demo-target');
stage.querySelector('#demo-dialog-close')?.addEventListener('click', () => { if (dlg) dlg.open = false; log('Canceled dialog'); });
stage.querySelector('#demo-dialog-confirm')?.addEventListener('click', () => { if (dlg) dlg.open = false; log('Confirmed archive'); });`,
		targetSelector: '#demo-target',
	},
	'en-drawer': {
		html: `<div>
  <en-button id="demo-drawer-opener" variant="secondary">Open inspector drawer</en-button>
  <en-drawer id="demo-target" for="demo-drawer-opener" label="Layer properties" placement="end">
    <p style="margin:0 0 1rem">Slide-over surface promoted to the browser top layer.</p>
    <en-switch label="Lock aspect ratio" checked></en-switch>
  </en-drawer>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-sheet': {
		html: `<div>
  <en-button id="demo-sheet-opener" variant="secondary">Open bottom sheet</en-button>
  <en-sheet id="demo-target" for="demo-sheet-opener" label="Export presets" placement="bottom">
    <p style="margin:0 0 0.75rem">Resizable sheet with keyboard-accessible snap points and top-layer dismissal.</p>
    <en-checkbox label="Embed ICC color profile" checked></en-checkbox>
  </en-sheet>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-command-palette': {
		html: `<div>
  <en-button id="demo-palette-opener" variant="secondary">Open command palette</en-button>
  <en-command-palette
    id="demo-target"
    for="demo-palette-opener"
    label="Workspace commands"
    search-label="Filter commands"
    placeholder="Try export, grid, or theme…"
  ></en-command-palette>
</div>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'commands' in el) {
  el.commands = [
    { action: 'canvas.grid', label: 'Toggle 4px baseline grid', shortcut: '⌘G', keywords: ['snap', 'align'] },
    { action: 'theme.export', label: 'Export compiled theme CSS', shortcut: '⇧⌘E', keywords: ['tokens', 'css'] },
    { action: 'doc.archive', label: 'Archive current study', keywords: ['snapshot'] },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-popover': {
		html: `<div>
  <en-button id="demo-popover-btn" variant="secondary">Show popover</en-button>
  <en-popover id="demo-target" for="demo-popover-btn" label="Quick share">
    <div style="display:grid;gap:0.5rem;min-inline-size:14rem">
      <strong>Share link</strong>
      <en-switch size="small" label="Allow comments" checked></en-switch>
    </div>
  </en-popover>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-tooltip': {
		html: `<div style="display:flex;gap:0.75rem;align-items:center">
  <en-button id="demo-tip-btn" variant="secondary">Hover or focus me</en-button>
  <en-tooltip id="demo-target" for="demo-tip-btn">Keyboard-accessible supplementary hint</en-tooltip>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-hover-card': {
		html: `<div>
  <en-button id="demo-hc-btn" variant="ghost">@en-reve/tokens</en-button>
  <en-hover-card id="demo-target" for="demo-hc-btn" label="Package preview">
    <div style="max-inline-size:18rem;font-size:0.88rem">
      <strong>@en-reve/tokens</strong>
      <p style="margin:0.35rem 0 0">Compiles semantic light/dark pairs and companion theme CSS.</p>
    </div>
  </en-hover-card>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-menu': {
		html: `<div>
  <en-button id="demo-menu-btn" variant="secondary">Document actions</en-button>
  <en-menu id="demo-target" for="demo-menu-btn" label="Document actions">
    <en-menu-item action="duplicate">Duplicate artboard</en-menu-item>
    <en-menu-item action="export">Export SVG</en-menu-item>
    <en-menu-item action="archive">Move to archive</en-menu-item>
  </en-menu>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-menu-item': {
		html: `<div>
  <en-button id="demo-mi-btn" variant="secondary">Open menu</en-button>
  <en-menu for="demo-mi-btn" label="Actions">
    <en-menu-item id="demo-target" action="rename">Rename layer</en-menu-item>
    <en-menu-item action="delete">Delete layer</en-menu-item>
  </en-menu>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-context-menu': {
		html: `<div>
  <div id="demo-ctx-zone" tabindex="0" style="padding:1.1rem 1.4rem;border:1px dashed var(--en-color-boundary);border-radius:var(--en-radius-control);cursor:context-menu">
    Right-click (or Shift+F10) inside this canvas region
  </div>
  <en-context-menu id="demo-target" for="demo-ctx-zone" label="Canvas context actions">
    <en-menu-item action="copy-tokens">Copy layer tokens</en-menu-item>
    <en-menu-item action="bring-front">Bring to front</en-menu-item>
    <en-menu-item action="lock">Lock selection</en-menu-item>
  </en-context-menu>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-menubar': {
		html: `<en-menubar id="demo-target" label="Studio commands"></en-menubar>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'file', label: 'File', items: [{ value: 'new', label: 'New study' }, { value: 'export', label: 'Export CSS' }] },
    { value: 'edit', label: 'Edit', items: [{ value: 'undo', label: 'Undo' }, { value: 'redo', label: 'Redo' }] },
    { value: 'view', label: 'View', items: [{ value: 'grid', label: 'Toggle baseline grid' }] },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-alert': {
		html: `<en-alert id="demo-target" variant="info" style="inline-size:min(100%,28rem)"><strong>Baseline verified:</strong> All 180 SSR/DSD samples recorded 0.0000 cumulative layout shift.</en-alert>`,
		targetSelector: '#demo-target',
	},
	'en-badge': {
		html: `<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center">
  <en-badge id="demo-target" variant="accent">v0.1.0</en-badge>
  <en-badge variant="success">Qualified</en-badge>
  <en-badge variant="warning">Draft</en-badge>
  <en-badge variant="danger">Blocked</en-badge>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-tag': {
		html: `<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center">
  <en-tag id="demo-target" label="Design tokens" removable></en-tag>
  <en-tag label="WCAG AA"></en-tag>
  <en-tag label="SSR / DSD"></en-tag>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-avatar': {
		html: `<div style="display:flex;gap:0.6rem;align-items:center">
  <en-avatar id="demo-target" name="Ada Lovelace" initials="AL"></en-avatar>
  <en-avatar name="Grace Hopper" initials="GH" size="small"></en-avatar>
  <en-avatar name="Alan Turing" initials="AT" size="large"></en-avatar>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-icon': {
		html: `<div style="display:flex;gap:0.85rem;align-items:center">
  <en-icon id="demo-target" name="check" label="Verified"></en-icon>
  <en-icon name="search" label="Search"></en-icon>
  <en-icon name="close" label="Close"></en-icon>
  <en-icon name="plus" label="Add"></en-icon>
  <en-icon name="minus" label="Remove"></en-icon>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-card': {
		html: `<en-card id="demo-target" style="inline-size:min(100%,24rem)">
  <div slot="header" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem">
    <strong>Editorial Spec</strong>
    <en-badge variant="accent">Ready</en-badge>
  </div>
  <p style="margin:0">Token-driven container supporting header, body, and footer slots with zero empty-row layout gaps.</p>
  <div slot="footer" style="display:flex;gap:0.5rem;justify-content:flex-end">
    <en-button variant="secondary" size="small">Inspect</en-button>
    <en-button variant="primary" size="small">Publish</en-button>
  </div>
</en-card>`,
		targetSelector: '#demo-target',
	},
	'en-progress-bar': {
		html: `<en-progress-bar id="demo-target" label="Asset compilation" value="68" max="100" style="inline-size:min(100%,24rem)"></en-progress-bar>`,
		targetSelector: '#demo-target',
	},
	'en-progress-steps': {
		html: `<en-progress-steps id="demo-target" value="review" style="inline-size:min(100%,28rem)">
  <en-progress-step value="draft" status="complete">Draft tokens</en-progress-step>
  <en-progress-step value="review">Visual review</en-progress-step>
  <en-progress-step value="publish">Publish build</en-progress-step>
</en-progress-steps>`,
		targetSelector: '#demo-target',
	},
	'en-progress-step': {
		html: `<en-progress-steps value="step-1" style="inline-size:min(100%,24rem)">
  <en-progress-step id="demo-target" value="step-1">Configure</en-progress-step>
  <en-progress-step value="step-2">Verify</en-progress-step>
</en-progress-steps>`,
		targetSelector: '#demo-target',
	},
	'en-spinner': {
		html: `<en-spinner id="demo-target" label="Compiling theme pair"></en-spinner>`,
		targetSelector: '#demo-target',
	},
	'en-skeleton': {
		html: `<en-skeleton id="demo-target" style="block-size:4.5rem;inline-size:min(100%,20rem)"></en-skeleton>`,
		targetSelector: '#demo-target',
	},
	'en-qr-code': {
		html: `<en-qr-code id="demo-target" value="https://westbrook.github.io/en-reve/components/qr-code/" label="QR code for En Reve QR Code documentation">Scan to open this component page</en-qr-code>`,
		targetSelector: '#demo-target',
	},
	'en-breadcrumbs': {
		html: `<en-breadcrumbs id="demo-target" label="Location">
  <a href="#workspace">Workspace</a>
  <a href="#themes">Themes</a>
  <span aria-current="page">Observatory</span>
</en-breadcrumbs>`,
		targetSelector: '#demo-target',
	},
	'en-navigation': {
		html: `<en-navigation id="demo-target" label="Document sections">
  <a href="#overview" aria-current="page">Overview</a>
  <a href="#tokens">Tokens</a>
  <a href="#accessibility">Accessibility</a>
</en-navigation>`,
		targetSelector: '#demo-target',
	},
	'en-navigation-group': {
		html: `<en-navigation label="Project sidebar" layout="sidebar" style="inline-size:min(100%,18rem)">
  <en-navigation-group id="demo-target" label="Foundations" open>
    <a href="#tokens" aria-current="page">Design tokens</a>
    <a href="#themes">Theme pairs</a>
  </en-navigation-group>
  <en-navigation-group label="Verification">
    <a href="#a11y">Accessibility</a>
  </en-navigation-group>
</en-navigation>`,
		targetSelector: '#demo-target',
	},
	'en-pagination': {
		html: `<en-pagination id="demo-target" label="Results pages" page="2" count="8"></en-pagination>`,
		targetSelector: '#demo-target',
	},
	'en-calendar': {
		html: `<en-calendar id="demo-target" label="Release date" value="2026-12-25"></en-calendar>`,
		targetSelector: '#demo-target',
	},
	'en-date-input': {
		html: `<en-date-input id="demo-target" label="Publish date" value="2026-12-25"></en-date-input>`,
		targetSelector: '#demo-target',
	},
	'en-date-picker': {
		html: `<en-date-picker id="demo-target" label="Milestone target" value="2026-12-25"></en-date-picker>`,
		targetSelector: '#demo-target',
	},
	'en-time-field': {
		html: `<en-time-field id="demo-target" label="Review call" value="14:30"></en-time-field>`,
		targetSelector: '#demo-target',
	},
	'en-color-field': {
		html: `<en-color-field id="demo-target" label="Accent seed" value="#2457d6"></en-color-field>`,
		targetSelector: '#demo-target',
	},
	'en-color-picker': {
		html: `<en-color-picker id="demo-target" label="Brand accent" value="#2457d6"></en-color-picker>`,
		targetSelector: '#demo-target',
	},
	'en-color-slider': {
		html: `<en-color-slider id="demo-target" label="Hue angle" min="0" max="360" value="222" show-value style="inline-size:min(100%,20rem)"></en-color-slider>`,
		targetSelector: '#demo-target',
	},
	'en-color-plane': {
		html: `<en-color-plane id="demo-target" label="Saturation and lightness" value="#2457d6" style="inline-size:min(100%,18rem)"></en-color-plane>`,
		targetSelector: '#demo-target',
	},
	'en-color-wheel': {
		html: `<en-color-wheel id="demo-target" label="Accent hue" value="222"></en-color-wheel>`,
		targetSelector: '#demo-target',
	},
	'en-swatch': {
		html: `<div style="display:flex;gap:0.5rem;align-items:center">
  <en-swatch id="demo-target" color="#2457d6" label="Cobalt accent"></en-swatch>
  <en-swatch color="#d9381e" label="Sleeve vermilion"></en-swatch>
  <en-swatch color="#0d7a5f" label="Editorial emerald"></en-swatch>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-tree': {
		html: `<en-tree id="demo-target" label="Package layers" style="inline-size:min(100%,20rem)">
  <en-tree-item value="tokens">tokens
    <en-tree-item slot="children" value="default-css">default.css</en-tree-item>
    <en-tree-item slot="children" value="theme-ts">theme.ts</en-tree-item>
  </en-tree-item>
  <en-tree-item value="elements">elements</en-tree-item>
</en-tree>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'expanded' in el) el.expanded = ['tokens'];`,
		targetSelector: '#demo-target',
	},
	'en-tree-item': {
		html: `<en-tree id="demo-tree" label="Workspace" style="inline-size:min(100%,20rem)">
  <en-tree-item id="demo-target" value="src">src
    <en-tree-item slot="children" value="index">index.ts</en-tree-item>
  </en-tree-item>
</en-tree>`,
		js: `const el = stage.querySelector('#demo-tree');
if (el && 'expanded' in el) el.expanded = ['src'];`,
		targetSelector: '#demo-target',
	},
	'en-toolbar': {
		html: `<en-toolbar id="demo-target" label="Editor tools">
  <en-button variant="secondary" size="small">Undo</en-button>
  <en-button variant="secondary" size="small">Redo</en-button>
  <en-toggle-button variant="secondary" size="small" pressed>Snap</en-toggle-button>
</en-toolbar>`,
		targetSelector: '#demo-target',
	},
	'en-chart': {
		html: `<en-chart id="demo-target" label="Weekly velocity" summary="Build increased to 12 items this sprint." style="inline-size:min(100%,24rem)"></en-chart>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'data' in el) {
  el.data = [
    { key: 'design', label: 'Design', value: 7 },
    { key: 'tokens', label: 'Tokens', value: 9 },
    { key: 'build', label: 'Build', value: 12 },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-file-upload': {
		html: `<en-file-upload id="demo-target" label="Upload theme JSON" accept=".json,application/json" style="inline-size:min(100%,24rem)"></en-file-upload>`,
		targetSelector: '#demo-target',
	},
	'en-validation-summary': {
		html: `<en-validation-summary id="demo-target" heading="Two fields need attention" style="inline-size:min(100%,26rem)"></en-validation-summary>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { target: 'demo-target', message: 'Enter a project title.' },
    { target: 'demo-target', message: 'Select a release date.' },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-table': {
		html: `<en-table id="demo-target" label="Theme token summary" sticky style="inline-size:min(100%,30rem)">
  <table class="en-table">
    <thead>
      <tr><th scope="col">Role</th><th scope="col">Token</th><th scope="col">Contrast</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Primary action</th><td><code>--en-color-action</code></td><td>WCAG AA</td></tr>
      <tr><th scope="row">Control border</th><td><code>--en-color-boundary</code></td><td>3.0:1+</td></tr>
    </tbody>
  </table>
</en-table>`,
		targetSelector: '#demo-target',
	},
	'en-data-table': {
		html: `<en-data-table id="demo-target" label="Design system packages" caption="Verified workspace packages" page-size="4" style="inline-size:min(100%,32rem)"></en-data-table>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'columns' in el) {
  el.getKey = row => row.id;
  el.columns = [
    { key: 'pkg', label: 'Package', rowHeader: true, renderCell: row => row.pkg },
    { key: 'layer', label: 'Responsibility', renderCell: row => row.layer },
    { key: 'status', label: 'Status', renderCell: row => row.status },
  ];
  el.items = [
    { id: 'tokens', pkg: '@en-reve/tokens', layer: 'Theme & token compiler', status: 'Verified' },
    { id: 'styles', pkg: '@en-reve/styles', layer: 'Portable CSS & adapters', status: 'Verified' },
    { id: 'elements', pkg: '@en-reve/elements', layer: '98 custom elements', status: 'Verified' },
    { id: 'ssr', pkg: '@en-reve/ssr', layer: 'Declarative Shadow DOM', status: 'Verified' },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-selection-collection': {
		html: `<en-selection-collection id="demo-target" label="Exportable artboards" value='["cover"]' style="inline-size:min(100%,28rem)">
  <en-button slot="actions" variant="secondary" size="small">Export selected</en-button>
</en-selection-collection>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'cover', label: '01 · Issue Cover (SVG)' },
    { value: 'colophon', label: '02 · Colophon & Grid' },
    { value: 'specimen', label: '03 · Type Specimen' },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-query-builder': {
		html: `<en-query-builder id="demo-target" label="Filter assets" style="inline-size:min(100%,30rem)"></en-query-builder>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'fields' in el) {
  el.fields = [
    { value: 'status', label: 'Status', type: 'text' },
    { value: 'lcpMs', label: 'Cold LCP (ms)', type: 'number' },
  ];
  el.value = {
    match: 'all',
    clauses: [{ id: 'c1', field: 'status', operator: 'equals', value: 'verified' }],
  };
}`,
		targetSelector: '#demo-target',
	},
	'en-questionnaire': {
		html: `<en-questionnaire id="demo-target" label="Theme adoption intake" style="inline-size:min(100%,28rem)"></en-questionnaire>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'questions' in el) {
  el.questions = [
    {
      id: 'density',
      label: 'Target workspace density',
      required: true,
      options: [
        { value: 'compact', label: 'Compact (data & IDE tools)' },
        { value: 'comfortable', label: 'Comfortable (editorial & studio)' },
      ],
    },
    {
      id: 'brand',
      label: 'Theme namespace',
      description: 'Used for data-en-theme scoping.',
      optional: true,
    },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-carousel': {
		html: `<en-carousel id="demo-target" label="Theme previews" style="inline-size:min(100%,28rem)">
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 1</strong> — Default Editorial</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 2</strong> — Observatory Glass</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 3</strong> — Sleeve Print</div></en-carousel-slide>
</en-carousel>`,
		targetSelector: '#demo-target',
	},
	'en-carousel-slide': {
		html: `<en-carousel label="Artboard slides" style="inline-size:min(100%,26rem)">
  <en-carousel-slide id="demo-target"><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Cover study</strong> — 4:5 aspect ratio</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Detail plate</strong> — 16:9 aspect ratio</div></en-carousel-slide>
</en-carousel>`,
		targetSelector: '#demo-target',
	},
	'en-media-viewer': {
		html: `<div>
  <en-button id="demo-viewer-opener" variant="secondary">Inspect plates in Media Viewer</en-button>
  <en-media-viewer id="demo-target" for="demo-viewer-opener" label="Specimen plates"></en-media-viewer>
</div>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  const svg1 = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><rect width="100%" height="100%" fill="#172554"/><text x="50%" y="50%" fill="#f8fafc" font-family="sans-serif" font-size="22" text-anchor="middle">Plate 01 · Observatory</text></svg>');
  const svg2 = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><rect width="100%" height="100%" fill="#7c2d12"/><text x="50%" y="50%" fill="#fff7ed" font-family="sans-serif" font-size="22" text-anchor="middle">Plate 02 · Sleeve</text></svg>');
  el.items = [
    { key: 'plate-1', src: svg1, alt: 'Observatory specimen plate', caption: 'Plate 01 · Observatory' },
    { key: 'plate-2', src: svg2, alt: 'Sleeve specimen plate', caption: 'Plate 02 · Sleeve' },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-split-view': {
		html: `<en-split-view id="demo-target" label="Workspace panes" value="42" style="min-block-size:9.5rem;inline-size:min(100%,30rem);border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)">
  <div slot="primary" style="padding:0.9rem"><strong>Outline</strong><p style="margin:0.35rem 0 0;font-size:0.85rem">Resize via the keyboard-accessible splitter.</p></div>
  <div slot="secondary" style="padding:0.9rem"><strong>Canvas</strong><p style="margin:0.35rem 0 0;font-size:0.85rem">Logical inline sizing adapts cleanly in RTL.</p></div>
</en-split-view>`,
		targetSelector: '#demo-target',
	},
	'en-splitter': {
		html: `<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;min-block-size:7rem;inline-size:min(100%,26rem);border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)">
  <div style="padding:0.85rem;font-size:0.86rem">Inspector</div>
  <en-splitter id="demo-target" label="Resize inspector pane" min="20" max="80" value="50"></en-splitter>
  <div style="padding:0.85rem;font-size:0.86rem">Preview</div>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-stack': {
		html: `<en-stack id="demo-target" gap="medium">
  <en-badge variant="accent">Layer 01 · Tokens</en-badge>
  <en-badge variant="success">Layer 02 · Styles</en-badge>
  <en-badge>Layer 03 · Elements</en-badge>
</en-stack>`,
		targetSelector: '#demo-target',
	},
	'en-presence': {
		html: `<en-presence id="demo-target" name="Ada Lovelace" initials="AL" status="online"></en-presence>`,
		targetSelector: '#demo-target',
	},
	'en-presence-group': {
		html: `<en-presence-group id="demo-target" label="Active editors">
  <en-presence name="Ada Lovelace" initials="AL" status="online"></en-presence>
  <en-presence name="Grace Hopper" initials="GH" status="away"></en-presence>
</en-presence-group>`,
		targetSelector: '#demo-target',
	},
	'en-activity-feed': {
		html: `<en-activity-feed id="demo-target" label="Recent project activity" style="inline-size:min(100%,28rem)">
  <strong slot="header">Today</strong>
  <en-activity-item author="Ada Lovelace" label="Tokens compiled" datetime="2026-12-25T10:15:00Z" time-label="10:15 UTC">Promoted dark-mode contrast pairs.</en-activity-item>
  <en-activity-item author="Grace Hopper" label="SSR receipt sealed" datetime="2026-12-25T11:02:00Z" time-label="11:02 UTC">Verified 0.0000 CLS across 180 runs.</en-activity-item>
</en-activity-feed>`,
		targetSelector: '#demo-target',
	},
	'en-activity-item': {
		html: `<en-activity-feed label="Activity log" style="inline-size:min(100%,28rem)">
  <en-activity-item id="demo-target" author="Ada Lovelace" label="Theme updated" datetime="2026-12-25T14:20:00Z" time-label="14:20 UTC">Adjusted control boundary luminance for WCAG 1.4.11.</en-activity-item>
</en-activity-feed>`,
		targetSelector: '#demo-target',
	},
	'en-toast': {
		html: `<en-toast id="demo-target" variant="success" open>Saved candidate theme to disk.</en-toast>`,
		targetSelector: '#demo-target',
	},
	'en-toast-region': {
		html: `<en-toast-region id="demo-target" label="Workspace notifications" placement="inline" style="inline-size:min(100%,26rem)">
  <en-toast variant="info" open>Compiled light and dark token pairs cleanly.</en-toast>
</en-toast-region>`,
		targetSelector: '#demo-target',
	},
	'en-chat-composer': {
		html: `<en-chat-composer id="demo-target" label="Review note" placeholder="Write a review comment…" style="inline-size:min(100%,28rem)"></en-chat-composer>`,
		targetSelector: '#demo-target',
	},
	'en-chat-message': {
		html: `<en-chat-message id="demo-target" author="Ada Lovelace" style="inline-size:min(100%,26rem)">
  <span slot="metadata">Just now</span>
  Updated the Observatory border luminance for dark mode.
</en-chat-message>`,
		targetSelector: '#demo-target',
	},
	'en-transcript': {
		html: `<en-transcript id="demo-target" label="Design review transcript" follow-latest style="inline-size:min(100%,28rem);max-block-size:12rem"></en-transcript>`,
		js: `const el = stage.querySelector('#demo-target');
if (el && 'messages' in el) {
  el.messages = [
    { id: 'm1', author: 'Ada Lovelace', text: 'Checked forced-colors fallbacks on en-dialog.' },
    { id: 'm2', author: 'Grace Hopper', text: 'Confirmed 0.0000 CLS on build-time DSD.' },
    { id: 'm3', author: 'You', text: 'Ready to tag the milestone snapshot.', outgoing: true },
  ];
}`,
		targetSelector: '#demo-target',
	},
	'en-token-editor': {
		html: `<en-token-editor id="demo-target" label="Filter query" value="status:ready" style="inline-size:min(100%,24rem)"></en-token-editor>`,
		targetSelector: '#demo-target',
	},
	'en-rich-text-editor': {
		html: `<en-rich-text-editor id="demo-target" label="Project brief" placeholder="Type / for commands…" style="inline-size:min(100%,28rem)"></en-rich-text-editor>`,
		targetSelector: '#demo-target',
	},
	'en-editor-toolbar': {
		html: `<div style="display:grid;gap:0.5rem;inline-size:min(100%,28rem)">
  <en-editor-toolbar id="demo-target" for="demo-rte-host" label="Brief formatting"></en-editor-toolbar>
  <en-rich-text-editor id="demo-rte-host" label="Brief body" placeholder="Select text to format…"></en-rich-text-editor>
</div>`,
		targetSelector: '#demo-target',
	},
	'en-editor-trigger': {
		html: `<div style="display:grid;gap:0.5rem;inline-size:min(100%,26rem)">
  <div style="display:flex;justify-content:flex-end">
    <en-editor-trigger id="demo-target" for="demo-token-host"></en-editor-trigger>
  </div>
  <en-token-editor id="demo-token-host" label="Command tokens" value=" assign:ada "></en-token-editor>
</div>`,
		js: `const trigger = stage.querySelector('#demo-target');
const editor = stage.querySelector('#demo-token-host');
if (trigger && editor) {
  const ext = {
    id: 'mentions',
    trigger: '@',
    label: 'Insert reviewer mention',
    items: () => [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }],
  };
  if ('extensions' in editor) editor.extensions = [ext];
  if ('extension' in trigger) trigger.extension = ext;
}`,
		targetSelector: '#demo-target',
	},
});

export function hasCuratedStarter(tagName: string): boolean {
	return Object.hasOwn(CURATED_STARTERS, tagName);
}

export function getComponentStarter(component: Pick<APIComponent, 'tagName' | 'sections'>): ComponentStarter {
	const curated = CURATED_STARTERS[component.tagName];
	if (curated) {
		return {
			html: curated.html ?? `<${component.tagName} id="demo-target"></${component.tagName}>`,
			css: curated.css ?? '',
			js: curated.js ?? '',
			targetSelector: curated.targetSelector ?? '#demo-target',
			note: curated.note,
		};
	}

	const title = formatComponentTitle(stripTagPrefix(component.tagName));
	const attrNames = new Set(component.sections.attributes.map(a => a.name));
	const attrs: string[] = ['id="demo-target"'];
	if (attrNames.has('label')) attrs.push(`label="${title}"`);
	if (attrNames.has('value') && !component.tagName.includes('dialog') && !component.tagName.includes('drawer')) {
		attrs.push(`value="${stripTagPrefix(component.tagName)}"`);
	}
	const hasDefaultSlot = component.sections.slots.some(s => s.name === '' || s.name === 'default');
	const inner = hasDefaultSlot ? title : '';
	return {
		html: `<${component.tagName} ${attrs.join(' ')}>${inner}</${component.tagName}>`,
		css: '',
		js: '',
		targetSelector: '#demo-target',
	};
}

/** Extract scalar controls from precomputed APIElementControls or fall back to CEM attributes. */
export function resolveControlsForComponent(
	component: APIComponent,
	precomputed?: readonly APIControlDescriptor[],
): readonly APIControlDescriptor[] {
	if (precomputed && precomputed.length > 0) return precomputed.slice(0, 10);

	const derived: APIControlDescriptor[] = [];
	for (const attr of component.sections.attributes) {
		if (derived.length >= 8) break;
		const type = (attr.type ?? '').trim();
		const propNote = attr.notes.find(n => n.startsWith('Property: '));
		const property = propNote ? propNote.slice('Property: '.length) : attr.name.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());

		if (type === 'boolean') {
			derived.push({ property, attribute: attr.name, kind: 'boolean', optional: true, description: attr.description });
		} else if (/^(['"][^'"]+['"]\s*\|\s*)+['"][^'"]+['"]$/.test(type)) {
			const options = [...type.matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]);
			if (options.length > 1) {
				derived.push({ property, attribute: attr.name, kind: 'enum', options, optional: true, description: attr.description });
			}
		} else if (type === 'string' && ['label', 'placeholder', 'description', 'value', 'name', 'title', 'heading'].includes(attr.name)) {
			derived.push({ property, attribute: attr.name, kind: 'string', optional: true, description: attr.description });
		} else if (type === 'number' && ['value', 'min', 'max', 'step', 'page', 'count', 'rows'].includes(attr.name)) {
			derived.push({ property, attribute: attr.name, kind: 'number', optional: true, description: attr.description });
		}
	}
	return derived;
}

function escapeAttrValue(value: string): string {
	return value.replaceAll('"', '&quot;');
}

function indentLines(text: string, spaces: number): string {
	const pad = ' '.repeat(spaces);
	return text.split('\n').map((line, i) => (i === 0 ? line : pad + line)).join('\n');
}

/** Convert standard HTML snippet attributes (`class=`, inline `style="..."`) into valid JSX markup for React 19. */
function htmlToReactJsx(markup: string, primaryTag: string, hasChange: boolean, extraProps: readonly string[]): string {
	let jsx = markup
		.replace(/\bclass=/g, 'className=')
		.replace(/\bfor=/g, 'for=')
		.replace(/\bstyle="([^"]*)"/g, (_all, rawStyle: string) => {
			const entries = rawStyle
				.split(';')
				.map(s => s.trim())
				.filter(Boolean)
				.map(pair => {
					const idx = pair.indexOf(':');
					if (idx < 0) return '';
					const key = pair.slice(0, idx).trim();
					const val = pair.slice(idx + 1).trim();
					const jsKey = key.startsWith('--') ? JSON.stringify(key) : key.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
					return `${jsKey}: ${JSON.stringify(val)}`;
				})
				.filter(Boolean);
			return entries.length ? `style={{ ${entries.join(', ')} }}` : '';
		});

	// Inject active control props and React 19 `onen-change` handler onto the primary element opening tag
	const injection = [
		...extraProps,
		...(hasChange ? [`onen-change={(event: CustomEvent) => {\n        console.log('Proposed:', event.detail.proposed);\n      }}`] : []),
	];
	if (injection.length > 0) {
		const idPattern = new RegExp(`(<${primaryTag}\\b[^>]*?)(>)`, 'u');
		const replaced = jsx.replace(idPattern, `$1\n      ${injection.join('\n      ')}$2`);
		if (replaced !== jsx) jsx = replaced;
	}
	return jsx;
}

function injectBindingIntoPrimaryTag(markup: string, primaryTag: string, bindingSnippet: string): string {
	if (!bindingSnippet) return markup;
	const pattern = new RegExp(`(<${primaryTag}\\b[^>]*?)(>)`, 'u');
	return markup.replace(pattern, `$1 ${bindingSnippet}$2`);
}

function formatPropValueList(props: Record<string, APIControlValue>): Array<{ attr: string; prop: string; value: APIControlValue }> {
	return Object.entries(props)
		.filter(([, value]) => value !== undefined && value !== '')
		.map(([prop, value]) => ({
			prop,
			attr: prop.replace(/([A-Z])/g, '-$1').toLowerCase(),
			value,
		}));
}

export function buildFrameworkSnippets(
	component: APIComponent,
	options: {
		htmlMarkup: string;
		jsMarkup?: string;
		props: Record<string, APIControlValue>;
		size: string;
		theme: string;
	},
): readonly FrameworkSnippet[] {
	const slug = stripTagPrefix(component.tagName);
	const title = formatComponentTitle(slug);
	const pascal = component.className.replace(/^En/, '') + 'Example';
	const hasChange = component.sections.events.some(e => e.name === 'en-change');
	const hasAction = component.sections.events.some(e => e.name === 'en-action');
	const activeProps = formatPropValueList(options.props);

	// Complete explicit registration closure for parent + every authored child tag in htmlMarkup!
	const defineImports = extractDefineImports(options.htmlMarkup, component.tagName);
	const importLines = [
		`import '@en-reve/tokens/default.css';`,
		...defineImports.map(spec => `import '${spec}';`),
	];

	const htmlAttrLines = [
		...(options.size !== 'inherit' ? [`size="${options.size}"`] : []),
		...activeProps.map(({ attr, value }) =>
			typeof value === 'boolean' ? (value ? attr : '') : `${attr}="${escapeAttrValue(String(value))}"`,
		).filter(Boolean),
	];
	const reactExtraProps = [
		...(options.size !== 'inherit' ? [`size="${options.size}"`] : []),
		...activeProps.map(({ prop, value }) =>
			typeof value === 'boolean' ? `${prop}={${value}}` : typeof value === 'number' ? `${prop}={${value}}` : `${prop}="${escapeAttrValue(String(value))}"`,
		),
	];

	const jsSetupComment = options.jsMarkup?.trim()
		? `\n// Data/property initialization:\n${options.jsMarkup.trim().replace(/\bstage\.querySelector/g, 'document.querySelector').replace(/(?<!\.)\blog\(/g, 'console.log(')}\n`
		: '';

	const snippetHtml = `<!-- Serve default.css from @en-reve/tokens (or import '@en-reve/tokens/default.css' in your bundler) -->
<link rel="stylesheet" href="/tokens/default.css" />

${options.htmlMarkup}

<script type="module">
${defineImports.map(spec => `  import '${spec}';`).join('\n')}${jsSetupComment ? '\n' + indentLines(jsSetupComment.trim(), 2) : ''}${hasChange ? `
  document.querySelector('${component.tagName}')?.addEventListener('en-change', (event) => {
    console.log('Proposed value:', event.detail.proposed);
  });` : hasAction ? `
  document.querySelector('${component.tagName}')?.addEventListener('en-action', (event) => {
    console.log('Action:', event.detail);
  });` : ''}
</script>`;

	const litTemplateMarkup = injectBindingIntoPrimaryTag(
		options.htmlMarkup,
		component.tagName,
		hasChange
			? `@en-change=\${(event: CustomEvent) => console.log('Proposed:', event.detail.proposed)}`
			: hasAction
				? `@en-action=\${(event: CustomEvent) => console.log('Action:', event.detail)}`
				: '',
	);

	const litCode = `import { LitElement, html } from 'lit';
${importLines.join('\n')}

export class ${pascal} extends LitElement {${options.jsMarkup?.trim() ? `\n  protected firstUpdated() {\n    const stage = this.renderRoot;\n    const log = console.log;\n    ${indentLines(options.jsMarkup.trim(), 4)}\n  }\n` : ''}
  render() {
    return html\`
      ${indentLines(litTemplateMarkup, 6)}
    \`;
  }
}`;

	const reactJsx = htmlToReactJsx(options.htmlMarkup, component.tagName, hasChange, reactExtraProps);
	const reactCode = `// React 19 binds custom element events via 'on<exact-event-name>' (e.g. onen-change).
${importLines.join('\n')}

export function ${pascal}() {${hasChange ? `\n  // Call event.preventDefault() synchronously inside onen-change to veto and roll back.` : ''}
  return (
    ${indentLines(reactJsx, 4)}
  );
}`;

	const vueMarkup = injectBindingIntoPrimaryTag(
		options.htmlMarkup,
		component.tagName,
		hasChange ? `@en-change="onChange"` : hasAction ? `@en-action="onAction"` : '',
	);
	const vueCode = `<script setup lang="ts">
${importLines.join('\n')}
${hasChange ? `\nfunction onChange(event: CustomEvent) {\n  console.log('Proposed:', event.detail.proposed);\n}` : hasAction ? `\nfunction onAction(event: CustomEvent) {\n  console.log('Action:', event.detail);\n}` : ''}
</script>

<template>
  ${indentLines(vueMarkup, 2)}
</template>`;

	const svelteMarkup = injectBindingIntoPrimaryTag(
		options.htmlMarkup,
		component.tagName,
		hasChange
			? `onen-change={(event: CustomEvent) => console.log('Proposed:', event.detail.proposed)}`
			: hasAction
				? `onen-action={(event: CustomEvent) => console.log('Action:', event.detail)}`
				: '',
	);
	const svelteCode = `<script lang="ts">
${importLines.map(line => '  ' + line).join('\n')}
</script>

${svelteMarkup}`;

	const attrSummary = component.sections.attributes.slice(0, 12).map(a => `- \`${a.name}\` (${a.type ?? 'any'}): ${a.description ?? 'No description.'}`).join('\n') || '- None';
	const eventSummary = component.sections.events.map(e => `- \`${e.name}\` (${e.type ?? 'CustomEvent'}): ${e.description ?? 'No description.'}`).join('\n') || '- None';
	const slotSummary = component.sections.slots.map(s => `- \`${s.name || 'default'}\`: ${s.description ?? 'Default content.'}`).join('\n') || '- None';
	const partSummary = component.sections.cssParts.slice(0, 10).map(p => `- \`::part(${p.name})\`: ${p.description ?? 'Public style hook.'}`).join('\n') || '- None';

	const aiPrompt = `# En Reve Component Contract: ${title} (\`<${component.tagName}>\`)

Use the verified En Reve custom element \`<${component.tagName}>\` (\`${component.className}\`).

## Explicit Registration (Parent + Authored Children)
\`\`\`ts
${importLines.join('\n')}
// Pure class import (registers nothing):
// import { ${component.className} } from '${component.classImport}';
\`\`\`

## Implementation Rules
- Never rely on side-effecting barrel imports; register every rendered \`en-*\` element via \`@en-reve/elements/define/<name>.js\`.
- In React 19, listen to custom events using exact event names (\`onen-change\`, \`onen-action\`) rather than camelCase \`onEnChange\`.
- Customize visuals only via documented \`--en-*\` CSS custom properties, public \`::part()\` selectors, and slots — never private shadow DOM classes.
${hasChange ? '- Listen to synchronous cancelable `en-change` (`event.detail.proposed`); call `event.preventDefault()` to veto. Authoritative property writes are silent.\n' : ''}- Theme preview active: \`${options.theme}\`${htmlAttrLines.length ? ` · Current attributes: \`${htmlAttrLines.join(' ')}\`` : ''}.

## Starter Markup
\`\`\`html
${options.htmlMarkup}
\`\`\`${options.jsMarkup?.trim() ? `\n\n## Property Initialization\n\`\`\`ts\n${options.jsMarkup.trim()}\n\`\`\`` : ''}

## Key Attributes
${attrSummary}

## Events
${eventSummary}

## Slots
${slotSummary}

## CSS Parts
${partSummary}`;

	return [
		{ id: 'html', label: 'HTML / ESM', filename: `${slug}.html`, code: snippetHtml },
		{ id: 'lit', label: 'Lit', filename: `${slug}-example.ts`, code: litCode },
		{ id: 'react', label: 'React 19', filename: `${pascal}.tsx`, code: reactCode },
		{ id: 'vue', label: 'Vue 3', filename: `${pascal}.vue`, code: vueCode },
		{ id: 'svelte', label: 'Svelte 5', filename: `${pascal}.svelte`, code: svelteCode },
		{ id: 'ai', label: 'Copy for AI', filename: `${slug}-prompt.md`, code: aiPrompt },
	];
}

export interface AccessibilityNote {
	readonly title: string;
	readonly detail: string;
}

export function buildComponentAccessibilityNotes(component: APIComponent): readonly AccessibilityNote[] {
	const notes: AccessibilityNote[] = [];
	const tag = component.tagName;
	const attrs = new Set(component.sections.attributes.map(a => a.name));
	const events = new Set(component.sections.events.map(e => e.name));

	if (attrs.has('name') || /field|input|textarea|checkbox|switch|radio|slider|select|combobox|multiselect|upload|rating|date|time|color/.test(tag)) {
		notes.push({
			title: 'Form association & cross-shadow labels',
			detail: 'Participates in native <form> submission, validation, and reset via ElementInternals (FACE), with shadowRootOptions.referenceTarget where supported.',
		});
	}
	if (/dialog|drawer|popover|tooltip|hover-card|menu|command|media-viewer|sheet/.test(tag)) {
		notes.push({
			title: 'Browser top-layer & focus restoration',
			detail: 'Uses native <dialog> / Popover top-layer promotion, Escape dismissal, and returns keyboard focus to the opener on close.',
		});
	}
	if (/tabs|segmented|toolbar|menu|menubar|tree|radio-group|toggle-group|pagination|calendar|breadcrumbs|carousel/.test(tag)) {
		notes.push({
			title: 'Roving keyboard navigation',
			detail: 'Supports Arrow, Home, and End navigation with predictable Tab stops and preserved focus when items update.',
		});
	}
	if (events.has('en-input') || /text-field|textarea|search-input|number-field|otp|rich-text|token-editor/.test(tag)) {
		notes.push({
			title: 'EditingController IME & draft preservation',
			detail: 'Owns the live native input without competing Lit .value writes — preserving IME composition, selection range, and drafts on canceled en-change.',
		});
	}
	if (events.has('en-change')) {
		notes.push({
			title: 'Synchronous cancelable en-change',
			detail: 'Dispatches cancelable en-change with event.detail.proposed; calling event.preventDefault() rolls back accepted state cleanly without moving focus.',
		});
	}
	notes.push({
		title: ':focus-visible, touch-safe hover & user preferences',
		detail: 'Focus indicators use :focus-visible, hover states are gated behind @media (hover: hover), and styles respect prefers-reduced-motion, forced-colors, and dir="rtl".',
	});
	return notes;
}
