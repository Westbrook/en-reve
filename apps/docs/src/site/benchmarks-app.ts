import { html, nothing } from 'lit';
import { acceptValueChange } from '../change-consumption.js';
import {
	BENCHMARK_METRICS,
	BENCHMARK_PROVENANCE,
	PROMOTED_ANCHORS,
	SYSTEM_BENCHMARKS,
	type BenchmarkMetricKey,
	type SystemBenchmarkRow,
} from './benchmark-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';

const FAMILY_ITEMS = [
	{ value: 'all', label: 'All 9 systems' },
	{ value: 'web-components', label: 'Web Components (4)' },
	{ value: 'react', label: 'React (5)' },
];

type SortColumn =
	| 'name'
	| 'version'
	| 'componentCount'
	| 'jsBrKiB'
	| 'cssBrKiB'
	| 'desktopColdLcpMs'
	| 'desktopWarmLcpMs'
	| 'mobileColdLcpMs'
	| 'desktopInpMs'
	| 'mobileInpMs';

interface TableColumnSpec {
	readonly key: SortColumn;
	readonly label: string;
	readonly numeric?: boolean;
}

const TABLE_COLUMNS: readonly TableColumnSpec[] = [
	{ key: 'name', label: 'System' },
	{ key: 'version', label: 'Version' },
	{ key: 'componentCount', label: 'Components', numeric: true },
	{ key: 'jsBrKiB', label: 'JS br KiB', numeric: true },
	{ key: 'cssBrKiB', label: 'CSS br KiB', numeric: true },
	{ key: 'desktopColdLcpMs', label: 'Desk Cold LCP', numeric: true },
	{ key: 'desktopWarmLcpMs', label: 'Desk Warm LCP', numeric: true },
	{ key: 'mobileColdLcpMs', label: 'Mob Cold LCP', numeric: true },
	{ key: 'desktopInpMs', label: 'Desk INP', numeric: true },
	{ key: 'mobileInpMs', label: 'Mob INP', numeric: true },
];

function renderComponentDisclosure(row: SystemBenchmarkRow, label: string) {
	return html`
		<details class="bench-comp-details">
			<summary class="bench-comp-trigger">${label}</summary>
			<div class="bench-comp-panel" role="region" aria-label=${`${row.name} components`}>
				<span class="bench-comp-title">${row.name} (${row.componentCount})</span>
				<ul class="bench-comp-list">
					${row.components.map(name => html`<li>${name}</li>`)}
				</ul>
			</div>
		</details>
	`;
}

