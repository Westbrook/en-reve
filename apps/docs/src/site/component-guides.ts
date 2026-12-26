import type { APIComponent } from '../api-reference/model.js';
import { formatComponentTitle, stripTagPrefix } from './catalog-data.js';
import { extractDefineImports, type ComponentStarter } from './playground-presets.js';

export interface NativeStyleAlternative {
	readonly stylesheet: string;
	readonly summary: string;
	readonly code: string;
}

export interface ComponentAnatomyInfo {
	readonly semanticOwner: string;
	readonly childRegistration: string;
	readonly authoredChildren: readonly string[];
}

export interface KeyboardInteractionRow {
	readonly keys: string;
	readonly behavior: string;
}

export interface ComponentScenario {
	readonly id: string;
	readonly title: string;
	readonly summary: string;
	readonly html: string;
	readonly css: string;
	readonly js: string;
	readonly imports: readonly string[];
}

export interface ComponentBehavioralGuide {
	readonly whenToUse: readonly string[];
	readonly whenNotToUse: readonly string[];
	readonly nativeAlternative?: NativeStyleAlternative;
	readonly anatomy: ComponentAnatomyInfo;
	readonly keyboard: readonly KeyboardInteractionRow[];
	readonly scenarios: readonly ComponentScenario[];
}

const AUTHORED_CHILDREN_MAP: Readonly<Record<string, readonly string[]>> = Object.freeze({
	'en-accordion': ['en-accordion-item'],
	'en-activity-feed': ['en-activity-item'],
	'en-button-group': ['en-button', 'en-toggle-button'],
	'en-carousel': ['en-carousel-slide'],
	'en-checkbox-group': ['en-choice-option'],
	'en-context-menu': ['en-menu-item'],
	'en-menu': ['en-menu-item'],
	'en-navigation': ['en-navigation-group'],
	'en-presence-group': ['en-presence'],
	'en-progress-steps': ['en-progress-step'],
	'en-radio-group': ['en-radio'],
	'en-segmented-control': ['en-segmented-item'],
	'en-select': ['en-select-option'],
	'en-tabs': ['en-tab', 'en-tab-panel'],
	'en-toast-region': ['en-toast'],
	'en-toolbar': ['en-button', 'en-toggle-button'],
	'en-tree': ['en-tree-item'],
});

function resolveNativeAlternative(tag: string): NativeStyleAlternative | undefined {
	if (tag === 'en-button' || tag === 'en-toggle-button') {
		return {
			stylesheet: '@en-reve/styles/buttons.css',
			summary: 'For static server-rendered triggers that do not need Shadow DOM slot composition, icon-only label enforcement, or custom element press state, style a native <button> directly with the shared token-backed helper.',
			code: `import '@en-reve/tokens/default.css';
import '@en-reve/styles/buttons.css';

// <button type="button" class="en-button" data-variant="primary">Publish</button>`,
		};
	}
	if (tag === 'en-link') {
		return {
			stylesheet: '@en-reve/styles/links.css',
			summary: 'Inside ordinary prose or server-rendered navigation lists where Shadow DOM encapsulation is unnecessary, apply the portable link stylesheet to native <a> elements.',
			code: `import '@en-reve/tokens/default.css';
import '@en-reve/styles/links.css';

// <a class="en-link" href="/guides/">Read the handbook</a>`,
		};
	}
	if (tag === 'en-table' || tag === 'en-data-table') {
		return {
			stylesheet: '@en-reve/styles/table.css',
			summary: 'When rendering small static tables without sticky scrollports, virtual windowing, or interactive sort/selection state, style a native <table> directly with @en-reve/styles/table.css.',
			code: `import '@en-reve/tokens/default.css';
import '@en-reve/styles/table.css';

// <table class="en-table"><caption>Tokens</caption>...</table>`,
		};
	}
	if (tag === 'en-radio' || tag === 'en-radio-group') {
		return {
			stylesheet: '@en-reve/styles/radio.css',
			summary: 'For plain HTML forms that do not need custom-element roving state or cancelable en-change transactions, native <fieldset> + <input type="radio"> inputs can consume @en-reve/styles/radio.css.',
			code: `import '@en-reve/tokens/default.css';
import '@en-reve/styles/radio.css';

// <fieldset><legend>Profile</legend><label><input class="en-radio" type="radio" name="p" value="srgb"> sRGB</label></fieldset>`,
		};
	}
	if (tag === 'en-transcript' || tag === 'en-activity-feed') {
		return {
			stylesheet: '@en-reve/styles/scroll-area.css',
			summary: 'When you only need token-themed scrollbars and overscroll containment on an ordinary overflow container (without follow-latest or pagination state), use the CSS scroll-area helper instead of a wrapper custom element.',
			code: `import '@en-reve/tokens/default.css';
import '@en-reve/styles/scroll-area.css';

// <div class="en-scroll-area" tabindex="0" style="max-block-size:16rem;overflow:auto">...</div>`,
		};
	}
	if (tag === 'en-card' || tag === 'en-stack' || tag === 'en-alert') {
		return {
			stylesheet: '@en-reve/styles/content.css',
			summary: 'For pure prose callouts, blockquotes, and vertical rhythm inside article documents without custom element hydration, pair @en-reve/styles/typography.css and content.css.',
			code: `import '@en-reve/tokens/default.css';
import '@en-reve/styles/typography.css';
import '@en-reve/styles/content.css';`,
		};
	}
	return undefined;
}

