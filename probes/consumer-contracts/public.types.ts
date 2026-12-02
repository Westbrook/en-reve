import {createElementScope, type ElementScope, type ElementScopeCapabilities, type ElementScopeOptions, elementScopeCapabilities} from '@en-reve/elements/element-scope.js';
import {createDefinitionLoader, createDefinitionPreparation, DefinitionLoadError, type DefinitionLoader, type DefinitionLoaders, type DefinitionLoadOptions, type DefinitionLoadStage, type DefinitionPreparation} from '@en-reve/elements/lazy-loader.js';
import {createElementLoader, elementLoaders, type LazyElementTag} from '@en-reve/elements/lazy.js';
import {createElementActivation, type ElementActivation, type ElementActivationOptions, type ElementActivationState} from '@en-reve/elements/activation.js';
import {createHydrationIsland, type HydrationIsland, type HydrationModule, type HydrationState} from '@en-reve/ssr/client.js';
import {createScopedRenderer, renderIslandMarkup, serializeHydrationManifest, type ScopedRenderer, type ScopedRenderEntry, type ScopedRenderModule, type ScopedRenderRequest, type ScopedRenderResult, type HydrationManifest} from '@en-reve/ssr/scoped.js';
import {loaders} from './recipes.js';
const scopeOptions: ElementScopeOptions = {document, registry: 'auto'};
const scope: ElementScope = createElementScope(scopeOptions);
const caps: ElementScopeCapabilities = elementScopeCapabilities(document);
const capFields: readonly [boolean, 'options' | 'document' | 'global', boolean] = [caps.native, caps.importMode, caps.dormant]; void capFields;
const loadOptions: DefinitionLoadOptions = {retry: true};
const prep: DefinitionPreparation = createDefinitionPreparation(loaders);
void prep.load(['en-card'], loadOptions);
const loader: DefinitionLoader = createDefinitionLoader(scope.registry, loaders satisfies DefinitionLoaders);
const canonicalTag: LazyElementTag = 'en-card';
void createElementLoader(scope.registry); void elementLoaders[canonicalTag];
void loader.load(['en-card'], loadOptions); void loader.ensure(['en-card']);
const options: ElementActivationOptions = {scope, loaders, root: scope.createElement('section'), policy: 'group', tags: ['en-card'], shadowRoots: [], ready: (_, signal) => signal.throwIfAborted()};
const activation: ElementActivation = createElementActivation(options);
const state: ElementActivationState = activation.state; void [state, activation.error];
void activation.load(); void activation.activate(loadOptions); activation.cancel(); activation.dispose();
void scope.get('en-card'); void scope.whenDefined('en-card'); scope.upgrade(options.root); scope.initialize(options.root);
// @ts-expect-error Null is a DOM association, not an ElementScope registry option.
createElementScope({document, registry: null});
// @ts-expect-error Loader promises have no cancellation option.
loader.ensure(['en-card'], {signal: new AbortController().signal});
const module: HydrationModule & ScopedRenderModule = {version:'v1', definitions: [], template: () => '', ready: () => {}};
const manifest: HydrationManifest = {id:'island', key:'app', version:'v1', tags:['en-card']};
const island: HydrationIsland = createHydrationIsland({root: options.root, snapshot: {}, manifest, loaders:{app:async()=>module}});
const hydrationState: HydrationState = island.state; void [hydrationState, island.error, island.mode];
void island.load(); void island.activate({retry:true}); island.dispose();
// @ts-expect-error Hydration lifetime exposes dispose, not activation.cancel.
island.cancel();
const entry: ScopedRenderEntry = {module:new URL('./ssr-module.js', import.meta.url), version:'v1'};
const request: ScopedRenderRequest = {key:'app', snapshot:{}};
const renderer: ScopedRenderer = createScopedRenderer({app: entry}, {concurrency:1,maxPending:2,timeoutMs:30000});
void renderer.render(request, {signal:new AbortController().signal}).then((result: ScopedRenderResult) => {
  const {manifest} = renderIslandMarkup(result,'island','global'); serializeHydrationManifest(manifest);
}); renderer.dispose();
const stage: DefinitionLoadStage = new DefinitionLoadError('lookup', ['unknown'], new Error()).stage; void stage;
