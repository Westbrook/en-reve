import { html, type TemplateResult } from 'lit';

export interface ThemeStudyMeta {
	id: string;
	name: string;
	kicker: string;
	title: string;
	summary: string;
	render: () => TemplateResult;
}

const defaultStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="default">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<div>
							<h3 class="study-card-title">Studio Artboard · Campaign v4</h3>
							<p class="study-muted">Shared canvas with live token inspection and layer controls.</p>
						</div>
						<div class="study-row">
							<en-avatar initials="MC" label="Mira Chen"></en-avatar>
							<en-avatar initials="OH" label="Omar Haddad"></en-avatar>
							<en-badge variant="accent">2 editing</en-badge>
						</div>
					</div>
					<en-segmented-control label="Canvas mode" value="compose" .items=${[
						{ value: 'compose', label: 'Compose' },
						{ value: 'inspect', label: 'Inspect' },
						{ value: 'comment', label: 'Comment' },
					]}></en-segmented-control>
					<div class="study-kpi-grid">
						<div class="study-kpi"><span class="study-kpi-label">Active layers</span><span class="study-kpi-value">14</span></div>
						<div class="study-kpi"><span class="study-kpi-label">Grid scale</span><span class="study-kpi-value">8 px</span></div>
						<div class="study-kpi"><span class="study-kpi-label">Contrast floor</span><span class="study-kpi-value">7.4:1</span></div>
					</div>
					<div class="study-row">
						<en-button variant="primary">Publish checkpoint</en-button>
						<en-button variant="secondary">Export SVG</en-button>
						<en-toggle-button ?pressed=${true}>Snap to grid</en-toggle-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Layer & Token Controls</h3>
					<en-switch ?checked=${true}>Baseline guides</en-switch>
					<en-switch ?checked=${true}>Auto-layout constraints</en-switch>
					<en-switch>Show safe margins</en-switch>
					<hr class="study-divider">
					<div class="study-swatch-row">
						<en-swatch label="Brand" token="--en-color-brand"></en-swatch>
						<en-swatch label="Action" token="--en-color-action"></en-swatch>
						<en-swatch label="Surface" token="--en-color-surface-subtle"></en-swatch>
						<en-swatch label="Border" token="--en-color-border"></en-swatch>
					</div>
					<en-progress-bar label="Asset sync" .value=${82} max="100"></en-progress-bar>
				</div>
			</en-card>
		</div>
	</div>
`;

const spectrumStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="spectrum-inspired">
		<div class="study-split-sidebar">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Color & Tone</h3>
						<en-badge variant="accent">RAW 16-bit</en-badge>
					</div>
					<en-select label="Blend mode" value="soft-light" .items=${[
						{ value: 'normal', label: 'Normal' },
						{ value: 'multiply', label: 'Multiply' },
						{ value: 'soft-light', label: 'Soft Light' },
						{ value: 'luminosity', label: 'Luminosity' },
					]}></en-select>
					<en-slider label="Exposure" .value=${0.4} min="-2" max="2" step="0.1"></en-slider>
					<en-slider label="Contrast" .value=${18} min="-50" max="50" step="1"></en-slider>
					<en-slider label="Highlights" .value=${-12} min="-100" max="100" step="1"></en-slider>
					<en-slider label="Vibrance" .value=${24} min="-100" max="100" step="1"></en-slider>
					<div class="study-row">
						<en-button variant="primary">Apply grade</en-button>
						<en-button variant="secondary">Auto tone</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Document Inspector · coastal_plate_09.psd</h3>
						<div class="study-row">
							<en-tag>sRGB</en-tag>
							<en-tag variant="accent">300 DPI</en-tag>
						</div>
					</div>
					<en-tabs label="Inspector panels" value="masks">
						<en-tab slot="tab" value="masks">Masks</en-tab>
						<en-tab slot="tab" value="history">History</en-tab>
						<en-tab slot="tab" value="export">Export</en-tab>
						<en-tab-panel value="masks">
							<div class="study-stack">
								<en-checkbox ?checked=${true}>Sky luminance mask (feathered 14px)</en-checkbox>
								<en-checkbox ?checked=${true}>Foreground grain preservation</en-checkbox>
								<en-checkbox>Chromatic aberration correction</en-checkbox>
							</div>
						</en-tab-panel>
						<en-tab-panel value="history">
							<p class="study-muted">4 non-destructive adjustments since initial RAW import.</p>
						</en-tab-panel>
						<en-tab-panel value="export">
							<div class="study-row">
								<en-button variant="primary">Export TIFF</en-button>
								<en-button variant="secondary">Save Cloud Preset</en-button>
							</div>
						</en-tab-panel>
					</en-tabs>
					<en-progress-bar label="GPU render cache" .value=${91} max="100"></en-progress-bar>
				</div>
			</en-card>
		</div>
	</div>
`;

const fluentStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="fluent-inspired">
		<en-alert variant="info">Copilot summary ready: 3 action items extracted from the Q4 Architecture Review.</en-alert>
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<div>
							<h3 class="study-card-title">Q4 Workspace Design Specification.docx</h3>
							<p class="study-muted">Synced to SharePoint · Last edited 4 minutes ago</p>
						</div>
						<en-badge variant="success">Saved</en-badge>
					</div>
					<div class="study-row">
						<en-button variant="primary">Share document</en-button>
						<en-button variant="secondary">Review changes</en-button>
						<en-button variant="ghost">Version history</en-button>
					</div>
					<en-accordion>
						<en-accordion-item value="summary" open>
							<span slot="label">Executive summary & rollout milestones</span>
							<p class="study-muted">Phased adoption across core desktop and web workspaces with unified keyboard focus and high-contrast verification.</p>
						</en-accordion-item>
						<en-accordion-item value="permissions">
							<span slot="label">Team access & external sharing policy</span>
							<p class="study-muted">Organization editors may comment and suggest revisions; external links expire after 14 days.</p>
						</en-accordion-item>
					</en-accordion>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Collaboration Settings</h3>
					<en-select label="Link access" value="org" .items=${[
						{ value: 'org', label: 'People in organization' },
						{ value: 'specific', label: 'Specific reviewers only' },
						{ value: 'public', label: 'Anyone with the link' },
					]}></en-select>
					<en-switch ?checked=${true}>Track changes automatically</en-switch>
					<en-switch ?checked=${true}>Notify on @mentions</en-switch>
					<en-text-field label="Add reviewer" placeholder="name@company.com"></en-text-field>
				</div>
			</en-card>
		</div>
	</div>
`;

const astryxStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="astryx-inspired">
		<div class="study-row-between">
			<en-segmented-control label="Cluster environment" value="prod-us" .items=${[
				{ value: 'prod-us', label: 'prod-us-east' },
				{ value: 'prod-eu', label: 'prod-eu-west' },
				{ value: 'staging', label: 'staging' },
			]}></en-segmented-control>
			<div class="study-row">
				<en-badge variant="success">99.98% SLA</en-badge>
				<en-badge variant="warning">2 pending</en-badge>
			</div>
		</div>
		<div class="study-grid-3">
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Ingress Latency</h3>
					<div class="study-kpi-value">14.2 ms</div>
					<en-progress-bar label="P95 budget" .value=${28} max="100"></en-progress-bar>
					<p class="study-muted">Threshold: 50 ms across 12 edge PoPs.</p>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Feature Flags</h3>
					<en-switch ?checked=${true}>Edge request coalescing</en-switch>
					<en-switch ?checked=${true}>Strict schema validation</en-switch>
					<en-switch>Canary shadow replay</en-switch>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Incident Search</h3>
					<en-text-field type="search" label="Filter services" placeholder="gateway, billing, auth..."></en-text-field>
					<div class="study-row">
						<en-button variant="primary">Run diagnostics</en-button>
						<en-button variant="secondary">Drain node</en-button>
					</div>
				</div>
			</en-card>
		</div>
	</div>
`;

const shadcnStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="shadcn-inspired">
		<div class="study-row-between">
			<en-segmented-control label="Timeframe" value="30d" .items=${[
				{ value: '24h', label: '24h' },
				{ value: '7d', label: '7d' },
				{ value: '30d', label: '30d' },
				{ value: '12m', label: '12m' },
			]}></en-segmented-control>
			<en-button variant="primary">New deployment</en-button>
		</div>
		<div class="study-kpi-grid">
			<div class="study-kpi"><span class="study-kpi-label">Monthly revenue</span><span class="study-kpi-value">$48,920</span></div>
			<div class="study-kpi"><span class="study-kpi-label">Active seats</span><span class="study-kpi-value">1,284</span></div>
			<div class="study-kpi"><span class="study-kpi-label">Build success</span><span class="study-kpi-value">99.4%</span></div>
			<div class="study-kpi"><span class="study-kpi-label">Median TTFB</span><span class="study-kpi-value">42 ms</span></div>
		</div>
		<div class="study-grid-2">
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">API & Webhook Configuration</h3>
					<en-text-field label="Production endpoint" value="https://api.acme.dev/v2/hooks"></en-text-field>
					<en-switch ?checked=${true}>Verify webhook HMAC signatures</en-switch>
					<div class="study-row">
						<en-button variant="primary">Save endpoint</en-button>
						<en-button variant="secondary">Rotate secret</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Team Plan Usage</h3>
					<en-progress-bar label="Edge invocations (740k / 1M)" .value=${74} max="100"></en-progress-bar>
					<en-progress-bar label="Storage quota (18 GB / 50 GB)" .value=${36} max="100"></en-progress-bar>
					<div class="study-row">
						<en-tag>Pro Plan</en-tag>
						<en-tag variant="success">Auto-scale on</en-tag>
					</div>
				</div>
			</en-card>
		</div>
	</div>