function resolveSemanticOwner(component: APIComponent): ComponentAnatomyInfo {
	const tag = component.tagName;
	const authoredChildren = AUTHORED_CHILDREN_MAP[tag] ?? [];
	const childRegistration = authoredChildren.length > 0
		? `Requires explicit registration of authored child descriptors (${authoredChildren.map(c => `@en-reve/elements/define/${stripTagPrefix(c)}.js`).join(', ')}). Internal generated sub-elements register automatically.`
		: 'Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.';

	if (/^en-(dialog|drawer|sheet|media-viewer|command-palette)$/.test(tag)) {
		return {
			semanticOwner: 'Native <dialog> promoted to the browser top layer via showModal(), with inert background isolation, Escape/backdrop close negotiation, and automatic opener focus restoration.',
			childRegistration,
			authoredChildren,
		};
	}
	if (/^en-(popover|tooltip|hover-card|menu|context-menu)$/.test(tag)) {
		return {
			semanticOwner: 'Browser Popover API top-layer surface paired with viewport-collision anchor positioning and light-dismiss focus management.',
			childRegistration,
			authoredChildren,
		};
	}
	if (/^en-(text-field|textarea|search-input|number-field|otp-field|date-input|time-field|color-field)$/.test(tag)) {
		return {
			semanticOwner: 'Native text/numeric <input> or <textarea> owned by EditingController (preserving live drafts, cursor selection, and IME composition) + ElementInternals Form-Associated Custom Element (FACE) + shadowRootOptions.referenceTarget = "control".',
			childRegistration,
			authoredChildren,
		};
	}
	if (/^en-(select|combobox|multiselect|checkbox|checkbox-group|switch|radio-group|slider|range-slider|rating|file-upload|color-slider|color-plane|color-wheel|color-picker|date-picker|segmented-control|toggle-group|selection-collection)$/.test(tag)) {
		return {
			semanticOwner: 'Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.',
			childRegistration,
			authoredChildren,
		};
	}
	if (/^en-(tabs|accordion|toolbar|menubar|tree|pagination|carousel|button-group)$/.test(tag)) {
		return {
			semanticOwner: 'Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.',
			childRegistration,
			authoredChildren,
		};
	}
	if (/^en-(button|toggle-button)$/.test(tag)) {
		return {
			semanticOwner: 'Native <button> inside open ShadowRoot with tactile press-state tokens, aria-pressed state (toggle), and optional form submit/reset delegation.',
			childRegistration,
			authoredChildren,
		};
	}
	if (tag === 'en-link') {
		return {
			semanticOwner: 'Native <a> anchor inside open ShadowRoot preserving browser middle-click, context-menu, drag, and visited-link semantics.',
			childRegistration,
			authoredChildren,
		};
	}
	return {
		semanticOwner: 'Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.',
		childRegistration,
		authoredChildren,
	};
}