export class SiteBenchmarksApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'benchmarks';
	private activeMetric: BenchmarkMetricKey = 'desktopColdLcpMs';
	private familyFilter: 'all' | 'web-components' | 'react' = 'all';
	private sortKey: SortColumn = 'desktopColdLcpMs';
	private sortDir: 'asc' | 'desc' = 'asc';

	private toggleSort(key: SortColumn) {
		if (this.sortKey === key) {
			this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
		} else {
			this.sortKey = key;
			this.sortDir = 'asc';
		}
		this.requestUpdate();
	}

	private getSortedTableRows(): readonly SystemBenchmarkRow[] {
		const dir = this.sortDir === 'asc' ? 1 : -1;
		return SYSTEM_BENCHMARKS.toSorted((a, b) => {
			const av = a[this.sortKey];
			const bv = b[this.sortKey];
			if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
			return String(av).localeCompare(String(bv)) * dir;
		});
	}

	protected renderPage() {
		const metric = BENCHMARK_METRICS.find(item => item.key === this.activeMetric) ?? BENCHMARK_METRICS[0];
		const filtered = SYSTEM_BENCHMARKS.filter(row => this.familyFilter === 'all' || row.family === this.familyFilter);
		const sorted = filtered.toSorted((a, b) => metric.read(a) - metric.read(b));
		const maxVal = Math.max(...sorted.map(row => metric.read(row)));
		const metricItems = BENCHMARK_METRICS.map(item => ({ value: item.key, label: item.shortLabel }));
		const tableRows = this.getSortedTableRows();

		return html`
			<section class="site-band" aria-labelledby="bench-page-heading">
				<h1 id="bench-page-heading" class="site-h1">Nine design systems, one identical application.</h1>
				<p class="site-lede">
					Every system implements the same 18-pattern creative workspace using its own idiomatic components and bundling. Figures come from the contemporaneous 9-system Linux x86_64 cohort (${BENCHMARK_PROVENANCE.date}).
				</p>
				${this.hasPerformanceReader ? html`
					<div class="site-hero-actions">
						<a class="site-cta-primary" href=${this.href('/performance/')}>Open full 387-table report ↗</a>
						<a class="site-cta-secondary" href="/performance/results.md" download>Download raw Markdown</a>
					</div>
				` : nothing}
			</section>

			<section class="site-band" aria-labelledby="explorer-heading">
				<div class="site-section-head">
					<div>
						<h2 id="explorer-heading" class="site-h2">${metric.label}</h2>
						<p>${metric.description}</p>
					</div>
					<en-segmented-control
						size="small"
						label="Filter by architecture"
						.value=${this.familyFilter}
						.items=${FAMILY_ITEMS}
						@en-change=${(event: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(event, val => {
								this.familyFilter = val as 'all' | 'web-components' | 'react';
								this.requestUpdate();
								return this.familyFilter;
							});
						}}
					></en-segmented-control>
				</div>

				<div class="bench-panel">
					<en-segmented-control
						size="small"
						label="Select metric"
						.value=${this.activeMetric}
						.items=${metricItems}
						@en-change=${(event: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(event, val => {
								this.activeMetric = val as BenchmarkMetricKey;
								this.requestUpdate();
								return this.activeMetric;
							});
						}}
					></en-segmented-control>

					<div class="bench-bars" role="list" aria-label=${`${metric.label} comparison`}>
						${sorted.map(row => {
							const value = metric.read(row);
							const scale = Math.max(0.04, value / maxVal).toFixed(4);
							return html`
								<div class="bench-row" role="listitem" data-highlight=${String(Boolean(row.highlight))}>
									<span class="bench-sys-name">${row.name}</span>
									<span class="bench-val">${value.toFixed(metric.unit === 'ms' ? 0 : 1)} ${metric.unit}</span>
									<span class="bench-sys-ver">
										<span>${row.version}</span>
										<span aria-hidden="true">·</span>
										${renderComponentDisclosure(row, `${row.componentCount} components`)}
									</span>
									<div class="bench-bar-track" aria-hidden="true">
										<div class="bench-bar-fill" style=${`--bench-scale:${scale}`}></div>
									</div>
								</div>
							`;
						})}
					</div>

					<p class="bench-footnote">
						<span>Environment: ${BENCHMARK_PROVENANCE.environment}.</span>
						<span>${BENCHMARK_PROVENANCE.nonPoolingNote}</span>
					</p>
				</div>
			</section>

			<section class="site-band" aria-labelledby="matrix-heading">
				<div class="site-section-head">
					<div>
						<h2 id="matrix-heading" class="site-h2">Transfer weight, paint latency, and interaction responsiveness</h2>
						<p>Click any column header to sort. Exact values from the ${BENCHMARK_PROVENANCE.date} Linux x86_64 cohort.</p>
					</div>
				</div>

				<div class="site-table-wrap" tabindex="0" role="region" aria-label="Refreshed 9-system performance comparison">
					<table class="site-table">
						<caption class="visually-hidden">Refreshed 9-system performance comparison</caption>
						<thead>
							<tr>
								${TABLE_COLUMNS.map(col => {
									const isSorted = this.sortKey === col.key;
									const ariaSort = isSorted ? (this.sortDir === 'asc' ? 'ascending' : 'descending') : 'none';
									const ind = isSorted ? (this.sortDir === 'asc' ? '▲' : '▼') : '↕';
									return html`
										<th scope="col" class=${col.numeric ? 'num' : ''} aria-sort=${ariaSort}>
											<button type="button" class="sort-btn" @click=${() => this.toggleSort(col.key)}>
												<span>${col.label}</span>
												<span class="sort-ind" aria-hidden="true">${ind}</span>
											</button>
										</th>
									`;
								})}
							</tr>
						</thead>
						<tbody>
							${tableRows.map(row => html`
								<tr data-highlight=${String(Boolean(row.highlight))}>
									<th scope="row">${row.name}</th>
									<td>${row.version}</td>
									<td class="num">${renderComponentDisclosure(row, String(row.componentCount))}</td>
									<td class="num">${row.jsBrKiB.toFixed(1)}</td>
									<td class="num">${row.cssBrKiB.toFixed(1)}</td>
									<td class="num">${row.desktopColdLcpMs.toFixed(0)} ms</td>
									<td class="num">${row.desktopWarmLcpMs.toFixed(0)} ms</td>
									<td class="num">${row.mobileColdLcpMs.toFixed(0)} ms</td>
									<td class="num">${row.desktopInpMs.toFixed(0)} ms</td>
									<td class="num">${row.mobileInpMs.toFixed(0)} ms</td>
								</tr>
							`)}
						</tbody>
					</table>
				</div>
			</section>

			<section class="site-band" aria-labelledby="anchors-heading">
				<div class="site-section-head">
					<div>
						<h2 id="anchors-heading" class="site-h2">En Reve release anchors</h2>
						<p>180 serial samples, zero failures, 0.0000 max CLS (${BENCHMARK_PROVENANCE.date}).</p>
					</div>
				</div>

				<div class="site-table-wrap" tabindex="0" role="region" aria-label="Promoted En Reve n=30 anchors">
					<table class="site-table">
						<caption class="visually-hidden">Promoted En Reve n=30 anchors</caption>
						<thead>
							<tr>
								<th scope="col">Profile</th>
								<th scope="col" class="num">n / fail</th>
								<th scope="col" class="num">Median</th>
								<th scope="col" class="num">p75</th>
								<th scope="col" class="num">Max CLS</th>
							</tr>
						</thead>
						<tbody>
							${PROMOTED_ANCHORS.map(row => html`
								<tr>
									<th scope="row">${row.profile}</th>
									<td class="num">${row.samples}</td>
									<td class="num">${row.medianMs.toFixed(0)} ms</td>
									<td class="num">${row.p75Ms.toFixed(0)} ms</td>
									<td class="num">${row.maxCls}</td>
								</tr>
							`)}
						</tbody>
					</table>
				</div>
			</section>
		`;
	}
}
