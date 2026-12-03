import test from 'node:test';
import assert from 'node:assert/strict';
import { ScopedSubtreeController } from '../../../dist/internal/scoped-subtree.js';

function createFakeEnv() {
  const registered = new Map();
  const upgraded = [];
  const initialized = [];
  const registry = {
    get: tag => registered.get(tag),
    define: (tag, ctor) => {
      if (registered.has(tag)) throw new Error(`Duplicate ${tag}`);
      registered.set(tag, ctor);
    },
    upgrade: node => { upgraded.push(node); },
    initialize: node => { initialized.push(node); },
  };
  const doc = {
    defaultView: {
      customElements: registry,
      AbortController,
    },
  };
  const controllers = [];
  let updates = 0;
  const host = {
    isConnected: true,
    ownerDocument: doc,
    addController: c => controllers.push(c),
    removeController: () => {},
    requestUpdate: () => { updates++; },
    updateComplete: Promise.resolve(true),
  };
  const target = { ownerDocument: doc, isConnected: true };
  return { host, target, registry, registered, upgraded, initialized, getUpdates: () => updates };
}

test('ScopedSubtreeController lazily loads, registers, and upgrades only on activate()', async () => {
  const { host, target, registry, registered, upgraded } = createFakeEnv();
  let loads = 0;
  class FakeChild {}
  const controller = new ScopedSubtreeController(host, {
    loaders: {
      'en-lazy-child': async () => {
        loads++;
        return { tagName: 'en-lazy-child', elementClass: FakeChild };
      },
    },
    tags: ['en-lazy-child'],
    target: () => target,
    preferScoped: false,
    fallbackRegistry: () => registry,
  });

  assert.equal(controller.state, 'dormant');
  assert.equal(loads, 0);
  assert.equal(registered.size, 0);

  // prepare() fetches without registering or upgrading
  await controller.prepare();
  assert.equal(loads, 1);
  assert.equal(registered.size, 0);
  assert.equal(upgraded.length, 0);
  assert.equal(controller.state, 'dormant');

  // activate() registers into the target registry and upgrades the subtree
  await controller.activate();
  assert.equal(controller.state, 'ready');
  assert.equal(controller.ready, true);
  assert.equal(registered.get('en-lazy-child'), FakeChild);
  assert.deepEqual(upgraded, [target]);
  assert.equal(loads, 1, 'shared preparation does not re-import');
});

test('ScopedSubtreeController cancels in-flight activation on disconnect', async () => {
  const { host, target, registry, registered } = createFakeEnv();
  let release;
  class FakeChild {}
  const controller = new ScopedSubtreeController(host, {
    loaders: {
      'en-slow-child': () => new Promise(resolve => {
        release = () => resolve({ tagName: 'en-slow-child', elementClass: FakeChild });
      }),
    },
    tags: ['en-slow-child'],
    target: () => target,
    preferScoped: false,
    fallbackRegistry: () => registry,
  });

  const pending = controller.activate();
  assert.equal(controller.state, 'loading');
  controller.hostDisconnected();
  await assert.rejects(pending, /canceled/i);
  release();
  assert.equal(registered.size, 0, 'canceled activation never registers');
});
