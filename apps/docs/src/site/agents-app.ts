import { html, nothing, type TemplateResult } from 'lit';
import { acceptValueChange } from '../change-consumption.js';
import { COMPONENT_COUNT, SITE_COMPONENTS, SITE_SKILLS, THEME_COUNT } from './catalog-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';
import { createSiteWebMCPTools, type ModelContextToolDefinition } from './webmcp.js';

const TOOL_DEFAULT_ARGS: Record<string, string> = {
	search_components: JSON.stringify({ query: 'dialog', limit: 6 }, null, 2),
	get_component_contract: JSON.stringify({ component: 'button' }, null, 2),
	list_themes: JSON.stringify({ group: 'original' }, null, 2),
	export_theme_snippet: JSON.stringify({ themeId: 'swiss-grid', format: 'ts', selector: ':root' }, null, 2),
	get_performance_benchmarks: JSON.stringify({ family: 'web-components' }, null, 2),
	get_skill_routing: JSON.stringify({ task: 'Add a high-contrast dark theme and verify keyboard focus' }, null, 2),
	apply_preview_theme: JSON.stringify({ themeId: 'terminal', appearance: 'dark' }, null, 2),
	run_playground_code: JSON.stringify({ html: '<en-button variant="primary">Run from WebMCP</en-button>' }, null, 2),
};

const WEBMCP_INTEGRATION_SNIPPET = `// En Reve feature-detects Chrome 152-160 document.modelContext
// (never removed navigator.modelContext, provideContext, or clearContext).
const modelContext = document.modelContext;
if (modelContext && typeof modelContext.registerTool === 'function') {
  const controller = new AbortController();
  const ready = modelContext.registerTool({
    name: 'get_component_contract',
    description: 'Return verified CEM contract for an En Reve component.',
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: 'object',
      properties: { component: { type: 'string' } },
      required: ['component'],
    },
    execute: ({ component }) => lookupContract(component),
  }, { signal: controller.signal });

  modelContext.waitForToolsUntil?.(Promise.resolve(ready));
  // Cleanup on element disconnect: controller.abort();
}`;

const MD_SELECT_ITEMS = Object.freeze(
	SITE_COMPONENTS.map(c => ({
		value: c.slug,
		label: `/components/${c.slug}.md (${c.tagName})`,
	})),
);

