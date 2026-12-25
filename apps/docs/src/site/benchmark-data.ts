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
	date: '2026-12-24',
	enReveCommit: 'f92f1058',
	preOptCommit: 'c1fe7550',
	environment: 'Ubuntu 24.04 Linux x86_64 (2 vCPU), Chromium 153.0.8010.12',
	protocolDigest: '764099c6a8fa6b6a',
	enReveSamples: 'n=30 per cell (180/180 ok, 0.0000 max CLS)',
	peerSamples: 'n=3–4 load / n=2 warm interactions (0 failures)',
	nonPoolingNote: 'Measured in a single Linux x86_64 cohort; never pooled with historical macOS runs.',
});

export const SYSTEM_BENCHMARKS: readonly SystemBenchmarkRow[] = Object.freeze([
	{
		id: 'fluent-wc',
		name: 'Fluent Web Components',
		version: '3.3.0',
		family: 'web-components',
		jsGzKiB: 69.9,
		jsBrKiB: 57.6,
		cssBrKiB: 1.2,
		desktopColdLcpMs: 360.0,
		desktopWarmLcpMs: 184.0,
		mobileColdLcpMs: 1340.0,
		mobileWarmLcpMs: 778.0,
		desktopInpMs: 68.0,
		mobileInpMs: 188.0,
		samplesNote: 'n=3–4 load, n=2 int',
	},
	{
		id: 'en-reve',
		name: 'En Reve',
		version: '0.1.0 (f92f1058)',
		family: 'web-components',
		highlight: true,
		jsGzKiB: 116.6,
		jsBrKiB: 93.5,
		cssBrKiB: 5.9,
		desktopColdLcpMs: 404.0,
		desktopWarmLcpMs: 236.0,
		mobileColdLcpMs: 1830.0,
		mobileWarmLcpMs: 1128.0,
		desktopInpMs: 80.0,
		mobileInpMs: 308.0,
		samplesNote: 'n=30 promoted baseline',
	},
	{
		id: 'web-awesome',
		name: 'Web Awesome',
		version: '3.16.0',
		family: 'web-components',
		jsGzKiB: 119.5,
		jsBrKiB: 93.5,
		cssBrKiB: 4.9,
		desktopColdLcpMs: 408.0,
		desktopWarmLcpMs: 236.0,
		mobileColdLcpMs: 1842.0,
		mobileWarmLcpMs: 1006.0,
		desktopInpMs: 72.0,
		mobileInpMs: 280.0,
		samplesNote: 'n=3–4 load, n=2 int',
	},
	{
		id: 'fluent-react',
		name: 'Fluent React',
		version: '9.75.3',
		family: 'react',
		jsGzKiB: 224.2,
		jsBrKiB: 177.7,
		cssBrKiB: 1.0,
		desktopColdLcpMs: 480.0,
		desktopWarmLcpMs: 232.0,
		mobileColdLcpMs: 1944.0,
		mobileWarmLcpMs: 858.0,
		desktopInpMs: 84.0,
		mobileInpMs: 196.0,
		samplesNote: 'n=3–4 load, n=2 int',
	},
	{
		id: 'shadcn-react',
		name: 'shadcn React (Base UI)',
		version: '1.10.0',
		family: 'react',
		jsGzKiB: 177.2,
		jsBrKiB: 149.3,
		cssBrKiB: 10.8,
		desktopColdLcpMs: 506.0,
		desktopWarmLcpMs: 214.0,
		mobileColdLcpMs: 1936.0,
		mobileWarmLcpMs: 774.0,
		desktopInpMs: 312.0,
		mobileInpMs: 208.0,
		samplesNote: 'n=3–4 load, n=2 int',
	},
	{
		id: 'spectrum-wc',
		name: 'Spectrum WC (Gen2 + Gen1)',
		version: '2.0.0-b8 / 1.12.6',
		family: 'web-components',
		jsGzKiB: 239.8,
		jsBrKiB: 187.6,
		cssBrKiB: 14.3,
		desktopColdLcpMs: 562.0,
		desktopWarmLcpMs: 244.0,
		mobileColdLcpMs: 2370.0,
		mobileWarmLcpMs: 1208.0,
		desktopInpMs: 68.0,
		mobileInpMs: 196.0,
		samplesNote: 'n=3–4 load, n=2 int',
	},
	{
		id: 'radix-react',
		name: 'Radix React',
		version: '3.3.0',
		family: 'react',
		jsGzKiB: 128.9,
		jsBrKiB: 109.9,
		cssBrKiB: 49.0,
		desktopColdLcpMs: 620.0,
		desktopWarmLcpMs: 366.0,
		mobileColdLcpMs: 1790.0,
		mobileWarmLcpMs: 794.0,
		desktopInpMs: 456.0,
		mobileInpMs: 348.0,
		samplesNote: 'n=3–4 load, n=2 int',
	},
	{
		id: 'astryx-react',
		name: 'Astryx React',
		version: '0.7.35',
		family: 'react',
		jsGzKiB: 461.1,
		jsBrKiB: 380.9,
		cssBrKiB: 45.4,
		desktopColdLcpMs: 676.0,
		desktopWarmLcpMs: 256.0,
		mobileColdLcpMs: 2668.0,
		mobileWarmLcpMs: 1014.0,
		desktopInpMs: 112.0,
		mobileInpMs: 388.0,
		samplesNote: 'n=3–4 load, n=2 int',
	},
	{
		id: 'spectrum-react',
		name: 'Spectrum React S2',
		version: '1.9.0',
		family: 'react',
		jsGzKiB: 294.9,
		jsBrKiB: 227.7,
		cssBrKiB: 11.3,
		desktopColdLcpMs: 776.0,
		desktopWarmLcpMs: 428.0,
		mobileColdLcpMs: 3542.0,
		mobileWarmLcpMs: 1762.0,
		desktopInpMs: 104.0,
		mobileInpMs: 328.0,
		samplesNote: 'n=3–4 load, n=2 int',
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
