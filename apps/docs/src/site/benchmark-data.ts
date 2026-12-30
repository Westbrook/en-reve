/**
 * Canonical performance summary data mirrored from
 * `plans/native-showcase-performance-results.md` (promoted 2026-12-24 n=30 baseline
 * and contemporaneous 9-system Linux x86_64 refresh).
 */

export interface SystemBenchmarkRow {
	readonly id: string;
	readonly name: string;
	readonly version: string;
	readonly family: 'web-components' | 'react';
	readonly highlight?: boolean;
	/** Distinct library components the showcase delivers; see tooling/benchmarks/count-showcase-components.mjs. */
	readonly componentCount: number;
	/** Sorted list of library components delivered by the showcase. */
	readonly components: readonly string[];
	readonly jsGzKiB: number;
	readonly jsBrKiB: number;
	readonly cssBrKiB: number;
	readonly desktopColdLcpMs: number;
	readonly desktopWarmLcpMs: number;
	readonly mobileColdLcpMs: number;
	readonly mobileWarmLcpMs: number;
	readonly desktopInpMs: number;
	readonly mobileInpMs: number;
	readonly samplesNote: string;
}

export interface OptimizationDeltaRow {
	readonly cell: string;
	readonly before: string;
	readonly after: string;
	readonly delta: string;
}

export interface PromotedAnchorRow {
	readonly suite: 'Load' | 'Interactions';
	readonly profile: string;
	readonly samples: string;
	readonly medianMs: number;
	readonly p75Ms: number;
	readonly rangeMs: string;
	readonly styleMs: number;
	readonly maxCls: string;
	readonly wireKiB: number;
}

export const BENCHMARK_PROVENANCE = Object.freeze({
	date: '2026-12-30',
	enReveCommit: 'fc90c16',
	preOptCommit: 'c1fe7550',
	environment: 'Ubuntu 24.04 Linux x86_64 (4 vCPU), Chromium 153.0.8010.12',
	protocolDigest: '764099c6a8fa6b6a',
	enReveSamples: 'n=7 load / n=5 warm interactions (0 failures, 0.0000 max CLS)',
	peerSamples: 'n=5 load / n=5 warm interactions (0 failures)',
	nonPoolingNote: 'Measured in a single 2026-12-30 Linux x86_64 cohort (peers interleaved in seeded randomized blocks); never pooled with historical runs. Component counts from tooling/benchmarks/count-showcase-components.mjs.',
});