`;

const radixStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="radix-inspired">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Translucent Material Workbench</h3>
						<en-badge variant="accent">Surface · Frosted</en-badge>
					</div>
					<en-tabs label="Workspace plan" value="studio">
						<en-tab slot="tab" value="starter">Starter</en-tab>
						<en-tab slot="tab" value="studio">Studio</en-tab>
						<en-tab slot="tab" value="enterprise">Enterprise</en-tab>
						<en-tab-panel value="starter">
							<p class="study-muted">3 projects, community themes, and standard exports.</p>
						</en-tab-panel>
						<en-tab-panel value="studio">
							<div class="study-stack">
								<p class="study-muted">Unlimited design spaces, paired light/dark tokens, and companion presentation exports.</p>
								<div class="study-row">
									<en-button variant="primary">Upgrade workspace</en-button>
									<en-button variant="secondary">Compare tiers</en-button>
								</div>
							</div>
						</en-tab-panel>
						<en-tab-panel value="enterprise">
							<p class="study-muted">Dedicated SSO, audit receipts, and multi-brand token governance.</p>
						</en-tab-panel>
					</en-tabs>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Preferences & Feedback</h3>
					<en-switch ?checked=${true}>Translucent panel backdrop</en-switch>
					<en-switch ?checked=${true}>Compact control density</en-switch>
					<en-rating label="Material polish" value="5" max="5"></en-rating>
					<div class="study-swatch-row">
						<en-swatch label="Accent" token="--en-color-action"></en-swatch>
						<en-swatch label="Surface" token="--en-color-surface"></en-swatch>
						<en-swatch label="Selected" token="--en-color-selected"></en-swatch>
					</div>
				</div>
			</en-card>
		</div>
	</div>
`;

const webAwesomeStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="web-awesome-inspired">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Creator Kit & Icon Storefront</h3>
						<en-badge variant="success">v3.13 Ready</en-badge>
					</div>
					<en-text-field type="search" label="Search components & icons" placeholder="badge, callout, sparkles..."></en-text-field>
					<en-segmented-control label="Kit family" value="duotone" .items=${[
						{ value: 'classic', label: 'Classic' },
						{ value: 'duotone', label: 'Duotone' },
						{ value: 'sharp', label: 'Sharp' },
					]}></en-segmented-control>
					<div class="study-row">
						<en-tag variant="accent">Accessible</en-tag>
						<en-tag>Zero-config CSS</en-tag>
						<en-tag variant="success">Tree-shakable</en-tag>
					</div>
					<div class="study-row">
						<en-button variant="primary">Install kit</en-button>
						<en-button variant="secondary">Preview icons</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Community Rating</h3>
					<en-rating label="Developer satisfaction" value="5" max="5"></en-rating>
					<en-progress-bar label="Bundle budget (14 kB / 30 kB)" .value=${46} max="100"></en-progress-bar>
					<en-alert variant="success">All 96 custom elements ship with explicit registration and zero global side effects.</en-alert>
				</div>
			</en-card>
		</div>
	</div>
`;

const chakraStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="chakra-inspired">
		<en-alert variant="info">Welcome to your new Chakra-inspired workspace. Complete the checklist below to launch.</en-alert>
		<div class="study-grid-2">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Workspace Onboarding</h3>
						<en-badge variant="accent">3 of 4 done</en-badge>
					</div>
					<en-progress-bar label="Onboarding progress" .value=${75} max="100"></en-progress-bar>
					<en-checkbox ?checked=${true}>Connect design token repository</en-checkbox>
					<en-checkbox ?checked=${true}>Configure light & dark color modes</en-checkbox>
					<en-checkbox ?checked=${true}>Verify focus ring contrast</en-checkbox>
					<en-checkbox>Invite product engineering reviewers</en-checkbox>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Member Access</h3>
					<en-text-field label="Workspace name" value="Northstar Product UI"></en-text-field>
					<en-select label="Default member role" value="editor" .items=${[
						{ value: 'viewer', label: 'Viewer' },
						{ value: 'editor', label: 'Editor' },
						{ value: 'admin', label: 'Admin' },
					]}></en-select>
					<en-switch ?checked=${true}>Weekly accessibility digest</en-switch>
					<en-button variant="primary">Complete setup</en-button>
				</div>
			</en-card>
		</div>
	</div>
`;

const holotableStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="holotable-inspired">
		<en-alert variant="warning">SECTOR 07 TELEMETRY · Subspace relay nominal; outer-rim beacon drift +0.04°.</en-alert>
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title holo-readout">Tactical Fleet Command</h3>
						<en-badge variant="accent">LINK ACTIVE</en-badge>
					</div>
					<en-segmented-control label="Active sector" value="rim" .items=${[
						{ value: 'core', label: 'Core Worlds' },
						{ value: 'mid', label: 'Mid Rim' },
						{ value: 'rim', label: 'Outer Rim' },
					]}></en-segmented-control>
					<en-slider label="Deflector shield allocation" .value=${78} min="0" max="100" step="1"></en-slider>
					<en-slider label="Reactor output" .value=${64} min="0" max="100" step="1"></en-slider>
					<en-slider label="Sublight thrusters" .value=${52} min="0" max="100" step="1"></en-slider>
					<div class="study-row">
						<en-button variant="primary">Plot jump vector</en-button>
						<en-button variant="secondary">Scan perimeter</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title holo-readout">Squadron Readiness</h3>
					<en-progress-bar label="Hull integrity" .value=${94} max="100"></en-progress-bar>
					<en-progress-bar label="Navicomputer lock" .value=${86} max="100"></en-progress-bar>
					<en-switch ?checked=${true}>Encrypted holonet channel</en-switch>
					<en-switch>Silent running mode</en-switch>
				</div>
			</en-card>
		</div>
	</div>
`;

const vellumStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="vellum">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<en-tag>Monograph · Folio IV</en-tag>
						<en-badge variant="neutral">Proofing</en-badge>
					</div>
					<h3 class="vellum-folio-title">On Typographic Measure & Paper Grain</h3>
					<p class="study-muted">“A quiet editorial page gives the reader room to breathe, pairing warm archival stock with disciplined hierarchy and restrained ink accents.”</p>
					<en-accordion>
						<en-accordion-item value="ch1" open>
							<span slot="label">Chapter I · Margins, leading, and optical rhythm</span>
							<p class="study-muted">Line lengths stay within 60–68 characters with generous vertical cadence so footnotes and marginalia remain effortless to scan.</p>
						</en-accordion-item>
						<en-accordion-item value="ch2">
							<span slot="label">Chapter II · Binding, plates, and archival ink</span>
							<p class="study-muted">Low-glare warm surfaces preserve legibility across long reading sessions in both daylight and evening lamps.</p>
						</en-accordion-item>
					</en-accordion>
					<en-pagination label="Manuscript pages" page="4" total-pages="12"></en-pagination>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Typesetting Controls</h3>
					<en-select label="Edition format" value="octavo" .items=${[
						{ value: 'quarto', label: 'Quarto (large plate)' },
						{ value: 'octavo', label: 'Royal Octavo' },
						{ value: 'pocket', label: 'Pocket Edition' },
					]}></en-select>
					<en-switch ?checked=${true}>Show marginalia notes</en-switch>
					<en-switch ?checked=${true}>Old-style numerals</en-switch>
					<en-alert variant="info">Editorial note: Plate 14 caption approved by copy desk.</en-alert>
					<en-button variant="primary">Approve galley proof</en-button>
				</div>
			</en-card>
		</div>
	</div>
`;

const signalStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="signal">
		<en-alert variant="danger">ON AIR · Studio B Live Broadcast — Primary uplink locked at 60 fps / 18 Mbps.</en-alert>
		<div class="study-grid-2">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Signal Chain & Audio Bus</h3>
						<en-badge variant="danger">LIVE</en-badge>
					</div>
					<en-slider label="Master program bus" .value=${84} min="0" max="100" step="1"></en-slider>
					<en-slider label="Host microphone" .value=${72} min="0" max="100" step="1"></en-slider>
					<en-slider label="Remote guest return" .value=${61} min="0" max="100" step="1"></en-slider>
					<div class="study-row">
						<en-button variant="primary">Cut to Program</en-button>
						<en-button variant="danger">Emergency Slate</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Redundancy & Failover</h3>
					<en-switch ?checked=${true}>Automatic secondary encoder</en-switch>
					<en-switch ?checked=${true}>Closed-captioning stream</en-switch>
					<en-switch>Mute studio monitors</en-switch>
					<en-progress-bar label="Encoder buffer health" .value=${96} max="100"></en-progress-bar>
					<div class="study-row">
						<en-tag variant="success">SRT Primary</en-tag>
						<en-tag variant="warning">Backup Warm</en-tag>
					</div>
				</div>
			</en-card>
		</div>
	</div>
`;

const kineticStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="kinetic">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Spring & Easing Sequencer</h3>
						<en-badge variant="accent">120 Hz</en-badge>
					</div>
					<en-segmented-control label="Motion curve" value="spring" .items=${[
						{ value: 'spring', label: 'Spring' },
						{ value: 'snappy', label: 'Snappy' },
						{ value: 'smooth', label: 'Smooth' },
					]}></en-segmented-control>
					<en-slider label="Stiffness" .value=${320} min="100" max="600" step="10"></en-slider>
					<en-slider label="Damping" .value=${26} min="8" max="60" step="1"></en-slider>
					<en-slider label="Duration (ms)" .value=${240} min="80" max="600" step="10"></en-slider>
					<div class="study-row">
						<en-button variant="primary">Play sequence</en-button>
						<en-button variant="secondary">Copy CSS cubic-bezier</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Playback & Accessibility</h3>
					<en-switch ?checked=${true}>Loop preview timeline</en-switch>
					<en-switch ?checked=${true}>Honor prefers-reduced-motion</en-switch>
					<en-tabs label="Timeline tracks" value="transform">
						<en-tab slot="tab" value="transform">Transform</en-tab>
						<en-tab slot="tab" value="opacity">Opacity</en-tab>
						<en-tab-panel value="transform">
							<p class="study-muted">GPU-composited translate & scale keyframes with zero layout thrash.</p>
						</en-tab-panel>
						<en-tab-panel value="opacity">
							<p class="study-muted">Cross-fade envelope 0 → 1 over 180 ms ease-out.</p>
						</en-tab-panel>
					</en-tabs>
				</div>
			</en-card>
		</div>
	</div>
`;

const observatoryStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="observatory">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<en-badge variant="accent">STATION 04 · SALTMERE SOUND</en-badge>
						<en-tag>58.41° N · 6.18° W</en-tag>
					</div>
					<p class="study-hero-metric">1,014.8 hPa · Clear Dusk</p>
					<p class="study-muted">Refractive glass telemetry floating over coastal illumination — inspired by Saltmere, Folvra, and Exuvia.</p>
					<en-segmented-control label="Instrument band" value="optical" .items=${[
						{ value: 'optical', label: 'Optical' },
						{ value: 'tidal', label: 'Tidal' },
						{ value: 'acoustic', label: 'Acoustic' },
					]}></en-segmented-control>
					<div class="study-kpi-grid">
						<div class="study-kpi"><span class="study-kpi-label">Visibility</span><span class="study-kpi-value">18.4 nm</span></div>
						<div class="study-kpi"><span class="study-kpi-label">Swell period</span><span class="study-kpi-value">9.2 s</span></div>
						<div class="study-kpi"><span class="study-kpi-label">Water temp</span><span class="study-kpi-value">11.6 °C</span></div>
					</div>
					<div class="study-row">
						<en-button variant="primary">Capture field plate</en-button>
						<en-button variant="secondary">Export telemetry</en-button>
						<en-toggle-button ?pressed=${true}>Live buoy sync</en-toggle-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Optical Receiver & Log</h3>
					<en-slider label="Aperture exposure" .value=${62} min="0" max="100" step="1"></en-slider>
					<en-slider label="Spectral gain" .value=${48} min="0" max="100" step="1"></en-slider>
					<en-text-field label="Field note" value="High cirrus over northern horizon; glass sheen nominal."></en-text-field>
					<en-tabs label="Specimen records" value="plates">
						<en-tab slot="tab" value="plates">Plates</en-tab>
						<en-tab slot="tab" value="buoys">Buoys</en-tab>
						<en-tab-panel value="plates">
							<p class="study-muted">12 glass-plate exposures archived for tonight’s tidal window.</p>
						</en-tab-panel>
						<en-tab-panel value="buoys">
							<p class="study-muted">All 4 offshore drift buoys reporting within 120 ms.</p>
						</en-tab-panel>
					</en-tabs>
				</div>
			</en-card>
		</div>
	</div>
`;

const sleeveStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="sleeve">
		<div class="sleeve-poster-head">
			<div>
				<p class="sleeve-catalog-no">BLUE NOTE · BLP 4088 · HIGH FIDELITY</p>
				<h3 class="sleeve-poster-title">Midnight Session</h3>
			</div>
			<div class="study-row">
				<en-badge variant="accent">MONO 1961</en-badge>
				<en-badge>VAN GELDER</en-badge>
			</div>
		</div>
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<en-segmented-control label="Record side" value="side-a" .items=${[
						{ value: 'side-a', label: 'Side A' },
						{ value: 'side-b', label: 'Side B' },
						{ value: 'liner', label: 'Liner Notes' },
					]}></en-segmented-control>
					<en-tabs label="Album details" value="tracks">
						<en-tab slot="tab" value="tracks">Tracklist</en-tab>
						<en-tab slot="tab" value="personnel">Personnel</en-tab>
						<en-tab slot="tab" value="pressing">Pressing</en-tab>
						<en-tab-panel value="tracks">
							<ul class="study-track-list">
								<li class="study-track-item"><span>01 · Vermilion Walk</span><strong>6:14</strong></li>
								<li class="study-track-item"><span>02 · Englewood Cliffs</span><strong>5:42</strong></li>
								<li class="study-track-item"><span>03 · Offset Shadow</span><strong>7:08</strong></li>
							</ul>
						</en-tab-panel>
						<en-tab-panel value="personnel">
							<p class="study-muted">Tenor Saxophone, Piano, Upright Bass, Drums — recorded live to two-track tape.</p>
						</en-tab-panel>
						<en-tab-panel value="pressing">
							<p class="study-muted">180g heavyweight vinyl · deep-groove first pressing · Reid Miles sleeve typography.</p>
						</en-tab-panel>
					</en-tabs>
					<en-pagination label="Catalog pages" page="3" total-pages="9"></en-pagination>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<h3 class="study-card-title">Turntable & Catalog Desk</h3>
					<en-rating label="Pressing grade" value="5" max="5"></en-rating>
					<en-switch ?checked=${true}>Mono cartridge sum</en-switch>
					<en-switch>Auto-return tonearm</en-switch>
					<en-text-field label="Catalog search" placeholder="BLP 4088, Miles, Monk..."></en-text-field>
					<div class="study-row">
						<en-button variant="primary">Play Side A</en-button>
						<en-button variant="secondary">Add to crate</en-button>
					</div>
				</div>
			</en-card>
		</div>
	</div>
`;

const airbnbStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="airbnb-inspired">
		<en-text-field type="search" label="Search stays" placeholder="Where to? · Any week · Add guests"></en-text-field>
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">Cedar Loft above the Bay</h3>
						<en-badge variant="neutral">Guest favorite</en-badge>
					</div>
					<en-tabs label="Listing categories" value="homes">
						<en-tab slot="tab" value="homes">Homes</en-tab>
						<en-tab slot="tab" value="experiences">Experiences</en-tab>
						<en-tab slot="tab" value="services">Services</en-tab>
						<en-tab-panel value="homes">
							<p class="study-muted">4 guests · 2 bedrooms · 2 beds · 1 bath · Self check-in with keypad.</p>
						</en-tab-panel>
						<en-tab-panel value="experiences">
							<p class="study-muted">Guided coastal kayak tour and wood-fired sourdough tasting nearby.</p>
						</en-tab-panel>
						<en-tab-panel value="services">
							<p class="study-muted">Optional private chef, airport transfer, and mid-stay linen refresh.</p>
						</en-tab-panel>
					</en-tabs>
					<hr class="study-divider">
					<div class="study-row-between">
						<div>
							<p class="airbnb-rating-hero">4.92</p>
							<p class="study-muted">One of the most loved homes on the coast</p>
						</div>
						<en-rating label="Guest rating" .value=${5} max="5"></en-rating>
					</div>
					<div class="study-kpi-grid">
						<div class="study-kpi"><span class="study-kpi-label">Cleanliness</span><span class="study-kpi-value">4.9</span></div>
						<div class="study-kpi"><span class="study-kpi-label">Check-in</span><span class="study-kpi-value">5.0</span></div>
						<div class="study-kpi"><span class="study-kpi-label">Location</span><span class="study-kpi-value">4.8</span></div>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<p class="airbnb-price">$287 <span class="study-muted">night</span></p>
						<en-tag>4 nights</en-tag>
					</div>
					<en-text-field label="Check-in / Check-out" value="May 14 – May 18"></en-text-field>
					<en-number-field label="Guests" .value=${2} min="1" max="4"></en-number-field>
					<en-switch ?checked=${true}>Flexible cancellation</en-switch>
					<hr class="study-divider">
					<div class="study-row-between">
						<span class="study-muted">Total before taxes</span>
						<strong>$1,148</strong>
					</div>
					<div class="study-row">
						<en-button variant="primary">Reserve</en-button>
						<en-button variant="secondary">Save</en-button>
						<en-button variant="ghost">Share</en-button>
					</div>
					<p class="study-muted">You won't be charged yet.</p>
				</div>
			</en-card>
		</div>
	</div>
`;

const highContrastStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="high-contrast">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">WCAG AAA Contrast Verification</h3>
						<en-badge variant="success">21:1 text</en-badge>
					</div>
					<en-tabs label="Compliance views" value="contrast">
						<en-tab slot="tab" value="contrast">Contrast</en-tab>
						<en-tab slot="tab" value="focus">Focus rings</en-tab>
						<en-tab slot="tab" value="borders">Borders</en-tab>
						<en-tab-panel slot="panel" value="contrast">
							<p class="study-muted">All opaque text, muted captions, and status labels meet or exceed 7:1 WCAG AAA contrast in both light and dark modes.</p>
						</en-tab-panel>
						<en-tab-panel slot="panel" value="focus">
							<p class="study-muted">Double-ring 3px focus indicators remain unmistakable across every button, field, and tab stop.</p>
						</en-tab-panel>
						<en-tab-panel slot="panel" value="borders">
							<p class="study-muted">2px structural borders eliminate low-contrast ambiguity without relying on drop shadows or transparency.</p>
						</en-tab-panel>
					</en-tabs>
					<div class="study-row">
						<en-button variant="primary">Confirm policy</en-button>
						<en-button variant="secondary">Inspect tokens</en-button>
						<en-button variant="danger">Revoke token</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<en-text-field label="Audit owner" value="accessibility-team@studio.org"></en-text-field>
					<en-checkbox ?checked=${true}>Require 7:1 body contrast</en-checkbox>
					<en-switch ?checked=${true}>Underlined inline links</en-switch>
					<en-alert variant="info">Forced-colors mode overrides author paint cleanly when requested by the OS.</en-alert>
				</div>
			</en-card>
		</div>
	</div>
`;

const swissGridStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="swiss-grid">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">04 / KUNSTHALLE ZÜRICH · MONOGRAPH</h3>
						<en-badge variant="accent">EDITION 2026</en-badge>
					</div>
					<en-tabs label="Monograph sections" value="plates">
						<en-tab slot="tab" value="plates">PLATES</en-tab>
						<en-tab slot="tab" value="grid">GRID SYSTEM</en-tab>
						<en-tab slot="tab" value="colophon">COLOPHON</en-tab>
						<en-tab-panel slot="panel" value="plates">
							<p class="study-muted">0px corner radius, exposed 1px hairlines, disciplined vermilion signal emphasis, and zero drop-shadow ornament.</p>
						</en-tab-panel>
						<en-tab-panel slot="panel" value="grid">
							<p class="study-muted">12-column mathematical baseline grid with tabular numerals and uppercase structural labels.</p>
						</en-tab-panel>
						<en-tab-panel slot="panel" value="colophon">
							<p class="study-muted">Set in Helvetica Neue / Inter and JetBrains Mono through typed En Reve token layers.</p>
						</en-tab-panel>
					</en-tabs>
					<div class="study-row">
						<en-button variant="primary">PUBLISH PLATE</en-button>
						<en-button variant="secondary">EXPORT PDF</en-button>
						<en-button variant="ghost">ARCHIVE</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<en-text-field label="Catalogue index" value="SG-2026-041"></en-text-field>
					<en-segmented-control
						label="Column rhythm"
						value="12col"
						.items=${[
							{ value: '6col', label: '6 COL' },
							{ value: '12col', label: '12 COL' },
							{ value: '16col', label: '16 COL' },
						]}
					></en-segmented-control>
					<en-switch ?checked=${true}>Expose baseline rules</en-switch>
				</div>
			</en-card>
		</div>
	</div>
`;

const terminalStudy = (): TemplateResult => html`
	<div class="study-shell" data-study="terminal">
		<div class="study-split-main">
			<en-card>
				<div class="study-stack">
					<div class="study-row-between">
						<h3 class="study-card-title">en-reve@prod:~/cluster-04$</h3>
						<en-badge variant="success">ONLINE · 12ms</en-badge>
					</div>
					<en-tabs label="Console panes" value="logs">
						<en-tab slot="tab" value="logs">stdout</en-tab>
						<en-tab slot="tab" value="metrics">telemetry</en-tab>
						<en-tab slot="tab" value="env">env</en-tab>
						<en-tab-panel slot="panel" value="logs">
							<p class="study-muted">[12:58:02] hydration_parity=ok · lcp=145.6ms · cls=0.000 · registered=98</p>
						</en-tab-panel>
						<en-tab-panel slot="panel" value="metrics">
							<p class="study-muted">Compact density, 2px terminal box borders, full monospace hierarchy, and 80ms stepped transitions.</p>
						</en-tab-panel>
						<en-tab-panel slot="panel" value="env">
							<p class="study-muted">EN_THEME=terminal · COLOR_SCHEME=auto · REDUCED_MOTION=respect</p>
						</en-tab-panel>
					</en-tabs>
					<div class="study-row">
						<en-button variant="primary">run deploy</en-button>
						<en-button variant="secondary">tail -f</en-button>
						<en-button variant="danger">kill -9</en-button>
					</div>
				</div>
			</en-card>
			<en-card>
				<div class="study-stack">
					<en-text-field label="Command filter" value="service:docs status:200"></en-text-field>
					<en-checkbox ?checked=${true}>Follow live stream</en-checkbox>
					<en-switch ?checked=${true}>Emit structured JSON</en-switch>
				</div>
			</en-card>
		</div>
	</div>