function resolveWhenGuidance(component: APIComponent): { whenToUse: readonly string[]; whenNotToUse: readonly string[] } {
	const tag = component.tagName;
	const hasChange = component.sections.events.some(e => e.name === 'en-change');

	if (tag === 'en-button') {
		return {
			whenToUse: [
				'Triggering immediate in-page actions, dialog openers, or native <form> submission/reset.',
				'Surfaces needing coordinated primary, secondary, ghost, or danger emphasis across all 18 compiled themes.',
			],
			whenNotToUse: [
				'Navigating to a URL or route — use <en-link> or a native <a> so middle-click, copy-link, and SEO crawlability work.',
				'Binary on/off state that persists while pressed — use <en-toggle-button> (aria-pressed) or <en-switch>.',
			],
		};
	}
	if (tag === 'en-toggle-button') {
		return {
			whenToUse: [
				'Binary pressed/unpressed controls (such as formatting toggles or pin actions) exposing aria-pressed and cancelable en-change.',
				'Pairing with <en-tooltip> for supplemental labels or shortcuts — tooltips accept toggle-button triggers directly, including under scoped registries.',
			],
			whenNotToUse: [
				'Opening a popover, dialog, menu, or color picker — those surfaces intentionally exclude toggle-button triggers so aria-pressed never mixes with aria-haspopup/aria-expanded.',
				'Form field yes/no settings with persistent helper descriptions — use <en-switch> or <en-checkbox>.',
			],
		};
	}
	if (tag === 'en-tooltip') {
		return {
			whenToUse: [
				'Supplemental, non-essential descriptions or keyboard shortcut hints for native <button>, <en-button>, <en-toggle-button>, and aliased button capability holders (via Symbol.for(\'@en-reve/elements/kind/v1\')).',
				'Compact icon-only toolbar actions whose primary accessible name is already set on the trigger.',
			],
			whenNotToUse: [
				'Interactive links, forms, or confirmation controls inside the floating layer — use <en-popover> or <en-dialog> with a non-toggle button trigger.',
				'Essential instructions required to complete a task — render visible inline help text instead of hiding it behind hover/focus.',
			],
		};
	}
	if (tag === 'en-link') {
		return {
			whenToUse: [
				'Navigating between documents, routes, or in-page #fragment landmarks with full browser link affordances.',
			],
			whenNotToUse: [
				'Triggering stateful mutations or opening modals without a real href — use <en-button> instead of <a href="#">.',
			],
		};
	}
	if (/^en-(dialog|drawer|sheet|media-viewer)$/.test(tag)) {
		return {
			whenToUse: [
				'Focused tasks, confirmations, or side-panel inspectors that require top-layer promotion, Escape dismissal, and deterministic focus return.',
				'Flows where cancelable en-change lets you guard unsaved edits before allowing the overlay to close.',
			],
			whenNotToUse: [
				'Never nest a modal <en-dialog> inside another modal dialog — step within one surface or complete the parent task first.',
				'Non-blocking contextual hints or lightweight menus — prefer <en-popover>, <en-menu>, or <en-tooltip>.',
			],
		};
	}
	if (tag === 'en-command-palette') {
		return {
			whenToUse: [
				'Keyboard-first Cmd/Ctrl+K action launchers and searchable command catalogs with instant combobox filtering.',
			],
			whenNotToUse: [
				'Small fixed 3–6 item action lists anchored to a toolbar button — use <en-menu> for lower cognitive overhead.',
			],
		};
	}
	if (/^en-(tabs|tab|tab-panel)$/.test(tag)) {
		return {
			whenToUse: [
				'Switching between peer views of the same context (such as Preview, Code, and Events) while preserving inactive panel state.',
			],
			whenNotToUse: [
				'Sequential multi-step wizard flows — use <en-progress-steps> or <en-questionnaire>.',
				'Primary site-wide URL navigation — use <en-navigation> with real <a> links.',
			],
		};
	}
	if (/^en-(segmented-control|segmented-item)$/.test(tag)) {
		return {
			whenToUse: [
				'Mutually exclusive 2–5 option view or mode switches (density, alignment, chart metric) where all choices fit on one line.',
			],
			whenNotToUse: [
				'Lists with more than 5 options or long labels — use <en-select> or <en-radio-group> so labels never truncate.',
			],
		};
	}
	if (/^en-(select|select-option|combobox|multiselect)$/.test(tag)) {
		return {
			whenToUse: [
				'Choosing one (or multiple) values from a finite option set inside forms or compact toolbars.',
				tag === 'en-combobox'
					? 'Large option catalogs where type-ahead filtering accelerates selection.'
					: 'Standardized form participation with required validation and cancelable en-change transactions.',
			],
			whenNotToUse: [
				'2–3 short mutually visible choices where seeing all options immediately reduces clicks — prefer <en-radio-group> or <en-segmented-control>.',
				'Triggering imperative commands (like Export or Delete) — use <en-menu> instead of a select dropdown.',
			],
		};
	}
	if (/^en-(table|data-table)$/.test(tag)) {
		return {
			whenToUse: [
				tag === 'en-data-table'
					? 'Structured record collections needing sorting, pagination, virtual windowing, or keyed row selection.'
					: 'Authored HTML tables needing sticky headers, scrollport containment, and token-consistent borders.',
			],
			whenNotToUse: [
				'Two-column key/value metadata summaries or card grids — use semantic <dl> lists or CSS Grid.',
			],
		};
	}
	if (/^en-(skeleton|spinner|progress-bar)$/.test(tag)) {
		return {
			whenToUse: [
				tag === 'en-skeleton'
					? 'Reserving the outer geometry of an asynchronous region with one calm placeholder block to prevent layout shift.'
					: 'Communicating ongoing background work (>300ms) with accessible status labeling.',
			],
			whenNotToUse: [
				tag === 'en-skeleton'
					? 'Stacking dozens of faux text-line skeletons that flicker on fast connections — use one skeleton matching the container box, or render SSR HTML directly.'
					: 'Instant local state transitions (<150ms) where a spinner creates unnecessary visual flash.',
			],
		};
	}

	return {
		whenToUse: [
			`Delivering ${component.description ? component.description.charAt(0).toLowerCase() + component.description.slice(1) : `<${tag}> behavior`} with built-in theme token inheritance and SSR/DSD hydration parity.`,
			...(hasChange
				? ['Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.']
				: ['Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.']),
		],
		whenNotToUse: [
			'Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.',
			'Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.',
		],
	};
}

