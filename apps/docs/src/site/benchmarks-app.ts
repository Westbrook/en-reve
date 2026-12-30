import { html, nothing } from 'lit';
import { acceptValueChange } from '../change-consumption.js';
import {
	BENCHMARK_METRICS,
	BENCHMARK_PROVENANCE,
	OPTIMIZATION_DELTAS,
	PROMOTED_ANCHORS,
	SYSTEM_BENCHMARKS,
	type BenchmarkMetricKey,
} from './benchmark-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';

const FAMILY_ITEMS = [
	{ value: 'all', label: 'All 9 systems' },
	{ value: 'web-components', label: 'Web Components (4)' },
	{ value: 'react', label: 'React (5)' },
];

export class SiteBenchmarksApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'benchmarks';
	private activeMetric: BenchmarkMetricKey = 'desktopColdLcpMs';
	private familyFilter: 'all' | 'web-components' | 'react' = 'all';

	protected renderPage() {
		const metric = BENCHMARK_METRICS.find(item => item.key === this.activeMetric) ?? BENCHMARK_METRICS[0];
		const filtered = SYSTEM_BENCHMARKS.filter(row => this.familyFilter === 'all' || row.family === this.familyFilter);
		const sorted = filtered.toSorted((a, b) => metric.read(a) - metric.read(b));
		const maxVal = Math.max(...sorted.map(row => metric.read(row)));
		const metricItems = BENCHMARK_METRICS.map(item => ({ value: item.key, label: item.shortLabel }));

		return html`
			<section class="site-band" aria-labelledby="bench-page-heading">
				<h1 id="bench-page-heading" class="site-h1">Nine design systems, one identical application.</h1>
				<p class="site-lede">
					Every system implements the same 18-pattern creative workspace using its own idiomatic components and bundling. Figures come directly from our promoted <code>n=30</code> Linux x86_64 release anchors (${BENCHMARK_PROVENANCE.date}) and contemporaneous 9-system refresh.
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
									<div class="bench-sys">
										<span class="bench-sys-name">${row.name}</span>
										<span class="bench-sys-ver">${row.version} · ${row.componentCount} components</span>
									</div>
									<div class="bench-bar-track" aria-hidden="true">
										<div class="bench-bar-fill" style=${`--bench-scale:${scale}`}></div>
									</div>
									<span class="bench-val">${value.toFixed(metric.unit === 'ms' ? 0 : 1)} ${metric.unit}</span>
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
						<p>Exact values from <code>plans/native-showcase-performance-results.md</code> (${BENCHMARK_PROVENANCE.date}).</p>
					</div>
				</div>

				<div class="site-table-wrap" tabindex="0" role="region" aria-label="Refreshed 9-system performance comparison">
					<table class="site-table">
						<caption class="visually-hidden">Refreshed 9-system performance comparison</caption>
						<thead>
							<tr>
								<th scope="col">System</th>
								<th scope="col">Version</th>
								<th scope="col" class="num">Components</th>
								<th scope="col" class="num">JS br KiB</th>
								<th scope="col" class="num">CSS br KiB</th>
								<th scope="col" class="num">Desk Cold LCP</th>
								<th scope="col" class="num">Desk Warm LCP</th>
								<th scope="col" class="num">Mob Cold LCP</th>
								<th scope="col" class="num">Desk INP</th>
								<th scope="col" class="num">Mob INP</th>
							</tr>
						</thead>
						<tbody>
							${SYSTEM_BENCHMARKS.map(row => html`
								<tr data-highlight=${String(Boolean(row.highlight))}>
									<th scope="row">${row.name}</th>
									<td>${row.version}</td>
									<td class="num">${row.componentCount}</td>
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
						<h2 id="anchors-heading" class="site-h2">180 serial samples, zero failures, zero layout shift</h2>
						<p>En Reve commit <code>${BENCHMARK_PROVENANCE.enReveCommit}</code> after eliminating default-size <code>calc()</code> cascades and descendant <code>::selection</code> recalculation.</p>
					</div>
				</div>

				<div class="site-grid-2">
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

					<div class="site-table-wrap" tabindex="0" role="region" aria-label="Pre-optimization vs promoted En Reve deltas">
						<table class="site-table">
							<caption class="visually-hidden">Pre-optimization vs promoted En Reve deltas</caption>
							<thead>
								<tr>
									<th scope="col">Measured cell</th>
									<th scope="col" class="num">Pre-opt</th>
									<th scope="col" class="num">Promoted</th>
									<th scope="col" class="num">Delta</th>
								</tr>
							</thead>
							<tbody>
								${OPTIMIZATION_DELTAS.map(row => html`
									<tr>
										<th scope="row">${row.cell}</th>
										<td class="num">${row.before}</td>
										<td class="num">${row.after}</td>
										<td class="num">${row.delta}</td>
									</tr>
								`)}
							</tbody>
						</table>
					</div>
				</div>
			</section>
		`;
	}
}