export class SiteAgentsApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'agents';

	private inspectorTools?: readonly ModelContextToolDefinition[];
	private selectedToolName = 'search_components';
	private toolArgsText = TOOL_DEFAULT_ARGS.search_components;
	private toolOutput = '';
	private toolError = '';
	private toolRunning = false;
	private selectedSkillId = SITE_SKILLS[0].id;
	private selectedMdSlug = 'button';

	private getTools(): readonly ModelContextToolDefinition[] {
		if (!this.inspectorTools) {
			this.inspectorTools = createSiteWebMCPTools(this.createWebMCPBridge());
		}
		return this.inspectorTools;
	}

	private selectTool(name: string) {
		this.selectedToolName = name;
		this.toolArgsText = TOOL_DEFAULT_ARGS[name] ?? '{}';
		this.toolError = '';
		this.toolOutput = '';
		this.requestUpdate();
	}

	private async invokeTool(tool: ModelContextToolDefinition) {
		if (this.toolRunning) return;
		this.toolRunning = true;
		this.toolError = '';
		this.requestUpdate();
		try {
			const parsed = this.toolArgsText.trim() ? JSON.parse(this.toolArgsText) : {};
			const result = await tool.execute(parsed);
			this.toolOutput = JSON.stringify(result, null, 2);
		} catch (error) {
			this.toolError = error instanceof Error ? error.message : 'Tool execution failed.';
		} finally {
			this.toolRunning = false;
			this.requestUpdate();
		}
	}

	protected renderPage(): TemplateResult {
		const tools = this.getTools();
		const installCmd = 'npx skills add Westbrook/en-reve';
		const endpoints = [
			{ path: '/llms.txt', desc: `Concise llms.txt directory linking all ${COMPONENT_COUNT} component Markdown contracts, skills, and machine manifests.` },
			{ path: '/llms-full.txt', desc: `Single-file machine reference: architecture rules, benchmarks, ${THEME_COUNT} themes, and all ${COMPONENT_COUNT} component summaries.` },
			{ path: '/components/button.md', desc: 'Every /components/<slug>/ HTML page exposes a sibling /components/<slug>.md via rel="alternate".' },
			{ path: '/custom-elements.json', desc: 'Verified Custom Elements Manifest covering attributes, properties, events, slots, CSS parts, and tokens.' },
			{ path: '/public-api.json', desc: 'Deterministic public package entrypoint and symbol graph across @en-reve/*.' },
			{ path: '/public-types.json', desc: 'Public TypeScript declaration snapshot verified against workspace builds.' },
			{ path: '/guides/contract-index.json', desc: 'Cryptographic SHA-256 digest ledger for published docs artifacts and portable skills.' },
			...(this.hasPerformanceReader
				? [{ path: '/performance/results.md', desc: 'Canonical dated performance report with full n=30 methodology and raw peer comparison tables.' }]
				: []),
		];

		return html`
			<section class="site-band" aria-labelledby="agents-page-heading">
				<h1 id="agents-page-heading" class="site-h1">Built for human craft and autonomous coding agents alike.</h1>
				<p class="site-lede">
					Install all 7 versioned En Reve agent skills in one command, pull deterministic Markdown contracts via <code>/llms.txt</code> and ${COMPONENT_COUNT} sibling <code>/components/&lt;slug&gt;.md</code> endpoints, or call live <code>document.modelContext</code> WebMCP tools directly in Chrome.
				</p>

				<div class="agents-install-bar">
					<div class="site-cmd-row" style="flex:1;min-inline-size:min(100%,18rem)">
						<div style="display:flex;align-items:center;min-inline-size:0">
							<span class="site-cmd-label">Skills</span>
							<code>${installCmd}</code>
						</div>
						<button type="button" class="site-copy-btn" @click=${() => void this.copyText('install-skills', installCmd)}>
							${this.copiedKey === 'install-skills' ? 'Copied' : 'Copy'}
						</button>
					</div>
					<a class="site-cta-secondary" href="/llms.txt">Read /llms.txt</a>
					<a class="site-cta-secondary" href="/llms-full.txt">Read /llms-full.txt</a>
				</div>
			</section>

			<section class="site-band" aria-labelledby="webmcp-heading">
				<div class="site-section-head">
					<div>
						<h2 id="webmcp-heading" class="site-h2">Interactive <code>document.modelContext</code> Tool Inspector</h2>
						<p>
							When <code>document.modelContext</code> is present (Chrome 152–160 spec), every page registers ${tools.length} typed tools with <code>AbortSignal</code> cleanup, JSON <code>outputSchema</code>, and <code>annotations.readOnlyHint</code>. Test any tool live below with full keyboard navigation.
						</p>
					</div>
					<div class="agents-webmcp-status" role="status">
						<span class="agents-status-dot ${this.webMCPNativeSupported ? 'is-native' : ''}" aria-hidden="true"></span>
						<span>${this.webMCPNativeSupported
							? `Native document.modelContext active (${tools.length} tools)`
							: `Inspector mode · ${tools.length} tools ready`}</span>
					</div>
				</div>

				<div class="site-card agents-inspector-card">
					<en-tabs
						id="agents-tool-tabs"
						orientation="vertical"
						label="Registered WebMCP tools"
						.value=${this.selectedToolName}
						@en-change=${(event: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(event, name => {
								this.selectTool(name);
								return name;
							});
						}}
					>
						${tools.map(tool => html`
							<en-tab
								id=${`webmcp-tab-${tool.name}`}
								class="agents-tool-item"
								slot="tab"
								value=${tool.name}
							>${tool.name}</en-tab>
						`)}

						${tools.map(tool => {
							const active = this.selectedToolName === tool.name;
							const readOnly = tool.annotations?.readOnlyHint === true;
							return html`
								<en-tab-panel
									id=${`webmcp-panel-${tool.name}`}
									slot="panel"
									value=${tool.name}
								>
									${active ? html`
										<div class="agents-tool-runner">
											<div class="agents-runner-head">
												<div>
													<h3 class="site-h3"><code>${tool.name}</code></h3>
													<p>${tool.description}</p>
												</div>
												${!readOnly
													? html`<en-badge variant="warning" size="small">Stateful</en-badge>`
													: html`<span class="block-item-meta">readOnlyHint: true</span>`}
											</div>

											<details class="agents-schema-details">
												<summary>Inspect JSON inputSchema &amp; outputSchema</summary>
												<pre tabindex="0"><code>${JSON.stringify({ inputSchema: tool.inputSchema, outputSchema: tool.outputSchema }, null, 2)}</code></pre>
											</details>

											<label class="pg-editor-label" for="webmcp-args-input">
												Tool arguments (JSON)
											</label>
											<textarea
												id="webmcp-args-input"
												class="pg-textarea"
												rows="5"
												spellcheck="false"
												.value=${this.toolArgsText}
												@input=${(e: Event) => {
													this.toolArgsText = (e.currentTarget as HTMLTextAreaElement).value;
												}}
											></textarea>

											<div class="agents-runner-actions">
												<button
													type="button"
													class="site-cta-primary"
													?disabled=${this.toolRunning}
													@click=${() => void this.invokeTool(tool)}
												>${this.toolRunning ? 'Running…' : `Execute ${tool.name}`}</button>
												<button
													type="button"
													class="site-cta-secondary"
													@click=${() => {
														this.toolArgsText = TOOL_DEFAULT_ARGS[tool.name] ?? '{}';
														this.toolError = '';
														this.requestUpdate();
													}}
												>Reset example args</button>
											</div>

											${this.toolError ? html`<en-alert variant="danger" role="alert">${this.toolError}</en-alert>` : nothing}
											${this.toolOutput ? html`
												<div class="site-code-box agents-output-pane">
													<div class="site-code-head">
														<span>Structured Tool Result</span>
														<button type="button" class="site-copy-btn" @click=${() => void this.copyText('webmcp-out', this.toolOutput)}>
															${this.copiedKey === 'webmcp-out' ? 'Copied' : 'Copy JSON'}
														</button>
													</div>
													<pre tabindex="0" aria-label="WebMCP tool result"><code>${this.toolOutput}</code></pre>
												</div>
											` : html`<p class="pg-empty-note">Click <strong>Execute ${tool.name}</strong> to run the exact handler exposed to browser agents via <code>document.modelContext</code>.</p>`}
										</div>
									` : nothing}
								</en-tab-panel>
							`;
						})}
					</en-tabs>
				</div>

				<div style="margin-block-start:1.25rem">
					${this.renderCodeBox('document-model-context.ts', WEBMCP_INTEGRATION_SNIPPET, 'webmcp-spec')}
				</div>
			</section>

			<section class="site-band" aria-labelledby="skills-heading">
				<div class="site-section-head">
					<div>
						<h2 id="skills-heading" class="site-h2">Skill routing &amp; prompt starters</h2>
						<p>
							Each portable skill bundle ships deterministic CLI scripts, automated tests, and troubleshooting references. Use Left/Right Arrow keys to inspect each skill below.
						</p>
					</div>
				</div>

				<en-tabs
					id="agents-skill-tabs"
					label="En Reve agent skills"
					.value=${this.selectedSkillId}
					@en-change=${(event: CustomEvent<{ proposed: string }>) => {
						acceptValueChange<string>(event, id => {
							this.selectedSkillId = id;
							this.requestUpdate();
							return id;
						});
					}}
				>
					${SITE_SKILLS.map(skill => html`
						<en-tab
							id=${`skill-tab-${skill.id}`}
							slot="tab"
							value=${skill.id}
						>${skill.id}</en-tab>
					`)}
					${SITE_SKILLS.map(skill => html`
						<en-tab-panel
							id=${`skill-panel-${skill.id}`}
							slot="panel"
							value=${skill.id}
						>
							<div class="site-card" style="margin-block-start:0.9rem">
								<div class="agents-runner-head">
									<div>
										<h3 class="site-h3">${skill.name}</h3>
										<p>${skill.summary}</p>
									</div>
									<a class="site-cta-secondary" href=${`/guides/skills/${skill.id}/SKILL.md`}>Open SKILL.md</a>
								</div>
								<p><strong>Use when:</strong> ${skill.useWhen}</p>
								${this.renderCodeBox(
									`Starter prompt for ${skill.id}`,
									`Use the ${skill.id} skill (fetch /guides/skills/${skill.id}/SKILL.md and /llms.txt). ${skill.useWhen}`,
									`skill-prompt-${skill.id}`,
								)}
							</div>
						</en-tab-panel>
					`)}
				</en-tabs>
			</section>

			<section class="site-band" aria-labelledby="contracts-heading">
				<div class="site-section-head">
					<div>
						<h2 id="contracts-heading" class="site-h2">Machine-readable contracts &amp; ${COMPONENT_COUNT} component Markdown files</h2>
						<p>
							Every component route serves a sibling Markdown contract (<code>/components/&lt;slug&gt;.md</code>) alongside SHA-256 verified JSON manifests.
						</p>
					</div>
				</div>

				<div class="site-card agents-md-picker">
					<div class="agents-md-row">
						<en-select
							id="agents-md-select"
							size="small"
							label=${`Open a sibling Markdown contract (${COMPONENT_COUNT} components)`}
							.items=${MD_SELECT_ITEMS}
							.value=${this.selectedMdSlug}
							@en-change=${(e: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(e, slug => {
									this.selectedMdSlug = slug;
									this.requestUpdate();
									return slug;
								});
							}}
						></en-select>
						<div class="agents-md-actions">
							<a class="site-cta-primary" href=${`/components/${this.selectedMdSlug}.md`}>Open Markdown</a>
							<a class="site-cta-secondary" href=${this.href(`/components/${this.selectedMdSlug}/`)}>Open HTML Playground</a>
						</div>
					</div>
				</div>

				<div class="agents-endpoints-grid" style="margin-block-start:1.2rem">
					${endpoints.map(ep => html`
						<a class="site-card agents-endpoint-card" href=${ep.path}>
							<code>${ep.path}</code>
							<p>${ep.desc}</p>
						</a>
					`)}
				</div>
			</section>
		`;
	}
}