function resolveKeyboardTable(component: APIComponent): readonly KeyboardInteractionRow[] {
	const tag = component.tagName;

	if (/^en-(button|toggle-button)$/.test(tag)) {
		return [
			{ keys: 'Tab / Shift + Tab', behavior: 'Moves keyboard focus into and out of the button with a :focus-visible contour.' },
			{ keys: 'Enter / Space', behavior: tag === 'en-toggle-button' ? 'Toggles pressed state and dispatches cancelable en-change.' : 'Activates the button (and submits/resets an owning <form> when configured).' },
		];
	}
	if (tag === 'en-link') {
		return [
			{ keys: 'Tab / Shift + Tab', behavior: 'Moves focus to the anchor.' },
			{ keys: 'Enter', behavior: 'Follows the resolved href target (Shift/Cmd/Ctrl modifiers open new window/tab natively).' },
		];
	}
	if (/^en-(dialog|drawer|sheet|media-viewer)$/.test(tag)) {
		return [
			{ keys: 'Tab / Shift + Tab', behavior: 'Cycles focus strictly within the modal top-layer surface while background content remains inert.' },
			{ keys: 'Escape', behavior: 'Requests close via cancelable en-change; if not vetoed, closes and restores focus to the trigger.' },
		];
	}
	if (tag === 'en-command-palette') {
		return [
			{ keys: 'ArrowDown / ArrowUp', behavior: 'Moves active command highlight through filtered results while keeping focus in the search combobox.' },
			{ keys: 'Enter', behavior: 'Dispatches cancelable en-action for the highlighted command and closes the palette.' },
			{ keys: 'Escape', behavior: 'Dismisses the command palette and restores focus to the opener.' },
		];
	}
	if (/^en-(menu|context-menu|menubar)$/.test(tag)) {
		return [
			{ keys: 'ArrowDown / ArrowUp', behavior: 'Moves roving focus vertically across enabled menu items.' },
			...(tag === 'en-menubar' ? [{ keys: 'ArrowRight / ArrowLeft', behavior: 'Switches between top-level menubar triggers.' }] : []),
			{ keys: 'Home / End', behavior: 'Jumps directly to the first or last enabled menu item.' },
			{ keys: 'Enter / Space', behavior: 'Dispatches cancelable en-action for the focused item and closes the menu.' },
			{ keys: 'Escape', behavior: 'Closes the open menu surface and returns focus to its trigger.' },
		];
	}
	if (/^en-(tabs|tab|tab-panel)$/.test(tag)) {
		return [
			{ keys: 'Tab', behavior: 'Enters the tablist on the currently active tab (single Tab stop), then moves into the active tabpanel.' },
			{ keys: 'ArrowRight / ArrowLeft', behavior: 'Moves focus across horizontal tabs (ArrowDown / ArrowUp when orientation="vertical").' },
			{ keys: 'Home / End', behavior: 'Moves focus to the first or last enabled tab.' },
			{ keys: 'Enter / Space', behavior: 'Activates the focused tab when activation="manual" (automatic mode activates on focus).' },
		];
	}
	if (/^en-(segmented-control|segmented-item|radio-group|radio|toggle-group)$/.test(tag)) {
		return [
			{ keys: 'Tab', behavior: 'Enters the group on the selected (or first enabled) option as a single Tab stop.' },
			{ keys: 'ArrowRight / ArrowDown', behavior: 'Moves focus and selection to the next enabled option (wraps cleanly).' },
			{ keys: 'ArrowLeft / ArrowUp', behavior: 'Moves focus and selection to the previous enabled option.' },
			{ keys: 'Space', behavior: 'Toggles or commits the focused option via cancelable en-change.' },
		];
	}
	if (/^en-(slider|range-slider|color-slider|color-wheel|rating|splitter|split-view)$/.test(tag)) {
		return [
			{ keys: 'ArrowRight / ArrowUp', behavior: 'Increments value by one step (respects RTL inline direction on horizontal sliders/splitters).' },
			{ keys: 'ArrowLeft / ArrowDown', behavior: 'Decrements value by one step.' },
			{ keys: 'PageUp / PageDown', behavior: 'Adjusts value by a larger coarse increment.' },
			{ keys: 'Home / End', behavior: 'Jumps directly to minimum or maximum bound.' },
		];
	}
	if (tag === 'en-color-plane') {
		return [
			{ keys: 'ArrowRight / ArrowLeft', behavior: 'Adjusts horizontal chroma/saturation coordinate.' },
			{ keys: 'ArrowUp / ArrowDown', behavior: 'Adjusts vertical lightness/value coordinate.' },
			{ keys: 'Shift + Arrow', behavior: 'Moves in coarse 10% increments across the 2D color plane.' },
		];
	}
	if (/^en-(select|combobox|multiselect)$/.test(tag)) {
		return [
			{ keys: 'Enter / Space / ArrowDown', behavior: 'Opens the option list or focuses the active option.' },
			{ keys: 'ArrowDown / ArrowUp', behavior: 'Navigates options in the popup list.' },
			{ keys: 'Enter', behavior: 'Commits the highlighted option and dispatches cancelable en-change.' },
			{ keys: 'Escape', behavior: 'Closes the popup list while keeping the previously accepted value.' },
		];
	}
	if (/^en-(text-field|textarea|search-input|number-field|otp-field|date-input|time-field|color-field|token-editor|rich-text-editor|chat-composer)$/.test(tag)) {
		return [
			{ keys: 'Standard text & IME keys', behavior: 'Managed natively via EditingController; active IME composition is never clobbered by reactive updates.' },
			...(tag === 'en-number-field' ? [{ keys: 'ArrowUp / ArrowDown', behavior: 'Increments or decrements the numeric value by step.' }] : []),
			...(tag === 'en-search-input' ? [{ keys: 'Escape', behavior: 'Clears the current search query draft.' }] : []),
			...(tag === 'en-rich-text-editor' ? [{ keys: 'Cmd/Ctrl + B / I / K, "/"', behavior: 'Applies inline formatting shortcuts or opens registered slash/mention trigger extensions.' }] : []),
			{ keys: 'Enter / Blur', behavior: 'Commits tentative edits via synchronous cancelable en-change.' },
		];
	}
	if (/^en-(tree|tree-item)$/.test(tag)) {
		return [
			{ keys: 'ArrowDown / ArrowUp', behavior: 'Moves roving focus across visible tree nodes.' },
			{ keys: 'ArrowRight / ArrowLeft', behavior: 'Expands or collapses branch nodes (flips automatically in dir="rtl").' },
			{ keys: 'Home / End', behavior: 'Jumps to the first or last visible node.' },
			{ keys: 'Enter / Space', behavior: 'Selects or activates the focused tree item.' },
		];
	}
	if (tag === 'en-calendar') {
		return [
			{ keys: 'ArrowLeft / ArrowRight', behavior: 'Moves focus by one day.' },
			{ keys: 'ArrowUp / ArrowDown', behavior: 'Moves focus by one week (7 days).' },
			{ keys: 'PageUp / PageDown', behavior: 'Moves focus to previous or next month.' },
			{ keys: 'Enter / Space', behavior: 'Selects the focused date via cancelable en-change.' },
		];
	}
	if (/^en-(accordion|accordion-item)$/.test(tag)) {
		return [
			{ keys: 'Enter / Space', behavior: 'Toggles the focused disclosure header open or closed.' },
			{ keys: 'ArrowDown / ArrowUp', behavior: 'Moves focus between sibling accordion headers.' },
			{ keys: 'Home / End', behavior: 'Moves focus to the first or last accordion header.' },
		];
	}
	if (/^en-(popover|tooltip|hover-card)$/.test(tag)) {
		return [
			{ keys: 'Tab (unto trigger)', behavior: tag === 'en-tooltip' ? 'Displays the tooltip on keyboard :focus-visible without trapping focus.' : 'Focuses the trigger; Enter/Space toggles popover surfaces.' },
			{ keys: 'Escape', behavior: 'Dismisses the open floating surface without moving focus unexpectedly.' },
		];
	}

	return [
		{ keys: 'Tab / Shift + Tab', behavior: 'Navigates interactive controls in DOM order with high-contrast :focus-visible rings.' },
		{ keys: 'Enter / Space', behavior: 'Activates primary interactive affordances where present.' },
	];
}

