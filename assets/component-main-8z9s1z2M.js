const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/lazy-element-map-OBvX7H2i.js","assets/rolldown-runtime-B0lUwjiP.js","assets/preload-helper-BzSFSB-K.js"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-B0lUwjiP.js";import{c as t,f as n,p as r,t as i,u as a}from"./lit-B8wTlSYy.js";import{n as o}from"./ssr-client-D8qZLQwG.js";import{i as s,n as c,r as l,t as u}from"./directive-zln5BK-R.js";import{t as d}from"./segmented-control-Bhh-32vK.js";import{n as f,t as p}from"./preload-helper-BzSFSB-K.js";import{n as m,t as h}from"./change-consumption-C5oHQpvZ.js";import{n as g,t as _}from"./keyed-CCT-4yW8.js";import{a as v,i as y}from"./controls-DxyuBEqi.js";import{a as b,n as x,o as S,t as C}from"./shell-BlRdtBHs.js";import{t as w}from"./breadcrumbs-DJv2_HMh.js";import{t as T}from"./search-input-qp-SH0g3.js";import{t as ee}from"./switch-BHV56Xfh.js";import{t as te}from"./tab-DiQBrz_V.js";import{t as ne}from"./tab-panel-B9pR6s-A.js";import{t as re}from"./tabs-BbGoGu24.js";import{n as ie,r as ae}from"./model-z77QGcyv.js";import{_ as E,a as D,g as O,h as k,i as oe,m as se,n as ce,r as le,u as A}from"./theme-runtime-C18IhHfP.js";var j,M;function N(){return(N=e((()=>{r(),l(),j=class extends c{constructor(e){if(super(e),this.it=t,e.type!==s.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===t||e==null)return this._t=void 0,this.it=e;if(e===a)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let n=[e];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}},j.directiveName=`unsafeHTML`,j.resultType=1,M=u(j)})))()}function P(){return(P=e((()=>{N()})))()}function ue(e,t){let n=new Set;t&&/^en-[a-z0-9-]+$/u.test(t)&&n.add(t);for(let t of e.matchAll(/<(en-[a-z0-9-]+)\b/giu))n.add(t[1].toLowerCase());return[...n]}function F(e,t){return ue(e,t).map(e=>`@en-reve/elements/define/${E(e)}.js`)}function de(e){let t=z[e.tagName];if(t)return{html:t.html??`<${e.tagName} id="demo-target"></${e.tagName}>`,css:t.css??``,js:t.js??``,targetSelector:t.targetSelector??`#demo-target`,note:t.note};let n=k(E(e.tagName)),r=new Set(e.sections.attributes.map(e=>e.name)),i=[`id="demo-target"`];r.has(`label`)&&i.push(`label="${n}"`),r.has(`value`)&&!e.tagName.includes(`dialog`)&&!e.tagName.includes(`drawer`)&&i.push(`value="${E(e.tagName)}"`);let a=e.sections.slots.some(e=>e.name===``||e.name==="default")?n:``;return{html:`<${e.tagName} ${i.join(` `)}>${a}</${e.tagName}>`,css:``,js:``,targetSelector:`#demo-target`}}function fe(e,t){if(t&&t.length>0)return t.slice(0,10);let n=[];for(let t of e.sections.attributes){if(n.length>=8)break;let e=(t.type??``).trim(),r=t.notes.find(e=>e.startsWith(`Property: `)),i=r?r.slice(10):t.name.replace(/-([a-z])/g,(e,t)=>t.toUpperCase());if(e===`boolean`)n.push({property:i,attribute:t.name,kind:`boolean`,optional:!0,description:t.description});else if(/^(['"][^'"]+['"]\s*\|\s*)+['"][^'"]+['"]$/.test(e)){let r=[...e.matchAll(/['"]([^'"]+)['"]/g)].map(e=>e[1]);r.length>1&&n.push({property:i,attribute:t.name,kind:`enum`,options:r,optional:!0,description:t.description})}else e===`string`&&[`label`,`placeholder`,`description`,`value`,`name`,`title`,`heading`].includes(t.name)?n.push({property:i,attribute:t.name,kind:`string`,optional:!0,description:t.description}):e===`number`&&[`value`,`min`,`max`,`step`,`page`,`count`,`rows`].includes(t.name)&&n.push({property:i,attribute:t.name,kind:`number`,optional:!0,description:t.description})}return n}function I(e){return e.replaceAll(`"`,`&quot;`)}function L(e,t){let n=` `.repeat(t);return e.split(`
`).map((e,t)=>t===0?e:n+e).join(`
`)}function pe(e,t,n,r){let i=e.replace(/\bclass=/g,`className=`).replace(/\bfor=/g,`for=`).replace(/\bstyle="([^"]*)"/g,(e,t)=>{let n=t.split(`;`).map(e=>e.trim()).filter(Boolean).map(e=>{let t=e.indexOf(`:`);if(t<0)return``;let n=e.slice(0,t).trim(),r=e.slice(t+1).trim();return`${n.startsWith(`--`)?JSON.stringify(n):n.replace(/-([a-z])/g,(e,t)=>t.toUpperCase())}: ${JSON.stringify(r)}`}).filter(Boolean);return n.length?`style={{ ${n.join(`, `)} }}`:``}),a=[...r,...n?[`onen-change={(event: CustomEvent) => {
        console.log('Proposed:', event.detail.proposed);
      }}`]:[]];if(a.length>0){let e=RegExp(`(<${t}\\b[^>]*?)(>)`,`u`),n=i.replace(e,`$1\n      ${a.join(`
      `)}$2`);n!==i&&(i=n)}return i}function R(e,t,n){if(!n)return e;let r=RegExp(`(<${t}\\b[^>]*?)(>)`,`u`);return e.replace(r,`$1 ${n}$2`)}function me(e){return Object.entries(e).filter(([,e])=>e!==void 0&&e!==``).map(([e,t])=>({prop:e,attr:e.replace(/([A-Z])/g,`-$1`).toLowerCase(),value:t}))}function he(e,t){let n=E(e.tagName),r=k(n),i=e.className.replace(/^En/,``)+`Example`,a=e.sections.events.some(e=>e.name===`en-change`),o=e.sections.events.some(e=>e.name===`en-action`),s=me(t.props),c=F(t.htmlMarkup,e.tagName),l=[`import '@en-reve/tokens/default.css';`,...c.map(e=>`import '${e}';`)],u=[...t.size===`inherit`?[]:[`size="${t.size}"`],...s.map(({attr:e,value:t})=>typeof t==`boolean`?t?e:``:`${e}="${I(String(t))}"`).filter(Boolean)],d=[...t.size===`inherit`?[]:[`size="${t.size}"`],...s.map(({prop:e,value:t})=>typeof t==`boolean`||typeof t==`number`?`${e}={${t}}`:`${e}="${I(String(t))}"`)],f=t.jsMarkup?.trim()?`\n// Data/property initialization:\n${t.jsMarkup.trim().replace(/\bstage\.querySelector/g,`document.querySelector`).replace(/(?<!\.)\blog\(/g,`console.log(`)}\n`:``,p=`<!-- Serve default.css from @en-reve/tokens (or import '@en-reve/tokens/default.css' in your bundler) -->
<link rel="stylesheet" href="/tokens/default.css" />

${t.htmlMarkup}

<script type="module">
${c.map(e=>`  import '${e}';`).join(`
`)}${f?`
`+L(f.trim(),2):``}${a?`
  document.querySelector('${e.tagName}')?.addEventListener('en-change', (event) => {
    console.log('Proposed value:', event.detail.proposed);
  });`:o?`
  document.querySelector('${e.tagName}')?.addEventListener('en-action', (event) => {
    console.log('Action:', event.detail);
  });`:``}
<\/script>`,m=R(t.htmlMarkup,e.tagName,a?"@en-change=${(event: CustomEvent) => console.log('Proposed:', event.detail.proposed)}":o?"@en-action=${(event: CustomEvent) => console.log('Action:', event.detail)}":``),h=`import { LitElement, html } from 'lit';
${l.join(`
`)}

export class ${i} extends LitElement {${t.jsMarkup?.trim()?`\n  protected firstUpdated() {\n    const stage = this.renderRoot;\n    const log = console.log;\n    ${L(t.jsMarkup.trim(),4)}\n  }\n`:``}
  render() {
    return html\`
      ${L(m,6)}
    \`;
  }
}`,g=pe(t.htmlMarkup,e.tagName,a,d),_=`// React 19 binds custom element events via 'on<exact-event-name>' (e.g. onen-change).
${l.join(`
`)}

export function ${i}() {${a?`
  // Call event.preventDefault() synchronously inside onen-change to veto and roll back.`:``}
  return (
    ${L(g,4)}
  );
}`,v=R(t.htmlMarkup,e.tagName,a?`@en-change="onChange"`:o?`@en-action="onAction"`:``),y=`<script setup lang="ts">
${l.join(`
`)}
${a?`
function onChange(event: CustomEvent) {
  console.log('Proposed:', event.detail.proposed);
}`:o?`
function onAction(event: CustomEvent) {
  console.log('Action:', event.detail);
}`:``}
<\/script>

<template>
  ${L(v,2)}
</template>`,b=R(t.htmlMarkup,e.tagName,a?`onen-change={(event: CustomEvent) => console.log('Proposed:', event.detail.proposed)}`:o?`onen-action={(event: CustomEvent) => console.log('Action:', event.detail)}`:``),x=`<script lang="ts">
${l.map(e=>`  `+e).join(`
`)}
<\/script>

${b}`,S=e.sections.attributes.slice(0,12).map(e=>`- \`${e.name}\` (${e.type??`any`}): ${e.description??`No description.`}`).join(`
`)||`- None`,C=e.sections.events.map(e=>`- \`${e.name}\` (${e.type??`CustomEvent`}): ${e.description??`No description.`}`).join(`
`)||`- None`,w=e.sections.slots.map(e=>`- \`${e.name||`default`}\`: ${e.description??`Default content.`}`).join(`
`)||`- None`,T=e.sections.cssParts.slice(0,10).map(e=>`- \`::part(${e.name})\`: ${e.description??`Public style hook.`}`).join(`
`)||`- None`,ee=`# En Reve Component Contract: ${r} (\`<${e.tagName}>\`)

Use the verified En Reve custom element \`<${e.tagName}>\` (\`${e.className}\`).

## Explicit Registration (Parent + Authored Children)
\`\`\`ts
${l.join(`
`)}
// Pure class import (registers nothing):
// import { ${e.className} } from '${e.classImport}';
\`\`\`

## Implementation Rules
- Never rely on side-effecting barrel imports; register every rendered \`en-*\` element via \`@en-reve/elements/define/<name>.js\`.
- In React 19, listen to custom events using exact event names (\`onen-change\`, \`onen-action\`) rather than camelCase \`onEnChange\`.
- Customize visuals only via documented \`--en-*\` CSS custom properties, public \`::part()\` selectors, and slots — never private shadow DOM classes.
${a?"- Listen to synchronous cancelable `en-change` (`event.detail.proposed`); call `event.preventDefault()` to veto. Authoritative property writes are silent.\n":``}- Theme preview active: \`${t.theme}\`${u.length?` · Current attributes: \`${u.join(` `)}\``:``}.

## Starter Markup
\`\`\`html
${t.htmlMarkup}
\`\`\`${t.jsMarkup?.trim()?`\n\n## Property Initialization\n\`\`\`ts\n${t.jsMarkup.trim()}\n\`\`\``:``}

## Key Attributes
${S}

## Events
${C}

## Slots
${w}

## CSS Parts
${T}`;return[{id:`html`,label:`HTML / ESM`,filename:`${n}.html`,code:p},{id:`lit`,label:`Lit`,filename:`${n}-example.ts`,code:h},{id:`react`,label:`React 19`,filename:`${i}.tsx`,code:_},{id:`vue`,label:`Vue 3`,filename:`${i}.vue`,code:y},{id:`svelte`,label:`Svelte 5`,filename:`${i}.svelte`,code:x},{id:`ai`,label:`Copy for AI`,filename:`${n}-prompt.md`,code:ee}]}function ge(e){let t=[],n=e.tagName,r=new Set(e.sections.attributes.map(e=>e.name)),i=new Set(e.sections.events.map(e=>e.name));return(r.has(`name`)||/field|input|textarea|checkbox|switch|radio|slider|select|combobox|multiselect|upload|rating|date|time|color/.test(n))&&t.push({title:`Form association & cross-shadow labels`,detail:`Participates in native <form> submission, validation, and reset via ElementInternals (FACE), with shadowRootOptions.referenceTarget where supported.`}),/dialog|drawer|popover|tooltip|hover-card|menu|command|media-viewer|sheet/.test(n)&&t.push({title:`Browser top-layer & focus restoration`,detail:`Uses native <dialog> / Popover top-layer promotion, Escape dismissal, and returns keyboard focus to the opener on close.`}),/tabs|segmented|toolbar|menu|menubar|tree|radio-group|toggle-group|pagination|calendar|breadcrumbs|carousel/.test(n)&&t.push({title:`Roving keyboard navigation`,detail:`Supports Arrow, Home, and End navigation with predictable Tab stops and preserved focus when items update.`}),(i.has(`en-input`)||/text-field|textarea|search-input|number-field|otp|rich-text|token-editor/.test(n))&&t.push({title:`EditingController IME & draft preservation`,detail:`Owns the live native input without competing Lit .value writes — preserving IME composition, selection range, and drafts on canceled en-change.`}),i.has(`en-change`)&&t.push({title:`Synchronous cancelable en-change`,detail:`Dispatches cancelable en-change with event.detail.proposed; calling event.preventDefault() rolls back accepted state cleanly without moving focus.`}),t.push({title:`:focus-visible, touch-safe hover & user preferences`,detail:`Focus indicators use :focus-visible, hover states are gated behind @media (hover: hover), and styles respect prefers-reduced-motion, forced-colors, and dir="rtl".`}),t}var z;function B(){return(B=e((()=>{O(),z=Object.freeze({"en-button":{html:`<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">
  <en-button id="demo-target" variant="primary">Publish release</en-button>
  <en-button variant="secondary">Save draft</en-button>
  <en-button variant="ghost">Cancel</en-button>
