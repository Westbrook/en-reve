import test from 'node:test';
import assert from 'node:assert/strict';
import {
  declareElementKind,
  hasElementKind,
  closestElementKind,
  isNativeButton,
} from '../../dist/internal/element-kind.js';

test('declareElementKind and hasElementKind support prototype inheritance without subclass registration', () => {
  class BaseButton {}
  class ToggleButton extends BaseButton {}
  class AppToggleButton extends ToggleButton {}
  class Unrelated {}

  declareElementKind(BaseButton, 'button');
  declareElementKind(ToggleButton, 'toggle-button');

  const base = new BaseButton();
  const toggle = new ToggleButton();
  const appToggle = new AppToggleButton();
  const other = new Unrelated();

  assert.equal(hasElementKind(base, 'button'), true);
  assert.equal(hasElementKind(base, 'toggle-button'), false);

  assert.equal(hasElementKind(toggle, 'button'), true);
  assert.equal(hasElementKind(toggle, 'toggle-button'), true);

  // Consumer subclasses inherit capabilities automatically with zero boilerplate.
  assert.equal(hasElementKind(appToggle, 'button'), true);
  assert.equal(hasElementKind(appToggle, 'toggle-button'), true);

  assert.equal(hasElementKind(other, 'button'), false);
  assert.equal(hasElementKind(null, 'button'), false);
  assert.equal(hasElementKind(undefined, 'button'), false);
  assert.equal(hasElementKind('en-button', 'button'), false);
});

test('element-kind protocol uses versioned Symbol.for for cross-bundle interoperability', () => {
  class ForeignButton {}
  const sym = Symbol.for('@en-reve/elements/kind/v1');
  Object.defineProperty(ForeignButton.prototype, sym, {
    value: Object.assign(Object.create(null), { button: true }),
  });

  assert.equal(hasElementKind(new ForeignButton(), 'button'), true);
  assert.equal(hasElementKind(new ForeignButton(), 'toggle-button'), false);
});

test('closestElementKind walks parentElement without reading tag names', () => {
  class Nav {}
  class Item {}
  declareElementKind(Nav, 'navigation');
  declareElementKind(Item, 'menu-item');

  const nav = Object.assign(new Nav(), { parentElement: null });
  const middle = { parentElement: nav };
  const leaf = Object.assign(new Item(), { parentElement: middle });

  assert.equal(closestElementKind(leaf, 'navigation'), nav);
  assert.equal(closestElementKind(leaf, 'menu-item'), leaf);
  assert.equal(closestElementKind(leaf, 'tree'), null);
  assert.equal(closestElementKind(null, 'navigation'), null);
});

test('isNativeButton matches only XHTML button elements', () => {
  assert.equal(isNativeButton({ namespaceURI: 'http://www.w3.org/1999/xhtml', localName: 'button' }), true);
  assert.equal(isNativeButton({ namespaceURI: 'http://www.w3.org/2000/svg', localName: 'button' }), false);
  assert.equal(isNativeButton({ namespaceURI: 'http://www.w3.org/1999/xhtml', localName: 'en-button' }), false);
  assert.equal(isNativeButton(null), false);
});
