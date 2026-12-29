# Questionnaire (`en-questionnaire`)

> Retained local answers and validated step navigation. Persistence and submission
belong to the application; submit is intent, never an automatic network request.

- **Package**: `@en-reve/elements@0.1.0`
- **HTML docs & live playground**: [/en-reve/components/questionnaire/](/en-reve/components/questionnaire/)
- **Explicit registration**: `import '@en-reve/elements/define/questionnaire.js';`
- **Class import (pure, registers nothing)**: `import { EnQuestionnaire } from '@en-reve/elements/questionnaire.js';`

## Quick Start

```js
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/questionnaire.js';

const el = document.querySelector('#demo-target');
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
}
```

```html
<en-questionnaire id="demo-target" label="Theme adoption intake" style="inline-size:min(100%,28rem)"></en-questionnaire>
```

## When to Use

- Delivering retained local answers and validated step navigation. Persistence and submission
belong to the application; submit is intent, never an automatic network request. with built-in theme token inheritance and SSR/DSD hydration parity.
- Flows requiring synchronous cancelable en-change validation/rollback without feedback loops on programmatic property writes.

## When Not to Use

- Static prose or purely decorative layout boxes where native HTML elements carry zero JS registration cost.
- Overriding internal shadow classes directly — customize exclusively via documented --en-* properties, slots, and ::part() hooks.

## Anatomy & Child Registration

- **Semantic owner**: Standards-native custom element encapsulating semantic HTML roles, Signals-backed reactive state, and public CSS Parts.
- **Child registration**: Self-contained registration: importing this element’s define/<name>.js module automatically registers any internal generated child elements.

## Keyboard Interactions

| Key | Interaction |
| --- | --- |
| `Tab / Shift + Tab` | Navigates interactive controls in DOM order with high-contrast :focus-visible rings. |
| `Enter / Space` | Activates primary interactive affordances where present. |

## Attributes

| Attribute | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Property: disabled | — |
| `label` | `string` | `'Questionnaire'` | Property: label | — |
| `size` | `ElementSize` | `"medium"` | Property: size | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `string` | — | Property: step | — |

## Properties

| Property | Type | Default | Notes | Description |
| --- | --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Attribute: disabled | — |
| `label` | `string` | `'Questionnaire'` | Attribute: label | — |
| `questions` | `readonly Question[]` | `[]` | JavaScript property | — |
| `size` | `ElementSize` | `"medium"` | Attribute: size; Reflects to attribute | Requested size scope: inherit, small, medium, or large. Defaults to medium without adding an attribute. Explicit property writes reflect; removing the attribute or supplying an invalid value restores medium. Inheritance is an explicit opt-in. Its effective size is resolved by CSS and is deliberately not returned by this property. |
| `step` | `string` | — | Attribute: step | — |
| `value` | `Readonly<Record<string, QuestionnaireAnswer>>` | — | JavaScript property | — |

## Events

| Event | Type | Description |
| --- | --- | --- |
| `en-action` | `CustomEvent<import('@en-reve/primitives/interactions/events.js').ActionDetail<string, {from:string;to:string\|null;answers:Record<string,QuestionnaireAnswer>}>>` | Cancelable next/previous/skip/submit intent with step ids and answers. |
| `en-change` | `import('@en-reve/primitives/interactions/events.js').ChangeEvent<Record<string,QuestionnaireAnswer>>` | Tentative answer map, reason answer. |

## Slots

_None._

## CSS Parts

_None._

## CSS Custom Properties

| Property | Default | Description |
| --- | --- | --- |
| `--en-input-bottom-border-color` | — | Optional resting bottom-border color for the text and select answer frames; invalid, disabled and forced colors take precedence. |
| `--en-input-hover-bottom-border-color` | — | Optional hover bottom-border color for the text and select answer frames on hover-capable devices. |

## Methods

| Method | Description |
| --- | --- |
| `attachShadow` | — |
| `navigate` | — |

## Contracts & Accessibility Notes

- Registration is always explicit: importing classes, definitions, or barrels never calls `customElements.define()`.
- Semantic value changes use synchronous cancelable `en-change` events (`event.preventDefault()` rolls back cleanly; authoritative property writes are silent).
- Customize only via documented `::part()` selectors and `--en-*` custom properties; internal shadow markup is an implementation detail.
- Automated `axe-core` and keyboard Playwright checks verify baseline behavior but do not replace manual assistive-technology verification.