</div>`,targetSelector:`#demo-target`},"en-button-group":{html:`<en-button-group id="demo-target" label="Canvas tools" joined>
  <en-toggle-button variant="secondary" pressed>Bold</en-toggle-button>
  <en-toggle-button variant="secondary">Italic</en-toggle-button>
  <en-toggle-button variant="secondary">Underline</en-toggle-button>
</en-button-group>`,targetSelector:`#demo-target`},"en-toggle-button":{html:`<en-toggle-button id="demo-target" variant="secondary" pressed>Grid snap</en-toggle-button>`,targetSelector:`#demo-target`},"en-toggle-group":{html:`<en-toggle-group id="demo-target" label="Text formatting" joined value='["bold"]'></en-toggle-group>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'bold', label: 'Bold' },
    { value: 'italic', label: 'Italic' },
    { value: 'code', label: 'Code' },
  ];
}`,targetSelector:`#demo-target`},"en-action-overflow":{html:`<en-action-overflow id="demo-target" label="Asset actions" style="inline-size:min(100%,24rem)"></en-action-overflow>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'download', label: 'Download SVG' },
    { value: 'share', label: 'Copy share link' },
    { value: 'duplicate', label: 'Duplicate layer' },
    { value: 'archive', label: 'Move to archive' },
  ];
}`,targetSelector:`#demo-target`},"en-link":{html:`<en-link id="demo-target" href="#api-reference">Inspect accessibility contract</en-link>`,targetSelector:`#demo-target`},"en-text-field":{html:`<en-text-field id="demo-target" label="Document title" value="Monograph · Issue 04" description="Shown in share links and exports." style="inline-size:min(100%,22rem)"></en-text-field>`,targetSelector:`#demo-target`},"en-textarea":{html:`<en-textarea id="demo-target" label="Release notes" rows="3" value="Zero-CLS SSR/DSD hydration verified across 180 samples." style="inline-size:min(100%,24rem)"></en-textarea>`,targetSelector:`#demo-target`},"en-search-input":{html:`<en-search-input id="demo-target" label="Filter tokens" placeholder="Search color, radius, or motion…" style="inline-size:min(100%,22rem)"></en-search-input>`,targetSelector:`#demo-target`},"en-number-field":{html:`<en-number-field id="demo-target" label="Grid columns" value="12" min="1" max="24" step="1"></en-number-field>`,targetSelector:`#demo-target`},"en-otp-field":{html:`<en-otp-field id="demo-target" label="Verification code" length="6"></en-otp-field>`,targetSelector:`#demo-target`},"en-checkbox":{html:`<en-checkbox id="demo-target" label="Include accessible alt-text metadata" checked></en-checkbox>`,targetSelector:`#demo-target`},"en-checkbox-group":{html:`<en-checkbox-group id="demo-target" label="Export targets" value='["svg"]'>
  <en-choice-option value="svg">Vector SVG</en-choice-option>
  <en-choice-option value="png">2× Raster PNG</en-choice-option>
  <en-choice-option value="pdf">Print PDF</en-choice-option>
</en-checkbox-group>`,targetSelector:`#demo-target`},"en-choice-option":{html:`<en-checkbox-group label="Review disciplines" cards value='["a11y"]' style="inline-size:min(100%,24rem)">
  <en-choice-option id="demo-target" value="a11y" description="Verify keyboard focus, labels, and contrast.">Accessibility review</en-choice-option>
  <en-choice-option value="perf" description="Check cold LCP, INP, and zero-CLS hydration.">Performance gate</en-choice-option>
</en-checkbox-group>`,targetSelector:`#demo-target`},"en-switch":{html:`<en-switch id="demo-target" label="Sync design tokens automatically" checked></en-switch>`,targetSelector:`#demo-target`},"en-radio-group":{html:`<en-radio-group id="demo-target" label="Color profile" value="p3">
  <en-radio value="srgb" label="sRGB (Standard web)"></en-radio>
  <en-radio value="p3" label="Display P3 (Wide gamut)"></en-radio>
  <en-radio value="cmyk" label="CMYK Proof"></en-radio>
</en-radio-group>`,targetSelector:`#demo-target`},"en-radio":{html:`<en-radio-group label="Publish cadence" value="weekly">
  <en-radio id="demo-target" value="weekly" label="Weekly release"></en-radio>
  <en-radio value="manual" label="Manual approval"></en-radio>
</en-radio-group>`,targetSelector:`#demo-target`},"en-slider":{html:`<en-slider id="demo-target" label="Layer opacity" min="0" max="100" value="78" show-value style="inline-size:min(100%,22rem)"></en-slider>`,targetSelector:`#demo-target`},"en-range-slider":{html:`<en-range-slider id="demo-target" label="Frame range" min="0" max="120" start="24" end="96" style="inline-size:min(100%,22rem)"></en-range-slider>`,targetSelector:`#demo-target`},"en-rating":{html:`<en-rating id="demo-target" label="Review clarity" value="4" max="5"></en-rating>`,targetSelector:`#demo-target`},"en-select":{html:`<en-select id="demo-target" label="Density preset" value="comfortable" style="inline-size:min(100%,18rem)">
  <en-select-option value="compact">Compact</en-select-option>
  <en-select-option value="comfortable">Comfortable</en-select-option>
  <en-select-option value="spacious">Spacious</en-select-option>
</en-select>`,targetSelector:`#demo-target`},"en-select-option":{html:`<en-select label="Export codec" value="avif" style="inline-size:min(100%,18rem)">
  <en-select-option id="demo-target" value="avif">AVIF</en-select-option>
  <en-select-option value="webp">WebP</en-select-option>
  <en-select-option value="png">PNG</en-select-option>
</en-select>`,targetSelector:`#demo-target`},"en-combobox":{html:`<en-combobox id="demo-target" label="Assign reviewer" placeholder="Type a name…" style="inline-size:min(100%,20rem)"></en-combobox>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'ada', label: 'Ada Lovelace' },
    { value: 'grace', label: 'Grace Hopper' },
    { value: 'alan', label: 'Alan Turing' },
    { value: 'margaret', label: 'Margaret Hamilton' },
  ];
}`,targetSelector:`#demo-target`},"en-multiselect":{html:`<en-multiselect id="demo-target" label="Target platforms" style="inline-size:min(100%,22rem)"></en-multiselect>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'web', label: 'Web' },
    { value: 'ios', label: 'iOS' },
    { value: 'android', label: 'Android' },
    { value: 'desktop', label: 'Desktop' },
  ];
  el.value = ['web'];
}`,targetSelector:`#demo-target`},"en-segmented-control":{html:`<en-segmented-control id="demo-target" label="Canvas view" value="design">
  <en-segmented-item value="design">Design</en-segmented-item>
  <en-segmented-item value="prototype">Prototype</en-segmented-item>
  <en-segmented-item value="inspect">Inspect</en-segmented-item>
</en-segmented-control>`,targetSelector:`#demo-target`},"en-segmented-item":{html:`<en-segmented-control label="Alignment" value="start">
  <en-segmented-item id="demo-target" value="start">Start</en-segmented-item>
  <en-segmented-item value="center">Center</en-segmented-item>
  <en-segmented-item value="end">End</en-segmented-item>
</en-segmented-control>`,targetSelector:`#demo-target`},"en-tabs":{html:`<en-tabs id="demo-target" label="Asset inspector" value="tokens" style="inline-size:min(100%,28rem)">
  <en-tab id="pg-tab-tokens" slot="tab" value="tokens">Tokens</en-tab>
  <en-tab id="pg-tab-layers" slot="tab" value="layers">Layers</en-tab>
  <en-tab id="pg-tab-export" slot="tab" value="export">Export</en-tab>
  <en-tab-panel id="pg-panel-tokens" slot="panel" value="tokens"><p style="margin:0.75rem 0 0">Semantic accent, radius, and motion pairs resolved cleanly.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-layers" slot="panel" value="layers"><p style="margin:0.75rem 0 0">3 visible artboards aligned to the 4px baseline grid.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-export" slot="panel" value="export"><p style="margin:0.75rem 0 0">Ready to export SVG, PNG, and CSS custom properties.</p></en-tab-panel>
</en-tabs>`,targetSelector:`#demo-target`},"en-tab":{html:`<en-tabs label="Inspector" value="design" style="inline-size:min(100%,24rem)">
  <en-tab id="demo-target" slot="tab" value="design">Design</en-tab>
  <en-tab id="pg-tab-code" slot="tab" value="code">Code</en-tab>
  <en-tab-panel id="pg-panel-design" slot="panel" value="design"><p style="margin:0.75rem 0 0">Design panel content.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-code" slot="panel" value="code"><p style="margin:0.75rem 0 0">Generated CSS &amp; HTML output.</p></en-tab-panel>
</en-tabs>`,targetSelector:`#demo-target`},"en-tab-panel":{html:`<en-tabs label="Inspector" value="details" style="inline-size:min(100%,24rem)">
  <en-tab id="pg-tab-details" slot="tab" value="details">Details</en-tab>
  <en-tab id="pg-tab-history" slot="tab" value="history">History</en-tab>
  <en-tab-panel id="demo-target" slot="panel" value="details"><p style="margin:0.75rem 0 0">Active tab panel associated via ARIA controls.</p></en-tab-panel>
  <en-tab-panel id="pg-panel-history" slot="panel" value="history"><p style="margin:0.75rem 0 0">3 revisions recorded.</p></en-tab-panel>
</en-tabs>`,targetSelector:`#demo-target`},"en-accordion":{html:`<en-accordion id="demo-target" label="Release checklist" style="inline-size:min(100%,28rem)">
  <en-accordion-item value="tokens" open><span slot="heading">Token compilation</span><p style="margin:0">Both light and dark appearances pass AA contrast checks.</p></en-accordion-item>
  <en-accordion-item value="ssr"><span slot="heading">SSR/DSD parity</span><p style="margin:0">Declarative Shadow DOM renders with 0.0000 CLS before hydration.</p></en-accordion-item>
</en-accordion>`,targetSelector:`#demo-target`},"en-accordion-item":{html:`<en-accordion label="Details" style="inline-size:min(100%,28rem)">
  <en-accordion-item id="demo-target" value="a" open><span slot="heading">Keyboard contract</span><p style="margin:0">Arrow keys, Home, and End move focus cleanly between triggers.</p></en-accordion-item>
</en-accordion>`,targetSelector:`#demo-target`},"en-dialog":{html:`<div style="display:flex;gap:0.6rem;align-items:center">
  <en-button id="demo-dialog-opener" variant="primary">Open dialog</en-button>
  <en-dialog id="demo-target" for="demo-dialog-opener" label="Archive project snapshot">
    <p style="margin:0 0 1rem;max-inline-size:40ch">This modal uses native <code>&lt;dialog&gt;</code> top-layer promotion and restores focus to its trigger when closed.</p>
    <div slot="footer" style="display:flex;gap:0.5rem;justify-content:flex-end">
      <en-button variant="secondary" id="demo-dialog-close">Cancel</en-button>
      <en-button variant="primary" id="demo-dialog-confirm">Archive</en-button>
    </div>
  </en-dialog>
</div>`,js:`const dlg = stage.querySelector('#demo-target');
stage.querySelector('#demo-dialog-close')?.addEventListener('click', () => { if (dlg) dlg.open = false; log('Canceled dialog'); });
stage.querySelector('#demo-dialog-confirm')?.addEventListener('click', () => { if (dlg) dlg.open = false; log('Confirmed archive'); });`,targetSelector:`#demo-target`},"en-drawer":{html:`<div>
  <en-button id="demo-drawer-opener" variant="secondary">Open inspector drawer</en-button>
  <en-drawer id="demo-target" for="demo-drawer-opener" label="Layer properties" placement="end">
    <p style="margin:0 0 1rem">Slide-over surface promoted to the browser top layer.</p>
    <en-switch label="Lock aspect ratio" checked></en-switch>
  </en-drawer>
</div>`,targetSelector:`#demo-target`},"en-sheet":{html:`<div>
  <en-button id="demo-sheet-opener" variant="secondary">Open bottom sheet</en-button>
  <en-sheet id="demo-target" for="demo-sheet-opener" label="Export presets" placement="bottom">
    <p style="margin:0 0 0.75rem">Resizable sheet with keyboard-accessible snap points and top-layer dismissal.</p>
    <en-checkbox label="Embed ICC color profile" checked></en-checkbox>
  </en-sheet>
</div>`,targetSelector:`#demo-target`},"en-command-palette":{html:`<div>
  <en-button id="demo-palette-opener" variant="secondary">Open command palette</en-button>
  <en-command-palette
    id="demo-target"
    for="demo-palette-opener"
    label="Workspace commands"
    search-label="Filter commands"
    placeholder="Try export, grid, or theme…"
  ></en-command-palette>
</div>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'commands' in el) {
  el.commands = [
    { action: 'canvas.grid', label: 'Toggle 4px baseline grid', shortcut: '⌘G', keywords: ['snap', 'align'] },
    { action: 'theme.export', label: 'Export compiled theme CSS', shortcut: '⇧⌘E', keywords: ['tokens', 'css'] },
    { action: 'doc.archive', label: 'Archive current study', keywords: ['snapshot'] },
  ];
}`,targetSelector:`#demo-target`},"en-popover":{html:`<div>
  <en-button id="demo-popover-btn" variant="secondary">Show popover</en-button>
  <en-popover id="demo-target" for="demo-popover-btn" label="Quick share">
    <div style="display:grid;gap:0.5rem;min-inline-size:14rem">
      <strong>Share link</strong>
      <en-switch size="small" label="Allow comments" checked></en-switch>
    </div>
  </en-popover>
</div>`,targetSelector:`#demo-target`},"en-tooltip":{html:`<div style="display:flex;gap:0.75rem;align-items:center">
  <en-button id="demo-tip-btn" variant="secondary">Hover or focus me</en-button>
  <en-tooltip id="demo-target" for="demo-tip-btn">Keyboard-accessible supplementary hint</en-tooltip>