function buildScenariosForComponent(component: APIComponent, starter: ComponentStarter): readonly ComponentScenario[] {
	const tag = component.tagName;
	const title = formatComponentTitle(stripTagPrefix(tag));
	const attrs = new Set(component.sections.attributes.map(a => a.name));
	const events = new Set(component.sections.events.map(e => e.name));
	const parts = component.sections.cssParts;
	const cssProps = component.sections.cssProperties;

	// Scenario 1: Sizes / Variants / Composition
	let s1Title = 'Sizes & Density Scale';
	let s1Summary = `Compare explicit size="small" and size="large" variants alongside the default medium scale.`;
	let s1Html = starter.html;
	let s1Js = starter.js;

	const variantAttr = component.sections.attributes.find(a => a.name === 'variant');
	const variantOptions = variantAttr?.type ? [...variantAttr.type.matchAll(/['"]([a-z-]+)['"]/g)].map(m => m[1]) : [];
	if (variantOptions.length >= 2 && !starter.js) {
		s1Title = 'Semantic Variants & Sizes';
		s1Summary = `Render all documented variants (${variantOptions.join(', ')}) using shared theme tokens.`;
		s1Html = `<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">\n${variantOptions.map((v, idx) => {
			const idAttr = idx === 0 ? ' id="demo-target"' : '';
			const labelAttr = attrs.has('label') ? ` label="${title} (${v})"` : '';
			const openAttr = attrs.has('open') && (tag === 'en-alert' || tag === 'en-toast') ? ' open' : '';
			const body = component.sections.slots.some(s => s.name === '' || s.name === 'default') ? `${v.charAt(0).toUpperCase() + v.slice(1)}` : '';
			return `  <${tag}${idAttr} variant="${v}"${labelAttr}${openAttr}>${body}</${tag}>`;
		}).join('\n')}\n</div>`;
		s1Js = '';
	} else if (attrs.has('size') && !starter.html.includes('for="')) {
		s1Html = `<div style="display:grid;gap:0.85rem;inline-size:min(100%,28rem)">\n  ${starter.html.replace('id="demo-target"', 'id="demo-target" size="small"')}\n  ${starter.html.replace('id="demo-target"', 'size="large"').replace(/id="[^"]+"/g, '')}\n</div>`;
		if (starter.js) {
			s1Html = starter.html.replace('id="demo-target"', 'id="demo-target" size="small"');
		}
	}

	// Scenario 2: Transactional en-change / en-action / Disabled or Error state
	let s2Title = 'Interactive State & Events';
	let s2Summary = 'Inspect runtime state transitions and accessible status feedback.';
	let s2Html = starter.html;
	let s2Js = starter.js;

	if (events.has('en-change')) {
		s2Title = 'Transactional en-change & Rollback Guard';
		s2Summary = 'Listen to synchronous cancelable en-change (event.detail.proposed); toggle the veto switch or call event.preventDefault() to roll back cleanly.';
		s2Html = `<div style="display:grid;gap:0.75rem;inline-size:min(100%,28rem)">
  <en-switch id="veto-guard" size="small" label="Veto changes via event.preventDefault()"></en-switch>
  ${starter.html}
</div>`;
		s2Js = `${starter.js ? starter.js + '\n' : ''}const target = stage.querySelector('${starter.targetSelector}') || stage.querySelector('${tag}');
const guard = stage.querySelector('#veto-guard');
target?.addEventListener('en-change', (event) => {
  if (guard?.checked) {
    event.preventDefault();
    log('Vetoed proposed value: ' + JSON.stringify(event.detail?.proposed));
    return;
  }
  log('Accepted proposed value: ' + JSON.stringify(event.detail?.proposed));
});`;
	} else if (events.has('en-action')) {
		s2Title = 'Cancelable en-action Command Handling';
		s2Summary = 'Observe delegated en-action intents from user keyboard or pointer activation.';
		s2Js = `${starter.js ? starter.js + '\n' : ''}const target = stage.querySelector('${starter.targetSelector}') || stage.querySelector('${tag}');
target?.addEventListener('en-action', (event) => {
  log('Dispatched en-action: ' + JSON.stringify(event.detail));
});`;
	} else if (attrs.has('disabled')) {
		s2Title = 'Disabled & Read-Only Presentation';
		s2Summary = 'Verify non-interactive contrast and pointer/focus suppression when disabled.';
		s2Html = starter.html.replace('id="demo-target"', 'id="demo-target" disabled');
	}

	// Scenario 3: Verified --en-* Custom Properties & ::part() Styling
	const usableProps = cssProps.slice(0, 2);
	const primaryPart = parts[0]?.name;
	let s3Css = '';
	if (usableProps.length > 0) {
		const propLines = usableProps.map(p => {
			if (p.name.includes('radius')) return `  ${p.name}: 0px;`;
			if (p.name.includes('gap') || p.name.includes('padding')) return `  ${p.name}: 1rem;`;
			if (p.name.includes('border-color') || p.name.includes('indicator-color')) return `  ${p.name}: var(--en-color-action);`;
			if (p.name.includes('background')) return `  ${p.name}: var(--en-color-accent-subtle);`;
			if (p.name.includes('color')) return `  ${p.name}: var(--en-color-action-text);`;
			return `  /* Documented hook: ${p.name} */`;
		});
		s3Css += `${tag}#demo-target {\n${propLines.join('\n')}\n}`;
	}
	if (primaryPart) {
		s3Css += `${s3Css ? '\n\n' : ''}${tag}#demo-target::part(${primaryPart}) {\n  outline: 1px dashed var(--en-color-accent-border);\n  outline-offset: 2px;\n}`;
	}
	if (!s3Css) {
		s3Css = `${tag}#demo-target {\n  --en-color-action: light-dark(#0f766e, #5eead4);\n  --en-color-on-action: light-dark(#ffffff, #042f2e);\n}`;
	}

	const s3Title = primaryPart
		? `Scoped --en-* & ::part(${primaryPart}) Styling`
		: 'Scoped Token Customization';
	const s3Summary = primaryPart
		? `Customize <${tag}> safely using its documented CSS custom properties and ::part(${primaryPart}) surface without coupling to internal shadow classes.`
		: `Override semantic --en-* tokens on a parent or host container while preserving light/dark adaptation.`;

	return [
		{
			id: 'variants',
			title: s1Title,
			summary: s1Summary,
			html: s1Html,
			css: '',
			js: s1Js,
			imports: extractDefineImports(s1Html, tag),
		},
		{
			id: 'behavior',
			title: s2Title,
			summary: s2Summary,
			html: s2Html,
			css: '',
			js: s2Js,
			imports: extractDefineImports(s2Html, tag),
		},
		{
			id: 'styling',
			title: s3Title,
			summary: s3Summary,
			html: starter.html,
			css: s3Css,
			js: starter.js,
			imports: extractDefineImports(starter.html, tag),
		},
	];
}

export function buildComponentGuide(component: APIComponent, starter: ComponentStarter): ComponentBehavioralGuide {
	const { whenToUse, whenNotToUse } = resolveWhenGuidance(component);
	return {
		whenToUse,
		whenNotToUse,
		nativeAlternative: resolveNativeAlternative(component.tagName),
		anatomy: resolveSemanticOwner(component),
		keyboard: resolveKeyboardTable(component),
		scenarios: buildScenariosForComponent(component, starter),
	};
}
