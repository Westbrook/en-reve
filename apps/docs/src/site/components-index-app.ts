import { html, nothing } from 'lit';
import type { EnTextField } from '@en-reve/elements/text-field.js';
import { acceptValueChange } from '../change-consumption.js';
import { COMPONENT_CATEGORIES, COMPONENT_COUNT, SITE_COMPONENTS } from './catalog-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';

const CATEGORY_SELECT_ITEMS = Object.freeze([
	{ value: 'all', label: `All families (${COMPONENT_COUNT})` },
	...COMPONENT_CATEGORIES.map(cat => ({
		value: cat.name,
		label: `${cat.name} (${cat.items.length})`,
	})),
]);

export class SiteComponentsIndexApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'components';
	private filterCategory = 'all';
	private filterQuery = '';

	private resetFilters() {
		this.filterCategory = 'all';
		this.filterQuery = '';
		const searchEl = this.querySelector<EnTextField>('#comp-directory-search');
		if (searchEl) searchEl.value = '';
		this.requestUpdate();
	}

	protected renderPage() {
		const query = this.filterQuery.trim().toLowerCase();
		const terms = query ? query.split(/\s+/) : [];

		const visibleCategories = COMPONENT_CATEGORIES
			.filter(cat => this.filterCategory === 'all' || cat.name === this.filterCategory)
			.map(cat => ({
				name: cat.name,
				items: cat.items.filter(item => {
					if (!terms.length) return true;
					const hay = `${item.displayName} ${item.slug} ${item.tagName} ${item.className} ${item.description} ${item.category}`.toLowerCase();
					return terms.every(term => hay.includes(term));
				}),
			}))
			.filter(cat => cat.items.length > 0);

		const matchCount = visibleCategories.reduce((sum, cat) => sum + cat.items.length, 0);

		return html`
			<section class="site-band" aria-labelledby="components-index-heading">
				<h1 id="components-index-heading" class="site-h1">${COMPONENT_COUNT} custom elements</h1>
				<p class="site-lede">
					Every element ships an interactive playground, behavioral guidance, native CSS alternatives, keyboard tables, framework snippets (HTML, Lit, React 19, Vue 3, Svelte 5), and Custom Elements Manifest tables.
				</p>

				<div class="comp-filter-bar">
					<div class="comp-filter-controls">
						<en-text-field type="search"
							id="comp-directory-search"
							class="comp-directory-search"
							label="Filter components"
							size="small"
							placeholder=${`Search ${COMPONENT_COUNT} elements by name, tag, or capability…`}
							@en-input=${(event: CustomEvent<{ value?: string }>) => {
								this.filterQuery = event.detail?.value ?? '';
								this.requestUpdate();
							}}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, val => {
									this.filterQuery = val;
									this.requestUpdate();
									return val;
								});
							}}
						></en-text-field>

						<en-select
							id="comp-directory-category"
							class="comp-directory-category"
							label="Component family"
							size="small"
							.items=${CATEGORY_SELECT_ITEMS}
							.value=${this.filterCategory}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, value => {
									this.filterCategory = value;
									this.requestUpdate();
									return value;
								});
							}}
						></en-select>

						<span class="comp-filter-count" role="status" aria-live="polite">
							Showing ${matchCount} of ${SITE_COMPONENTS.length}
						</span>
					</div>
				</div>
			</section>

			${visibleCategories.length
				? visibleCategories.map(cat => {
					const headingId = `cat-${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
					return html`
						<section class="site-band" aria-labelledby=${headingId}>
							<div class="site-section-head">
								<div>
									<h2 id=${headingId} class="site-h2">
										${cat.name} <span class="comp-count-muted">(${cat.items.length})</span>
									</h2>
								</div>
							</div>

							<div class="comp-cards-grid">
								${cat.items.map(item => html`
									<a class="comp-dir-card" href=${this.href(item.href)}>
										<div class="comp-dir-card-head">
											<strong>${item.displayName}</strong>
											<code>&lt;${item.tagName}&gt;</code>
										</div>
										<p>${item.description}</p>
										<div class="comp-dir-card-meta">
											<span>${item.attrCount} attrs</span>
											<span aria-hidden="true">·</span>
											<span>${item.eventCount} events</span>
											<span aria-hidden="true">·</span>
											<span>${item.partCount} parts</span>
										</div>
									</a>
								`)}
							</div>
						</section>
					`;
				})
				: html`
					<section class="site-band">
						<div class="site-callout">
							No components matched “${this.filterQuery}”.
							${this.filterCategory !== 'all' || this.filterQuery
								? html`
									<en-button
										variant="secondary"
										size="small"
										style="margin-inline-start:0.75rem"
										@click=${() => this.resetFilters()}
									>Reset filters</en-button>
								`
								: nothing}
						</div>
					</section>
				`}
		`;
	}
}