`;

export const themeStudies: readonly ThemeStudyMeta[] = [
	{
		id: 'default',
		name: 'en-reve',
		kicker: 'Default system · Creative studio',
		title: 'Creative Collaboration Studio',
		summary: 'Balanced neutral craft built for creative tools: live artboard controls, collaborator presence, and token swatches.',
		render: defaultStudy,
	},
	{
		id: 'spectrum-inspired',
		name: 'Spectrum 2-inspired',
		kicker: 'Inspired · Creative Cloud',
		title: 'Photo & Color Grade Inspector',
		summary: 'Precision creative tooling with pill buttons, structured tone sliders, blend modes, and mask inspection tabs.',
		render: spectrumStudy,
	},
	{
		id: 'fluent-inspired',
		name: 'Fluent 2-inspired',
		kicker: 'Inspired · Microsoft 365',
		title: 'Document & Copilot Collaboration Hub',
		summary: 'Crisp enterprise productivity with bottom-accented inputs, subtle surface hierarchy, and structured sharing controls.',
		render: fluentStudy,
	},
	{
		id: 'astryx-inspired',
		name: 'Astryx-inspired',
		kicker: 'Inspired · Systems operations',
		title: 'Precision Telemetry & Ops Console',
		summary: 'Compact high-density controls, tight metrics, and immediate status signaling for operational consoles.',
		render: astryxStudy,
	},
	{
		id: 'shadcn-inspired',
		name: 'shadcn-inspired',
		kicker: 'Inspired · Minimal SaaS',
		title: 'Analytics & Deployment Dashboard',
		summary: 'Stark monochrome borders, clean KPI tiles, and uncluttered developer configuration forms.',
		render: shadcnStudy,
	},
	{
		id: 'radix-inspired',
		name: 'Radix Themes-inspired',
		kicker: 'Inspired · Translucent material',
		title: 'Frosted Material Component Workbench',
		summary: 'Translucent cards, disciplined type scale, and tactile subscription & preference controls.',
		render: radixStudy,
	},
	{
		id: 'web-awesome-inspired',
		name: 'Web Awesome-inspired',
		kicker: 'Inspired · Creator storefront',
		title: 'Component & Icon Kit Storefront',
		summary: 'Approachable, expressive creator controls with clear hierarchy, ratings, and quick-start badges.',
		render: webAwesomeStudy,
	},
	{
		id: 'chakra-inspired',
		name: 'Chakra UI-inspired',
		kicker: 'Inspired · SaaS onboarding',
		title: 'Accessible Team Onboarding Hub',
		summary: 'Clear neutral palettes, generous spacing, and approachable onboarding checklists and forms.',
		render: chakraStudy,
	},
	{
		id: 'holotable-inspired',
		name: 'Holotable-inspired',
		kicker: 'Inspired · Tactical command',
		title: 'Fleet & Sector Command Deck',
		summary: 'High-contrast tactical instrumentation with monospace telemetry, power sliders, and sector controls.',
		render: holotableStudy,
	},
	{
		id: 'vellum',
		name: 'Vellum',
		kicker: 'Original · Editorial & archival',
		title: 'Manuscript & Archival Publishing Desk',
		summary: 'Warm book-paper surfaces, serif display hierarchy, marginalia notes, and quiet folio pagination.',
		render: vellumStudy,
	},
	{
		id: 'signal',
		name: 'Signal',
		kicker: 'Original · Live broadcast',
		title: 'Broadcast & Incident Control Room',
		summary: 'Unmistakable high-contrast live status signaling, audio bus faders, and failover switches.',
		render: signalStudy,
	},
	{
		id: 'kinetic',
		name: 'Kinetic',
		kicker: 'Original · Motion design',
		title: 'Motion Timeline & Easing Sequencer',
		summary: 'Crisp spring physics sliders, curve presets, and reduced-motion-aware playback controls.',
		render: kineticStudy,
	},
	{
		id: 'observatory',
		name: 'Observatory',
		kicker: 'Original · Saltmere / Folvra / Exuvia',
		title: 'Coastal Glass Field-Study Studio',
		summary: 'Atmospheric radial light blooms, multi-stop refractive glass panels with top-edge specular sheen, and liquid-gloss pill actions.',
		render: observatoryStudy,
	},
	{
		id: 'sleeve',
		name: 'Sleeve',
		kicker: 'Original · Blue Note / Reid Miles',
		title: 'Vinyl Catalog & Listening Room',
		summary: '10px vermilion jacket band, tilted stamp selections across segmented controls, tabs, and badges, and crisp offset-shadow Swiss framing.',
		render: sleeveStudy,
	},
	{
		id: 'airbnb-inspired',
		name: 'Airbnb-inspired',
		kicker: 'Inspired · Marketplace (unofficial DESIGN.md)',
		title: 'Stay Listing & Reservation Card',
		summary: 'Pure white canvas, contrast-adapted Rausch CTA (#e00b41), soft 14px cards with single-tier hover shadow, pill search, 2px ink focus, and monochrome ink stars.',
		render: airbnbStudy,
	},
	{
		id: 'high-contrast',
		name: 'High Contrast',
		kicker: 'Original · WCAG AAA reference starter',
		title: 'WCAG AAA Accessibility & Audit Console',
		summary: '21:1 ink, >= 7:1 muted and status text, 2px borders, underlined links, and 3px double-ring focus indicators.',
		render: highContrastStudy,
	},
	{
		id: 'swiss-grid',
		name: 'Swiss Grid',
		kicker: 'Original · International Typographic Style',
		title: 'Archival Exhibition Monograph',
		summary: 'Strict 0px corners, flat exposed 1px hairlines, disciplined Swiss vermilion signal rules, and tabular rhythm.',
		render: swissGridStudy,
	},
	{
		id: 'terminal',
		name: 'Terminal',
		kicker: 'Original · Monospace phosphor workbench',
		title: 'Cluster Telemetry & Log Console',
		summary: 'Full monospace typography, compact density, 2px terminal frames, zero drop-shadow blur, and snappy 80ms motion.',
		render: terminalStudy,
	},
];

export const themeStudyMap = new Map(themeStudies.map(study => [study.id, study]));