</div>`,targetSelector:`#demo-target`},"en-hover-card":{html:`<div>
  <en-button id="demo-hc-btn" variant="ghost">@en-reve/tokens</en-button>
  <en-hover-card id="demo-target" for="demo-hc-btn" label="Package preview">
    <div style="max-inline-size:18rem;font-size:0.88rem">
      <strong>@en-reve/tokens</strong>
      <p style="margin:0.35rem 0 0">Compiles semantic light/dark pairs and companion theme CSS.</p>
    </div>
  </en-hover-card>
</div>`,targetSelector:`#demo-target`},"en-menu":{html:`<div>
  <en-button id="demo-menu-btn" variant="secondary">Document actions</en-button>
  <en-menu id="demo-target" for="demo-menu-btn" label="Document actions">
    <en-menu-item action="duplicate">Duplicate artboard</en-menu-item>
    <en-menu-item action="export">Export SVG</en-menu-item>
    <en-menu-item action="archive">Move to archive</en-menu-item>
  </en-menu>
</div>`,targetSelector:`#demo-target`},"en-menu-item":{html:`<div>
  <en-button id="demo-mi-btn" variant="secondary">Open menu</en-button>
  <en-menu for="demo-mi-btn" label="Actions">
    <en-menu-item id="demo-target" action="rename">Rename layer</en-menu-item>
    <en-menu-item action="delete">Delete layer</en-menu-item>
  </en-menu>
</div>`,targetSelector:`#demo-target`},"en-context-menu":{html:`<div>
  <div id="demo-ctx-zone" tabindex="0" style="padding:1.1rem 1.4rem;border:1px dashed var(--en-color-boundary);border-radius:var(--en-radius-control);cursor:context-menu">
    Right-click (or Shift+F10) inside this canvas region
  </div>
  <en-context-menu id="demo-target" for="demo-ctx-zone" label="Canvas context actions">
    <en-menu-item action="copy-tokens">Copy layer tokens</en-menu-item>
    <en-menu-item action="bring-front">Bring to front</en-menu-item>
    <en-menu-item action="lock">Lock selection</en-menu-item>
  </en-context-menu>
</div>`,targetSelector:`#demo-target`},"en-menubar":{html:`<en-menubar id="demo-target" label="Studio commands"></en-menubar>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'file', label: 'File', items: [{ value: 'new', label: 'New study' }, { value: 'export', label: 'Export CSS' }] },
    { value: 'edit', label: 'Edit', items: [{ value: 'undo', label: 'Undo' }, { value: 'redo', label: 'Redo' }] },
    { value: 'view', label: 'View', items: [{ value: 'grid', label: 'Toggle baseline grid' }] },
  ];
}`,targetSelector:`#demo-target`},"en-alert":{html:`<en-alert id="demo-target" variant="info" style="inline-size:min(100%,28rem)"><strong>Baseline verified:</strong> All 180 SSR/DSD samples recorded 0.0000 cumulative layout shift.</en-alert>`,targetSelector:`#demo-target`},"en-badge":{html:`<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center">
  <en-badge id="demo-target" variant="accent">v0.1.0</en-badge>
  <en-badge variant="success">Qualified</en-badge>
  <en-badge variant="warning">Draft</en-badge>
  <en-badge variant="danger">Blocked</en-badge>
</div>`,targetSelector:`#demo-target`},"en-tag":{html:`<div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center">
  <en-tag id="demo-target" label="Design tokens" removable></en-tag>
  <en-tag label="WCAG AA"></en-tag>
  <en-tag label="SSR / DSD"></en-tag>
</div>`,targetSelector:`#demo-target`},"en-avatar":{html:`<div style="display:flex;gap:0.6rem;align-items:center">
  <en-avatar id="demo-target" name="Ada Lovelace" initials="AL"></en-avatar>
  <en-avatar name="Grace Hopper" initials="GH" size="small"></en-avatar>
  <en-avatar name="Alan Turing" initials="AT" size="large"></en-avatar>
</div>`,targetSelector:`#demo-target`},"en-icon":{html:`<div style="display:flex;gap:0.85rem;align-items:center">
  <en-icon id="demo-target" name="check" label="Verified"></en-icon>
  <en-icon name="search" label="Search"></en-icon>
  <en-icon name="close" label="Close"></en-icon>
  <en-icon name="plus" label="Add"></en-icon>
  <en-icon name="minus" label="Remove"></en-icon>
</div>`,targetSelector:`#demo-target`},"en-card":{html:`<en-card id="demo-target" style="inline-size:min(100%,24rem)">
  <div slot="header" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem">
    <strong>Editorial Spec</strong>
    <en-badge variant="accent">Ready</en-badge>
  </div>
  <p style="margin:0">Token-driven container supporting header, body, and footer slots with zero empty-row layout gaps.</p>
  <div slot="footer" style="display:flex;gap:0.5rem;justify-content:flex-end">
    <en-button variant="secondary" size="small">Inspect</en-button>
    <en-button variant="primary" size="small">Publish</en-button>
  </div>
</en-card>`,targetSelector:`#demo-target`},"en-progress-bar":{html:`<en-progress-bar id="demo-target" label="Asset compilation" value="68" max="100" style="inline-size:min(100%,24rem)"></en-progress-bar>`,targetSelector:`#demo-target`},"en-progress-steps":{html:`<en-progress-steps id="demo-target" value="review" style="inline-size:min(100%,28rem)">
  <en-progress-step value="draft" status="complete">Draft tokens</en-progress-step>
  <en-progress-step value="review">Visual review</en-progress-step>
  <en-progress-step value="publish">Publish build</en-progress-step>
</en-progress-steps>`,targetSelector:`#demo-target`},"en-progress-step":{html:`<en-progress-steps value="step-1" style="inline-size:min(100%,24rem)">
  <en-progress-step id="demo-target" value="step-1">Configure</en-progress-step>
  <en-progress-step value="step-2">Verify</en-progress-step>
</en-progress-steps>`,targetSelector:`#demo-target`},"en-spinner":{html:`<en-spinner id="demo-target" label="Compiling theme pair"></en-spinner>`,targetSelector:`#demo-target`},"en-skeleton":{html:`<en-skeleton id="demo-target" style="block-size:4.5rem;inline-size:min(100%,20rem)"></en-skeleton>`,targetSelector:`#demo-target`},"en-qr-code":{html:`<en-qr-code id="demo-target" value="https://westbrook.github.io/en-reve/components/qr-code/" label="QR code for En Reve QR Code documentation">Scan to open this component page</en-qr-code>`,targetSelector:`#demo-target`},"en-breadcrumbs":{html:`<en-breadcrumbs id="demo-target" label="Location">
  <a href="#workspace">Workspace</a>
  <a href="#themes">Themes</a>
  <span aria-current="page">Observatory</span>
</en-breadcrumbs>`,targetSelector:`#demo-target`},"en-navigation":{html:`<en-navigation id="demo-target" label="Document sections">
  <a href="#overview" aria-current="page">Overview</a>
  <a href="#tokens">Tokens</a>
  <a href="#accessibility">Accessibility</a>
</en-navigation>`,targetSelector:`#demo-target`},"en-navigation-group":{html:`<en-navigation label="Project sidebar" layout="sidebar" style="inline-size:min(100%,18rem)">
  <en-navigation-group id="demo-target" label="Foundations" open>
    <a href="#tokens" aria-current="page">Design tokens</a>
    <a href="#themes">Theme pairs</a>
  </en-navigation-group>
  <en-navigation-group label="Verification">
    <a href="#a11y">Accessibility</a>
  </en-navigation-group>
</en-navigation>`,targetSelector:`#demo-target`},"en-pagination":{html:`<en-pagination id="demo-target" label="Results pages" page="2" count="8"></en-pagination>`,targetSelector:`#demo-target`},"en-calendar":{html:`<en-calendar id="demo-target" label="Release date" value="2026-12-25"></en-calendar>`,targetSelector:`#demo-target`},"en-date-input":{html:`<en-date-input id="demo-target" label="Publish date" value="2026-12-25"></en-date-input>`,targetSelector:`#demo-target`},"en-date-picker":{html:`<en-date-picker id="demo-target" label="Milestone target" value="2026-12-25"></en-date-picker>`,targetSelector:`#demo-target`},"en-time-field":{html:`<en-time-field id="demo-target" label="Review call" value="14:30"></en-time-field>`,targetSelector:`#demo-target`},"en-color-field":{html:`<en-color-field id="demo-target" label="Accent seed" value="#2457d6"></en-color-field>`,targetSelector:`#demo-target`},"en-color-picker":{html:`<en-color-picker id="demo-target" label="Brand accent" value="#2457d6"></en-color-picker>`,targetSelector:`#demo-target`},"en-color-slider":{html:`<en-color-slider id="demo-target" label="Hue angle" min="0" max="360" value="222" show-value style="inline-size:min(100%,20rem)"></en-color-slider>`,targetSelector:`#demo-target`},"en-color-plane":{html:`<en-color-plane id="demo-target" label="Saturation and lightness" value="#2457d6" style="inline-size:min(100%,18rem)"></en-color-plane>`,targetSelector:`#demo-target`},"en-color-wheel":{html:`<en-color-wheel id="demo-target" label="Accent hue" value="222"></en-color-wheel>`,targetSelector:`#demo-target`},"en-swatch":{html:`<div style="display:flex;gap:0.5rem;align-items:center">
  <en-swatch id="demo-target" color="#2457d6" label="Cobalt accent"></en-swatch>
  <en-swatch color="#d9381e" label="Sleeve vermilion"></en-swatch>
  <en-swatch color="#0d7a5f" label="Editorial emerald"></en-swatch>
</div>`,targetSelector:`#demo-target`},"en-tree":{html:`<en-tree id="demo-target" label="Package layers" style="inline-size:min(100%,20rem)">
  <en-tree-item value="tokens">tokens
    <en-tree-item slot="children" value="default-css">default.css</en-tree-item>
    <en-tree-item slot="children" value="theme-ts">theme.ts</en-tree-item>
  </en-tree-item>
  <en-tree-item value="elements">elements</en-tree-item>
</en-tree>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'expanded' in el) el.expanded = ['tokens'];`,targetSelector:`#demo-target`},"en-tree-item":{html:`<en-tree id="demo-tree" label="Workspace" style="inline-size:min(100%,20rem)">
  <en-tree-item id="demo-target" value="src">src
    <en-tree-item slot="children" value="index">index.ts</en-tree-item>
  </en-tree-item>
</en-tree>`,js:`const el = stage.querySelector('#demo-tree');
if (el && 'expanded' in el) el.expanded = ['src'];`,targetSelector:`#demo-target`},"en-toolbar":{html:`<en-toolbar id="demo-target" label="Editor tools">
  <en-button variant="secondary" size="small">Undo</en-button>
  <en-button variant="secondary" size="small">Redo</en-button>
  <en-toggle-button variant="secondary" size="small" pressed>Snap</en-toggle-button>
</en-toolbar>`,targetSelector:`#demo-target`},"en-chart":{html:`<en-chart id="demo-target" label="Weekly velocity" summary="Build increased to 12 items this sprint." style="inline-size:min(100%,24rem)"></en-chart>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'data' in el) {
  el.data = [
    { key: 'design', label: 'Design', value: 7 },
    { key: 'tokens', label: 'Tokens', value: 9 },
    { key: 'build', label: 'Build', value: 12 },
  ];
}`,targetSelector:`#demo-target`},"en-file-upload":{html:`<en-file-upload id="demo-target" label="Upload theme JSON" accept=".json,application/json" style="inline-size:min(100%,24rem)"></en-file-upload>`,targetSelector:`#demo-target`},"en-validation-summary":{html:`<en-validation-summary id="demo-target" heading="Two fields need attention" style="inline-size:min(100%,26rem)"></en-validation-summary>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { target: 'demo-target', message: 'Enter a project title.' },
    { target: 'demo-target', message: 'Select a release date.' },
  ];
}`,targetSelector:`#demo-target`},"en-table":{html:`<en-table id="demo-target" label="Theme token summary" sticky style="inline-size:min(100%,30rem)">
  <table class="en-table">
    <thead>
      <tr><th scope="col">Role</th><th scope="col">Token</th><th scope="col">Contrast</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Primary action</th><td><code>--en-color-action</code></td><td>WCAG AA</td></tr>
      <tr><th scope="row">Control border</th><td><code>--en-color-boundary</code></td><td>3.0:1+</td></tr>
    </tbody>
  </table>
</en-table>`,targetSelector:`#demo-target`},"en-data-table":{html:`<en-data-table id="demo-target" label="Design system packages" caption="Verified workspace packages" page-size="4" style="inline-size:min(100%,32rem)"></en-data-table>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'columns' in el) {
  el.getKey = row => row.id;
  el.columns = [
    { key: 'pkg', label: 'Package', rowHeader: true, renderCell: row => row.pkg },
    { key: 'layer', label: 'Responsibility', renderCell: row => row.layer },
    { key: 'status', label: 'Status', renderCell: row => row.status },
  ];
  el.items = [
    { id: 'tokens', pkg: '@en-reve/tokens', layer: 'Theme & token compiler', status: 'Verified' },
    { id: 'styles', pkg: '@en-reve/styles', layer: 'Portable CSS & adapters', status: 'Verified' },
    { id: 'elements', pkg: '@en-reve/elements', layer: '98 custom elements', status: 'Verified' },
    { id: 'ssr', pkg: '@en-reve/ssr', layer: 'Declarative Shadow DOM', status: 'Verified' },
  ];
}`,targetSelector:`#demo-target`},"en-selection-collection":{html:`<en-selection-collection id="demo-target" label="Exportable artboards" value='["cover"]' style="inline-size:min(100%,28rem)">
  <en-button slot="actions" variant="secondary" size="small">Export selected</en-button>
