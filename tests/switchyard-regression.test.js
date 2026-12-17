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

function boot(savedValue, initPromise, adAvailable = false, sdkPresent = true) {
  const listeners = {};
  const canvasListeners = {};
  const events = [];
  const adRequests = [];
  const drawTexts = [];
  const rect = { left: 0, top: 0, width: 360, height: 640 };
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => new Proxy({}, { get: (_, key) => key === 'createLinearGradient' || key === 'createRadialGradient' ? () => ({ addColorStop() {} }) : key === 'fillText' ? text => drawTexts.push(String(text)) : () => {} }),
    getBoundingClientRect: () => rect,
    addEventListener: (name, fn) => { canvasListeners[name] = fn; }
  };
  const document = {
    hidden: false,
    getElementById: () => canvas,
    addEventListener: (name, fn) => { listeners[`document:${name}`] = fn; }
  };
  const storage = new Map(savedValue === undefined ? [] : [['swy', savedValue]]);
  const adApi = adAvailable === true ? { requestAd(type, callbacks) { adRequests.push({ type, callbacks }); } } : adAvailable;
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
    CrazyGames: sdkPresent ? { SDK: { init: () => initPromise, ad: adApi || undefined, game: {
      gameplayStart: () => events.push('start'),
      gameplayStop: () => events.push('stop')
    } } } : undefined
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(script, context, { filename: gamePath });
  return {
    context, events, listeners, canvasListeners, adRequests, drawTexts, storage,
    key(code) { listeners.keydown({ code, preventDefault() {} }); },
    tap(x, y) { canvasListeners.pointerdown({ preventDefault() {}, clientX: x, clientY: y }); },
    setCanvasRect(next, dpr = context.devicePixelRatio) {
      Object.assign(rect, next);
      context.devicePixelRatio = dpr;
      context.innerWidth = rect.width;
      context.innerHeight = rect.height;
      listeners.resize();
    },
    clickLogical(x, y) {
      const d = context.devicePixelRatio;
      const cssX = rect.left + (x * vm.runInContext('sc', context) + vm.runInContext('ox', context)) / d;
      const cssY = rect.top + (y * vm.runInContext('sc', context) + vm.runInContext('oy', context)) / d;
      canvasListeners.pointerdown({ preventDefault() {}, clientX: cssX, clientY: cssY });
      return { clientX: cssX, clientY: cssY };
    },
    draw() { vm.runInContext('draw()', context); },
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
  // Retry must respond immediately through desktop and high-DPI mobile pointer coordinates.
  for (const scenario of [
    { name: 'desktop without SDK', init: Promise.resolve(), ad: false, sdk: false, rect: { left: 37, top: 19, width: 720, height: 1280 }, dpr: 1 },
    { name: 'desktop with rewarded ad', init: Promise.resolve(), ad: true, rect: { left: 37, top: 19, width: 720, height: 1280 }, dpr: 1 },
    { name: 'mobile with rewarded ad', init: Promise.resolve(), ad: true, rect: { left: 11, top: 23, width: 390, height: 844 }, dpr: 3 }
  ]) {
    const h = boot(undefined, scenario.init, scenario.ad, scenario.sdk !== false);
    h.get('start(2);st.lives=0;fail()');
    assert.equal(h.get('mode'), 'fail');
    assert.equal(h.get('st.lives'), 0);
    h.setCanvasRect(scenario.rect, scenario.dpr);
    const pointer = h.clickLogical(180, 318);
    assert.ok(pointer.clientX > scenario.rect.left && pointer.clientX < scenario.rect.left + scenario.rect.width, `${scenario.name}: pointer x is over canvas`);
    assert.ok(pointer.clientY > scenario.rect.top && pointer.clientY < scenario.rect.top + scenario.rect.height, `${scenario.name}: pointer y is over canvas`);
    assert.equal(h.get('mode'), 'play', `${scenario.name}: retry exits fail screen`);
    assert.equal(h.get('stage'), 2, `${scenario.name}: same stage restarts`);
    assert.equal(h.get('st.n'), 2);
    assert.equal(h.get('st.lives'), 3, `${scenario.name}: retry gives 3 lives`);
    assert.equal(h.get('st.done'), 0);
    assert.equal(h.get('st.miss'), 0);
    assert.equal(h.get('items.length'), 0);
  }
  passed++;
  // Ad availability requires an initialized SDK and a callable requestAd implementation.
  for (const scenario of [
    { name: 'SDK absent', ad: false, sdk: false },
    { name: 'ad API unavailable', ad: false, sdk: true },
    { name: 'ad API malformed', ad: {}, sdk: true }
  ]) {
    const h = boot(undefined, Promise.resolve(), scenario.ad, scenario.sdk);
    await new Promise(resolve => setImmediate(resolve));
    h.get('start(2);st.lives=0;fail()');
    h.draw();
    assert.equal(h.get('adOk()'), null, `${scenario.name}: unavailable ad is not exposed`);
    assert.ok(!h.drawTexts.includes('Watch ad: +2 lives'), `${scenario.name}: rewarded offer is hidden`);
    h.setCanvasRect({ left: 0, top: 0, width: 360, height: 640 });
    h.clickLogical(180, 466);
    assert.equal(h.get('mode'), 'fail', `${scenario.name}: no reward without an ad`);
    assert.equal(h.get('st.lives'), 0);
    assert.equal(h.adRequests.length, 0);
  }
  passed++;
  // Reward success is single-shot, grants exactly two lives, and blocks retry/double requests in flight.
  {
    const h = boot(undefined, Promise.resolve(), true);
    await new Promise(resolve => setImmediate(resolve));
    h.get('start(2);st.lives=0;fail()');
    h.draw();
    assert.ok(h.drawTexts.includes('Watch ad: +2 lives'), 'available rewarded ad is offered');
    h.setCanvasRect({ left: 0, top: 0, width: 360, height: 640 });
    h.clickLogical(180, 466);
    assert.equal(h.adRequests.length, 1);
    assert.equal(h.adRequests[0].type, 'rewarded');
    assert.equal(h.get('adPending'), true);
    h.clickLogical(180, 318);
    h.clickLogical(180, 466);
    assert.equal(h.get('mode'), 'fail', 'retry is blocked while rewarded ad is pending');
    assert.equal(h.adRequests.length, 1, 'a second request is blocked while pending');
    h.adRequests[0].callbacks.adStarted();
    assert.equal(h.get('mute'), 1);
    h.adRequests[0].callbacks.adFinished();
    h.adRequests[0].callbacks.adFinished();
    assert.equal(h.get('adPending'), false);
    assert.equal(h.get('mode'), 'play');
    assert.equal(h.get('st.lives'), 2, 'successful ad grants exactly two additional lives');
    assert.equal(h.get('items.length'), 0);
  }
  passed++;
  // Errors/cancellations, thrown requests, and duplicate callbacks never grant lives.
  {
    const h = boot(undefined, Promise.resolve(), true);
    await new Promise(resolve => setImmediate(resolve));
    h.get('start(2);st.lives=0;fail()');
    h.setCanvasRect({ left: 0, top: 0, width: 360, height: 640 });
    h.clickLogical(180, 466);
    h.adRequests[0].callbacks.adStarted();
    h.adRequests[0].callbacks.adError(new Error('mocked cancellation or ad error'));
    h.adRequests[0].callbacks.adFinished();
    assert.equal(h.get('mode'), 'fail');
    assert.equal(h.get('st.lives'), 0);
    assert.equal(h.get('adPending'), false);
    assert.equal(h.get('mute'), 0);
    h.clickLogical(180, 318);
    assert.equal(h.get('mode'), 'play', 'retry remains available after ad error');
    const throwing = boot(undefined, Promise.resolve(), { requestAd() { throw new Error('mock request failure'); } });
    await new Promise(resolve => setImmediate(resolve));
    throwing.get('start(2);st.lives=0;fail()');
    throwing.setCanvasRect({ left: 0, top: 0, width: 360, height: 640 });
    throwing.clickLogical(180, 466);
    assert.equal(throwing.get('mode'), 'fail');
    assert.equal(throwing.get('st.lives'), 0);
    assert.equal(throwing.get('adPending'), false);
  }
  passed++;
  // High-DPI touch input outside the switch hit radius must not toggle the nearest switch.
  {
    const h = boot(undefined, Promise.resolve());
    h.setCanvasRect({ left: 7, top: 13, width: 390, height: 844 }, 3);
    h.clickLogical(180, 330);
    assert.equal(h.get('mode'), 'play');
    const initial = h.get('nodes[0].s');
    h.clickLogical(180, 276);
    assert.equal(h.get('nodes[0].s'), initial, 'blank touch within the nearby area is ignored');
    h.clickLogical(180, 260);
    assert.equal(h.get('nodes[0].s'), initial ^ 1, 'touch within the switch radius toggles it');
  }
  passed++;
  // Ordinary level progression saves the unlock, and midgame-ad errors still continue once.
  {
    const h = boot(undefined, Promise.resolve(), true);
    await new Promise(resolve => setImmediate(resolve));
    h.get('start(2);clear()');
    h.setCanvasRect({ left: 0, top: 0, width: 360, height: 640 });
    h.clickLogical(180, 442);
    assert.equal(h.get('stage'), 3, 'continue advances to the next stage');
    h.get('clear()');
    h.clickLogical(180, 442);
    assert.equal(h.adRequests.length, 1);
    assert.equal(h.adRequests[0].type, 'midgame');
    h.adRequests[0].callbacks.adError(new Error('mocked midgame ad unavailable'));
    h.adRequests[0].callbacks.adFinished();
    assert.equal(h.get('mode'), 'play');
    assert.equal(h.get('stage'), 4, 'midgame ad error advances without resetting the stage');
    assert.equal(JSON.parse(h.storage.get('swy')).u, 4, 'stage unlock is persisted');
  }
  passed++;
  // Completion unlocks the final stage and returns to title without restarting the completed run.
  {
    const h = boot(undefined, Promise.resolve());
    h.get('start(12);st.done=st.f.goal;clear()');
    assert.equal(h.get('mode'), 'clear');
    assert.equal(h.get('save.u'), 12);
    h.setCanvasRect({ left: 0, top: 0, width: 360, height: 640 });
    h.clickLogical(180, 442);
    assert.equal(h.get('mode'), 'title');
    assert.equal(h.get('save.u'), 12);
  }
  passed++;
  if (failures.length) {
    console.error(`Switchyard regression tests failed (${passed}/14 scenarios passed): ${failures.join('; ')}`);
    process.exitCode = 1;
  } else console.log(`Switchyard regression tests passed (${passed}/14 scenarios).`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
