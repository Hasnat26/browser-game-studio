'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const gamePath = path.join(__dirname, '..', 'games', 'switchyard', 'development', 'index.html');
const html = fs.readFileSync(gamePath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(scriptMatch, 'game inline script exists');
const script = scriptMatch[1];

function boot(savedValue, initPromise) {
  const listeners = {};
  const canvasListeners = {};
  const events = [];
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => new Proxy({}, { get: (_, key) => key === 'createLinearGradient' || key === 'createRadialGradient' ? () => ({ addColorStop() {} }) : () => {} }),
    getBoundingClientRect: () => ({ left: 0, top: 0 }),
    addEventListener: (name, fn) => { canvasListeners[name] = fn; }
  };
  const document = {
    hidden: false,
    getElementById: () => canvas,
    addEventListener: (name, fn) => { listeners[`document:${name}`] = fn; }
  };
  const storage = new Map(savedValue === undefined ? [] : [['swy', savedValue]]);
  const context = {
    console,
    document,
    navigator: { vibrate() {} },
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    innerWidth: 360,
    innerHeight: 640,
    devicePixelRatio: 1,
    performance: { now: () => 0 },
    requestAnimationFrame() {},
    setTimeout() {},
    addEventListener: (name, fn) => { listeners[name] = fn; },
    CrazyGames: { SDK: { init: () => initPromise, game: {
      gameplayStart: () => events.push('start'),
      gameplayStop: () => events.push('stop')
    } } }
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(script, context, { filename: gamePath });
  return {
    context, events, listeners, canvasListeners,
    key(code) { listeners.keydown({ code, preventDefault() {} }); },
    tap(x, y) { canvasListeners.pointerdown({ preventDefault() {}, clientX: x, clientY: y }); },
    get(expression) { return vm.runInContext(expression, context); }
  };
}

function deferred() {
  let resolve;
  const promise = new Promise(r => { resolve = r; });
  return { promise, resolve };
}

async function main() {
  const failures = [];
  let passed = 0;
  // Corrupt JSON and invalid fields must load without throwing and use safe defaults.
  for (const raw of ['null', '"wrong type"', '[]', '{"u":"bad","s":"bad","b":null}', '{"u":99,"s":[-1,4,"x"],"b":[-2,"x",null]}']) {
    const h = boot(raw, Promise.resolve());
    const save = h.get('save');
    assert.equal(save.u, 1, `safe stage default for ${raw}`);
    assert.ok(Array.isArray(save.s) && Array.isArray(save.b), `safe arrays for ${raw}`);
    assert.doesNotThrow(() => h.tap(20, 20));
  }
  passed++;
  {
    const h = boot('{"u":5,"s":[0,1,2],"b":[0,12.5,20]}', Promise.resolve());
    const save = h.get('save');
    assert.equal(save.u, 5);
    assert.deepEqual(Array.from(save.s), [0, 1, 2]);
    assert.deepEqual(Array.from(save.b), [0, 12.5, 20]);
  }
  passed++;

  // Tap radius: start gameplay, then ignore a distant point and accept a point 30px away.
  {
    const h = boot(undefined, Promise.resolve());
    h.tap(0, 0);
    assert.equal(h.get('nodes[0].s'), 0);
    h.tap(260, 230);
    assert.equal(h.get('nodes[0].s'), 0, 'outside 40px does not toggle');
    h.tap(180, 260);
    assert.equal(h.get('nodes[0].s'), 1, 'inside 40px toggles');
  }
  passed++;

  // Stage 4 has two active switches: keys 1 and 2 map to them; key 3 is absent.
  {
    const h = boot('{"u":4,"s":[],"b":[]}', Promise.resolve());
    h.tap(0, 0);
    h.key('Digit1');
    assert.equal(h.get('nodes[0].s'), 1);
    h.key('Digit2');
    if (h.get('nodes[2].s') !== 1) failures.push('keyboard: key 2 did not toggle the second active switch');
    const secondState = h.get('nodes[2].s');
    h.key('Digit3');
    assert.equal(h.get('nodes[0].s'), 1);
    if (h.get('nodes[2].s') !== secondState) failures.push('keyboard: key 3 toggled a switch when no third switch exists');
  }
  passed++;

  // A start made before init is sent once on successful init, and repeated states dedupe.
  {
    const init = deferred();
    const h = boot(undefined, init.promise);
    h.tap(0, 0);
    assert.deepEqual(h.events, []);
    init.resolve();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(h.events, ['start']);
    h.get('gp(true);gp(true);gp(false);gp(false)');
    assert.deepEqual(h.events, ['start', 'stop']);
  }
  passed++;
  {
    const init = deferred();
    const h = boot(undefined, init.promise);
    h.tap(0, 0);
    h.get('toTitle()');
    init.resolve();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(h.events, [], 'no stale start after gameplay ended');
  }
  passed++;
  {
    const h = boot(undefined, Promise.reject(new Error('init failed')));
    h.tap(0, 0);
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(h.events, [], 'init failure is safe');
  }
  passed++;
  if (failures.length) {
    console.error(`Switchyard regression tests failed (${passed}/7 scenarios passed): ${failures.join('; ')}`);
    process.exitCode = 1;
  } else console.log(`Switchyard regression tests passed (${passed}/7 scenarios).`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