</en-selection-collection>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  el.items = [
    { value: 'cover', label: '01 · Issue Cover (SVG)' },
    { value: 'colophon', label: '02 · Colophon & Grid' },
    { value: 'specimen', label: '03 · Type Specimen' },
  ];
}`,targetSelector:`#demo-target`},"en-query-builder":{html:`<en-query-builder id="demo-target" label="Filter assets" style="inline-size:min(100%,30rem)"></en-query-builder>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'fields' in el) {
  el.fields = [
    { value: 'status', label: 'Status', type: 'text' },
    { value: 'lcpMs', label: 'Cold LCP (ms)', type: 'number' },
  ];
  el.value = {
    match: 'all',
    clauses: [{ id: 'c1', field: 'status', operator: 'equals', value: 'verified' }],
  };
}`,targetSelector:`#demo-target`},"en-questionnaire":{html:`<en-questionnaire id="demo-target" label="Theme adoption intake" style="inline-size:min(100%,28rem)"></en-questionnaire>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'questions' in el) {
  el.questions = [
    {
      id: 'density',
      label: 'Target workspace density',
      required: true,
      options: [
        { value: 'compact', label: 'Compact (data & IDE tools)' },
        { value: 'comfortable', label: 'Comfortable (editorial & studio)' },
      ],
    },
    {
      id: 'brand',
      label: 'Theme namespace',
      description: 'Used for data-en-theme scoping.',
      optional: true,
    },
  ];
}`,targetSelector:`#demo-target`},"en-carousel":{html:`<en-carousel id="demo-target" label="Theme previews" style="inline-size:min(100%,28rem)">
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 1</strong> — Default Editorial</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 2</strong> — Observatory Glass</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Slide 3</strong> — Sleeve Print</div></en-carousel-slide>
</en-carousel>`,targetSelector:`#demo-target`},"en-carousel-slide":{html:`<en-carousel label="Artboard slides" style="inline-size:min(100%,26rem)">
  <en-carousel-slide id="demo-target"><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Cover study</strong> — 4:5 aspect ratio</div></en-carousel-slide>
  <en-carousel-slide><div style="padding:1.4rem;border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)"><strong>Detail plate</strong> — 16:9 aspect ratio</div></en-carousel-slide>
</en-carousel>`,targetSelector:`#demo-target`},"en-media-viewer":{html:`<div>
  <en-button id="demo-viewer-opener" variant="secondary">Inspect plates in Media Viewer</en-button>
  <en-media-viewer id="demo-target" for="demo-viewer-opener" label="Specimen plates"></en-media-viewer>
</div>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'items' in el) {
  const svg1 = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><rect width="100%" height="100%" fill="#172554"/><text x="50%" y="50%" fill="#f8fafc" font-family="sans-serif" font-size="22" text-anchor="middle">Plate 01 · Observatory</text></svg>');
  const svg2 = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300"><rect width="100%" height="100%" fill="#7c2d12"/><text x="50%" y="50%" fill="#fff7ed" font-family="sans-serif" font-size="22" text-anchor="middle">Plate 02 · Sleeve</text></svg>');
  el.items = [
    { key: 'plate-1', src: svg1, alt: 'Observatory specimen plate', caption: 'Plate 01 · Observatory' },
    { key: 'plate-2', src: svg2, alt: 'Sleeve specimen plate', caption: 'Plate 02 · Sleeve' },
  ];
}`,targetSelector:`#demo-target`},"en-split-view":{html:`<en-split-view id="demo-target" label="Workspace panes" value="42" style="min-block-size:9.5rem;inline-size:min(100%,30rem);border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)">
  <div slot="primary" style="padding:0.9rem"><strong>Outline</strong><p style="margin:0.35rem 0 0;font-size:0.85rem">Resize via the keyboard-accessible splitter.</p></div>
  <div slot="secondary" style="padding:0.9rem"><strong>Canvas</strong><p style="margin:0.35rem 0 0;font-size:0.85rem">Logical inline sizing adapts cleanly in RTL.</p></div>
</en-split-view>`,targetSelector:`#demo-target`},"en-splitter":{html:`<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;min-block-size:7rem;inline-size:min(100%,26rem);border:1px solid var(--en-color-line);border-radius:var(--en-radius-control)">
  <div style="padding:0.85rem;font-size:0.86rem">Inspector</div>
  <en-splitter id="demo-target" label="Resize inspector pane" min="20" max="80" value="50"></en-splitter>
  <div style="padding:0.85rem;font-size:0.86rem">Preview</div>
</div>`,targetSelector:`#demo-target`},"en-stack":{html:`<en-stack id="demo-target" gap="medium">
  <en-badge variant="accent">Layer 01 · Tokens</en-badge>
  <en-badge variant="success">Layer 02 · Styles</en-badge>
  <en-badge>Layer 03 · Elements</en-badge>
</en-stack>`,targetSelector:`#demo-target`},"en-presence":{html:`<en-presence id="demo-target" name="Ada Lovelace" initials="AL" status="online"></en-presence>`,targetSelector:`#demo-target`},"en-presence-group":{html:`<en-presence-group id="demo-target" label="Active editors">
  <en-presence name="Ada Lovelace" initials="AL" status="online"></en-presence>
  <en-presence name="Grace Hopper" initials="GH" status="away"></en-presence>
</en-presence-group>`,targetSelector:`#demo-target`},"en-activity-feed":{html:`<en-activity-feed id="demo-target" label="Recent project activity" style="inline-size:min(100%,28rem)">
  <strong slot="header">Today</strong>
  <en-activity-item author="Ada Lovelace" label="Tokens compiled" datetime="2026-12-25T10:15:00Z" time-label="10:15 UTC">Promoted dark-mode contrast pairs.</en-activity-item>
  <en-activity-item author="Grace Hopper" label="SSR receipt sealed" datetime="2026-12-25T11:02:00Z" time-label="11:02 UTC">Verified 0.0000 CLS across 180 runs.</en-activity-item>
</en-activity-feed>`,targetSelector:`#demo-target`},"en-activity-item":{html:`<en-activity-feed label="Activity log" style="inline-size:min(100%,28rem)">
  <en-activity-item id="demo-target" author="Ada Lovelace" label="Theme updated" datetime="2026-12-25T14:20:00Z" time-label="14:20 UTC">Adjusted control boundary luminance for WCAG 1.4.11.</en-activity-item>
</en-activity-feed>`,targetSelector:`#demo-target`},"en-toast":{html:`<en-toast id="demo-target" variant="success" open>Saved candidate theme to disk.</en-toast>`,targetSelector:`#demo-target`},"en-toast-region":{html:`<en-toast-region id="demo-target" label="Workspace notifications" placement="inline" style="inline-size:min(100%,26rem)">
  <en-toast variant="info" open>Compiled light and dark token pairs cleanly.</en-toast>
</en-toast-region>`,targetSelector:`#demo-target`},"en-chat-composer":{html:`<en-chat-composer id="demo-target" label="Review note" placeholder="Write a review comment…" style="inline-size:min(100%,28rem)"></en-chat-composer>`,targetSelector:`#demo-target`},"en-chat-message":{html:`<en-chat-message id="demo-target" author="Ada Lovelace" style="inline-size:min(100%,26rem)">
  <span slot="metadata">Just now</span>
  Updated the Observatory border luminance for dark mode.
</en-chat-message>`,targetSelector:`#demo-target`},"en-transcript":{html:`<en-transcript id="demo-target" label="Design review transcript" follow-latest style="inline-size:min(100%,28rem);max-block-size:12rem"></en-transcript>`,js:`const el = stage.querySelector('#demo-target');
if (el && 'messages' in el) {
  el.messages = [
    { id: 'm1', author: 'Ada Lovelace', text: 'Checked forced-colors fallbacks on en-dialog.' },
    { id: 'm2', author: 'Grace Hopper', text: 'Confirmed 0.0000 CLS on build-time DSD.' },
    { id: 'm3', author: 'You', text: 'Ready to tag the milestone snapshot.', outgoing: true },
  ];
}`,targetSelector:`#demo-target`},"en-token-editor":{html:`<en-token-editor id="demo-target" label="Filter query" value="status:ready" style="inline-size:min(100%,24rem)"></en-token-editor>`,targetSelector:`#demo-target`},"en-rich-text-editor":{html:`<en-rich-text-editor id="demo-target" label="Project brief" placeholder="Type / for commands…" style="inline-size:min(100%,28rem)"></en-rich-text-editor>`,targetSelector:`#demo-target`},"en-editor-toolbar":{html:`<div style="display:grid;gap:0.5rem;inline-size:min(100%,28rem)">
  <en-editor-toolbar id="demo-target" for="demo-rte-host" label="Brief formatting"></en-editor-toolbar>
  <en-rich-text-editor id="demo-rte-host" label="Brief body" placeholder="Select text to format…"></en-rich-text-editor>
</div>`,targetSelector:`#demo-target`},"en-editor-trigger":{html:`<div style="display:grid;gap:0.5rem;inline-size:min(100%,26rem)">
  <div style="display:flex;justify-content:flex-end">
    <en-editor-trigger id="demo-target" for="demo-token-host"></en-editor-trigger>
  </div>
  <en-token-editor id="demo-token-host" label="Command tokens" value=" assign:ada "></en-token-editor>
</div>`,js:`const trigger = stage.querySelector('#demo-target');
const editor = stage.querySelector('#demo-token-host');
if (trigger && editor) {
  const ext = {
    id: 'mentions',
    trigger: '@',
    label: 'Insert reviewer mention',
    items: () => [{ value: 'ada', label: 'Ada Lovelace' }, { value: 'grace', label: 'Grace Hopper' }],
  };
  if ('extensions' in editor) editor.extensions = [ext];
  if ('extension' in trigger) trigger.extension = ext;
}`,targetSelector:`#demo-target`}})})))()}function _e(e){if(e===`en-button`||e===`en-toggle-button`)return{stylesheet:`@en-reve/styles/buttons.css`,summary:`For static server-rendered triggers that do not need Shadow DOM slot composition, icon-only label enforcement, or custom element press state, style a native <button> directly with the shared token-backed helper.`,code:`import '@en-reve/tokens/default.css';
import '@en-reve/styles/buttons.css';

// <button type="button" class="en-button" data-variant="primary">Publish</button>`};if(e===`en-link`)return{stylesheet:`@en-reve/styles/links.css`,summary:`Inside ordinary prose or server-rendered navigation lists where Shadow DOM encapsulation is unnecessary, apply the portable link stylesheet to native <a> elements.`,code:`import '@en-reve/tokens/default.css';
import '@en-reve/styles/links.css';

// <a class="en-link" href="/en-reve/guides/">Read the handbook</a>`};if(e===`en-table`||e===`en-data-table`)return{stylesheet:`@en-reve/styles/table.css`,summary:`When rendering small static tables without sticky scrollports, virtual windowing, or interactive sort/selection state, style a native <table> directly with @en-reve/styles/table.css.`,code:`import '@en-reve/tokens/default.css';
import '@en-reve/styles/table.css';

// <table class="en-table"><caption>Tokens</caption>...</table>`};if(e===`en-radio`||e===`en-radio-group`)return{stylesheet:`@en-reve/styles/radio.css`,summary:`For plain HTML forms that do not need custom-element roving state or cancelable en-change transactions, native <fieldset> + <input type="radio"> inputs can consume @en-reve/styles/radio.css.`,code:`import '@en-reve/tokens/default.css';
import '@en-reve/styles/radio.css';

// <fieldset><legend>Profile</legend><label><input class="en-radio" type="radio" name="p" value="srgb"> sRGB</label></fieldset>`};if(e===`en-transcript`||e===`en-activity-feed`)return{stylesheet:`@en-reve/styles/scroll-area.css`,summary:`When you only need token-themed scrollbars and overscroll containment on an ordinary overflow container (without follow-latest or pagination state), use the CSS scroll-area helper instead of a wrapper custom element.`,code:`import '@en-reve/tokens/default.css';
import '@en-reve/styles/scroll-area.css';

