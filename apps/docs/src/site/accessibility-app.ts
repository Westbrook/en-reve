import { html } from 'lit';
import { acceptPropertyChange, acceptValueChange } from '../change-consumption.js';
import { EnSitePage, type SiteNavSection } from './shell.js';

const ALIGN_ITEMS = [
	{ value: 'start', label: 'Start' },
	{ value: 'center', label: 'Center' },
	{ value: 'end', label: 'End' },
];

export class SiteAccessibilityApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'accessibility';

	// Lab 1: FACE & referenceTarget
	private formName = 'Editorial Layout';
	private formConsent = true;
	private formOpacity = 80;
	private formOutput = 'Submit the form to inspect native FormData entries.';

	// Lab 2: Keyboard & focus-visible
	private align = 'start';
	private bold = true;
	private italic = false;
	private focusNote = 'Use Tab and Arrow keys to move through controls and observe :focus-visible vs pointer clicks.';

	// Lab 3: Top-layer dialog & popover
	private dialogOpen = false;
	private popoverOpen = false;
	private overlayLog = 'Press Escape or click outside to verify focus return to the trigger.';

	// Lab 4: EditingController & cancelable en-change
	private draftValue = 'en-reve-v1';
	private strictMode = true;
	private editLog = 'Type a space while strict mode is enabled to watch en-change veto and roll back cleanly.';

	// Lab 5: User preferences
	private prefDir: 'ltr' | 'rtl' = 'ltr';
	private prefSize: 'small' | 'medium' | 'large' = 'medium';
	private prefForced = false;
	private prefReduced = false;

	private onFormSubmit = (event: SubmitEvent) => {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const data = new FormData(form);
		const entries = [...data.entries()].map(([k, v]) => `${k}=${JSON.stringify(String(v))}`);
		this.formOutput = entries.length
			? `FormData captured: ${entries.join(' · ')}`
			: 'FormData submitted (no named fields enabled).';
		this.requestUpdate();
	};

	protected renderPage() {
		return html`
			<section class="site-band" aria-labelledby="a11y-page-heading">
				<h1 id="a11y-page-heading" class="site-h1">Platform semantics first, verified in real browsers.</h1>
				<p class="site-lede">
					Form participation, top-layer focus, roving keyboard navigation, and user preferences are handled by native browser primitives rather than custom wrappers.
				</p>
				<div class="site-callout" style="margin-block-start:1.5rem">
					<strong>Verification boundary:</strong> Automated <code>axe-core</code> and Playwright checks verify roles, contrast, and keyboard state machines — they do <strong>not</strong> replace manual testing with VoiceOver, NVDA, JAWS, or TalkBack.
				</div>
			</section>

			<section class="site-band" aria-labelledby="labs-heading">
				<div class="site-section-head">
					<div>
						<h2 id="labs-heading" class="site-h2">Test five guarantees live</h2>
						<p>Every control below is the same custom element shipped in <code>@en-reve/elements</code>.</p>
					</div>
				</div>

				<div style="display:grid;gap:1.5rem">
					<!-- Lab 1: FACE + referenceTarget -->
					<article class="a11y-lab" aria-labelledby="lab-face-title">
						<div class="a11y-lab-grid">
							<div style="display:grid;gap:0.65rem">
								<h3 id="lab-face-title" class="site-h3">Form-Associated Custom Elements &amp; referenceTarget</h3>
								<p style="margin:0;color:var(--en-color-text-muted);font-size:0.92rem">
									Inputs, checkboxes, switches, sliders, and file uploads use <code>ElementInternals</code> so native <code>&lt;form&gt;</code> submission, reset, and validation work without hidden inputs. Interactive controls declare <code>shadowRootOptions.referenceTarget = 'control'</code> so external <code>&lt;label for&gt;</code> and <code>aria-labelledby</code> cross shadow boundaries.
								</p>
							</div>
							<form class="a11y-stage" @submit=${this.onFormSubmit}>
								<en-text-field
									name="project"
									label="Project name"
									required
									.value=${this.formName}
									@en-change=${(event: CustomEvent<{ proposed: string }>) => {
										acceptValueChange<string>(event, val => {
											this.formName = val;
											this.requestUpdate();
											return this.formName;
										});
									}}
								></en-text-field>
								<en-slider
									name="opacity"
									label="Opacity percentage"
									min="0"
									max="100"
									show-value
									.value=${this.formOpacity}
									@en-change=${(event: CustomEvent<{ proposed: number }>) => {
										acceptValueChange<number>(event, val => {
											this.formOpacity = val;
											this.requestUpdate();
											return this.formOpacity;
										});
									}}
								></en-slider>
								<en-checkbox
									name="publish"
									value="yes"
									label="Include accessibility metadata in export"
									.checked=${this.formConsent}
									@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
										acceptPropertyChange<boolean>(event, 'checked', checked => {
											this.formConsent = checked;
											this.requestUpdate();
											return this.formConsent;
										});
									}}
								></en-checkbox>
								<div style="display:flex;gap:0.5rem;flex-wrap:wrap">
									<en-button variant="primary" size="small" @click=${(event: Event) => {
										(event.currentTarget as HTMLElement).closest('form')?.requestSubmit();
									}}>Submit native form</en-button>
									<en-button variant="secondary" size="small" @click=${() => {
										this.formName = 'Editorial Layout';
										this.formOpacity = 80;
										this.formConsent = true;
										this.formOutput = 'Form reset to defaults.';
										this.requestUpdate();
									}}>Reset</en-button>
								</div>
								<p class="a11y-log" role="status" aria-live="polite">${this.formOutput}</p>
							</form>
						</div>
					</article>

					<!-- Lab 2: Keyboard & focus-visible -->
					<article class="a11y-lab" aria-labelledby="lab-focus-title">
						<div class="a11y-lab-grid">
							<div style="display:grid;gap:0.65rem">
								<h3 id="lab-focus-title" class="site-h3">:focus-visible rings &amp; @media (hover: hover)</h3>
								<p style="margin:0;color:var(--en-color-text-muted);font-size:0.92rem">
									Composite widgets (<code>en-segmented-control</code>, <code>en-tabs</code>, <code>en-menu</code>, <code>en-tree</code>) manage roving tabindex with Arrow, Home, and End keys. Focus indicators use <code>:focus-visible</code> and hover rules stay behind <code>@media (hover: hover)</code>.
								</p>
							</div>
							<div class="a11y-stage">
								<en-segmented-control
									label="Text alignment"
									.value=${this.align}
									.items=${ALIGN_ITEMS}
									@en-change=${(event: CustomEvent<{ proposed: string }>) => {
										acceptValueChange<string>(event, val => {
											this.align = val;
											this.focusNote = `Alignment set to "${val}" via en-segmented-control.`;
											this.requestUpdate();
											return this.align;
										});
									}}
								></en-segmented-control>
								<en-button-group label="Formatting toggles" joined size="small">
									<en-toggle-button
										variant="secondary"
										?pressed=${this.bold}
										@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
											acceptPropertyChange<boolean>(event, 'pressed', pressed => {
												this.bold = pressed;
												this.focusNote = `Bold ${pressed ? 'enabled' : 'disabled'}.`;
												this.requestUpdate();
												return this.bold;
											});
										}}
									>Bold</en-toggle-button>
									<en-toggle-button
										variant="secondary"
										?pressed=${this.italic}
										@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
											acceptPropertyChange<boolean>(event, 'pressed', pressed => {
												this.italic = pressed;
												this.focusNote = `Italic ${pressed ? 'enabled' : 'disabled'}.`;
												this.requestUpdate();
												return this.italic;
											});
										}}
									>Italic</en-toggle-button>
								</en-button-group>
								<p class="a11y-log" role="status" aria-live="polite">${this.focusNote}</p>
							</div>
						</div>
					</article>

					<!-- Lab 3: Top-layer dialog & popover -->
					<article class="a11y-lab" aria-labelledby="lab-overlay-title">
						<div class="a11y-lab-grid">
							<div style="display:grid;gap:0.65rem">
								<h3 id="lab-overlay-title" class="site-h3">Native &lt;dialog&gt; modal trapping &amp; Popover API</h3>
								<p style="margin:0;color:var(--en-color-text-muted);font-size:0.92rem">
									<code>en-dialog</code> uses native <code>showModal()</code> top-layer promotion, inerting background content and preventing accidental background scroll. <code>en-popover</code> coordinates with the Popover API and restores focus on Escape or light dismissal.
								</p>
							</div>
							<div class="a11y-stage">
								<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">
									<en-button variant="primary" size="small" @click=${() => {
										this.dialogOpen = true;
										this.overlayLog = 'Modal dialog opened — background is inert.';
										this.requestUpdate();
									}}>Open modal dialog</en-button>
									<en-button id="a11y-popover-trigger" variant="secondary" size="small" @click=${() => {
										this.popoverOpen = !this.popoverOpen;
										this.overlayLog = this.popoverOpen ? 'Popover opened.' : 'Popover closed.';
										this.requestUpdate();
									}}>Toggle popover</en-button>
								</div>
								<en-popover
									for="a11y-popover-trigger"
									label="Shortcut help"
									?open=${this.popoverOpen}
									@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
										acceptPropertyChange<boolean>(event, 'open', open => {
											this.popoverOpen = open;
											this.overlayLog = open ? 'Popover opened.' : 'Popover dismissed; focus returned.';
											this.requestUpdate();
											return this.popoverOpen;
										});
									}}
								>
									<div style="padding:0.25rem 0;max-inline-size:18rem;font-size:0.86rem">
										<strong>Non-modal popover</strong>
										<p style="margin:0.35rem 0 0;color:var(--en-color-text-muted)">Press Escape or click outside to dismiss cleanly.</p>
									</div>
								</en-popover>
								<en-dialog
									label="Confirm archival snapshot"
									?open=${this.dialogOpen}
									@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
										acceptPropertyChange<boolean>(event, 'open', open => {
											this.dialogOpen = open;
											if (!open) this.overlayLog = 'Dialog closed — focus returned to opener.';
											this.requestUpdate();
											return this.dialogOpen;
										});
									}}
								>
									<p style="margin:0 0 1rem;max-inline-size:44ch">
										This dialog runs in the browser top layer via native <code>&lt;dialog&gt;</code>. Background content stays inert until dismissed.
									</p>
									<div style="display:flex;gap:0.5rem;justify-content:flex-end">
										<en-button variant="secondary" @click=${() => {
											this.dialogOpen = false;
											this.overlayLog = 'Dialog canceled — focus restored.';
											this.requestUpdate();
										}}>Close</en-button>
									</div>
								</en-dialog>
								<p class="a11y-log" role="status" aria-live="polite">${this.overlayLog}</p>
							</div>
						</div>
					</article>

					<!-- Lab 4: EditingController & cancelable en-change -->
					<article class="a11y-lab" aria-labelledby="lab-edit-title">
						<div class="a11y-lab-grid">
							<div style="display:grid;gap:0.65rem">
								<h3 id="lab-edit-title" class="site-h3">EditingController &amp; cancelable en-change</h3>
								<p style="margin:0;color:var(--en-color-text-muted);font-size:0.92rem">
									<code>EditingController</code> owns the live native <code>&lt;input&gt;</code> value without competing Lit <code>.value</code> bindings — preserving IME composition, selection range, and pre-upgrade drafts. Calling <code>event.preventDefault()</code> on <code>en-change</code> rolls back the accepted value while keeping focus and the live draft intact.
								</p>
							</div>
							<div class="a11y-stage">
								<en-switch
									size="small"
									label="Strict slug mode (veto spaces via preventDefault)"
									.checked=${this.strictMode}
									@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
										acceptPropertyChange<boolean>(event, 'checked', checked => {
											this.strictMode = checked;
											this.editLog = checked ? 'Strict mode enabled: spaces are vetoed.' : 'Strict mode disabled: any text accepted.';
											this.requestUpdate();
											return this.strictMode;
										});
									}}
								></en-switch>
								<en-text-field
									label="Release identifier"
									.value=${this.draftValue}
									@en-change=${(event: CustomEvent<{ proposed: string }>) => {
										const proposed = event.detail.proposed;
										if (this.strictMode && /\s/.test(proposed)) {
											event.preventDefault();
											this.editLog = `Vetoed "${proposed}" via preventDefault() — accepted value stays "${this.draftValue}" while your draft remains editable.`;
											this.requestUpdate();
											return;
										}
										this.draftValue = proposed;
										this.editLog = `Accepted "${proposed}".`;
										this.requestUpdate();
									}}
								></en-text-field>
								<p class="a11y-log" role="status" aria-live="polite">${this.editLog}</p>
							</div>
						</div>
					</article>

					<!-- Lab 5: User Preferences -->
					<article class="a11y-lab" aria-labelledby="lab-prefs-title">
						<div class="a11y-lab-grid">
							<div style="display:grid;gap:0.65rem">
								<h3 id="lab-prefs-title" class="site-h3">Logical layout, forced-colors, and reduced motion</h3>
								<p style="margin:0;color:var(--en-color-text-muted);font-size:0.92rem">
									Components use CSS logical properties (<code>inline-size</code>, <code>padding-inline</code>, <code>inset-inline-start</code>), explicit size inheritance (<code>size="small|medium|large|inherit"</code>), zero-duration reduced-motion fallbacks, and system colors under <code>forced-colors: active</code>.
								</p>
							</div>
							<div class="a11y-stage">
								<div style="display:flex;gap:0.5rem;flex-wrap:wrap">
									<en-button size="small" variant=${this.prefDir === 'rtl' ? 'primary' : 'secondary'} @click=${() => {
										this.prefDir = this.prefDir === 'ltr' ? 'rtl' : 'ltr';
										this.requestUpdate();
									}}>Direction: ${this.prefDir.toUpperCase()}</en-button>
									<en-button size="small" variant="secondary" @click=${() => {
										this.prefSize = this.prefSize === 'small' ? 'medium' : this.prefSize === 'medium' ? 'large' : 'small';
										this.requestUpdate();
									}}>Size: ${this.prefSize}</en-button>
									<en-button size="small" variant=${this.prefForced ? 'primary' : 'secondary'} @click=${() => {
										this.prefForced = !this.prefForced;
										this.requestUpdate();
									}}>High-contrast preview</en-button>
									<en-button size="small" variant=${this.prefReduced ? 'primary' : 'secondary'} @click=${() => {
										this.prefReduced = !this.prefReduced;
										this.requestUpdate();
									}}>Zero-motion preview</en-button>
								</div>
								<div
									dir=${this.prefDir}
									class=${`a11y-stage ${this.prefForced ? 'a11y-forced-preview' : ''} ${this.prefReduced ? 'a11y-reduced-motion' : ''}`}
								>
									<en-text-field label=${this.prefDir === 'rtl' ? 'عنوان المشروع' : 'Document title'} size=${this.prefSize} value="Monograph"></en-text-field>
									<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center">
										<en-button variant="primary" size=${this.prefSize}>${this.prefDir === 'rtl' ? 'حفظ' : 'Save'}</en-button>
										<en-badge variant="accent" size=${this.prefSize}>${this.prefSize}</en-badge>
									</div>
								</div>
							</div>
						</div>
					</article>
				</div>
			</section>

			<section class="site-band" aria-labelledby="verify-heading">
				<div class="site-section-head">
					<div>
						<h2 id="verify-heading" class="site-h2">Automated vs. manual verification</h2>
					</div>
				</div>
				<div class="site-table-wrap" tabindex="0" role="region" aria-label="Accessibility verification scope">
					<table class="site-table">
						<caption class="visually-hidden">Accessibility verification scope</caption>
						<thead>
							<tr>
								<th scope="col">Check layer</th>
								<th scope="col">What it verifies</th>
								<th scope="col">What it cannot certify alone</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<th scope="row">Playwright keyboard &amp; focus specs</th>
								<td>Tab order, roving arrow keys, Escape dismissal, focus restoration, scroll locking</td>
								<td>Real screen-reader virtual cursor &amp; verbosity phrasing</td>
							</tr>
							<tr>
								<th scope="row"><code>@axe-core/playwright</code></th>
								<td>ARIA role/attribute validity, label association, color contrast, landmark structure</td>
								<td>Task comprehension, live-region timing feel, cognitive load</td>
							</tr>
							<tr>
								<th scope="row">SSR &amp; no-JS delivery checks</th>
								<td>Declarative Shadow DOM semantics and readable content before hydration</td>
								<td>Assistive-technology interaction under real OS accessibility APIs</td>
							</tr>
							<tr>
								<th scope="row">Manual AT acceptance</th>
								<td>VoiceOver (macOS/iOS), NVDA/JAWS (Windows), TalkBack (Android), High Contrast OS mode</td>
								<td>Requires dedicated human testing per release milestone</td>
							</tr>
						</tbody>
					</table>
				</div>
			</section>
		`;
	}
}