export const SYSTEM_BENCHMARKS: readonly SystemBenchmarkRow[] = Object.freeze([
	{
		id: 'fluent-wc',
		componentCount: 28,
		components: Object.freeze(["accordion", "accordion-item", "avatar", "badge", "button", "checkbox", "dialog", "dialog-body", "drawer", "drawer-body", "dropdown", "field", "link", "listbox", "menu", "menu-button", "menu-item", "menu-list", "option", "progress-bar", "radio", "radio-group", "slider", "switch", "tab", "tablist", "text-input", "textarea"]),
		name: 'Fluent Web Components',
		version: '3.3.0',
		family: 'web-components',
		jsGzKiB: 69.9,
		jsBrKiB: 57.6,
		cssBrKiB: 1.2,
		desktopColdLcpMs: 312.0,
		desktopWarmLcpMs: 152.0,
		mobileColdLcpMs: 1364.0,
		mobileWarmLcpMs: 804.0,
		desktopInpMs: 48.0,
		mobileInpMs: 160.0,
		samplesNote: 'n=5 load, n=5 int',
	},
	{
		id: 'en-reve',
		componentCount: 38,
		components: Object.freeze(["accordion", "accordion-item", "avatar", "badge", "breadcrumbs", "button", "card", "checkbox", "color-field", "combobox", "command-palette", "date-picker", "dialog", "drawer", "icon", "menu", "menu-item", "navigation", "number-field", "popover", "progress-bar", "radio", "radio-group", "rating", "segmented-control", "segmented-item", "select", "select-option", "slider", "stack", "swatch", "switch", "tab", "tab-panel", "tabs", "text-field", "textarea", "toolbar"]),
		name: 'En Reve',
		version: '0.1.0 (2026-12-30)',
		family: 'web-components',
		highlight: true,
		jsGzKiB: 113.7,
		jsBrKiB: 92.4,
		cssBrKiB: 5.9,
		desktopColdLcpMs: 356.0,
		desktopWarmLcpMs: 208.0,
		mobileColdLcpMs: 1844.0,
		mobileWarmLcpMs: 1200.0,
		desktopInpMs: 64.0,
		mobileInpMs: 224.0,
		samplesNote: 'n=7 load, n=5 int',
	},
	{
		id: 'web-awesome',
		componentCount: 28,
		components: Object.freeze(["avatar", "badge", "breadcrumb", "breadcrumb-item", "button", "card", "checkbox", "color-picker", "details", "dialog", "drawer", "dropdown", "dropdown-item", "input", "number-input", "option", "popover", "progress-bar", "radio", "radio-group", "rating", "select", "slider", "switch", "tab", "tab-group", "tab-panel", "textarea"]),
		name: 'Web Awesome',
		version: '3.16.0',
		family: 'web-components',
		jsGzKiB: 119.5,
		jsBrKiB: 93.5,
		cssBrKiB: 4.9,
		desktopColdLcpMs: 344.0,
		desktopWarmLcpMs: 208.0,
		mobileColdLcpMs: 1820.0,
		mobileWarmLcpMs: 968.0,
		desktopInpMs: 64.0,
		mobileInpMs: 304.0,
		samplesNote: 'n=5 load, n=5 int',
	},
	{
		id: 'fluent-react',
		componentCount: 45,
		components: Object.freeze(["Accordion", "AccordionHeader", "AccordionItem", "AccordionPanel", "Breadcrumb", "BreadcrumbButton", "BreadcrumbDivider", "BreadcrumbItem", "Button", "Card", "Checkbox", "Combobox", "Dialog", "DialogActions", "DialogBody", "DialogContent", "DialogSurface", "DialogTitle", "DrawerBody", "DrawerHeader", "DrawerHeaderTitle", "Field", "Input", "Menu", "MenuButton", "MenuItem", "MenuList", "MenuPopover", "MenuTrigger", "Option", "OverlayDrawer", "Popover", "PopoverSurface", "PopoverTrigger", "ProgressBar", "Radio", "RadioGroup", "Rating", "Select", "Slider", "SpinButton", "Switch", "Tab", "TabList", "Textarea"]),
		name: 'Fluent React',
		version: '9.75.3',
		family: 'react',
		jsGzKiB: 224.2,
		jsBrKiB: 177.7,
		cssBrKiB: 1.0,
		desktopColdLcpMs: 428.0,
		desktopWarmLcpMs: 184.0,
		mobileColdLcpMs: 1908.0,
		mobileWarmLcpMs: 840.0,
		desktopInpMs: 72.0,
		mobileInpMs: 200.0,
		samplesNote: 'n=5 load, n=5 int',
	},
	{
		id: 'shadcn-react',
		componentCount: 56,
		components: Object.freeze(["accordion.Accordion", "accordion.AccordionContent", "accordion.AccordionItem", "accordion.AccordionTrigger", "avatar.Avatar", "avatar.AvatarFallback", "breadcrumb.Breadcrumb", "breadcrumb.BreadcrumbItem", "breadcrumb.BreadcrumbLink", "breadcrumb.BreadcrumbList", "breadcrumb.BreadcrumbPage", "breadcrumb.BreadcrumbSeparator", "Button", "Card", "CardContent", "Checkbox", "combobox.Combobox", "combobox.ComboboxContent", "combobox.ComboboxEmpty", "combobox.ComboboxInput", "combobox.ComboboxItem", "combobox.ComboboxList", "dialog.Dialog", "dialog.DialogContent", "dialog.DialogDescription", "dialog.DialogHeader", "dialog.DialogTitle", "dropdown-menu.DropdownMenu", "dropdown-menu.DropdownMenuContent", "dropdown-menu.DropdownMenuItem", "dropdown-menu.DropdownMenuTrigger", "Input", "Label", "popover.Popover", "popover.PopoverContent", "popover.PopoverTrigger", "Progress", "radio-group.RadioGroup", "radio-group.RadioGroupItem", "select.Select", "select.SelectContent", "select.SelectItem", "select.SelectTrigger", "select.SelectValue", "sheet.Sheet", "sheet.SheetContent", "sheet.SheetDescription", "sheet.SheetHeader", "sheet.SheetTitle", "Slider", "Switch", "tabs.Tabs", "tabs.TabsContent", "tabs.TabsList", "tabs.TabsTrigger", "Textarea"]),
		name: 'shadcn React (Base UI)',
		version: '1.10.0',
		family: 'react',
		jsGzKiB: 177.2,
		jsBrKiB: 149.3,
		cssBrKiB: 10.8,
		desktopColdLcpMs: 460.0,
		desktopWarmLcpMs: 192.0,
		mobileColdLcpMs: 1952.0,
		mobileWarmLcpMs: 856.0,
		desktopInpMs: 152.0,
		mobileInpMs: 184.0,
		samplesNote: 'n=5 load, n=5 int',
	},
	{
		id: 'spectrum-wc',
		componentCount: 28,
		components: Object.freeze(["accordion/swc-accordion", "accordion/swc-accordion-item", "action-button/swc-action-button", "avatar/swc-avatar", "badge/swc-badge", "button/swc-button", "overlay-trigger", "popover/swc-popover", "progress-bar/swc-progress-bar", "sp-checkbox", "sp-color-field", "sp-combobox", "sp-dialog", "sp-field-label", "sp-menu", "sp-menu-item", "sp-number-field", "sp-overlay", "sp-picker", "sp-popover", "sp-radio", "sp-radio-group", "sp-slider", "sp-switch", "sp-textfield", "tabs/swc-tab", "tabs/swc-tab-panel", "tabs/swc-tabs"]),
		name: 'Spectrum WC (Gen2 + Gen1)',
		version: '2.0.0-b8 / 1.12.6',
		family: 'web-components',
		jsGzKiB: 239.8,
		jsBrKiB: 187.6,
		cssBrKiB: 14.3,
		desktopColdLcpMs: 500.0,
		desktopWarmLcpMs: 232.0,
		mobileColdLcpMs: 2084.0,
		mobileWarmLcpMs: 1224.0,
		desktopInpMs: 56.0,
		mobileInpMs: 128.0,
		samplesNote: 'n=5 load, n=5 int',
	},
	{
		id: 'radix-react',
		componentCount: 34,
		components: Object.freeze(["Avatar", "Button", "Card", "Checkbox", "Dialog.Close", "Dialog.Content", "Dialog.Root", "Dialog.Title", "DropdownMenu.Content", "DropdownMenu.Item", "DropdownMenu.Root", "DropdownMenu.Trigger", "DropdownMenu.TriggerIcon", "Link", "Popover.Content", "Popover.Root", "Popover.Trigger", "Progress", "RadioGroup.Item", "RadioGroup.Root", "SegmentedControl.Item", "SegmentedControl.Root", "Select.Content", "Select.Item", "Select.Root", "Select.Trigger", "Slider", "Switch", "Tabs.Content", "Tabs.List", "Tabs.Root", "Tabs.Trigger", "TextArea", "TextField.Root"]),
		name: 'Radix React',
		version: '3.3.0',
		family: 'react',
		jsGzKiB: 128.9,
		jsBrKiB: 109.9,
		cssBrKiB: 49.0,
		desktopColdLcpMs: 548.0,
		desktopWarmLcpMs: 376.0,
		mobileColdLcpMs: 1764.0,
		mobileWarmLcpMs: 880.0,
		desktopInpMs: 248.0,
		mobileInpMs: 288.0,
		samplesNote: 'n=5 load, n=5 int',
	},
	{
		id: 'astryx-react',
		componentCount: 19,
		components: Object.freeze(["Badge", "BottomSheet", "BreadcrumbItem", "Breadcrumbs", "Button", "Card", "CheckboxInput", "Collapsible", "Dialog", "DropdownMenu", "Popover", "RadioList", "RadioListItem", "SegmentedControl", "SegmentedControlItem", "Selector", "Switch", "Tab", "TabList"]),
		name: 'Astryx React',
		version: '0.7.35',
		family: 'react',
		jsGzKiB: 461.1,
		jsBrKiB: 380.9,
		cssBrKiB: 45.4,
		desktopColdLcpMs: 584.0,
		desktopWarmLcpMs: 220.0,
		mobileColdLcpMs: 2792.0,
		mobileWarmLcpMs: 1176.0,
		desktopInpMs: 88.0,
		mobileInpMs: 328.0,
		samplesNote: 'n=5 load, n=5 int',
	},
	{
		id: 'spectrum-react',
		componentCount: 39,
		components: Object.freeze(["Accordion", "AccordionItem", "AccordionItemHeader", "AccordionItemPanel", "AccordionItemTitle", "ActionButton", "Avatar", "Badge", "Button", "Checkbox", "ColorField", "ComboBox", "ComboBoxItem", "Content", "DatePicker", "Dialog", "DialogContainer", "DialogTrigger", "Heading", "Link", "Menu", "MenuItem", "MenuTrigger", "NumberField", "Picker", "PickerItem", "Popover", "ProgressBar", "Radio", "RadioGroup", "SegmentedControl", "SegmentedControlItem", "Switch", "Tab", "TabList", "TabPanel", "Tabs", "TextArea", "TextField"]),
		name: 'Spectrum React S2',
		version: '1.9.0',
		family: 'react',
		jsGzKiB: 294.9,
		jsBrKiB: 227.7,
		cssBrKiB: 11.3,
		desktopColdLcpMs: 768.0,
		desktopWarmLcpMs: 376.0,
		mobileColdLcpMs: 3596.0,
		mobileWarmLcpMs: 1928.0,
		desktopInpMs: 88.0,
		mobileInpMs: 360.0,
		samplesNote: 'n=5 load, n=5 int',
	},
]);