// <div class="en-scroll-area" tabindex="0" style="max-block-size:16rem;overflow:auto">...</div>`};if(e===`en-card`||e===`en-stack`||e===`en-alert`)return{stylesheet:`@en-reve/styles/content.css`,summary:`For pure prose callouts, blockquotes, and vertical rhythm inside article documents without custom element hydration, pair @en-reve/styles/typography.css and content.css.`,code:`import '@en-reve/tokens/default.css';
import '@en-reve/styles/typography.css';
import '@en-reve/styles/content.css';`}}function ve(e){let t=e.tagName,n=V[t]??[],r=n.length>0?`Requires explicit registration of authored child descriptors (${n.map(e=>`@en-reve/elements/define/${E(e)}.js`).join(`, `)}). Internal generated sub-elements register automatically.`:`Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.`;return/^en-(dialog|drawer|sheet|media-viewer|command-palette)$/.test(t)?{semanticOwner:`Native <dialog> promoted to the browser top layer via showModal(), with inert background isolation, Escape/backdrop close negotiation, and automatic opener focus restoration.`,childRegistration:r,authoredChildren:n}:/^en-(popover|tooltip|hover-card|menu|context-menu)$/.test(t)?{semanticOwner:`Browser Popover API top-layer surface paired with viewport-collision anchor positioning and light-dismiss focus management.`,childRegistration:r,authoredChildren:n}:/^en-(text-field|textarea|search-input|number-field|otp-field|date-input|time-field|color-field)$/.test(t)?{semanticOwner:`Native text/numeric <input> or <textarea> owned by EditingController (preserving live drafts, cursor selection, and IME composition) + ElementInternals Form-Associated Custom Element (FACE) + shadowRootOptions.referenceTarget = "control".`,childRegistration:r,authoredChildren:n}:/^en-(select|combobox|multiselect|checkbox|checkbox-group|switch|radio-group|slider|range-slider|rating|file-upload|color-slider|color-plane|color-wheel|color-picker|date-picker|segmented-control|toggle-group|selection-collection)$/.test(t)?{semanticOwner:`Form-Associated Custom Element (ElementInternals) with synchronous cancelable en-change staging/rollback and cross-shadow ARIA label forwarding.`,childRegistration:r,authoredChildren:n}:/^en-(tabs|accordion|toolbar|menubar|tree|pagination|carousel|button-group)$/.test(t)?{semanticOwner:`Composite roving-tabindex coordinator managing single-tab-stop Arrow/Home/End keyboard focus and ARIA relationships across child items.`,childRegistration:r,authoredChildren:n}:/^en-(button|toggle-button)$/.test(t)?{semanticOwner:`Native <button> inside open ShadowRoot with tactile press-state tokens, aria-pressed state (toggle), and optional form submit/reset delegation.`,childRegistration:r,authoredChildren:n}:t===`en-link`?{semanticOwner:`Native <a> anchor inside open ShadowRoot preserving browser middle-click, context-menu, drag, and visited-link semantics.`,childRegistration:r,authoredChildren:n}:{semanticOwner:`Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.`,childRegistration:r,authoredChildren:n}}function ye(e){let t=e.tagName,n=e.sections.events.some(e=>e.name===`en-change`);return t===`en-button`?{whenToUse:[`Triggering immediate in-page actions, dialog openers, or native <form> submission/reset.`,`Surfaces needing coordinated primary, secondary, ghost, or danger emphasis across all 18 compiled themes.`],whenNotToUse:[`Navigating to a URL or route — use <en-link> or a native <a> so middle-click, copy-link, and SEO crawlability work.`,`Binary on/off state that persists while pressed — use <en-toggle-button> (aria-pressed) or <en-switch>.`]}:t===`en-toggle-button`?{whenToUse:[`Binary pressed/unpressed controls (such as formatting toggles or pin actions) exposing aria-pressed and cancelable en-change.`,`Pairing with <en-tooltip> for supplemental labels or shortcuts — tooltips accept toggle-button triggers directly, including under scoped registries.`],whenNotToUse:[`Opening a popover, dialog, menu, or color picker — those surfaces intentionally exclude toggle-button triggers so aria-pressed never mixes with aria-haspopup/aria-expanded.`,`Form field yes/no settings with persistent helper descriptions — use <en-switch> or <en-checkbox>.`]}:t===`en-tooltip`?{whenToUse:[`Supplemental, non-essential descriptions or keyboard shortcut hints for native <button>, <en-button>, <en-toggle-button>, and aliased button capability holders (via Symbol.for('@en-reve/elements/kind/v1')).`,`Compact icon-only toolbar actions whose primary accessible name is already set on the trigger.`],whenNotToUse:[`Interactive links, forms, or confirmation controls inside the floating layer — use <en-popover> or <en-dialog> with a non-toggle button trigger.`,`Essential instructions required to complete a task — render visible inline help text instead of hiding it behind hover/focus.`]}:t===`en-link`?{whenToUse:[`Navigating between documents, routes, or in-page #fragment landmarks with full browser link affordances.`],whenNotToUse:[`Triggering stateful mutations or opening modals without a real href — use <en-button> instead of <a href="#">.`]}:/^en-(dialog|drawer|sheet|media-viewer)$/.test(t)?{whenToUse:[`Focused tasks, confirmations, or side-panel inspectors that require top-layer promotion, Escape dismissal, and deterministic focus return.`,`Flows where cancelable en-change lets you guard unsaved edits before allowing the overlay to close.`],whenNotToUse:[`Never nest a modal <en-dialog> inside another modal dialog — step within one surface or complete the parent task first.`,`Non-blocking contextual hints or lightweight menus — prefer <en-popover>, <en-menu>, or <en-tooltip>.`]}:t===`en-command-palette`?{whenToUse:[`Keyboard-first Cmd/Ctrl+K action launchers and searchable command catalogs with instant combobox filtering.`],whenNotToUse:[`Small fixed 3–6 item action lists anchored to a toolbar button — use <en-menu> for lower cognitive overhead.`]}:/^en-(tabs|tab|tab-panel)$/.test(t)?{whenToUse:[`Switching between peer views of the same context (such as Preview, Code, and Events) while preserving inactive panel state.`],whenNotToUse:[`Sequential multi-step wizard flows — use <en-progress-steps> or <en-questionnaire>.`,`Primary site-wide URL navigation — use <en-navigation> with real <a> links.`]}:/^en-(segmented-control|segmented-item)$/.test(t)?{whenToUse:[`Mutually exclusive 2–5 option view or mode switches (density, alignment, chart metric) where all choices fit on one line.`],whenNotToUse:[`Lists with more than 5 options or long labels — use <en-select> or <en-radio-group> so labels never truncate.`]}:/^en-(select|select-option|combobox|multiselect)$/.test(t)?{whenToUse:[`Choosing one (or multiple) values from a finite option set inside forms or compact toolbars.`,t===`en-combobox`?`Large option catalogs where type-ahead filtering accelerates selection.`:`Standardized form participation with required validation and cancelable en-change transactions.`],whenNotToUse:[`2–3 short mutually visible choices where seeing all options immediately reduces clicks — prefer <en-radio-group> or <en-segmented-control>.`,`Triggering imperative commands (like Export or Delete) — use <en-menu> instead of a select dropdown.`]}:/^en-(table|data-table)$/.test(t)?{whenToUse:[t===`en-data-table`?`Structured record collections needing sorting, pagination, virtual windowing, or keyed row selection.`:`Authored HTML tables needing sticky headers, scrollport containment, and token-consistent borders.`],whenNotToUse:[`Two-column key/value metadata summaries or card grids — use semantic <dl> lists or CSS Grid.`]}:/^en-(skeleton|spinner|progress-bar)$/.test(t)?{whenToUse:[t===`en-skeleton`?`Reserving the outer geometry of an asynchronous region with one calm placeholder block to prevent layout shift.`:`Communicating ongoing background work (>300ms) with accessible status labeling.`],whenNotToUse:[t===`en-skeleton`?`Stacking dozens of faux text-line skeletons that flicker on fast connections — use one skeleton matching the container box, or render SSR HTML directly.`:`Instant local state transitions (<150ms) where a spinner creates unnecessary visual flash.`]}:{whenToUse:[`Delivering ${e.description?e.description.charAt(0).toLowerCase()+e.description.slice(1):`<${t}> behavior`} with built-in theme token inheritance and SSR/DSD hydration parity.`,...n?[`Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.`]:[`Composing accessible creative and collaborative interfaces without coupling to internal shadow markup.`]],whenNotToUse:[`Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.`,`Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.`]}}function be(e){let t=e.tagName;return/^en-(button|toggle-button)$/.test(t)?[{keys:`Tab / Shift + Tab`,behavior:`Moves keyboard focus into and out of the button with a :focus-visible contour.`},{keys:`Enter / Space`,behavior:t===`en-toggle-button`?`Toggles pressed state and dispatches cancelable en-change.`:`Activates the button (and submits/resets an owning <form> when configured).`}]:t===`en-link`?[{keys:`Tab / Shift + Tab`,behavior:`Moves focus to the anchor.`},{keys:`Enter`,behavior:`Follows the resolved href target (Shift/Cmd/Ctrl modifiers open new window/tab natively).`}]:/^en-(dialog|drawer|sheet|media-viewer)$/.test(t)?[{keys:`Tab / Shift + Tab`,behavior:`Cycles focus strictly within the modal top-layer surface while background content remains inert.`},{keys:`Escape`,behavior:`Requests close via cancelable en-change; if not vetoed, closes and restores focus to the trigger.`}]:t===`en-command-palette`?[{keys:`ArrowDown / ArrowUp`,behavior:`Moves active command highlight through filtered results while keeping focus in the search combobox.`},{keys:`Enter`,behavior:`Dispatches cancelable en-action for the highlighted command and closes the palette.`},{keys:`Escape`,behavior:`Dismisses the command palette and restores focus to the opener.`}]:/^en-(menu|context-menu|menubar)$/.test(t)?[{keys:`ArrowDown / ArrowUp`,behavior:`Moves roving focus vertically across enabled menu items.`},...t===`en-menubar`?[{keys:`ArrowRight / ArrowLeft`,behavior:`Switches between top-level menubar triggers.`}]:[],{keys:`Home / End`,behavior:`Jumps directly to the first or last enabled menu item.`},{keys:`Enter / Space`,behavior:`Dispatches cancelable en-action for the focused item and closes the menu.`},{keys:`Escape`,behavior:`Closes the open menu surface and returns focus to its trigger.`}]:/^en-(tabs|tab|tab-panel)$/.test(t)?[{keys:`Tab`,behavior:`Enters the tablist on the currently active tab (single Tab stop), then moves into the active tabpanel.`},{keys:`ArrowRight / ArrowLeft`,behavior:`Moves focus across horizontal tabs (ArrowDown / ArrowUp when orientation="vertical").`},{keys:`Home / End`,behavior:`Moves focus to the first or last enabled tab.`},{keys:`Enter / Space`,behavior:`Activates the focused tab when activation="manual" (automatic mode activates on focus).`}]:/^en-(segmented-control|segmented-item|radio-group|radio|toggle-group)$/.test(t)?[{keys:`Tab`,behavior:`Enters the group on the selected (or first enabled) option as a single Tab stop.`},{keys:`ArrowRight / ArrowDown`,behavior:`Moves focus and selection to the next enabled option (wraps cleanly).`},{keys:`ArrowLeft / ArrowUp`,behavior:`Moves focus and selection to the previous enabled option.`},{keys:`Space`,behavior:`Toggles or commits the focused option via cancelable en-change.`}]:/^en-(slider|range-slider|color-slider|color-wheel|rating|splitter|split-view)$/.test(t)?[{keys:`ArrowRight / ArrowUp`,behavior:`Increments value by one step (respects RTL inline direction on horizontal sliders/splitters).`},{keys:`ArrowLeft / ArrowDown`,behavior:`Decrements value by one step.`},{keys:`PageUp / PageDown`,behavior:`Adjusts value by a larger coarse increment.`},{keys:`Home / End`,behavior:`Jumps directly to minimum or maximum bound.`}]:t===`en-color-plane`?[{keys:`ArrowRight / ArrowLeft`,behavior:`Adjusts horizontal chroma/saturation coordinate.`},{keys:`ArrowUp / ArrowDown`,behavior:`Adjusts vertical lightness/value coordinate.`},{keys:`Shift + Arrow`,behavior:`Moves in coarse 10% increments across the 2D color plane.`}]:/^en-(select|combobox|multiselect)$/.test(t)?[{keys:`Enter / Space / ArrowDown`,behavior:`Opens the option list or focuses the active option.`},{keys:`ArrowDown / ArrowUp`,behavior:`Navigates options in the popup list.`},{keys:`Enter`,behavior:`Commits the highlighted option and dispatches cancelable en-change.`},{keys:`Escape`,behavior:`Closes the popup list while keeping the previously accepted value.`}]:/^en-(text-field|textarea|search-input|number-field|otp-field|date-input|time-field|color-field|token-editor|rich-text-editor|chat-composer)$/.test(t)?[{keys:`Standard text & IME keys`,behavior:`Managed natively via EditingController; active IME composition is never clobbered by reactive updates.`},...t===`en-number-field`?[{keys:`ArrowUp / ArrowDown`,behavior:`Increments or decrements the numeric value by step.`}]:[],...t===`en-search-input`?[{keys:`Escape`,behavior:`Clears the current search query draft.`}]:[],...t===`en-rich-text-editor`?[{keys:`Cmd/Ctrl + B / I / K, "/"`,behavior:`Applies inline formatting shortcuts or opens registered slash/mention trigger extensions.`}]:[],{keys:`Enter / Blur`,behavior:`Commits tentative edits via synchronous cancelable en-change.`}]:/^en-(tree|tree-item)$/.test(t)?[{keys:`ArrowDown / ArrowUp`,behavior:`Moves roving focus across visible tree nodes.`},{keys:`ArrowRight / ArrowLeft`,behavior:`Expands or collapses branch nodes (flips automatically in dir="rtl").`},{keys:`Home / End`,behavior:`Jumps to the first or last visible node.`},{keys:`Enter / Space`,behavior:`Selects or activates the focused tree item.`}]:t===`en-calendar`?[{keys:`ArrowLeft / ArrowRight`,behavior:`Moves focus by one day.`},{keys:`ArrowUp / ArrowDown`,behavior:`Moves focus by one week (7 days).`},{keys:`PageUp / PageDown`,behavior:`Moves focus to previous or next month.`},{keys:`Enter / Space`,behavior:`Selects the focused date via cancelable en-change.`}]:/^en-(accordion|accordion-item)$/.test(t)?[{keys:`Enter / Space`,behavior:`Toggles the focused disclosure header open or closed.`},{keys:`ArrowDown / ArrowUp`,behavior:`Moves focus between sibling accordion headers.`},{keys:`Home / End`,behavior:`Moves focus to the first or last accordion header.`}]:/^en-(popover|tooltip|hover-card)$/.test(t)?[{keys:`Tab (unto trigger)`,behavior:t===`en-tooltip`?`Displays the tooltip on keyboard :focus-visible without trapping focus.`:`Focuses the trigger; Enter/Space toggles popover surfaces.`},{keys:`Escape`,behavior:`Dismisses the open floating surface without moving focus unexpectedly.`}]:[{keys:`Tab / Shift + Tab`,behavior:`Navigates interactive controls in DOM order with high-contrast :focus-visible rings.`},{keys:`Enter / Space`,behavior:`Activates primary interactive affordances where present.`}]}function xe(e,t){let n=e.tagName,r=k(E(n)),i=new Set(e.sections.attributes.map(e=>e.name)),a=new Set(e.sections.events.map(e=>e.name)),o=e.sections.cssParts,s=e.sections.cssProperties,c=`Sizes & Density Scale`,l=`Compare explicit size="small" and size="large" variants alongside the default medium scale.`,u=t.html,d=t.js,f=e.sections.attributes.find(e=>e.name===`variant`),p=f?.type?[...f.type.matchAll(/['"]([a-z-]+)['"]/g)].map(e=>e[1]):[];p.length>=2&&!t.js?(c=`Semantic Variants & Sizes`,l=`Render all documented variants (${p.join(`, `)}) using shared theme tokens.`,u=`<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">\n${p.map((t,a)=>{let o=a===0?` id="demo-target"`:``,s=i.has(`label`)?` label="${r} (${t})"`:``,c=i.has(`open`)&&(n===`en-alert`||n===`en-toast`)?` open`:``,l=e.sections.slots.some(e=>e.name===``||e.name==="default")?`${t.charAt(0).toUpperCase()+t.slice(1)}`:``;return`  <${n}${o} variant="${t}"${s}${c}>${l}</${n}>`}).join(`
`)}\n</div>`,d=``):i.has(`size`)&&!t.html.includes(`for="`)&&(u=`<div style="display:grid;gap:0.85rem;inline-size:min(100%,28rem)">\n  ${t.html.replace(`id="demo-target"`,`id="demo-target" size="small"`)}\n  ${t.html.replace(`id="demo-target"`,`size="large"`).replace(/id="[^"]+"/g,``)}\n</div>`,t.js&&(u=t.html.replace(`id="demo-target"`,`id="demo-target" size="small"`)));let m=`Interactive State & Events`,h=`Inspect runtime state transitions and accessible status feedback.`,g=t.html,_=t.js;a.has(`en-change`)?(m=`Transactional en-change & Rollback Guard`,h=`Listen to synchronous cancelable en-change (event.detail.proposed); toggle the veto switch or call event.preventDefault() to roll back cleanly.`,g=`<div style="display:grid;gap:0.75rem;inline-size:min(100%,28rem)">
  <en-switch id="veto-guard" size="small" label="Veto changes via event.preventDefault()"></en-switch>
  ${t.html}
</div>`,_=`${t.js?t.js+`
`:``}const target = stage.querySelector('${t.targetSelector}') || stage.querySelector('${n}');
const guard = stage.querySelector('#veto-guard');
target?.addEventListener('en-change', (event) => {
  if (guard?.checked) {
    event.preventDefault();
    log('Vetoed proposed value: ' + JSON.stringify(event.detail?.proposed));
    return;
  }
  log('Accepted proposed value: ' + JSON.stringify(event.detail?.proposed));
});`):a.has(`en-action`)?(m=`Cancelable en-action Command Handling`,h=`Observe delegated en-action intents from user keyboard or pointer activation.`,_=`${t.js?t.js+`
`:``}const target = stage.querySelector('${t.targetSelector}') || stage.querySelector('${n}');
target?.addEventListener('en-action', (event) => {
  log('Dispatched en-action: ' + JSON.stringify(event.detail));
});`):i.has(`disabled`)&&(m=`Disabled & Read-Only Presentation`,h=`Verify non-interactive contrast and pointer/focus suppression when disabled.`,g=t.html.replace(`id="demo-target"`,`id="demo-target" disabled`));let v=s.slice(0,2),y=o[0]?.name,b=``;if(v.length>0){let e=v.map(e=>e.name.includes(`radius`)?`  ${e.name}: 0px;`:e.name.includes(`gap`)||e.name.includes(`padding`)?`  ${e.name}: 1rem;`:e.name.includes(`border-color`)||e.name.includes(`indicator-color`)?`  ${e.name}: var(--en-color-action);`:e.name.includes(`background`)?`  ${e.name}: var(--en-color-accent-subtle);`:e.name.includes(`color`)?`  ${e.name}: var(--en-color-action-text);`:`  /* Documented hook: ${e.name} */`);b+=`${n}#demo-target {\n${e.join(`
`)}\n}`}y&&(b+=`${b?`

`:``}${n}#demo-target::part(${y}) {\n  outline: 1px dashed var(--en-color-accent-border);\n  outline-offset: 2px;\n}`),b||=`${n}#demo-target {\n  --en-color-action: light-dark(#0f766e, #5eead4);\n  --en-color-on-action: light-dark(#ffffff, #042f2e);\n}`;let x=y?`Scoped --en-* & ::part(${y}) Styling`:`Scoped Token Customization`,S=y?`Customize <${n}> safely using its documented CSS custom properties and ::part(${y}) surface without coupling to internal shadow classes.`:`Override semantic --en-* tokens on a parent or host container while preserving light/dark adaptation.`;return[{id:`variants`,title:c,summary:l,html:u,css:``,js:d,imports:F(u,n)},{id:`behavior`,title:m,summary:h,html:g,css:``,js:_,imports:F(g,n)},{id:`styling`,title:x,summary:S,html:t.html,css:b,js:t.js,imports:F(t.html,n)}]}function Se(e,t){let{whenToUse:n,whenNotToUse:r}=ye(e);return{whenToUse:n,whenNotToUse:r,nativeAlternative:_e(e.tagName),anatomy:ve(e),keyboard:be(e),scenarios:xe(e,t)}}var V;function H(){return(H=e((()=>{O(),B(),V=Object.freeze({"en-accordion":[`en-accordion-item`],"en-activity-feed":[`en-activity-item`],"en-button-group":[`en-button`,`en-toggle-button`],"en-carousel":[`en-carousel-slide`],"en-checkbox-group":[`en-choice-option`],"en-context-menu":[`en-menu-item`],"en-menu":[`en-menu-item`],"en-navigation":[`en-navigation-group`],"en-presence-group":[`en-presence`],"en-progress-steps":[`en-progress-step`],"en-radio-group":[`en-radio`],"en-segmented-control":[`en-segmented-item`],"en-select":[`en-select-option`],"en-tabs":[`en-tab`,`en-tab-panel`],"en-toast-region":[`en-toast`],"en-toolbar":[`en-button`,`en-toggle-button`],"en-tree":[`en-tree-item`]})})))()}async function Ce(e){if(typeof customElements>`u`||!e)return;let{ensureLazyElementsForMarkup:t}=await p(async()=>{let{ensureLazyElementsForMarkup:e}=await import(`./lazy-element-map-OBvX7H2i.js`);return{ensureLazyElementsForMarkup:e}},__vite__mapDeps([0,1,2]));await t(e)}function we(){if(Q)return Q;if(typeof document>`u`)return null;let e=document.getElementById(`en-component-contract`);if(!e?.textContent)return null;try{return Q=JSON.parse(e.textContent),Q}catch{return null}}function Te(e){let t=A.find(t=>t.slug===e)??A[0];return{tagName:t.tagName,className:t.className,source:``,classImport:t.classImport,definitionImport:t.definitionImport,description:t.description,example:null,sections:{attributes:[],properties:[],events:[],slots:[],cssParts:[],cssProperties:[],methods:[]}}}function Ee(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}function U(e,t,n,r){let i=RegExp(`(<${t}\\b)([^>]*)(>)`,`i`).exec(e);if(!i)return e;let[,a,o,s]=i,c=RegExp(`\\s+${n}(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s"'>]+))?`,`gi`),l=o.replace(c,``);if(r===void 0||r===!1)return e.slice(0,i.index)+a+l+s+e.slice(i.index+i[0].length);let u=r===!0?` ${n}`:` ${n}="${Ee(String(r))}"`;return l+=u,e.slice(0,i.index)+a+l+s+e.slice(i.index+i[0].length)}function De(e){if(/<\s*\/\s*style/i.test(e))return{ok:!1,error:`Scoped CSS cannot contain a closing </style> tag.`};let t=0,n=!1,r=!1,i=!1;for(let a=0;a<e.length;a++){let o=e[a],s=e[a+1];if(i)o===`*`&&s===`/`&&(i=!1,a++);else if(!n&&!r&&o===`/`&&s===`*`)i=!0,a++;else if(!r&&o===`'`&&e[a-1]!==`\\`)n=!n;else if(!n&&o===`"`&&e[a-1]!==`\\`)r=!r;else if(!(n||r)){if(o===`{`)t++;else if(o===`}`&&(t--,t<0))return{ok:!1,error:`Unbalanced closing "}" in scoped CSS.`}}}return t===0?{ok:!0,scoped:`@scope (.pg-stage-canvas) {\n:scope {\n${e}\n}\n}`}:{ok:!1,error:`Unbalanced "{" in scoped CSS.`}}function W(e){if(e===void 0)return``;try{return JSON.stringify(e)}catch{return String(e)}}var G,K,q,J,Y,X,Z,Q,Oe;function ke(){return(ke=e((()=>{i(),_(),P(),ie(),O(),H(),B(),x(),le(),f(),G=Object.freeze([{value:`register`,label:`Register`},{value:`scope`,label:`Scope`},{value:`customize`,label:`Customize`}]),K=Object.freeze([{value:`default`,label:`Default`},{value:`observatory`,label:`Observatory`},{value:`sleeve`,label:`Sleeve`},{value:`vellum`,label:`Vellum`},{value:`airbnb-inspired`,label:`Airbnb`},{value:`spectrum-inspired`,label:`Spectrum`},{value:`fluent-inspired`,label:`Fluent`},{value:`shadcn-inspired`,label:`Shadcn`},{value:`radix-inspired`,label:`Radix`},{value:`holotable-inspired`,label:`Holotable`}]),q=Object.freeze([{value:`auto`,label:`Auto`},{value:`light`,label:`Light`},{value:`dark`,label:`Dark`}]),J=Object.freeze([{value:`inherit`,label:`Inherit`},{value:`small`,label:`Small`},{value:`medium`,label:`Medium`},{value:`large`,label:`Large`}]),Y=Object.freeze([{value:`html`,label:`HTML / ESM`},{value:`lit`,label:`Lit`},{value:`react`,label:`React 19`},{value:`vue`,label:`Vue 3`},{value:`svelte`,label:`Svelte 5`},{value:`ai`,label:`Copy for AI`}]),X=[`attributes`,`properties`,`events`,`slots`,`cssParts`,`cssProperties`,`methods`],Z=[`en-change`,`en-input`,`en-action`,`en-select`,`en-open`,`en-close`,`en-remove`,`en-sort`,`en-page`,`en-dismiss`],Q=null,Oe=class extends C{static properties={component:{type:String}};activeSection=`components`;injectedComponent;injectedControls;sidebarQuery=``;sidebarDrawerOpen=!1;pgTheme=`default`;pgThemeName=``;pgAppearance=`auto`;pgSize=`inherit`;pgDir=`ltr`;pgReducedMotion=!1;pgForcedColors=!1;activeTab=`intro`;regViewMode=`register`;activeFramework=`html`;initializedSlug=``;starter;guide;controls=[];controlValues={};stageHtml=``;stageCss=``;stageJs=``;editorHtml=``;editorCss=``;editorJs=``;stageRevision=0;codeError=``;codeStatus=``;eventLog=[];eventSeq=0;vetoChanges=!1;stageThemeStyleEl;stageCustomStyleEl;stageAbort;globalThemeSyncHandler=()=>{this.pgTheme==="default"&&this.themeController.state.theme!=="default"&&this.applyPlaygroundTheme(`default`)};constructor(e,t,n){super(),this.component=e??``,this.injectedComponent=t,this.injectedControls=n}activeSlug(){let e=this.component||this.getAttribute(`component`)||(typeof document<`u`?document.body?.dataset?.componentSlug:``)||`button`;return E(e)}resolveActiveContract(){let e=this.activeSlug();if(this.injectedComponent&&E(this.injectedComponent.tagName)===e)return{comp:this.injectedComponent,precomputed:this.injectedControls};let t=we();return t?.component&&E(t.component.tagName)===e?{comp:t.component,precomputed:t.controls}:this.injectedComponent?{comp:this.injectedComponent,precomputed:this.injectedControls}:t?.component?{comp:t.component,precomputed:t.controls}:{comp:Te(e)}}activeComponent(){return this.resolveActiveContract().comp}ensureInitialized(){let{comp:e,precomputed:t}=this.resolveActiveContract(),n=E(e.tagName);this.initializedSlug!==n&&(this.initializedSlug=n,this.starter=de(e),this.guide=Se(e,this.starter),this.controls=fe(e,t),this.controlValues={},this.stageHtml=this.starter.html,this.stageCss=this.starter.css,this.stageJs=this.starter.js,this.editorHtml=this.starter.html,this.editorCss=this.starter.css,this.editorJs=this.starter.js,this.codeError=``,this.codeStatus=``,this.eventLog=[])}disconnectedCallback(){typeof window<`u`&&window.removeEventListener(`en-site-theme-change`,this.globalThemeSyncHandler),this.stageAbort?.abort(),this.stageThemeStyleEl?.remove(),this.stageThemeStyleEl=void 0,this.stageCustomStyleEl?.remove(),this.stageCustomStyleEl=void 0,super.disconnectedCallback()}onClientReady(){this.ensureInitialized(),typeof window<`u`&&window.addEventListener(`en-site-theme-change`,this.globalThemeSyncHandler),this.themeController.state.theme!=="default"&&this.applyPlaygroundTheme(this.pgTheme),this.mountStageRuntime()}async applyPlaygroundTheme(e){if(this.pgTheme=e,this.requestUpdate(),typeof document>`u`)return;if(e==="default"&&this.themeController.state.theme==="default"){this.stageThemeStyleEl?.remove(),this.stageThemeStyleEl=void 0,this.pgThemeName=``,this.requestUpdate();return}let t=await ce(e,`.pg-stage-scope`);this.isConnected&&this.pgTheme===e&&(this.stageThemeStyleEl||(this.stageThemeStyleEl=document.createElement(`style`),this.stageThemeStyleEl.id=`en-pg-stage-theme`,document.head.append(this.stageThemeStyleEl)),this.pgThemeName=t.themeName,this.stageThemeStyleEl.textContent=t.css,this.requestUpdate())}syncCustomStyle(){if(typeof document>`u`)return``;let e=this.stageCss.trim();if(!e)return this.stageCustomStyleEl?.remove(),this.stageCustomStyleEl=void 0,``;let t=De(e);return t.ok?(this.stageCustomStyleEl||(this.stageCustomStyleEl=document.createElement(`style`),this.stageCustomStyleEl.id=`en-pg-custom-css`,document.head.append(this.stageCustomStyleEl)),this.stageCustomStyleEl.textContent=t.scoped,``):(this.stageCustomStyleEl?.remove(),this.stageCustomStyleEl=void 0,t.error)}stageElement(){return this.querySelector(`.pg-stage-canvas`)}targetElement(){let e=this.stageElement();if(!e)return null;let t=this.activeComponent();return e.querySelector(this.starter.targetSelector)??e.querySelector(t.tagName)??e.firstElementChild}attachStageEventListeners(e){this.stageAbort?.abort(),this.stageAbort=new AbortController;let{signal:t}=this.stageAbort;for(let n of Z)e.addEventListener(n,e=>{let t=e.defaultPrevented;n===`en-change`&&this.vetoChanges&&e.cancelable&&(e.preventDefault(),t=!0);let r=e.target instanceof HTMLElement?e.target.tagName.toLowerCase():`unknown`,i=`detail`in e?W(e.detail):``,a=new Date().toTimeString().slice(0,8);this.eventLog=[{id:++this.eventSeq,time:a,type:n,target:r,detail:i,prevented:t},...this.eventLog].slice(0,40),this.readBackTargetControls(),this.requestUpdate()},{signal:t})}readBackTargetControls(){let e=this.targetElement();if(!e||!this.controls.length)return;let t=v(e,this.controls),n={...this.controlValues};for(let[e,r]of Object.entries(t))r.defined&&(n[e]=r.value);this.controlValues=n}applyStageSize(){let e=this.targetElement();if(!e)return;let t=this.activeComponent();this.pgSize===`inherit`?(e.removeAttribute(`size`),this.stageHtml=U(this.stageHtml,t.tagName,`size`,void 0),this.editorHtml=this.stageHtml):(e.setAttribute(`size`,this.pgSize),this.stageHtml=U(this.stageHtml,t.tagName,`size`,this.pgSize),this.editorHtml=this.stageHtml)}async mountStageRuntime(){await Ce(this.stageHtml),await this.updateComplete;let e=this.stageElement();if(!e)return{ok:!1,error:`Playground stage is not mounted.`,logs:[],renderedTags:[]};let t=this.syncCustomStyle();this.attachStageEventListeners(e),await Promise.resolve(),this.pgSize!==`inherit`&&this.applyStageSize();let n=[],r=(...e)=>{let t=e.map(e=>typeof e==`string`?e:W(e)).join(` `);n.push(t),this.eventLog=[{id:++this.eventSeq,time:new Date().toTimeString().slice(0,8),type:`console`,target:`playground`,detail:t,prevented:!1},...this.eventLog].slice(0,40),this.requestUpdate()},i=t;if(!i&&this.stageJs.trim())try{Function(`stage`,`log`,this.stageJs)(e,r)}catch(e){i=e instanceof Error?e.message:String(e)}this.codeError=i,this.readBackTargetControls(),this.requestUpdate();let a=[...new Set([...e.querySelectorAll(`*`)].map(e=>e.tagName.toLowerCase()).filter(e=>e.startsWith(`en-`)))].sort();return{ok:!i,...i?{error:i}:{},logs:n,renderedTags:a}}async runPlaygroundCode(e){typeof e.html==`string`&&(this.editorHtml=e.html,this.stageHtml=e.html),typeof e.css==`string`&&(this.editorCss=e.css,this.stageCss=e.css),typeof e.js==`string`&&(this.editorJs=e.js,this.stageJs=e.js),this.stageRevision++,this.codeError=``,this.codeStatus=`Running…`,this.requestUpdate();let t=await this.mountStageRuntime();return this.codeStatus=t.ok?`Applied (${t.renderedTags.length} En Reve tag${t.renderedTags.length===1?``:`s`} active)`:`Execution error`,this.requestUpdate(),t}async loadScenarioInPlayground(e){await this.runPlaygroundCode({html:e.html,css:e.css,js:e.js}),this.codeStatus=`Loaded example: ${e.title}`,this.requestUpdate(),this.querySelector(`#component-playground`)?.scrollIntoView({behavior:`smooth`,block:`start`})}async resetPlayground(){this.pgTheme=`default`,this.pgAppearance=`auto`,this.pgSize=`inherit`,this.pgDir=`ltr`,this.pgReducedMotion=!1,this.pgForcedColors=!1,this.vetoChanges=!1,this.controlValues={},this.eventLog=[],await this.applyPlaygroundTheme(`default`),await this.runPlaygroundCode({html:this.starter.html,css:this.starter.css,js:this.starter.js}),this.codeStatus=`Reset to starter example`,this.requestUpdate()}clearControlValue(e){let t={...this.controlValues};delete t[e.property],this.controlValues=t;let n=this.targetElement();if(n&&e.attribute&&n.removeAttribute(e.attribute),e.attribute){let t=this.activeComponent();this.stageHtml=U(this.stageHtml,t.tagName,e.attribute,void 0),this.editorHtml=this.stageHtml}this.requestUpdate()}updateControl(e,t){if(!y(t))return;this.controlValues={...this.controlValues,[e.property]:t};let n=this.targetElement();if(n)try{n[e.property]=t}catch{e.attribute&&(typeof t==`boolean`?t?n.setAttribute(e.attribute,``):n.removeAttribute(e.attribute):n.setAttribute(e.attribute,String(t)))}if(e.attribute){let n=this.activeComponent();this.stageHtml=U(this.stageHtml,n.tagName,e.attribute,t),this.editorHtml=this.stageHtml}this.requestUpdate()}renderSidebarList(e){let r=this.sidebarQuery.trim().toLowerCase();return n` <nav class="comp-sidebar-nav" aria-label="Component directory"> ${oe.map(i=>{let a=r?i.items.filter(e=>e.displayName.toLowerCase().includes(r)||e.slug.includes(r)||e.tagName.includes(r)):i.items;return a.length?n` <div class="comp-sidebar-group"> <p class="comp-sidebar-group-title">${i.name}</p> ${a.map(r=>n` <a href=${this.href(r.href)} aria-current=${r.slug===e?`page`:t}>${r.displayName}</a> `)} </div> `:t})} </nav> `}renderSidebar(e){return n` <aside class="comp-sidebar-desktop" aria-label="Components sidebar"> <div class="comp-sidebar-inner"> <div class="comp-sidebar-head"> <a class="comp-sidebar-all" href=${this.href(`/en-reve/components/`)}>← All ${D} components</a> <en-search-input id="comp-sidebar-filter" label="Filter sidebar" size="small" placeholder="Filter elements…" @en-input=${e=>{this.sidebarQuery=e.detail?.value??``,this.requestUpdate()}}></en-search-input> </div> ${this.renderSidebarList(e)} </div> </aside> <div class="comp-sidebar-mobile-bar"> <en-button id="comp-sidebar-drawer-btn" variant="secondary" size="small" @click=${()=>{this.sidebarDrawerOpen=!0,this.requestUpdate()}}>Browse ${D} components</en-button> <a class="comp-sidebar-all" href=${this.href(`/en-reve/components/`)}>Directory →</a> </div> `}renderSidebarDrawer(e){return n` <en-drawer id="comp-sidebar-drawer" for="comp-sidebar-drawer-btn" placement="start" label="Component directory" ?open=${this.sidebarDrawerOpen} @en-change=${e=>{h(e,`open`,e=>(this.sidebarDrawerOpen=e,this.requestUpdate(),this.sidebarDrawerOpen))}}> ${this.sidebarDrawerOpen?n` <div class="comp-sidebar-inner"> <div class="comp-sidebar-head"> <a class="comp-sidebar-all" href=${this.href(`/en-reve/components/`)}>← All ${D} components</a> <en-search-input id="comp-drawer-filter" label="Filter components" size="small" placeholder="Filter elements…" @en-input=${e=>{this.sidebarQuery=e.detail?.value??``,this.requestUpdate()}}></en-search-input> </div> ${this.renderSidebarList(e)} </div> `:t} </en-drawer> `}renderPlayground(e){let r=he(e,{htmlMarkup:this.stageHtml,jsMarkup:this.stageJs,props:this.controlValues,size:this.pgSize,theme:this.pgTheme}),i=r.find(e=>e.id===this.activeFramework)??r[0],a=[`pg-stage`,`pg-stage-scope`,this.pgForcedColors?`a11y-forced-preview`:``,this.pgReducedMotion?`a11y-reduced-motion`:``].filter(Boolean).join(` `);return n` <section id="component-playground" class="pg-shell" aria-labelledby="pg-heading"> <div class="pg-toolbar" role="toolbar" aria-label="Playground environment controls"> <div class="pg-toolbar-pickers"> <en-select id="pg-theme-select" class="site-compact-select" size="small" label="Preview theme" .items=${K} .value=${this.pgTheme} @en-change=${e=>{m(e,e=>(this.applyPlaygroundTheme(e),e))}}></en-select> <en-select id="pg-appearance-select" class="site-compact-select" size="small" label="Preview color scheme" .items=${q} .value=${this.pgAppearance} @en-change=${e=>{m(e,e=>(this.pgAppearance=e,this.requestUpdate(),e))}}></en-select> <en-select id="pg-size-select" class="site-compact-select" size="small" label="Preview size" .items=${J} .value=${this.pgSize} @en-change=${e=>{m(e,e=>(this.pgSize=e,this.applyStageSize(),this.requestUpdate(),e))}}></en-select> </div> <div class="pg-toolbar-toggles"> <button type="button" class="hero-theme-pill" aria-pressed=${String(this.pgDir===`rtl`)} @click=${()=>{this.pgDir=this.pgDir===`ltr`?`rtl`:`ltr`,this.requestUpdate()}}>${this.pgDir.toUpperCase()}</button> <button type="button" class="hero-theme-pill" aria-pressed=${String(this.pgReducedMotion)} @click=${()=>{this.pgReducedMotion=!this.pgReducedMotion,this.requestUpdate()}}>Reduced motion</button> <button type="button" class="hero-theme-pill" aria-pressed=${String(this.pgForcedColors)} @click=${()=>{this.pgForcedColors=!this.pgForcedColors,this.requestUpdate()}}>High contrast</button> <en-button size="small" variant="secondary" @click=${()=>void this.resetPlayground()}>Reset</en-button> </div> </div> <div id="component-playground-stage" class=${a} dir=${this.pgDir} data-en-theme=${this.pgThemeName||t} data-en-appearance=${this.pgAppearance} style=${this.pgAppearance===`auto`?``:`color-scheme:${this.pgAppearance}`}> <h2 id="pg-heading" class="visually-hidden">Interactive playground</h2> ${g(this.stageRevision,n` <div class="pg-stage-canvas" data-stage-rev=${String(this.stageRevision)}> ${M(this.stageHtml)} </div> `)} </div> <div class="pg-workbench"> <en-tabs id="pg-workbench-tabs" label="Playground workbench" .value=${this.activeTab} @en-change=${e=>{m(e,e=>((e===`intro`||e===`controls`||e===`code`||e===`frameworks`||e===`events`)&&(this.activeTab=e,this.requestUpdate()),e))}}> <en-tab id="pg-tab-intro" slot="tab" value="intro">Intro</en-tab> <en-tab id="pg-tab-controls" slot="tab" value="controls">Controls (${this.controls.length})</en-tab> <en-tab id="pg-tab-code" slot="tab" value="code">Live Code</en-tab> <en-tab id="pg-tab-frameworks" slot="tab" value="frameworks">Framework Code</en-tab> <en-tab id="pg-tab-events" slot="tab" value="events">Events (${this.eventLog.length})</en-tab> <en-tab-panel id="pg-panel-intro" slot="panel" value="intro"> <div class="pg-panel"> ${this.renderIntroTab(e)} </div> </en-tab-panel> <en-tab-panel id="pg-panel-controls" slot="panel" value="controls"> <div class="pg-panel"> ${this.renderControlsTab(e)} </div> </en-tab-panel> <en-tab-panel id="pg-panel-code" slot="panel" value="code"> <div class="pg-panel"> ${this.renderCodeEditorTab()} </div> </en-tab-panel> <en-tab-panel id="pg-panel-frameworks" slot="panel" value="frameworks"> <div class="pg-panel"> ${this.renderFrameworksTab(i)} </div> </en-tab-panel> <en-tab-panel id="pg-panel-events" slot="panel" value="events"> <div class="pg-panel"> ${this.renderEventsTab()} </div> </en-tab-panel> </en-tabs> </div> </section> `}renderIntroTab(e){let t=e=>{this.activeTab=e,this.requestUpdate()};return n` <div class="pg-intro"> <p class="pg-empty-note"> Explore <code>&lt;${e.tagName}&gt;</code> above, then open a tab to adjust ${this.controls.length} ${this.controls.length===1?`property`:`properties`}, edit markup, copy framework code, or inspect events. </p> <div class="pg-intro-actions"> <button type="button" class="site-copy-btn" @click=${()=>t(`controls`)}>Controls (${this.controls.length})</button> <button type="button" class="site-copy-btn" @click=${()=>t(`code`)}>Live Code</button> <button type="button" class="site-copy-btn" @click=${()=>t(`frameworks`)}>Framework Code</button> <button type="button" class="site-copy-btn" @click=${()=>t(`events`)}>Events (${this.eventLog.length})</button> </div> </div> `}renderControlsTab(e){return this.controls.length?n` <div class="pg-controls-grid"> ${this.controls.map(e=>{let r=this.controlValues[e.property],i=`pg-ctrl-${e.property}`,a=e.attribute??e.property;return n` <div class="pg-control-field"> ${e.kind===`boolean`?n` <div class="pg-control-head"> <span class="pg-control-kind">boolean</span> </div> <en-switch id=${i} size="small" label=${a} .checked=${!!r} @en-change=${t=>{h(t,`checked`,t=>(this.updateControl(e,t),t))}}></en-switch> `:e.kind===`enum`&&e.options?n` <en-select id=${i} size="small" label=${a} .items=${e.options.map(e=>({value:String(e),label:String(e)}))} .value=${String(r??e.options[0]??``)} @en-change=${t=>{m(t,t=>(this.updateControl(e,t),t))}}></en-select> `:e.kind===`number`?n` <div class="pg-control-head"> <label for=${i}><code>${a}</code></label> <span class="pg-control-kind">number</span> </div> <input id=${i} class="pg-text-input" type="number" .value=${r===void 0?``:String(r)} @input=${t=>{let n=t.currentTarget.value;if(n.trim()===``){this.clearControlValue(e);return}let r=Number(n);Number.isFinite(r)&&this.updateControl(e,r)}} /> `:n` <div class="pg-control-head"> <label for=${i}><code>${a}</code></label> <span class="pg-control-kind">string</span> </div> <input id=${i} class="pg-text-input" type="text" .value=${r===void 0?``:String(r)} @input=${t=>{this.updateControl(e,t.currentTarget.value)}} /> `} ${e.description?n`<p class="pg-control-desc">${e.description}</p>`:t} </div> `})} </div> `:n` <p class="pg-empty-note"> <code>&lt;${e.tagName}&gt;</code> has no scalar primitive controls exposed here — open <strong>Live Code</strong> to edit slots, child elements, and CSS custom properties directly. </p> `}renderCodeEditorTab(){let e=e=>{(e.metaKey||e.ctrlKey)&&e.key===`Enter`&&(e.preventDefault(),this.runPlaygroundCode({html:this.editorHtml,css:this.editorCss,js:this.editorJs}))};return n` <div class="pg-editor-wrap"> <div class="pg-editor-actions"> <button type="button" class="site-cta-primary pg-run-btn" @click=${()=>void this.runPlaygroundCode({html:this.editorHtml,css:this.editorCss,js:this.editorJs})}>Run code (⌘↵)</button> <button type="button" class="site-copy-btn" @click=${()=>void this.runPlaygroundCode({html:this.starter.html,css:this.starter.css,js:this.starter.js})}>Reset code</button> <span class="pg-editor-status" role="status" aria-live="polite"> ${this.codeStatus||`Any en-* tag entered below loads on demand from the local bundle.`} </span> </div> ${this.codeError?n` <div class="pg-editor-error" role="alert"> <strong>Playground error:</strong> ${this.codeError} </div> `:t} <div class="pg-editor-grid"> <div class="pg-editor-pane"> <label class="pg-editor-label" for="pg-edit-html">HTML markup</label> <textarea id="pg-edit-html" class="pg-textarea" rows="8" spellcheck="false" .value=${this.editorHtml} @keydown=${e} @input=${e=>{this.editorHtml=e.currentTarget.value}}></textarea> </div> <div class="pg-editor-pane"> <label class="pg-editor-label" for="pg-edit-css">Scoped CSS (<code>@scope (.pg-stage-canvas)</code>)</label> <textarea id="pg-edit-css" class="pg-textarea" rows="4" spellcheck="false" placeholder="/* e.g. --en-color-action: #b93815; en-button::part(control) { border-style: dashed; } */" .value=${this.editorCss} @keydown=${e} @input=${e=>{this.editorCss=e.currentTarget.value}}></textarea> <label class="pg-editor-label" for="pg-edit-js" style="margin-block-start:0.6rem">JavaScript (receives <code>stage</code>, <code>log</code>)</label> <textarea id="pg-edit-js" class="pg-textarea" rows="4" spellcheck="false" placeholder="// e.g. stage.querySelector('#demo-target')?.addEventListener('en-change', e => log(e.detail));" .value=${this.editorJs} @keydown=${e} @input=${e=>{this.editorJs=e.currentTarget.value}}></textarea> </div> </div> </div> `}renderFrameworksTab(e){return n` <div style="display:grid;gap:0.9rem"> <en-segmented-control label="Target framework or AI prompt" size="small" .items=${Y} .value=${this.activeFramework} @en-change=${e=>{m(e,e=>(this.activeFramework=e,this.requestUpdate(),e))}}></en-segmented-control> ${this.renderCodeBox(e.filename,e.code,`pg-fw-${e.id}`)} </div> `}renderEventsTab(){return n` <div class="pg-events-wrap"> <div class="pg-events-head"> <en-switch id="pg-veto-switch" size="small" label="Veto en-change via event.preventDefault() (test transactional rollback)" .checked=${this.vetoChanges} @en-change=${e=>{h(e,`checked`,e=>(this.vetoChanges=e,this.requestUpdate(),e))}}></en-switch> <button type="button" class="site-copy-btn" @click=${()=>{this.eventLog=[],this.requestUpdate()}}>Clear log</button> </div> ${this.eventLog.length?n` <ol class="pg-event-list" aria-live="polite"> ${this.eventLog.map(e=>n` <li class="pg-event-item" data-prevented=${String(e.prevented)}> <span class="pg-event-time">${e.time}</span> <code class="pg-event-type">${e.type}</code> <span class="pg-event-target">&lt;${e.target}&gt;</span> ${e.prevented?n`<span class="pg-event-veto">VETOED</span>`:t} <code class="pg-event-detail">${e.detail||`{}`}</code> </li> `)} </ol> `:n`<p class="pg-empty-note">Interact with the component above to inspect live <code>en-change</code>, <code>en-input</code>, and <code>en-action</code> payloads.</p>`} </div> `}renderUsageSection(e,r){return n` <section id="usage-guidance" class="comp-section" aria-labelledby="comp-usage-heading"> <div class="site-section-head"> <div> <h2 id="comp-usage-heading" class="site-h2">Usage guidance</h2> <p>Choose <code>&lt;${e.tagName}&gt;</code> when you need its managed state and accessibility contract, or reach for native HTML when static markup suffices.</p> </div> </div> <div class="site-grid-2"> <article class="site-card"> <h3 class="site-h3">When to use</h3> <ul class="comp-guide-list"> ${r.whenToUse.map(e=>n`<li>${e}</li>`)} </ul> </article> <article class="site-card site-card-subtle"> <h3 class="site-h3">When not to use</h3> <ul class="comp-guide-list"> ${r.whenNotToUse.map(e=>n`<li>${e}</li>`)} </ul> </article> </div> ${r.nativeAlternative?n` <article class="site-card comp-native-alt"> <div class="comp-native-alt-head"> <div> <h3 class="site-h3">Lighter CSS-only option: <code>${r.nativeAlternative.stylesheet}</code></h3> <p>${r.nativeAlternative.summary}</p> </div> </div> ${this.renderCodeBox(`native-css-recipe.js`,r.nativeAlternative.code,`native-alt-${e.tagName}`)} </article> `:t} </section> `}renderScenariosSection(e,t){return n` <section id="examples" class="comp-section" aria-labelledby="comp-examples-heading"> <div class="site-section-head"> <div> <h2 id="comp-examples-heading" class="site-h2">Examples &amp; customization patterns</h2> <p>Load any scenario directly into the interactive playground above, or copy the self-contained snippet with complete registration imports.</p> </div> </div> <div class="comp-scenarios-stack"> ${t.scenarios.map(t=>n` <article class="site-card comp-scenario-card"> <div class="comp-scenario-head"> <div> <h3 class="site-h3">${t.title}</h3> <p>${t.summary}</p> </div> <en-button variant="secondary" size="small" @click=${()=>void this.loadScenarioInPlayground(t)}>Load in playground</en-button> </div> ${this.renderSampleCodeBox(`${E(e.tagName)}-${t.id}`,{imports:t.imports,html:t.html,css:t.css,js:t.js},`scen-${e.tagName}-${t.id}`)} </article> `)} </div> </section> `}renderAnatomySection(e,r){let i=e.sections.slots,a=e.sections.cssParts;return n` <section id="anatomy" class="comp-section" aria-labelledby="comp-anatomy-heading"> <div class="site-section-head"> <div> <h2 id="comp-anatomy-heading" class="site-h2">Anatomy &amp; registration boundary</h2> <p>Explicit ownership of ARIA semantics, shadow encapsulation, and authored child definitions.</p> </div> </div> <div class="site-grid-2"> <article class="site-card"> <h3 class="site-h3">Semantic owner</h3> <p>${r.anatomy.semanticOwner}</p> ${i.length?n` <p class="comp-meta-line"> <strong>Slots (${i.length}):</strong> ${i.map(e=>n`<code>${e.name||`(default)`}</code> `)} </p> `:t} ${a.length?n` <p class="comp-meta-line"> <strong>CSS Parts (${a.length}):</strong> ${a.map(e=>n`<code>::part(${e.name})</code> `)} </p> `:t} </article> <article class="site-card site-card-subtle"> <h3 class="site-h3">Child registration</h3> <p>${r.anatomy.childRegistration}</p> ${r.anatomy.authoredChildren.length?n` <div class="site-chip-list" style="margin-block-start:0.35rem"> ${r.anatomy.authoredChildren.map(e=>{let t=E(e);return n`<a class="site-chip-link" href=${this.href(`/en-reve/components/${t}/`)}>&lt;${e}&gt;</a>`})} </div> `:t} </article> </div> </section> `}renderKeyboardAndA11ySection(e,t){let r=ge(e);return n` <section id="keyboard-accessibility" class="comp-section" aria-labelledby="comp-a11y-heading"> <div class="site-section-head"> <div> <h2 id="comp-a11y-heading" class="site-h2">Keyboard &amp; accessibility contract</h2> <p>Automated Playwright and axe-core checks verify structural ARIA; pair with manual assistive-technology testing for application workflows.</p> </div> <a class="site-cta-secondary" href=${this.href(`/en-reve/accessibility/`)}>Open live a11y labs →</a> </div> <div class="site-table-wrap" tabindex="0" role="region" aria-label=${`${e.tagName} keyboard interactions`}> <table class="site-table"> <caption class="visually-hidden">Keyboard interaction table for ${e.tagName}</caption> <thead> <tr> <th scope="col">Key</th> <th scope="col">Interaction</th> </tr> </thead> <tbody> ${t.keyboard.map(e=>n` <tr> <th scope="row"><code>${e.keys}</code></th> <td>${e.behavior}</td> </tr> `)} </tbody> </table> </div> <div class="site-grid-2"> ${r.map(e=>n` <article class="site-card site-card-subtle"> <h3 class="site-h3">${e.title}</h3> <p>${e.detail}</p> </article> `)} </div> </section> `}renderAPITables(e){let r=X.filter(t=>e.sections[t].length>0);return n` <section id="api-reference" class="comp-section" aria-labelledby="api-ref-heading"> <div class="site-section-head"> <div> <h2 id="api-ref-heading" class="site-h2">API reference for <code>&lt;${e.tagName}&gt;</code></h2> <p>Generated from <code>packages/elements/custom-elements.json</code> (class <code>${e.className}</code>).</p> </div> </div> ${r.map(r=>{let i=e.sections[r],a=ae[r];return n` <div class="comp-api-group"> <h3 class="site-h3">${a} <span class="comp-count-muted">(${i.length})</span></h3> <div class="site-table-wrap" tabindex="0" role="region" aria-label=${`${e.tagName} ${a}`}> <table class="site-table"> <caption class="visually-hidden">${e.tagName} ${a}</caption> <thead> <tr> <th scope="col">Name</th> ${r!==`slots`&&r!==`cssParts`?n`<th scope="col">Type / Signature</th>`:t} ${r===`attributes`||r===`properties`||r===`cssProperties`?n`<th scope="col">Default</th>`:t} <th scope="col">Description</th> </tr> </thead> <tbody> ${i.map(e=>n` <tr> <th scope="row"><code>${e.name||`(default)`}</code></th> ${r!==`slots`&&r!==`cssParts`?n`<td><code>${e.type??`—`}</code></td>`:t} ${r===`attributes`||r===`properties`||r===`cssProperties`?n`<td><code>${e.default??`—`}</code></td>`:t} <td> ${e.description??`—`} ${e.notes.length?n`<span class="comp-api-notes">${e.notes.join(` · `)}</span>`:t} </td> </tr> `)} </tbody> </table> </div> </div> `})} </section> `}renderPage(){this.ensureInitialized();let e=this.activeComponent(),r=E(e.tagName),i=k(r),a=se(e.tagName),o=A.filter(e=>e.category===a&&e.slug!==r).slice(0,8),s=F(this.starter.html,e.tagName).map(e=>`import '${e}';`).join(`
`);return n` <div class="comp-layout"> ${this.renderSidebar(r)} <article class="comp-article"> <header class="comp-header"> <en-breadcrumbs label="Component location" size="small"> <a href=${this.href(`/en-reve/components/`)}>Components</a> <a href=${this.href(`/en-reve/components/`)}>${a}</a> <span aria-current="page">${i}</span> </en-breadcrumbs> <div class="comp-title-row"> <h1 class="site-h1">${i}</h1> <code class="comp-tag-pill">&lt;${e.tagName}&gt;</code> </div> <p class="site-lede">${e.description||`${e.tagName} custom element.`}</p> <div class="comp-install-strip"> ${(()=>{let e=`${r.replace(/-([a-z])/g,(e,t)=>t.toUpperCase())}Definition`,t=this.regViewMode===`scope`?`Scoped registry`:this.regViewMode===`customize`?`Scoped registry (custom tag name)`:`Global registration`,i=this.regViewMode===`scope`?`import { createElementScope } from '@en-reve/elements/element-scope.js';\nimport { ${e} } from '@en-reve/elements/definitions/${r}.js';\n\nconst scope = createElementScope({ document });\nscope.register([${e}]);`:this.regViewMode===`customize`?`import { createElementScope } from '@en-reve/elements/element-scope.js';\nimport { ${e} } from '@en-reve/elements/definitions/${r}.js';\n\nconst scope = createElementScope({ document });\nscope.register([{ ...${e}, tagName: 'my-${r}' }]);\n// Generated child dependencies keep their canonical en-* tags.`:s,a=`comp-reg-${this.regViewMode}`;return n` <div class="site-code-box"> <div class="site-code-head"> <span>${t}</span> <div class="site-code-head-actions"> <en-segmented-control class="site-sr-label-control" label="Registration mode" size="small" .items=${G} .value=${this.regViewMode} @en-change=${e=>{m(e,e=>((e===`register`||e===`scope`||e===`customize`)&&(this.regViewMode=e,this.requestUpdate()),e))}}></en-segmented-control> <button type="button" class="site-copy-btn" @click=${()=>void this.copyText(a,i)}> ${this.copiedKey===a?`Copied`:`Copy`} </button> </div> </div> <pre><code>${i}</code></pre> </div> `})()} <div class="comp-install-links"> <span>Class: <code>${e.className}</code> from <code>${e.classImport}</code></span> <a href=${`/en-reve/components/${r}.md`}>Markdown contract (.md)</a> </div> </div> </header> ${this.renderPlayground(e)} ${this.renderUsageSection(e,this.guide)} ${this.renderScenariosSection(e,this.guide)} ${this.renderAnatomySection(e,this.guide)} ${this.renderKeyboardAndA11ySection(e,this.guide)} ${this.renderAPITables(e)} ${o.length?n` <section class="comp-section" aria-labelledby="comp-related-heading"> <h2 id="comp-related-heading" class="site-h2">More in ${a}</h2> <div class="site-chip-list" style="margin-block-start:0.9rem"> ${o.map(e=>n` <a class="site-chip-link" href=${this.href(e.href)} title=${e.tagName}>${e.displayName}</a> `)} </div> </section> `:t} </article> </div> ${this.renderSidebarDrawer(r)} `}}})))()}function $(){return($=e((()=>{o(),S(),w(),T(),d(),ee(),te(),ne(),re(),ke(),customElements.get(`en-site-component`)||customElements.define(`en-site-component`,Oe),b()})))()}export{$ as t};
//# sourceMappingURL=component-main-8z9s1z2M.js.map