export const PROMOTED_ANCHORS: readonly PromotedAnchorRow[] = Object.freeze([
	{ suite: 'Load', profile: 'desktop / cold', samples: '30 / 0', medianMs: 404.0, p75Ms: 424.0, rangeMs: '380–692', styleMs: 43.5, maxCls: '0.0000', wireKiB: 98.6 },
	{ suite: 'Load', profile: 'desktop / warm', samples: '30 / 0', medianMs: 236.0, p75Ms: 244.0, rangeMs: '220–388', styleMs: 32.2, maxCls: '0.0000', wireKiB: 0.3 },
	{ suite: 'Load', profile: 'mobile / cold', samples: '30 / 0', medianMs: 1830.0, p75Ms: 1883.0, rangeMs: '1668–2072', styleMs: 242.6, maxCls: '0.0000', wireKiB: 98.6 },
	{ suite: 'Load', profile: 'mobile / warm', samples: '30 / 0', medianMs: 1128.0, p75Ms: 1172.0, rangeMs: '1020–1564', styleMs: 189.9, maxCls: '0.0000', wireKiB: 0.3 },
	{ suite: 'Interactions', profile: 'desktop / warm INP', samples: '30 / 0', medianMs: 80.0, p75Ms: 88.0, rangeMs: '72–104', styleMs: 207.9, maxCls: '0.0000', wireKiB: 0.3 },
	{ suite: 'Interactions', profile: 'mobile / warm INP', samples: '30 / 0', medianMs: 308.0, p75Ms: 358.0, rangeMs: '272–632', styleMs: 1195.7, maxCls: '0.0000', wireKiB: 0.3 },
]);

export const OPTIMIZATION_DELTAS: readonly OptimizationDeltaRow[] = Object.freeze([
	{ cell: 'Desktop cold LCP / style recalc', before: '440.0 / 56.7 ms', after: '404.0 / 43.5 ms', delta: '-8.2% / -23.1%' },
	{ cell: 'Desktop warm LCP / style recalc', before: '284.0 / 44.8 ms', after: '236.0 / 32.2 ms', delta: '-16.9% / -28.1%' },
	{ cell: 'Desktop warm INP / style recalc', before: '96.0 / 274.2 ms', after: '80.0 / 207.9 ms', delta: '-16.7% / -24.2%' },
	{ cell: 'Mobile warm INP / style recalc', before: '432.0 / 1583.9 ms', after: '308.0 / 1195.7 ms', delta: '-28.7% / -24.5%' },
	{ cell: 'Mobile dialog-open-first', before: '432.0 ms', after: '304.0 ms', delta: '-29.6%' },
]);

export type BenchmarkMetricKey =
	| 'desktopColdLcpMs'
	| 'desktopWarmLcpMs'
	| 'mobileColdLcpMs'
	| 'mobileWarmLcpMs'
	| 'desktopInpMs'
	| 'mobileInpMs'
	| 'jsBrKiB'
	| 'totalBrKiB';

export interface BenchmarkMetricSpec {
	readonly key: BenchmarkMetricKey;
	readonly label: string;
	readonly shortLabel: string;
	readonly unit: 'ms' | 'KiB';
	readonly description: string;
	readonly read: (row: SystemBenchmarkRow) => number;
}

export const BENCHMARK_METRICS: readonly BenchmarkMetricSpec[] = Object.freeze([
	{
		key: 'desktopColdLcpMs',
		label: 'Desktop Cold LCP',
		shortLabel: 'Cold LCP',
		unit: 'ms',
		description: 'Median Largest Contentful Paint on a cold cache (lower is faster).',
		read: row => row.desktopColdLcpMs,
	},
	{
		key: 'jsBrKiB',
		label: 'JavaScript Transfer (Brotli)',
		shortLabel: 'JS Brotli',
		unit: 'KiB',
		description: 'Compressed JS payload for the identical 18-pattern showcase application.',
		read: row => row.jsBrKiB,
	},
	{
		key: 'totalBrKiB',
		label: 'Total JS + CSS (Brotli)',
		shortLabel: 'JS + CSS',
		unit: 'KiB',
		description: 'Combined Brotli-compressed JS and CSS delivered to first render.',
		read: row => Number((row.jsBrKiB + row.cssBrKiB).toFixed(1)),
	},
	{
		key: 'desktopInpMs',
		label: 'Desktop Scripted INP',
		shortLabel: 'Desk INP',
		unit: 'ms',
		description: 'Median worst-case interaction latency across dialogs, menus, filters, and inputs.',
		read: row => row.desktopInpMs,
	},
	{
		key: 'mobileColdLcpMs',
		label: 'Mobile Cold LCP',
		shortLabel: 'Mob LCP',
		unit: 'ms',
		description: 'Throttled mobile cold-cache LCP (4× CPU, slow 4G).',
		read: row => row.mobileColdLcpMs,
	},
	{
		key: 'mobileInpMs',
		label: 'Mobile Scripted INP',
		shortLabel: 'Mob INP',
		unit: 'ms',
		description: 'Throttled mobile interaction latency including first modal dialog open.',
		read: row => row.mobileInpMs,
	},
	{
		key: 'desktopWarmLcpMs',
		label: 'Desktop Warm LCP',
		shortLabel: 'Warm LCP',
		unit: 'ms',
		description: 'Repeat-visit desktop LCP with primed HTTP cache.',
		read: row => row.desktopWarmLcpMs,
	},
	{
		key: 'mobileWarmLcpMs',
		label: 'Mobile Warm LCP',
		shortLabel: 'Mob Warm',
		unit: 'ms',
		description: 'Repeat-visit throttled mobile LCP.',
		read: row => row.mobileWarmLcpMs,
	},
]);
