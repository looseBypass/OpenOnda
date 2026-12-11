// Onda 0.7.0 - web frontend, de-minified from the bundle embedded in Onda-Windows.exe.
// Order of the file:
//   1. Vite module-preload polyfill
//   2. Svelte 5 runtime (state, effects, template, DOM helpers)
//   3. Tauri bridge: invoke, window, tray, updater helpers
//   4. i18n table (Italian + English) and language store
//   5. Player state, queue, audio element, media session
//   6. Catalog API wrappers (search, artist, album, lyrics, radio)
//   7. Views: Home, Search, Wrapped, Library, Favorites, Recent, Playlists,
//      Downloads, My tracks, Settings, Now playing, Mini player
//   8. Mount code for #app

const __vite__mapDeps = (
  arg1,
  arg2 = __vite__mapDeps,
  arg3 = arg2.f ||
    (arg2.f = [
      "assets/tauri-window.js",
      "assets/tauri-core.js",
      "assets/tauri-event.js",
      "assets/tauri-webview.js",
    ]),
) => arg1.map((item) => arg3[item]);
(function () {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const local2 of document.querySelectorAll('link[rel="modulepreload"]'))
    preloadLink(local2);
  new MutationObserver((arg5) => {
    for (const local3 of arg5)
      if (local3.type === "childList")
        for (const local4 of local3.addedNodes)
          local4.tagName === "LINK" &&
            local4.rel === "modulepreload" &&
            preloadLink(local4);
  }).observe(document, {
    childList: !0,
    subtree: !0,
  });
  function buildPreloadOptions(arg6) {
    const config12 = {};
    return (
      arg6.integrity && (config12.integrity = arg6.integrity),
      arg6.referrerPolicy && (config12.referrerPolicy = arg6.referrerPolicy),
      arg6.crossOrigin === "use-credentials"
        ? (config12.credentials = "include")
        : arg6.crossOrigin === "anonymous"
          ? (config12.credentials = "omit")
          : (config12.credentials = "same-origin"),
      config12
    );
  }
  function preloadLink(arg7) {
    if (arg7.ep) return;
    arg7.ep = !0;
    const preloadOptions = buildPreloadOptions(arg7);
    fetch(arg7.href, preloadOptions);
  }
})();
const constantModulepreload = "modulepreload",
  handler1 = function (item) {
    return "/" + item;
  },
  config1 = {},
  handler2 = function (fn, arg10, arg11) {
    let local6 = Promise.resolve();
    if (arg10 && arg10.length > 0) {
      document.getElementsByTagName("link");
      const element = document.querySelector("meta[property=csp-nonce]"),
        local8 = element?.nonce || element?.getAttribute("nonce");
      local6 = Promise.allSettled(
        arg10.map((item) => {
          if (((item = handler1(item)), item in config1)) return;
          config1[item] = !0;
          const local9 = item.endsWith(".css"),
            local10 = local9 ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${item}"]${local10}`)) return;
          const local11 = document.createElement("link");
          if (
            ((local11.rel = local9 ? "stylesheet" : constantModulepreload),
            local9 || (local11.as = "script"),
            (local11.crossOrigin = ""),
            (local11.href = item),
            local8 && local11.setAttribute("nonce", local8),
            document.head.appendChild(local11),
            local9)
          )
            return new Promise((resolve, _) => {
              (local11.addEventListener("load", resolve),
                local11.addEventListener("error", () =>
                  _(new Error(`Unable to preload CSS for ${item}`)),
                ));
            });
        }),
      );
    }
    function reportPreloadError(payload) {
      const local12 = new Event("vite:preloadError", {
        cancelable: !0,
      });
      if (
        ((local12.payload = payload),
        window.dispatchEvent(local12),
        !local12.defaultPrevented)
      )
        throw payload;
    }
    return local6.then((value) => {
      for (const local13 of value || [])
        local13.status === "rejected" && reportPreloadError(local13.reason);
      return fn().catch(reportPreloadError);
    });
  },
  devMode = !1;
var isArray = Array.isArray,
  arrayIndexOf = Array.prototype.indexOf,
  arrayIncludes = Array.prototype.includes,
  js = Array.from,
  defineProperty = Object.defineProperty,
  getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor,
  id = Object.getOwnPropertyDescriptors,
  objectPrototype = Object.prototype,
  arrayPrototype = Array.prototype,
  getPrototypeOf = Object.getPrototypeOf,
  isExtensible = Object.isExtensible;
function isFunction(thing) {
  return typeof thing == "function";
}
const handler3 = () => {};
function runFunction(fn) {
  return fn();
}
function runAll(arr) {
  for (var i = 0; i < arr.length; i++) arr[i]();
}
function deferred() {
  var resolve,
    reject,
    promise = new Promise((arg19, arg20) => {
      ((resolve = arg19), (reject = arg20));
    });
  return {
    promise: promise,
    resolve: resolve,
    reject: reject,
  };
}
function toArray(value, n) {
  if (Array.isArray(value)) return value;
  if (n === void 0 || !(Symbol.iterator in value)) return Array.from(value);
  const array = [];
  for (const local19 of value)
    if ((array.push(local19), array.length === n)) break;
  return array;
}
const DERIVED = 2,
  EFFECT = 4,
  RENDER_EFFECT = 8,
  MANAGED_EFFECT = 1 << 24,
  BLOCK_EFFECT = 16,
  BRANCH_EFFECT = 32,
  ROOT_EFFECT = 64,
  BOUNDARY_EFFECT = 128,
  PAUSED = 256,
  CONNECTED = 512,
  CLEAN = 1024,
  DIRTY = 2048,
  MAYBE_DIRTY = 4096,
  INERT = 8192,
  DESTROYED = 16384,
  REACTION_RAN = 32768,
  DESTROYING = 1 << 25,
  EFFECT_TRANSPARENT = 65536,
  EAGER_EFFECT = 1 << 17,
  HEAD_EFFECT = 1 << 18,
  EFFECT_PRESERVED = 1 << 19,
  USER_EFFECT = 1 << 20,
  EFFECT_OFFSCREEN = 1 << 25,
  REACTION_IS_UPDATING = 1 << 21,
  ASYNC = 1 << 22,
  ERROR_VALUE = 1 << 23,
  HAS_ABORT_CONTROLLER = 1 << 27,
  ASSIGNED = 1 << 26,
  STATE_SYMBOL = Symbol("$state"),
  COMPONENT_SYMBOL = Symbol("component"),
  LEGACY_PROPS = Symbol("legacy props"),
  loadingAttributeBaseSymbol = Symbol(""),
  ATTRIBUTES_CACHE = Symbol("attributes"),
  CLASS_CACHE = Symbol("class"),
  STYLE_CACHE = Symbol("style"),
  TEXT_CACHE = Symbol("text"),
  FORM_RESET_HANDLER = Symbol("form reset"),
  HMR_ANCHOR = Symbol("hmr anchor"),
  STALE_REACTION = new (class extends Error {
    name = "StaleReactionError";
    message =
      "The reaction that called `getAbortSignal()` was re-run or destroyed";
  })(),
  IS_XHTML =
    !!globalThis.document?.contentType &&
    globalThis.document.contentType.includes("xml"),
  EACH_ITEM_REACTIVE = 1,
  EACH_INDEX_REACTIVE = 2,
  EACH_IS_CONTROLLED = 4,
  EACH_IS_ANIMATED = 8,
  EACH_ITEM_IMMUTABLE = 16,
  PROPS_IS_IMMUTABLE = 1,
  PROPS_IS_RUNES = 2,
  PROPS_IS_UPDATED = 4,
  PROPS_IS_BINDABLE = 8,
  PROPS_IS_LAZY_INITIAL = 16,
  TRANSITION_IN = 1,
  TRANSITION_OUT = 2,
  TRANSITION_GLOBAL = 4,
  TEMPLATE_FRAGMENT = 1,
  TEMPLATE_USE_IMPORT_NODE = 2,
  config2 = {},
  UNINITIALIZED = Symbol("uninitialized"),
  constantHttpWwwW3Org1999X = "http://www.w3.org/1999/xhtml",
  constantHttpWwwW3Org2000S = "http://www.w3.org/2000/svg",
  constant_http_www_w3_org_1998_M = "http://www.w3.org/1998/Math/MathML",
  constantAttach = "@attach";
function svelteWarningDerivedInert() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function svelteWarningSelectMultipleInvalidValue() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function svelteWarningSvelteBoundaryResetNoop() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function equalsValue(arg23) {
  return arg23 === this.v;
}
function safeNotEqual(a, b) {
  return a != a
    ? b == b
    : a !== b || (a !== null && typeof a == "object") || typeof a == "function";
}
function safeEquals(value) {
  return !safeNotEqual(value, this.v);
}
function svelteErrorEachKeyDuplicate(arg27, arg28, arg29) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function svelteErrorEffectInTeardown(arg30) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function svelteErrorEffectInUnownedDerived() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function svelteErrorEffectOrphan(arg31) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function svelteErrorEffectUpdateDepthExceeded() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function svelteErrorPropsInvalidValue(arg32) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function svelteErrorStateDescriptorsFixed() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function svelteErrorStatePrototypeFixed() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function svelteErrorStateUnsafeMutation() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function svelteErrorSvelteBoundaryResetOnerror() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let legacyModeFlag = !1,
  tracingModeFlag = !1,
  customRenderersFlag = !1;
function setIsRunes() {
  legacyModeFlag = !0;
}
const emptyPaths = [];
function snapshot(value, arg34 = !1, arg35 = !1) {
  return clone(value, new Map(), "", emptyPaths, null, arg35);
}
function clone(value, cloned, path, paths, arg40 = null, arg41 = !1) {
  if (typeof value == "object" && value !== null) {
    var unwrapped = cloned.get(value);
    if (unwrapped !== void 0) return unwrapped;
    if (value instanceof Map) return new Map(value);
    if (value instanceof Set) return new Set(value);
    if (isArray(value)) {
      var copy = Array(value.length);
      (cloned.set(value, copy), arg40 !== null && cloned.set(arg40, copy));
      for (var i = 0; i < value.length; i += 1) {
        var element = value[i];
        i in value &&
          (copy[i] = clone(element, cloned, path, paths, null, arg41));
      }
      return copy;
    }
    if (getPrototypeOf(value) === objectPrototype) {
      ((copy = {}),
        cloned.set(value, copy),
        arg40 !== null && cloned.set(arg40, copy));
      for (var key of Object.keys(value))
        copy[key] = clone(value[key], cloned, path, paths, null, arg41);
      return copy;
    }
    if (value instanceof Date) return (value.getTime(), structuredClone(value));
    if (typeof value.toJSON == "function" && !arg41)
      return clone(value.toJSON(), cloned, path, paths, value);
  }
  if (value instanceof EventTarget) return value;
  try {
    return structuredClone(value);
  } catch {
    return value;
  }
}
let microTaskQueue = [];
function runMicroTasks() {
  var tasks = microTaskQueue;
  ((microTaskQueue = []), runAll(tasks));
}
function queueMicroTask(fn) {
  if (microTaskQueue.length === 0 && !isFlushingSync) {
    var tasks = microTaskQueue;
    queueMicrotask(() => {
      tasks === microTaskQueue && runMicroTasks();
    });
  }
  microTaskQueue.push(fn);
}
function flushTasks() {
  for (; microTaskQueue.length > 0;) runMicroTasks();
}
const STATUS_MASK = -7169;
function setSignalStatus(signal, status) {
  signal.f = (signal.f & STATUS_MASK) | status;
}
function updateDerivedStatus(derived) {
  derived.f & CONNECTED || derived.edges === null
    ? setSignalStatus(derived, CLEAN)
    : setSignalStatus(derived, MAYBE_DIRTY);
}
let componentContext = null;
function setComponentContext(context) {
  componentContext = context;
}
function push(props, arg48 = !1, fn) {
  componentContext = {
    p: componentContext,
    i: !1,
    c: null,
    e: null,
    s: props,
    x: null,
    r: animationEffectOverride,
    l:
      legacyModeFlag && !arg48
        ? {
            s: null,
            u: null,
            $: [],
          }
        : null,
  };
}
function pop(component) {
  var context = componentContext,
    effects = context.e;
  if (effects !== null) {
    context.e = null;
    for (var fn of effects) createUserEffect(fn);
  }
  return (
    (context.i = !0),
    (componentContext = context.p),
    markAsComponent(component)
  );
}
function markAsComponent(arg51 = {}) {
  return (
    defineProperty(arg51, COMPONENT_SYMBOL, {
      value: !0,
    }),
    arg51
  );
}
function isRunes() {
  return (
    !legacyModeFlag ||
    (componentContext !== null && componentContext.l === null)
  );
}
let activeEffect = null;
function flatten(blockers, sync, async, fn) {
  var parent = animationEffectOverride,
    deriveds = sync.map(isRunes() ? derived : derivedSafeEqual),
    pending = blockers.filter((item) => !item.settled);
  if (pending.length > 0) {
    var restore = captureContext(),
      decrementPending = incrementPending(),
      p =
        pending.length === 1
          ? pending[0].promise
          : Promise.all(pending.map((item) => item.promise));
    p.then(() => {
      if (!(parent.f & DESTROYED)) {
        restore(pending[0].run.get_batch());
        try {
          renderEachItems();
        } catch (local36) {
          invokeErrorBoundary(local36, parent);
        }
        unsetContext();
      }
    }).finally(decrementPending);
  } else renderEachItems();
  function renderEachItems() {
    if (!blockers.some((_) => _.failed)) {
      if (async.length === 0) {
        fn(deriveds);
        return;
      }
      var mapped = async.map((_) => asyncExpression(_)),
        local38 = null;
      block(() => {
        for (var _ of mapped)
          if (isUninitialized(_)) {
            get(_);
            return;
          }
        local38 !== null
          ? currentBatch.revalidate_branch(local38)
          : (local38 = branch(() => {
              try {
                fn([...deriveds, ...mapped]);
              } catch (local39) {
                invokeErrorBoundary(local39, parent);
              }
            }));
      }, EFFECT_TRANSPARENT);
    }
  }
}
function captureContext() {
  var local40 = animationEffectOverride,
    local41 = activeReaction,
    local42 = componentContext,
    local43 = currentBatch;
  return function (arg58 = local43) {
    (setAnimationEffectOverride(local40),
      setActiveReaction(local41),
      setComponentContext(local42),
      arg58 !== null &&
        !(local40.f & DESTROYED) &&
        mergeTarget(arg58).activate());
  };
}
function unsetContext(arg59 = !0) {
  (setAnimationEffectOverride(null),
    setActiveReaction(null),
    setComponentContext(null),
    arg59 && currentBatch?.deactivate());
}
let currentRunner = null;
function incrementPending() {
  for (
    var effect = animationEffectOverride,
      boundary = effect.b,
      batch = mergeTarget(currentBatch),
      local47 = boundary;
    local47 && !local47.is_pending;
  )
    local47 = local47.parent;
  return (
    batch.increment(effect),
    local47?.increment(effect, batch),
    boundary?.update_effect_pending(1),
    () => {
      (mergeTarget(batch).decrement(effect),
        local47?.decrement(effect, batch),
        boundary?.update_effect_pending(-1));
    }
  );
}
function mergeTarget(batch) {
  for (; batch.merged !== null;) batch = batch.merged;
  return batch;
}
function derived(fn) {
  var flags = DERIVED | DIRTY;
  return (
    animationEffectOverride !== null &&
      (animationEffectOverride.f |= EFFECT_PRESERVED),
    {
      ctx: componentContext,
      deps: null,
      dv: null,
      edges: null,
      effects: null,
      equals: equalsValue,
      f: flags,
      fn: fn,
      reactions: null,
      rv: 0,
      v: UNINITIALIZED,
      wv: 0,
      parent: animationEffectOverride,
      ac: null,
    }
  );
}
const obsoleteSymbol = Symbol("obsolete");
function asyncExpression(fn, label, location, onready) {
  var signal = createSource(UNINITIALIZED);
  signal.f |= ASYNC;
  var deferreds = new Set(),
    runner = currentRunner;
  return (
    asyncEffect(() => {
      var local52 = animationEffectOverride,
        local53 = deferred();
      try {
        var local54 = fn();
        if (local54 === UNINITIALIZED) return;
        var local55 = Promise.resolve(local54),
          local56 = abortControllerStack?.signal;
        local55
          .then(
            (value) => {
              local56?.aborted || local53.resolve(value);
            },
            (value) => {
              local56?.aborted ||
                (value === STALE_REACTION && runner === null) ||
                local53.reject(
                  value === STALE_REACTION ? obsoleteSymbol : value,
                );
            },
          )
          .finally(unsetContext);
      } catch (local58) {
        local53.reject(local58);
      }
      var local57 = currentBatch,
        _ = incrementPending();
      (local57.async_deriveds.get(local52)?.reject(obsoleteSymbol),
        deferreds.add(local53),
        local57.async_deriveds.set(local52, local53));
      const handler90 = (arg68, arg69 = void 0) => {
        if (
          (_(), deferreds.delete(local53), !(arg69 && arg69 === obsoleteSymbol))
        ) {
          var local59 =
            signal.equals(arg68) && !arg69 && (signal.f & ERROR_VALUE) === 0;
          (mergeTarget(local57).capture(
            signal,
            arg69 ?? arg68,
            local59,
            !!arg69,
          ),
            onready?.(arg69),
            (onready = void 0));
        }
      };
      local53.promise.then(handler90, (value) =>
        handler90(null, value || "unknown"),
      );
    }),
    teardown(() => {
      for (const local60 of deferreds) local60.reject(obsoleteSymbol);
    }),
    signal
  );
}
function isUninitialized(signal) {
  return (batchValues?.get(signal) ?? signal).v === UNINITIALIZED;
}
function userDerived(fn) {
  const d = derived(fn);
  return (pushReactionValue(d), d);
}
function derivedSafeEqual(fn) {
  const signal = derived(fn);
  return ((signal.equals = safeEquals), signal);
}
function destroyDerivedEffects(derived) {
  var effects = derived.effects;
  if (effects !== null) {
    derived.effects = null;
    for (var i = 0; i < effects.length; i += 1) destroyEffect(effects[i]);
  }
}
function executeDerived(derived) {
  var prevActiveEffect = animationEffectOverride,
    parent = derived.parent;
  if (
    !isDestroyingEffect &&
    parent !== null &&
    derived.v !== UNINITIALIZED &&
    parent.f & (DESTROYED | INERT)
  )
    return (
      svelteWarningDerivedInert(),
      updateDerivedStatus(derived),
      derived.v
    );
  setAnimationEffectOverride(parent);
  try {
    return (destroyDerivedEffects(derived), updateEffect(derived));
  } finally {
    setAnimationEffectOverride(prevActiveEffect);
  }
}
function updateDerived(signal) {
  var derived = signal;
  if (isDirty(derived)) {
    var records = viewBatch?.records,
      record = records?.get(derived);
    record !== void 0 && isCurrent(record.deps, record.dv)
      ? (records.delete(derived), promoteRecord(derived, record))
      : executeDerived(derived);
  }
}
function getView(derived) {
  var cache = viewCache,
    entry = cache.get(derived);
  if (entry !== void 0) return entry;
  var checksVersion = viewBatch,
    written = batchValues.get(derived),
    held = written ?? derived,
    local75 =
      written === void 0 ? (derived.f & ASSIGNED) !== 0 : written.assigned,
    record = checksVersion.get_record(derived);
  return (
    local75 && !changedSince((record ?? derived).deps, held.wv)
      ? (entry = held)
      : record !== void 0 && isCurrent(record.deps, record.dv)
        ? (entry = record)
        : written === void 0 &&
            !local75 &&
            derived.dv !== null &&
            isCurrent(derived.deps, derived.dv)
          ? (entry = derived)
          : (executeDerived(derived),
            (entry = checksVersion.records?.get(derived) ?? derived)),
    derived.f & CONNECTED && cache.set(derived, entry),
    entry
  );
}
function freezeDerivedEffects(derived) {
  if (derived.effects !== null)
    for (const local77 of derived.effects)
      (local77.teardown || local77.f & HAS_ABORT_CONTROLLER) &&
        (local77.teardown?.(),
        abortAll(local77),
        local77.fn !== null && (local77.teardown = handler3),
        removeReactions(local77),
        destroyEffectChildren(local77));
}
function unfreezeDerivedEffects(derived) {
  if (derived.effects !== null)
    for (const local78 of derived.effects)
      local78.teardown && local78.fn !== null && runEffectUpdate(local78);
}
let firstBatch = null,
  lastBatch = null,
  currentBatch = null,
  processingBatch = null,
  teardownContext = null;
function setTeardownContext(context) {
  teardownContext = context;
}
function pushTeardownContext(values) {
  var context = (teardownContext = {
    reverted_values: new Map(teardownContext?.reverted_values),
    derived_cache: new Map(),
    parent: teardownContext,
  });
  for (const [local80, local81] of values ?? [])
    context.reverted_values.set(local80, local81);
  return context;
}
function teardownWrite(source) {
  for (
    var context = teardownContext;
    context !== null;
    context = context.parent
  )
    (context.reverted_values.delete(source), context.derived_cache.clear());
}
let batchValues = null,
  viewCache = null,
  viewBatch = null,
  lastScheduledEffect = null;
var pendingBoundaries = new Set();
let isFlushingSync = !1,
  effectQueue = null,
  legacyUpdates = null;
var effectUpdateDepth = 0,
  seenReactions = null,
  reactionCount = 0;
let batchIdCounter = 1,
  lastProcessed = null;
class Batch {
  id = batchIdCounter++;
  started = !1;
  linked = !0;
  prev = null;
  next = null;
  async_deriveds = new Map();
  current = new Map();
  previous = new Map();
  records = null;
  folded = [];
  #t = new Map();
  #s = new Map();
  #e = new Map();
  #l = null;
  #a = new Map();
  #i = [];
  #n = new Set();
  #r = new Set();
  is_fork = !1;
  merged = null;
  merge_requests = new Set();
  #u = !1;
  constructor() {
    (lastBatch === null
      ? (firstBatch = lastBatch = this)
      : ((lastBatch.next = this), (this.prev = lastBatch)),
      (lastBatch = this));
  }
  #f() {
    if (this.is_fork) return !0;
    for (const local83 of this.#e.keys())
      if (this.is_blocked_by(local83)) return !0;
    return !1;
  }
  #d(arg83) {
    return (
      this.#n.has(arg83) ||
      ((arg83.f & EFFECT_OFFSCREEN) !== 0 && !this.#r.has(arg83))
    );
  }
  is_skipped(arg84) {
    for (var local84 = arg84; local84 !== null; local84 = local84.parent)
      if (this.#d(local84)) return !0;
    return !1;
  }
  is_blocked_by(arg85, arg86 = null) {
    for (
      var local85 = arg85;
      local85 !== null && local85 !== arg86;
      local85 = local85.parent
    )
      if (
        this.#d(local85) ||
        ((local85.f & (BOUNDARY_EFFECT | DESTROYED)) === BOUNDARY_EFFECT &&
          local85.b.is_pending)
      )
        return !1;
    return !0;
  }
  skip_effect(arg87) {
    (this.#n.add(arg87), this.#r.delete(arg87));
  }
  unskip_effect(arg88) {
    ((this.#n.delete(arg88) ||
      (!this.#r.has(arg88) &&
        (arg88.f & EFFECT_OFFSCREEN ||
          this.folded.some((item) => item.#n.has(arg88))))) &&
      this.revalidate_branch(arg88),
      this.#r.add(arg88));
  }
  unskip_new_effect(arg90) {
    this.#r.add(arg90);
  }
  revalidate_branch(arg91) {
    for (var first = arg91.first; first !== null; first = first.next) {
      var local87 = first.f;
      !(local87 & (DESTROYED | INERT)) &&
        !this.#d(first) &&
        (!(local87 & (BRANCH_EFFECT | ROOT_EFFECT | EAGER_EFFECT)) &&
          first.fn !== null &&
          this.schedule(first, MAYBE_DIRTY),
        this.revalidate_branch(first));
    }
  }
  #h() {
    var items = [];
    for (const local92 of this.#i)
      if (!(local92.f & DESTROYED || !(local92.f & (DIRTY | MAYBE_DIRTY)))) {
        for (var local89 = local92, local90 = !1; local89.parent !== null;) {
          local89 = local89.parent;
          var local91 = local89.f;
          if (local91 & (ROOT_EFFECT | BRANCH_EFFECT)) {
            if (!(local91 & CLEAN)) {
              local90 = !0;
              break;
            }
            local89.f ^= CLEAN;
          }
        }
        local90 || items.push(local89);
      }
    return ((this.#i = []), items);
  }
  #o() {
    if (
      ((currentBatch = processingBatch = this),
      teardownContext?.derived_cache.clear(),
      (this.started = !0),
      (lastProcessed = this.id),
      this.#a.size > 0)
    ) {
      for (const [local104, _] of this.#a) this.#_(local104, _);
      this.#a.clear();
    }
    this.activate();
    for (
      var local93 = (effectQueue = []),
        items = [],
        local95 = [],
        local96 = (legacyUpdates = []);
      this.#i.length > 0;
    ) {
      effectUpdateDepth++ > 1e3 && (this.#y(), wrapSnippet());
      for (const local105 of this.#h())
        try {
          this.#w(local105, local93, items, local95);
        } catch (_) {
          throw (resetBranch(local105, !0), this.#f() || this.discard(), _);
        }
      if (this.#i.length > 0) {
        for (const local106 of items) this.#i.push(local106);
        for (const local107 of local93) this.#i.push(local107);
        ((items.length = 0), (local93.length = 0));
      }
    }
    if (((currentBatch = null), local96.length > 0)) {
      var local97 = Batch.ensure();
      for (const local108 of local96)
        local108.f & CLEAN || local97.schedule(local108, MAYBE_DIRTY);
    }
    if (
      ((effectQueue = null),
      (legacyUpdates = null),
      this.merge_requests.size > 0)
    ) {
      const sorted = Array.from(this.merge_requests, mergeTarget)
        .filter((_) => _ !== this && _.linked && !_.is_fork)
        .sort((_, arg92) => _.id - arg92.id);
      if ((this.merge_requests.clear(), sorted.length > 0)) {
        (this.#p(items), this.#p(local93));
        for (var local98 = this, length = sorted.length; length--;) {
          var local100 = sorted[length];
          local100 !== local98 && (local100.#g(local98), (local98 = local100));
        }
        local98.#o();
        return;
      }
    }
    if (this.#f()) {
      (this.#p(items), this.#p(local93));
      for (const local110 of this.#n) resetBranch(local110);
      local96.length > 0 && currentBatch.#o();
      return;
    }
    const local101 = this.#k();
    if (local101) {
      (this.#p(items), this.#p(local93), local101.#g(this), local101.#o());
      return;
    }
    for (const local111 of local95)
      local111.is_pending &&
        local111.is_ready(this) &&
        local111.reveal(local93);
    (this.#S(!0), this.#m(this.#t));
    var local102 = flushQueuedEffects(items);
    (flushQueuedEffects(local93, local102), this.#l?.resolve());
    var local103 = currentBatch;
    if (
      (this.#e.size === 0 &&
        (this.#i.length === 0 || local103 !== null) &&
        this.#y(),
      local103 !== null)
    ) {
      if (teardownContext !== null)
        for (const [local112, _] of teardownContext.reverted_values)
          local103.previous.get(local112)?.wv !== _.wv &&
            teardownContext.reverted_values.delete(local112);
      local103.#o();
    }
  }
  #v(arg93) {
    var set = new Set(arg93),
      local114 = new Set();
    for (const local118 of set) {
      var reactions = local118.reactions;
      if (reactions !== null)
        for (const local119 of reactions) {
          var local116 = local119.f;
          if (local116 & DERIVED) {
            (local116 & CLEAN && setSignalStatus(local119, MAYBE_DIRTY),
              set.add(local119));
            continue;
          }
          var local117 = local119;
          local114.has(local117) ||
            (local114.add(local117),
            !(local116 & (EAGER_EFFECT | INERT | DESTROYED)) &&
              !this.is_skipped(local117) &&
              this.schedule(local117, MAYBE_DIRTY));
        }
    }
  }
  #w(arg94, arg95, arg96, arg97) {
    arg94.f ^= CLEAN;
    for (var first = arg94.first; first !== null;) {
      var local121 = first.f,
        local122 = (local121 & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0,
        local123 = local122 && (local121 & CLEAN) !== 0,
        local124 =
          local123 ||
          (local121 & (INERT | EAGER_EFFECT)) !== 0 ||
          this.#d(first);
      if (!local124 && first.fn !== null) {
        local122
          ? (first.f ^= CLEAN)
          : local121 & EFFECT
            ? arg95.push(first)
            : isDirty(first) && runEffectUpdate(first);
        var local125 = first.first;
        if (local125 !== null) {
          first = local125;
          continue;
        }
      }
      for (; first !== null;) {
        if ((first.f & (BOUNDARY_EFFECT | DESTROYED)) === BOUNDARY_EFFECT) {
          var local126 = first.b;
          local126.is_pending &&
            local126.is_ready(this) &&
            arg97.push(local126);
        }
        var next = first.next;
        if (next !== null) {
          first = next;
          break;
        }
        first = first.parent;
      }
    }
  }
  #k() {
    for (var prev = this.prev; prev !== null; prev = prev.prev)
      if (!prev.is_fork && this.#x(prev)) return prev;
    return null;
  }
  #x(arg98) {
    for (const local129 of this.current.keys())
      if (arg98.current.has(local129)) return !0;
    return !1;
  }
  #g(arg99) {
    for (const local131 of arg99.merge_requests)
      this.merge_requests.add(local131);
    arg99.merge_requests.clear();
    for (const [local132, local133] of arg99.current) {
      if (!this.previous.has(local132)) {
        const value = arg99.previous.get(local132);
        value && this.previous.set(local132, value);
      }
      this.current.set(local132, local133);
    }
    for (const [local135, local136] of arg99.async_deriveds) {
      const value = this.async_deriveds.get(local135);
      (value &&
        value !== local136 &&
        local136.promise.then(value.resolve, value.reject),
        this.async_deriveds.set(local135, local136));
    }
    for (const [local138, local139] of arg99.records ?? [])
      if (!(local138.f & BLOCK_EFFECT)) {
        var value = this.records?.get(local138);
        ((this.records ??= new Map()).set(local138, local139),
          arg99.records?.delete(local138),
          abortRecord(local138, value));
      }
    if ((arg99.async_deriveds.clear(), arg99.#e.size > 0)) {
      for (const [local140, local141] of arg99.#e)
        this.#e.set(local140, (this.#e.get(local140) ?? 0) + local141);
      arg99.#e.clear();
    }
    if (arg99.#a.size > 0) {
      for (const [local142, local143] of arg99.#a) this.#c(local142, local143);
      arg99.#a.clear();
    }
    const handler91 = () => arg99.discard();
    (this.oncommit(handler91),
      this.ondiscard(handler91),
      (arg99.merged = this),
      arg99.#y());
  }
  #c(arg100, arg101) {
    (arg101 === DIRTY || this.#a.get(arg100) !== DIRTY) &&
      this.#a.set(arg100, arg101);
  }
  #p(arg102) {
    for (var local144 = 0; local144 < arg102.length; local144 += 1) {
      var local145 = arg102[local144],
        local146 = local145.f & (DIRTY | MAYBE_DIRTY);
      local146 !== 0 &&
        (this.#c(local145, local145.dv === null ? MAYBE_DIRTY : local146),
        setSignalStatus(local145, CLEAN));
    }
  }
  capture(arg103, arg104, arg105, arg106 = !1, arg107 = null) {
    var value = this.previous.get(arg103),
      local148 = laterWriter(this, arg103);
    (value === void 0 &&
      ((value = local148?.previous.get(arg103)),
      value === void 0 &&
        arg103.v !== UNINITIALIZED &&
        (value = {
          v: arg103.v,
          wv: arg103.wv,
          e: (arg103.f & ERROR_VALUE) !== 0,
          assigned: (arg103.f & ASSIGNED) !== 0,
        }),
      value !== void 0 && this.previous.set(arg103, value)),
      isDestroyingEffect
        ? teardownWrite(arg103)
        : value !== void 0 &&
          (teardownContext?.reverted_values.set(arg103, value),
          teardownContext?.derived_cache.clear()));
    var config13 = {
      v: arg104,
      wv: arg105 ? arg103.wv : deferEagerEffects(),
      e: arg106,
      assigned: (arg103.f & DERIVED) !== 0,
      async: (arg103.f & ASYNC) !== 0,
    };
    (this.current.set(arg103, config13),
      batchValues?.set(arg103, config13),
      viewCache?.delete(arg103),
      !this.is_fork &&
        local148 !== null &&
        local148.previous.set(arg103, config13),
      !this.is_fork && !arg105 && local148 === null && apply(arg103, config13),
      arg105 ||
        ((seenReactions = null),
        (reactionCount = 0),
        this.mark(arg103, DIRTY, arg107),
        (seenReactions = null),
        pendingEagerEffects.size > 0 &&
          !isFlushingEager &&
          flushEagerEffects()));
  }
  deactivate() {
    currentBatch = processingBatch = batchValues = viewCache = viewBatch = null;
  }
  flush() {
    var local149 = pushTeardownContext(this.previous);
    try {
      if ((this.#o(), pendingBoundaries.size > 0))
        for (const local150 of pendingBoundaries)
          (pendingBoundaries.delete(local150),
            local150.linked && !local150.#u && local150.#o());
    } finally {
      ((effectUpdateDepth = 0),
        (lastScheduledEffect = null),
        (effectQueue = null),
        (legacyUpdates = null),
        (teardownContext = local149.parent),
        this.deactivate());
    }
  }
  discard() {
    this.#m(this.#s);
    for (const local151 of this.async_deriveds.values())
      local151.reject(obsoleteSymbol);
    (this.#y(), this.#l?.resolve());
  }
  #b() {
    for (let local156 = firstBatch; local156 !== null; local156 = local156.next)
      if (local156 !== this) {
        var local152 = local156.id < this.id,
          items = [];
        for (const [local157, local158] of this.current) {
          var value = local156.current.get(local157);
          if (value !== void 0)
            if (local152 && local158.v !== value.v && !value.async)
              local156.current.set(local157, local158);
            else continue;
          items.push(local157);
        }
        if (!(!local156.started || local156.current.size === 0)) {
          var local155 = !0;
          for (const local159 of local156.current.keys())
            if (!this.current.has(local159)) {
              local155 = !1;
              break;
            }
          local155 && local152
            ? local156.discard()
            : items.length > 0 &&
              (local156.#v(items), pendingBoundaries.add(local156));
        }
      }
    (this.current.clear(), this.previous.clear());
  }
  commit_writes() {
    (this.#b(), this.linked && this.prev !== null && this.#q());
  }
  increment(arg108) {
    var local160 = this.#e.get(arg108) ?? 0;
    this.#e.set(arg108, local160 + 1);
  }
  decrement(arg109) {
    var local161 = this.#e.get(arg109) ?? 0;
    (local161 === 1
      ? this.#e.delete(arg109)
      : this.#e.set(arg109, local161 - 1),
      !this.#u &&
        ((this.#u = !0),
        queueMicroTask(() => {
          ((this.#u = !1), this.linked && this.flush());
        })));
  }
  oncommit(arg110) {
    this.#t.set(arg110, eagerBlockWrites?.size ? eagerBlockWrites : null);
  }
  ondiscard(arg111) {
    this.#s.set(arg111, eagerBlockWrites?.size ? eagerBlockWrites : null);
  }
  #m(arg112) {
    (captureStoreBinding(() => {
      for (const [local163, local164] of arg112) {
        if (local164 === null) {
          local163(this);
          continue;
        }
        var local162 = pushTeardownContext();
        for (const [local165, local166] of local164)
          local162.reverted_values.has(local165) &&
            local162.reverted_values.set(local165, local166);
        try {
          local163(this);
        } finally {
          teardownContext = local162.parent;
        }
      }
    }),
      arg112.clear());
  }
  settled() {
    return (this.#l ??= deferred()).promise;
  }
  static ensure() {
    if (currentBatch === null) {
      const local167 = (currentBatch = new Batch());
      processingBatch === null &&
        !isFlushingSync &&
        queueMicroTask(() => {
          local167.started || local167.flush();
        });
    }
    return currentBatch;
  }
  activate() {
    ((currentBatch = this),
      (viewBatch = this),
      lastProcessed !== this.id && (lastProcessed = null));
    {
      batchValues = viewCache = null;
      return;
    }
  }
  get_record(arg113) {
    for (
      var value = this.records?.get(arg113), length = this.folded.length;
      value === void 0 && length--;
    )
      value = this.folded[length].records?.get(arg113);
    return value;
  }
  mark(arg114, arg115, arg116 = null) {
    var reactions = arg114.reactions;
    if (reactions !== null) {
      var local171 = isRunes(),
        length = reactions.length;
      if (
        ((reactionCount += length),
        reactionCount > 1e5 &&
          seenReactions === null &&
          (seenReactions = new Set()),
        seenReactions !== null)
      ) {
        if (seenReactions.has(arg114)) return;
        seenReactions.add(arg114);
      }
      for (var local173 = 0; local173 < length; local173++) {
        var local174 = reactions[local173],
          local175 = local174.f;
        if (!(!local171 && local174 === animationEffectOverride)) {
          var local176 = (local175 & DIRTY) === 0;
          if (local175 & EAGER_EFFECT)
            this.is_fork ||
              (local176 && setSignalStatus(local174, arg115),
              pendingEagerEffects.add(local174));
          else if (local175 & DERIVED) {
            local176 && setSignalStatus(local174, arg115);
            var local177 = local174;
            (viewCache?.delete(local177),
              this.mark(local177, MAYBE_DIRTY, arg116));
          } else if (local176) {
            var local178 = local174;
            (local175 & BLOCK_EFFECT &&
              dirtyEffects !== null &&
              (setSignalStatus(local178, arg115), dirtyEffects.add(local178)),
              arg116 !== null
                ? (setSignalStatus(local178, arg115), arg116.push(local178))
                : this.schedule(local178, arg115));
          }
        }
      }
    }
  }
  schedule(arg117, arg118) {
    if (
      ((lastScheduledEffect = arg117),
      viewBatch !== null && viewBatch !== this && arg117 !== activeReaction)
    ) {
      this.#c(arg117, arg117.f & REACTION_IS_UPDATING ? arg118 : MAYBE_DIRTY);
      return;
    }
    if (processingBatch !== this && activeReaction === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        this.#c(arg117, MAYBE_DIRTY);
        return;
      }
      arg118 = MAYBE_DIRTY;
    }
    this.#_(arg117, arg118);
  }
  #_(arg119, arg120) {
    (arg119.f & DIRTY || setSignalStatus(arg119, arg120), this.#i.push(arg119));
  }
  #S(arg121 = !1) {
    var records = this.records;
    if (records !== null) {
      this.records = null;
      for (const [local181, local182] of records) {
        if (!(local181.f & (DERIVED | DESTROYED))) {
          var local180 =
            (local181.f & ASYNC) !== 0 &&
            isOutdated(local182) &&
            !isOutdated(local181);
          if (
            arg121 &&
            !local180 &&
            (promoteRecord(local181, local182), local181.f & ASYNC)
          )
            for (
              let local183 = firstBatch;
              local183 !== null;
              local183 = local183.next
            )
              local183 !== this &&
                !local183.records?.has(local181) &&
                local183.async_deriveds.get(local181)?.reject(obsoleteSymbol);
          pruneEdges(local181);
        }
        abortRecord(local181, local182);
      }
    }
  }
  #q() {
    var prev = this.prev,
      local185 = firstBatch;
    ((prev.next = this.next),
      this.next === null ? (lastBatch = prev) : (this.next.prev = prev),
      (this.prev = null),
      (this.next = local185),
      (local185.prev = firstBatch = this),
      (this.id = local185.id - 1));
  }
  #y() {
    if (this.linked) {
      var prev = this.prev,
        next = this.next;
      (prev === null ? (firstBatch = next) : (prev.next = next),
        next === null ? (lastBatch = prev) : (next.prev = prev),
        (this.linked = !1),
        this.#S());
    }
  }
}
function flushSync(fn) {
  var wasFlushingSync = isFlushingSync,
    previousViewBatch = viewBatch !== currentBatch ? viewBatch : null;
  isFlushingSync = !0;
  try {
    for (var result; ;) {
      if ((flushTasks(), currentBatch === null)) return result;
      currentBatch.flush();
    }
  } finally {
    ((isFlushingSync = wasFlushingSync), (viewBatch = previousViewBatch));
  }
}
function wrapSnippet() {
  try {
    svelteErrorEffectUpdateDepthExceeded();
  } catch (local191) {
    invokeErrorBoundary(local191, lastScheduledEffect);
  }
}
let dirtyEffects = null,
  eagerBlockWrites = null;
function deferIfPending(effect) {
  if ((effect.f & (EFFECT | REACTION_RAN)) !== EFFECT) return !1;
  for (var boundary = effect.b; boundary !== null; boundary = boundary.parent)
    if (boundary.is_pending) return (boundary.defer_effect(effect), !0);
  return !1;
}
function flushQueuedEffects(effects, arg125 = null) {
  var length = effects.length;
  if (length === 0) return arg125;
  for (var i = 0; i < length;) {
    var effect = effects[i++];
    if (
      !(effect.f & (DESTROYED | INERT)) &&
      !currentBatch?.is_skipped(effect) &&
      !deferIfPending(effect) &&
      isDirty(effect)
    ) {
      dirtyEffects = new Set();
      var version = writeVersion;
      if (
        (runEffectUpdate(effect),
        effect.edges === null &&
          effect.first === null &&
          effect.nodes === null &&
          effect.teardown === null &&
          effect.ac === null &&
          updateReaction(effect),
        dirtyEffects?.size > 0)
      ) {
        var previousTeardownContext = teardownContext;
        arg125 !== null && pushTeardownContext(arg125);
        var previousEagerBlockWrites = eagerBlockWrites;
        eagerBlockWrites = new Map(arg125);
        try {
          for (const local199 of dirtyEffects) {
            if (
              local199.f & (DESTROYED | INERT) ||
              currentBatch?.is_skipped(local199)
            )
              continue;
            const items = [local199];
            let parent = local199.parent;
            for (; parent !== null;)
              (dirtyEffects.has(parent) &&
                (dirtyEffects.delete(parent), items.push(parent)),
                (parent = parent.parent));
            for (let local202 = items.length - 1; local202 >= 0; local202--) {
              const local203 = items[local202];
              local203.f & (DESTROYED | INERT) ||
                currentBatch?.is_skipped(local203) ||
                runEffectUpdate(local203);
            }
          }
        } finally {
          ((eagerBlockWrites = previousEagerBlockWrites),
            dirtyEffects?.clear(),
            (teardownContext = previousTeardownContext));
        }
      }
      if (writeVersion !== version && currentBatch !== null)
        for (const [local204, local205] of currentBatch.current)
          local205.wv > version &&
            (arg125 ??= new Map()).set(local204, local205);
    }
  }
  return ((dirtyEffects = null), arg125);
}
function laterWriter(batch, source) {
  for (
    var later = batch.next;
    later !== null && (later.is_fork || !later.current.has(source));
  )
    later = later.next;
  return later;
}
function apply(arg128, config13) {
  ((arg128.v = config13.v),
    (arg128.wv = config13.wv),
    (arg128.f = config13.e ? arg128.f | ERROR_VALUE : arg128.f & ~ERROR_VALUE),
    arg128.f & DERIVED &&
      ((arg128.f |= ASSIGNED), updateDerivedStatus(arg128)));
}
function inRealWorld(fn) {
  var previousBatchValues = batchValues,
    previousViewCache = viewCache,
    previousViewBatch = viewBatch;
  batchValues = viewCache = viewBatch = null;
  try {
    fn();
  } finally {
    ((batchValues = previousBatchValues),
      (viewCache = previousViewCache),
      (viewBatch = previousViewBatch));
  }
}
function resetBranch(effect, arg132 = !1) {
  if (!(!arg132 && effect.f & BRANCH_EFFECT && effect.f & CLEAN)) {
    setSignalStatus(effect, CLEAN);
    for (var e = effect.first; e !== null;)
      (resetBranch(e, arg132), (e = e.next));
  }
}
let pendingEagerEffects = new Set(),
  isFlushingEager = !1;
function createSource(arg133, arg134) {
  var config14 = {
    f: 0,
    v: arg133,
    reactions: null,
    equals: equalsValue,
    rv: 0,
    wv: 0,
  };
  return config14;
}
function state(v, stack) {
  const source = createSource(v);
  return (pushReactionValue(source), source);
}
function mutableSource(initialValue, arg138 = !1, arg139 = !0) {
  const s = createSource(initialValue);
  return (
    arg138 || (s.equals = safeEquals),
    legacyModeFlag &&
      arg139 &&
      componentContext !== null &&
      componentContext.l !== null &&
      (componentContext.l.s ??= []).push(s),
    s
  );
}
function setNumber(arg140, arg141, arg142 = !1) {
  activeReaction !== null &&
    (!untracking || activeReaction.f & EAGER_EFFECT) &&
    isRunes() &&
    activeReaction.f & (DERIVED | BLOCK_EFFECT | ASYNC | EAGER_EFFECT) &&
    (currentSources === null || !currentSources.has(arg140)) &&
    svelteErrorStateUnsafeMutation();
  let local213 = arg142 ? storeSource(arg141) : arg141;
  return checkMutation(arg140, local213, legacyUpdates);
}
function checkMutation(arg143, arg144, arg145 = null) {
  var local214 = arg143.equals(arg144) && (arg143.f & ERROR_VALUE) === 0,
    value = batchValues?.get(arg143);
  if (
    !local214 ||
    (value !== void 0 && (value.e || !arg143.equals.call(value, arg144)))
  ) {
    var local216 = Batch.ensure();
    ((arg143.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY) &&
      executeDerived(arg143),
      local216.capture(arg143, arg144, local214, !1, arg145),
      isRunes() &&
        animationEffectOverride !== null &&
        animationEffectOverride.f & CLEAN &&
        !(animationEffectOverride.f & (BRANCH_EFFECT | ROOT_EFFECT)) &&
        (hydrating === null ? setHydrating([arg143]) : hydrating.push(arg143)));
  } else isDestroyingEffect && teardownWrite(arg143);
  return arg144;
}
function flushEagerEffects() {
  ((isFlushingEager = !1), inRealWorld(runEagerEffects));
}
function runEagerEffects() {
  for (const local217 of pendingEagerEffects) {
    local217.f & CLEAN && setSignalStatus(local217, MAYBE_DIRTY);
    let local218;
    try {
      local218 = isDirty(local217);
    } catch {
      local218 = !0;
    }
    local218 && runEffectUpdate(local217);
  }
  pendingEagerEffects.clear();
}
function increment(source) {
  setNumber(source, source.v + 1);
}
function storeSource(arg147) {
  if (
    typeof arg147 != "object" ||
    arg147 === null ||
    STATE_SYMBOL in arg147 ||
    COMPONENT_SYMBOL in arg147
  )
    return arg147;
  const prototypeOf = getPrototypeOf(arg147);
  if (prototypeOf !== objectPrototype && prototypeOf !== arrayPrototype)
    return arg147;
  var map = new Map(),
    local221 = isArray(arg147),
    state1 = state(0),
    local222 = updateVersion,
    handler92 = (fn) => {
      if (updateVersion === local222) return fn();
      var local223 = activeReaction,
        local224 = updateVersion;
      (setActiveReaction(null), setUpdateVersion(local222));
      var local225 = fn();
      return (
        setActiveReaction(local223),
        setUpdateVersion(local224),
        local225
      );
    };
  return (
    local221 && map.set("length", state(arg147.length)),
    new Proxy(arg147, {
      defineProperty(arg149, arg150, arg151) {
        (!("value" in arg151) ||
          arg151.configurable === !1 ||
          arg151.enumerable === !1 ||
          arg151.writable === !1) &&
          svelteErrorStateDescriptorsFixed();
        var value = map.get(arg150);
        return (
          value === void 0
            ? handler92(() => {
                var newSource = state(arg151.value);
                return (map.set(arg150, newSource), newSource);
              })
            : setNumber(value, arg151.value, !0),
          !0
        );
      },
      deleteProperty(arg152, arg153) {
        var value = map.get(arg153);
        if (value === void 0) {
          if (arg153 in arg152) {
            const local228 = handler92(() => state(UNINITIALIZED));
            (map.set(arg153, local228), increment(state1));
          }
        } else (setNumber(value, UNINITIALIZED), increment(state1));
        return !0;
      },
      get(arg154, arg155, arg156) {
        if (arg155 === STATE_SYMBOL) return arg147;
        var value = map.get(arg155),
          local230 = arg155 in arg154;
        if (
          (value === void 0 &&
            (!local230 || getOwnPropertyDescriptor(arg154, arg155)?.writable) &&
            ((value = handler92(() => {
              var _ = storeSource(local230 ? arg154[arg155] : UNINITIALIZED),
                state3 = state(_);
              return state3;
            })),
            map.set(arg155, value)),
          value !== void 0)
        ) {
          var local231 = get(value);
          return local231 === UNINITIALIZED ? void 0 : local231;
        }
        return Reflect.get(arg154, arg155, arg156);
      },
      getOwnPropertyDescriptor(arg157, arg158) {
        this.has?.(arg157, arg158);
        var local232 = Reflect.getOwnPropertyDescriptor(arg157, arg158),
          value = map.get(arg158);
        if (value !== void 0) {
          var local234 = get(value);
          if (local234 === UNINITIALIZED) return;
          if (local232 && "value" in local232) local232.value = local234;
          else
            return {
              enumerable: !0,
              configurable: !0,
              value: local234,
              writable: !0,
            };
        }
        return local232;
      },
      has(arg159, arg160) {
        if (arg160 === STATE_SYMBOL) return !0;
        var value = map.get(arg160),
          local236 =
            (value !== void 0 && value.v !== UNINITIALIZED) ||
            Reflect.has(arg159, arg160);
        if (
          value !== void 0 ||
          ((animationEffectOverride !== null || activeReaction !== null) &&
            (!local236 || getOwnPropertyDescriptor(arg159, arg160)?.writable))
        ) {
          value === void 0 &&
            ((value = handler92(() => {
              var local238 = local236
                  ? storeSource(arg159[arg160])
                  : UNINITIALIZED,
                _ = state(local238);
              return _;
            })),
            map.set(arg160, value));
          var local237 = get(value);
          if (local237 === UNINITIALIZED) return !1;
        }
        return local236;
      },
      set(arg161, arg162, arg163, arg164) {
        var value = map.get(arg162),
          local240 = arg162 in arg161;
        if (local221 && arg162 === "length")
          for (var _ = arg163; _ < value.v; _ += 1) {
            var local241 = map.get(_ + "");
            local241 !== void 0
              ? setNumber(local241, UNINITIALIZED)
              : _ in arg161 &&
                ((local241 = handler92(() => state(UNINITIALIZED))),
                map.set(_ + "", local241));
          }
        if (value === void 0)
          (!local240 || getOwnPropertyDescriptor(arg161, arg162)?.writable) &&
            ((value = handler92(() => state(void 0))),
            setNumber(value, storeSource(arg163)),
            map.set(arg162, value));
        else {
          local240 = value.v !== UNINITIALIZED;
          var local242 = handler92(() => storeSource(arg163));
          setNumber(value, local242);
        }
        var local243 = Reflect.getOwnPropertyDescriptor(arg161, arg162);
        if ((local243?.set && local243.set.call(arg164, arg163), !local240)) {
          if (local221 && typeof arg162 == "string") {
            var local244 = map.get("length"),
              local245 = Number(arg162);
            Number.isInteger(local245) &&
              local245 >= local244.v &&
              setNumber(local244, local245 + 1);
          }
          increment(state1);
        }
        return !0;
      },
      ownKeys(arg165) {
        get(state1);
        var filtered = Reflect.ownKeys(arg165).filter((item) => {
          var value = map.get(item);
          return value === void 0 || value.v !== UNINITIALIZED;
        });
        for (var [local247, local248] of map)
          local248.v !== UNINITIALIZED &&
            !(local247 in arg165) &&
            filtered.push(local247);
        return filtered;
      },
      setPrototypeOf() {
        svelteErrorStatePrototypeFixed();
      },
    })
  );
}
function getProxiedValue(value) {
  try {
    if (value !== null && typeof value == "object" && STATE_SYMBOL in value)
      return value[STATE_SYMBOL];
  } catch {}
  return value;
}
function is(a, b) {
  return Object.is(getProxiedValue(a), getProxiedValue(b));
}
var windowObject,
  documentObject,
  isFirefox,
  firstChildGetter,
  nextSiblingGetter;
function endDerivedChecks() {
  if (windowObject === void 0) {
    ((windowObject = window),
      (documentObject = document),
      (isFirefox = /Firefox/.test(navigator.userAgent)));
    var prototype = Element.prototype,
      local251 = Node.prototype,
      local252 = Text.prototype;
    ((firstChildGetter = getOwnPropertyDescriptor(local251, "firstChild").get),
      (nextSiblingGetter = getOwnPropertyDescriptor(
        local251,
        "nextSibling",
      ).get),
      isExtensible(prototype) &&
        ((prototype[CLASS_CACHE] = void 0),
        (prototype[ATTRIBUTES_CACHE] = null),
        (prototype[STYLE_CACHE] = void 0),
        (prototype.__e = void 0)),
      isExtensible(local252) && (local252[TEXT_CACHE] = void 0));
  }
}
function createText(arg170 = "") {
  return document.createTextNode(arg170);
}
function getFirstChild(node) {
  return firstChildGetter.call(node);
}
function getNextSibling(node) {
  return nextSiblingGetter.call(node);
}
function childNode(arg173, arg174) {
  return getFirstChild(arg173);
}
function childNodeNormalized(arg175, arg176 = !1) {
  {
    var firstChild = getFirstChild(arg175);
    return isCommentNode(firstChild) && getNodeValue(firstChild) === ""
      ? getNextSibling(firstChild)
      : firstChild;
  }
}
function firstChildNode(arg177, arg178 = !1) {
  return getFirstChild(arg177);
}
function siblingNode(arg179, arg180 = 1, arg181 = !1) {
  let local254 = arg179;
  for (; arg180--;) local254 = getNextSibling(local254);
  return local254;
}
function clearTextContent(node) {
  node.textContent = "";
}
function shouldDeferAppend() {
  if (eagerBlockWrites === null) return !1;
  var flags = animationEffectOverride.f;
  return (flags & REACTION_RAN) !== 0;
}
function createElement(tag, namespace, is) {
  return namespace == null || namespace === constantHttpWwwW3Org1999X
    ? is
      ? document.createElement(tag, {
          is: is,
        })
      : document.createElement(tag)
    : is
      ? document.createElementNS(namespace, tag, {
          is: is,
        })
      : document.createElementNS(namespace, tag);
}
function createFragment() {
  return document.createDocumentFragment();
}
function createComment(arg186 = "") {
  return document.createComment(arg186);
}
function setAttribute(arg187, arg188, arg189 = "") {
  if (arg188.startsWith("xlink:")) {
    arg187.setAttributeNS("http://www.w3.org/1999/xlink", arg188, arg189);
    return;
  }
  return arg187.setAttribute(arg188, arg189);
}
function isCommentNode(firstChild) {
  return firstChild instanceof Comment;
}
function nodeName(node) {
  return node.nodeName;
}
function getLastChild(node) {
  return node.lastChild;
}
function getParentNode(node) {
  return node.parentNode;
}
function appendChild(parent, child) {
  return parent.appendChild(child);
}
function insertBeforeNode(anchor, node) {
  anchor.before(node);
}
function removeNode(node) {
  node.remove();
}
function removeChild(parent, child) {
  return parent.removeChild(child);
}
function setNodeValue(node, value) {
  node.nodeValue = value;
}
function getNodeValue(node) {
  return node.nodeValue;
}
function setInputValue(element, value) {
  element.value = value ?? "";
}
function setInputChecked(arg206, checked) {
  arg206.checked = checked;
}
function setInputDefaultValue(arg208, defaultValue) {
  const value = arg208.value;
  ((arg208.defaultValue = defaultValue), (arg208.value = value));
}
function setInputDefaultChecked(arg210, defaultChecked) {
  const checked = arg210.checked;
  ((arg210.defaultChecked = defaultChecked), (arg210.checked = checked));
}
function getAttribute(element, name) {
  return element.getAttribute(name);
}
function removeAttribute(element, name) {
  element.removeAttribute(name);
}
function hasAttribute(element, name) {
  return element.hasAttribute(name);
}
function setInnerHtml(element, value) {
  element.innerHTML = value;
}
function cloneNode(arg220, arg221) {
  return arg220.cloneNode(arg221);
}
function importNode(node, deep) {
  return document.importNode(node, deep);
}
function addEventListener(target, type, handler, options) {
  target.addEventListener(type, handler, options);
}
function removeEventListener(target, type, handler, options) {
  target.removeEventListener(type, handler, options);
}
function styleSetProperty(element, property, value, priority) {
  element.style.setProperty(property, value, priority);
}
function styleRemoveProperty(element, property) {
  element.style.removeProperty(property);
}
function setStyleText(dom, cssText) {
  dom.style.cssText = cssText;
}
function classListToggle(element, name, force) {
  element.classList.toggle(name, force);
}
function handleError(error) {
  var effect = animationEffectOverride;
  if (effect === null) return error;
  if (!(effect.f & REACTION_RAN) && !(effect.f & EFFECT)) throw error;
  invokeErrorBoundary(error, effect);
}
function invokeErrorBoundary(error, effect) {
  if (error === config2) throw error;
  if (!(effect !== null && effect.f & DESTROYED)) {
    for (; effect !== null;) {
      if (
        effect.f & BOUNDARY_EFFECT &&
        !(effect.f & (DESTROYED | DESTROYING))
      ) {
        if (!(effect.f & REACTION_RAN)) throw error;
        try {
          effect.b.error(error);
          return;
        } catch (local259) {
          error = local259;
        }
      }
      effect = effect.parent;
    }
    throw error;
  }
}
function checkEffectContext(arg246) {
  (animationEffectOverride === null &&
    (activeReaction === null && svelteErrorEffectOrphan(),
    svelteErrorEffectInUnownedDerived()),
    isDestroyingEffect && svelteErrorEffectInTeardown());
}
function pushEffect(effect, parentEffect) {
  var parentLast = parentEffect.last;
  parentLast === null
    ? (parentEffect.last = parentEffect.first = effect)
    : ((parentLast.next = effect),
      (effect.prev = parentLast),
      (parentEffect.last = effect));
}
function createEffect(type, fn) {
  var local261 = animationEffectOverride;
  local261 !== null && local261.f & INERT && (type |= INERT);
  var moduleExports7 = {
      ctx: componentContext,
      deps: null,
      dv: null,
      edges: null,
      nodes: null,
      f: type | DIRTY | CONNECTED,
      first: null,
      fn: fn,
      last: null,
      next: null,
      parent: local261,
      b: local261 && local261.b,
      prev: null,
      teardown: null,
      wv: 0,
      ac: null,
      r: activeEffect,
    },
    local262 = moduleExports7;
  if (type & EFFECT)
    effectQueue !== null
      ? effectQueue.push(moduleExports7)
      : Batch.ensure().schedule(moduleExports7, DIRTY);
  else if (fn !== null) {
    try {
      runEffectUpdate(moduleExports7);
    } catch (local264) {
      throw (destroyEffect(moduleExports7), local264);
    }
    local262.edges === null &&
      local262.teardown === null &&
      local262.nodes === null &&
      local262.first === local262.last &&
      !(local262.f & EFFECT_PRESERVED) &&
      ((local262 = local262.first),
      type & BLOCK_EFFECT &&
        type & EFFECT_TRANSPARENT &&
        local262 !== null &&
        (local262.f |= EFFECT_TRANSPARENT));
  }
  if (
    local262 !== null &&
    ((local262.parent = local261),
    local261 !== null && pushEffect(local262, local261),
    activeReaction !== null &&
      activeReaction.f & DERIVED &&
      !(type & ROOT_EFFECT))
  ) {
    var local263 = activeReaction;
    (local263.effects ??= []).push(local262);
  }
  return moduleExports7;
}
function effectTracking() {
  return activeReaction !== null && !untracking;
}
function teardown(fn) {
  const effect = createEffect(RENDER_EFFECT, null);
  return (setSignalStatus(effect, CLEAN), (effect.teardown = fn), effect);
}
function userEffect(fn) {
  checkEffectContext();
  var flags = animationEffectOverride.f,
    defer =
      !activeReaction &&
      (flags & BRANCH_EFFECT) !== 0 &&
      componentContext !== null &&
      !componentContext.i;
  if (defer) {
    var context = componentContext;
    (context.e ??= []).push(fn);
  } else return createUserEffect(fn);
}
function createUserEffect(fn) {
  return createEffect(EFFECT | USER_EFFECT, fn);
}
function userPreEffect(fn) {
  return (checkEffectContext(), createEffect(RENDER_EFFECT | USER_EFFECT, fn));
}
function effectRoot(fn) {
  Batch.ensure();
  const local269 = createEffect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
  return () => {
    destroyEffect(local269);
  };
}
function componentRoot(fn) {
  Batch.ensure();
  const effect = createEffect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
  return (arg257 = {}) =>
    new Promise((fn) => {
      arg257.outro
        ? pauseEffectChildren(effect, () => {
            (destroyEffect(effect), fn(void 0));
          })
        : (destroyEffect(effect), fn(void 0));
    });
}
function effect(fn) {
  return createEffect(EFFECT, fn);
}
function asyncEffect(fn) {
  return createEffect(ASYNC | EFFECT_PRESERVED, fn);
}
function renderEffect(fn, flags = 0) {
  return createEffect(RENDER_EFFECT | flags, fn);
}
function templateEffect(fn, sync = [], async = [], blockers = []) {
  flatten(blockers, sync, async, (arg267) => {
    createEffect(RENDER_EFFECT, () => {
      fn(...arg267.map(get));
    });
  });
}
function block(arg268, arg269 = 0) {
  var effect = createEffect(BLOCK_EFFECT | arg269, arg268);
  return effect;
}
function managed(fn, arg271 = 0) {
  var effect = createEffect(MANAGED_EFFECT | arg271, fn);
  return effect;
}
function branch(fn) {
  return createEffect(BRANCH_EFFECT | EFFECT_PRESERVED, fn);
}
function executeEffectTeardown(effect) {
  var teardown = effect.teardown;
  if (teardown !== null) {
    const local274 = isDestroyingEffect,
      local275 = teardownVersion,
      local276 = teardownContext,
      local277 = activeReaction;
    (setIsDestroyingEffect(!0), setActiveReaction(null));
    try {
      teardown.call(null);
    } catch (local278) {
      invokeErrorBoundary(local278, effect.parent);
    } finally {
      (setIsDestroyingEffect(local274, local275),
        setTeardownContext(local276),
        setActiveReaction(local277));
    }
  }
}
function destroyEffectChildren(signal, arg275 = !1) {
  var effect = signal.first;
  for (signal.first = signal.last = null; effect !== null;) {
    abortAll(effect);
    var next = effect.next;
    (effect.f & ROOT_EFFECT
      ? (effect.parent = null)
      : destroyEffect(effect, arg275),
      (effect = next));
  }
}
function destroyBlockEffectChildren(signal) {
  for (var effect = signal.first; effect !== null;) {
    var next = effect.next;
    (effect.f & BRANCH_EFFECT || destroyEffect(effect), (effect = next));
  }
}
function destroyEffect(effect, arg278 = !0) {
  var local283 = !1;
  try {
    ((arg278 || effect.f & HEAD_EFFECT) &&
      effect.nodes !== null &&
      effect.nodes.end !== null &&
      (removeEffectDom(effect.nodes.start, effect.nodes.end), (local283 = !0)),
      (effect.f |= DESTROYING),
      destroyEffectChildren(effect, arg278 && !local283),
      removeReactions(effect));
    var local284 = effect.nodes && effect.nodes.t;
    if (local284 !== null) for (const local286 of local284) local286.stop();
    executeEffectTeardown(effect);
  } finally {
  }
  ((effect.f ^= DESTROYING), (effect.f |= DESTROYED));
  var parent = effect.parent;
  (parent !== null && parent.first !== null && updateReaction(effect),
    (effect.next =
      effect.prev =
      effect.teardown =
      effect.ctx =
      effect.deps =
      effect.dv =
      effect.edges =
      effect.fn =
      effect.nodes =
      effect.ac =
      effect.b =
      effect.r =
        null));
}
function removeEffectDom(node, end) {
  for (; node !== null;) {
    var next = node === end ? null : getNextSibling(node);
    (removeNode(node), (node = next));
  }
}
function updateReaction(reaction) {
  var parent = reaction.parent,
    prev = reaction.prev,
    next = reaction.next;
  (prev !== null && (prev.next = next),
    next !== null && (next.prev = prev),
    parent !== null &&
      (parent.first === reaction && (parent.first = next),
      parent.last === reaction && (parent.last = prev)));
}
function pauseEffectChildren(arg282, fn, arg284 = !0) {
  var items = [];
  ((arg282.f |= PAUSED), pauseChildren(arg282, items, !0));
  var handler93 = () => {
      (arg284 && destroyEffect(arg282), fn && fn());
    },
    length = items.length;
  if (length > 0) {
    var local293 = teardownContext,
      handler94 = () => {
        if (!--length) {
          var local295 = teardownContext;
          try {
            (local293 &&
              (local293.derived_cache.clear(), setTeardownContext(local293)),
              handler93());
          } finally {
            local293 && setTeardownContext(local295);
          }
        }
      };
    for (var local294 of items) local294.out(handler94);
  } else handler93();
}
function pauseChildren(effect, transitions, local) {
  if (!(effect.f & INERT)) {
    effect.f ^= INERT;
    var t = effect.nodes && effect.nodes.t;
    if (t !== null)
      for (const local300 of t)
        (local300.is_global || local) && transitions.push(local300);
    for (var child = effect.first; child !== null;) {
      var sibling = child.next;
      if (!(child.f & ROOT_EFFECT)) {
        var transparent =
          (child.f & EFFECT_TRANSPARENT) !== 0 ||
          ((child.f & BRANCH_EFFECT) !== 0 && (effect.f & BLOCK_EFFECT) !== 0);
        pauseChildren(child, transitions, transparent ? local : !1);
      }
      child = sibling;
    }
  }
}
function resumeEffect(effect) {
  ((effect.f &= ~PAUSED), resumeChildren(effect, !0));
}
function resumeChildren(effect, local) {
  if (!(effect.f & PAUSED) && effect.f & INERT) {
    ((effect.f ^= INERT),
      effect.f & CLEAN || Batch.ensure().schedule(effect, MAYBE_DIRTY));
    for (var child = effect.first; child !== null;) {
      var sibling = child.next,
        transparent =
          (child.f & EFFECT_TRANSPARENT) !== 0 ||
          (child.f & BRANCH_EFFECT) !== 0;
      (resumeChildren(child, transparent ? local : !1), (child = sibling));
    }
    var t = effect.nodes && effect.nodes.t;
    if (t !== null)
      for (const local305 of t) (local305.is_global || local) && local305.in();
  }
}
function moveEffect(effect, fragment) {
  if (effect.nodes)
    try {
      for (
        var node = effect.nodes.start, end = effect.nodes.end;
        node !== null;
      ) {
        var next = node === end ? null : getNextSibling(node);
        (appendChild(fragment, node), (node = next));
      }
    } finally {
    }
}
function autofocus(dom, value) {
  if (value) {
    const body = document.body;
    ((dom.autofocus = !0),
      queueMicroTask(() => {
        document.activeElement === body && dom.focus();
      }));
  }
}
let formResetListenerAdded = !1;
function addFormResetListener() {
  formResetListenerAdded ||
    ((formResetListenerAdded = !0),
    addEventListener(
      document,
      "reset",
      (arg295) => {
        Promise.resolve().then(() => {
          if (!arg295.defaultPrevented)
            for (const local310 of arg295.target.elements)
              local310[FORM_RESET_HANDLER]?.();
        });
      },
      {
        capture: !0,
      },
    ));
}
function withoutReactiveContext(fn) {
  var local311 = activeReaction,
    local312 = animationEffectOverride;
  (setActiveReaction(null), setAnimationEffectOverride(null));
  try {
    return fn();
  } finally {
    (setActiveReaction(local311), setAnimationEffectOverride(local312));
  }
}
function bindCheckedListener(input, arg298, arg299, arg300 = arg299) {
  input.addEventListener(arg298, () => withoutReactiveContext(arg299));
  const local313 = input[FORM_RESET_HANDLER];
  (local313
    ? (input[FORM_RESET_HANDLER] = () => {
        (local313(), arg300(!0));
      })
    : (input[FORM_RESET_HANDLER] = () => arg300(!0)),
    addFormResetListener());
}
let isDestroyingEffect = !1,
  teardownVersion = 0;
function setIsDestroyingEffect(arg301, arg302 = writeVersion) {
  ((isDestroyingEffect = arg301), (teardownVersion = arg302));
}
let config3 = {
    v: void 0,
    wv: 0,
    e: !1,
    assigned: !1,
  },
  activeReaction = null,
  untracking = !1;
function setActiveReaction(reaction) {
  activeReaction = reaction;
}
let animationEffectOverride = null;
function setAnimationEffectOverride(v) {
  animationEffectOverride = v;
}
let currentSources = null;
function pushReactionValue(value) {
  activeReaction !== null &&
    (activeReaction.f & REACTION_IS_UPDATING || activeReaction.f & DERIVED) &&
    (currentSources ??= new Set()).add(value);
}
let newDeps = null,
  skippedDeps = 0,
  hydrating = null;
function setHydrating(value) {
  hydrating = value;
}
let writeVersion = 1,
  readVersion = 0,
  updateVersion = readVersion;
function setUpdateVersion(value) {
  updateVersion = value;
}
function deferEagerEffects() {
  return ++writeVersion;
}
function versionOf(signal) {
  return batchValues === null
    ? (updateDerived(signal), signal.wv)
    : signal.f & DERIVED
      ? getView(signal).wv
      : (batchValues.get(signal) ?? signal).wv;
}
function isCurrent(deps, dv) {
  if (deps !== null) {
    for (var i = 0; i < dv.length; i++)
      if (versionOf(deps[i]) !== dv[i]) return !1;
  }
  return !0;
}
function changedSince(deps, wv, arg313 = null) {
  if (deps !== null)
    for (var i = 0; i < deps.length; i++) {
      var dep = deps[i];
      if (!(dep.f & DERIVED)) {
        if (versionOf(dep) > wv) return !0;
        continue;
      }
      var run = dep;
      if (
        (batchValues === null ? updateDerived(dep) : (run = getView(dep)),
        run.wv > wv)
      ) {
        var assigned = run === dep ? (dep.f & ASSIGNED) !== 0 : !("dv" in run);
        if (assigned) return !0;
        if (arg313 === null) arg313 = new Set();
        else if (arg313.has(run)) continue;
        if (changedSince(run.deps, wv, arg313)) return !0;
        arg313.add(run);
      }
    }
  return !1;
}
function runOf(reaction) {
  return (
    ((reaction.f & (BLOCK_EFFECT | ASYNC)) !== 0 &&
      viewBatch?.get_record(reaction)) ||
    reaction
  );
}
function isDirty(reaction) {
  var flags = reaction.f;
  if (!(flags & (DIRTY | MAYBE_DIRTY))) return !1;
  if (flags & ASSIGNED) {
    if (changedSince(reaction.deps, reaction.wv)) return !0;
  } else {
    if (flags & DIRTY) return !0;
    var run = runOf(reaction),
      deps = run.deps,
      dv = run.dv;
    if (dv === null) return !0;
    if (batchValues === null)
      for (var i = 0, length = dv.length; i < length; i++) {
        var dependency = deps[i];
        if ((updateDerived(dependency), dependency.wv !== dv[i])) return !0;
      }
    else if (!isCurrent(deps, dv)) return !0;
  }
  return (flags & CONNECTED && setSignalStatus(reaction, CLEAN), !1);
}
function schedulePossibleEffectSelfInvalidation(value, effect, arg318 = !0) {
  var reactions = value.reactions;
  if (
    reactions !== null &&
    !(currentSources !== null && currentSources.has(value))
  )
    for (var i = 0; i < reactions.length; i++) {
      var reaction = reactions[i];
      reaction.f & DERIVED
        ? schedulePossibleEffectSelfInvalidation(reaction, effect, !1)
        : effect === reaction &&
          currentBatch.schedule(reaction, arg318 ? DIRTY : MAYBE_DIRTY);
    }
}
let abortControllerStack = null;
function abortSignal(controller) {
  controller && withoutReactiveContext(() => controller.abort(STALE_REACTION));
}
function abortRecord(reaction, record, arg322 = !1) {
  if (record?.ac) {
    for (var b = firstBatch; b !== null; b = b.next)
      if (
        b.records?.get(reaction) === record &&
        !(arg322 && (b === viewBatch || supersedes(currentBatch, b)))
      )
        return;
    (abortSignal(record.ac), (record.ac = null));
  }
}
function abortReplaced(reaction, flags) {
  var batch = currentBatch,
    isDerived = (flags & DERIVED) !== 0;
  if (!(isDerived && isDestroyingEffect)) {
    var real = batch === null || !batch.is_fork;
    (abortRecord(reaction, viewBatch?.records?.get(reaction), !0),
      (isDerived
        ? batchValues === null || (real && isOutdated(reaction))
        : real) && abortSignal(reaction.ac));
    for (var b = firstBatch; b !== null; b = b.next)
      supersedes(batch, b) &&
        abortRecord(reaction, b.records?.get(reaction), !0);
  }
}
function setGlobalSignal(reaction) {
  (abortSignal(reaction.ac), (reaction.ac = abortControllerStack));
}
function isOutdated({ deps: deps, dv: dv }) {
  return dv === null || dv.some((item, index) => deps[index].wv !== item);
}
function supersedes(batch, other) {
  return (
    batch !== null &&
    !batch.is_fork &&
    !other.is_fork &&
    other.id < batch.id &&
    (batchValues === null ||
      other.previous.size === 0 ||
      batch.folded.includes(other))
  );
}
function abortAll(reaction) {
  if (!(reaction.f & HAS_ABORT_CONTROLLER)) return !1;
  ((reaction.f ^= HAS_ABORT_CONTROLLER),
    abortSignal(reaction.ac),
    (reaction.ac = null));
  for (var b = firstBatch; b !== null; b = b.next) {
    var record = b.records?.get(reaction);
    record?.ac && (abortSignal(record.ac), (record.ac = null));
  }
  return !0;
}
function isRecordedEffect(flags) {
  return !(flags & ASYNC) &&
    (flags & (BLOCK_EFFECT | REACTION_RAN)) !== (BLOCK_EFFECT | REACTION_RAN)
    ? !1
    : viewBatch !== null && viewBatch === currentBatch;
}
function updateEffect(effect) {
  const local336 = currentBatch;
  var local337 = newDeps,
    local338 = skippedDeps,
    local339 = hydrating,
    local340 = activeReaction,
    local341 = currentSources,
    local342 = componentContext,
    previousEffect = untracking,
    previousComponentFn = updateVersion,
    local345 = effect.f;
  ((newDeps = null),
    (skippedDeps = 0),
    (hydrating = null),
    (activeReaction = local345 & (BRANCH_EFFECT | ROOT_EFFECT) ? null : effect),
    (currentSources = null),
    setComponentContext(effect.ctx),
    (untracking = !1),
    (updateVersion = ++readVersion));
  var previousStack = abortControllerStack;
  ((abortControllerStack = null),
    local345 & HAS_ABORT_CONTROLLER && abortReplaced(effect, local345));
  try {
    effect.f |= REACTION_IS_UPDATING;
    var local347 = effect.fn,
      _ = local347();
    if (
      ((effect.f |= REACTION_RAN),
      updateDependencies(effect, local345, _, !1),
      isRunes() &&
        hydrating !== null &&
        !untracking &&
        (newDeps !== null || skippedDeps > 0) &&
        !(effect.f & (DERIVED | MAYBE_DIRTY | DIRTY)))
    )
      for (var local348 = 0; local348 < hydrating.length; local348++)
        schedulePossibleEffectSelfInvalidation(hydrating[local348], effect);
    if (local340 !== null && local340 !== effect) {
      if ((readVersion++, local340.deps !== null))
        for (let local351 = 0; local351 < local338; local351 += 1)
          local340.deps[local351].rv = readVersion;
      if (local337 !== null)
        for (const local352 of local337) local352.rv = readVersion;
      hydrating !== null &&
        (local339 === null
          ? (local339 = hydrating)
          : local339.push(...hydrating));
    }
    return _;
  } catch (local353) {
    var local349 = local353;
    try {
      local349 = handleError(local353);
    } finally {
      updateDependencies(effect, local345, local349, local349 === local353);
    }
    return local349;
  } finally {
    var signal = abortControllerStack?.signal;
    (local336 !== null &&
      signal !== void 0 &&
      signal.addEventListener("abort", () => {
        if (currentBatch !== null) {
          const local354 = mergeTarget(local336);
          local354 !== currentBatch &&
            local354.linked &&
            !local354.is_fork &&
            currentBatch.merge_requests.add(local354);
        }
      }),
      (effect.f ^= REACTION_IS_UPDATING),
      (newDeps = local337),
      (skippedDeps = local338),
      (hydrating = local339),
      (activeReaction = local340),
      (currentSources = local341),
      setComponentContext(local342),
      (untracking = previousEffect),
      (updateVersion = previousComponentFn),
      (abortControllerStack = previousStack));
  }
}
function updateDependencies(reaction, flags, value, error) {
  var deps = reaction.deps,
    length = skippedDeps + (newDeps === null ? 0 : newDeps.length),
    dv = reaction.dv;
  if (reaction.f & DESTROYED) {
    abortSignal(abortControllerStack);
    return;
  }
  if (
    (abortControllerStack !== null &&
      !(reaction.f & HAS_ABORT_CONTROLLER) &&
      (abortSignal(abortControllerStack), (abortControllerStack = null)),
    flags & DERIVED && isDestroyingEffect)
  ) {
    for (var wv = 0, j = 0; j < length; j++) {
      var dep = j < skippedDeps ? deps[j] : newDeps[j - skippedDeps];
      wv = Math.max(wv, teardownVersionOf(dep));
    }
    config3 = {
      v: value,
      wv: wv,
      e: error,
      assigned: (flags & ASSIGNED) !== 0,
    };
    return;
  }
  if (
    (flags & DERIVED &&
      batchValues === null &&
      firstBatch !== null &&
      firstBatch.next !== null &&
      ev(reaction, flags),
    newDeps === null &&
      batchValues === null &&
      dv !== null &&
      length === deps?.length &&
      reaction.edges === deps &&
      !(flags & (BLOCK_EFFECT | ASYNC)))
  ) {
    for (var i = 0; i < length; i++) dv[i] = deps[i].wv;
    (dv.length !== length && (dv.length = length),
      flags & DERIVED && setDerivedValue(reaction, value, error),
      (reaction.ac || abortControllerStack) && setGlobalSignal(reaction));
    return;
  }
  updateRecord(reaction, flags, length, value, error);
}
function setDerivedValue(derived, value, error) {
  var flags = derived.f & ~ASSIGNED;
  ((error || flags & ERROR_VALUE || !derived.equals(value)) &&
    ((derived.v = value),
    (derived.wv = deferEagerEffects()),
    (flags = error ? flags | ERROR_VALUE : flags & ~ERROR_VALUE)),
    (derived.f = flags),
    updateDerivedStatus(derived));
}
function updateRecord(reaction, flags, length, value, error) {
  var shouldRecord = isRecordedEffect(flags);
  if (batchValues !== null && flags & DERIVED) {
    var written = batchValues.get(reaction);
    written !== void 0 && written.wv !== reaction.wv && (shouldRecord = !0);
  }
  var deps = reaction.deps,
    read = deps;
  (newDeps !== null || skippedDeps !== deps?.length) &&
    (read =
      skippedDeps === 0
        ? newDeps
        : deps.slice(0, skippedDeps).concat(newDeps ?? []));
  for (
    var dv =
        !shouldRecord && batchValues === null && reaction.dv !== null
          ? reaction.dv
          : [],
      i = 0;
    i < length;
    i++
  ) {
    var dep = read[i];
    ((dv[i] = seenVersion(dep)),
      batchValues !== null &&
        flags & DERIVED &&
        (dv[i] !== dep.wv || (dep.f & (DERIVED | CLEAN)) === DERIVED) &&
        (shouldRecord = !0));
  }
  (dv.length !== length && (dv.length = length),
    !shouldRecord &&
      batchValues !== null &&
      flags & DERIVED &&
      ev(reaction, flags));
  var keep = shouldRecord || hasBatchRecord(reaction),
    tracking = effectTracking() && (reaction.f & CONNECTED) !== 0,
    edges = reaction.edges;
  if (keep && edges !== null) {
    if (newDeps !== null) {
      reaction.edges = edges = edges.slice();
      for (dep of newDeps)
        arrayIncludes.call(edges, dep) ||
          (edges.push(dep), tracking && (dep.reactions ??= []).push(reaction));
    }
  } else {
    if (edges === deps) {
      if (edges !== null)
        for (i = skippedDeps; i < edges.length; i++)
          removeReaction(reaction, edges[i]);
      if (tracking && newDeps !== null)
        for (dep of newDeps) (dep.reactions ??= []).push(reaction);
    } else {
      var added = new Set(read);
      for (dep of edges) added.delete(dep) || removeReaction(reaction, dep);
      if (tracking) for (dep of added) (dep.reactions ??= []).push(reaction);
    }
    reaction.edges = read;
  }
  if (shouldRecord) {
    var b = viewBatch;
    (b.records ??= new Map()).set(
      reaction,
      flags & DERIVED
        ? {
            deps: read,
            dv: dv,
            v: value,
            e: error,
            wv: derivedVersion(reaction, b, value, error),
            ac: abortControllerStack,
          }
        : {
            deps: read,
            dv: dv,
            ac: abortControllerStack,
          },
    );
  } else
    ((reaction.deps = read),
      (reaction.dv = dv),
      (reaction.ac || abortControllerStack) && setGlobalSignal(reaction),
      flags & DERIVED &&
        (setDerivedValue(reaction, value, error),
        viewBatch?.records?.delete(reaction)));
}
function ev(reaction, flags) {
  var local374 = reaction.dv;
  if (!(local374 === null || local374.length === 0 || flags & ASSIGNED)) {
    for (
      var local375,
        local376 = reaction.ac,
        local377 =
          local376 !== null &&
          currentBatch !== null &&
          currentBatch.is_fork &&
          !local376.signal.aborted,
        local378 = firstBatch;
      local378 !== null;
      local378 = local378.next
    )
      local378 !== viewBatch &&
        !local378.records?.has(reaction) &&
        (local376 === null || local377 || supersedes(currentBatch, local378)) &&
        ((local375 ??= {
          deps: reaction.deps,
          dv: local374.slice(),
          v: reaction.v,
          wv: reaction.wv,
          e: (flags & ERROR_VALUE) !== 0,
        }),
        (local378.records ??= new Map()).set(reaction, local375));
    local377 &&
      local375 !== void 0 &&
      ((local375.ac = local376), (reaction.ac = null));
  }
}
function seenVersion(signal) {
  if (batchValues === null) return signal.wv;
  if (signal.f & DERIVED) {
    var cache = viewCache;
    return cache.get(signal)?.wv ?? -1;
  }
  return (batchValues.get(signal) ?? signal).wv;
}
function derivedVersion(derived, batch, value, error) {
  if (!error) {
    var previous = batch.get_record(derived);
    if (
      previous !== void 0 &&
      !previous.e &&
      derived.equals.call(previous, value)
    )
      return previous.wv;
    if (!(derived.f & ERROR_VALUE) && derived.equals(value)) return derived.wv;
  }
  return deferEagerEffects();
}
function promoteRecord(reaction, record) {
  if (
    ((reaction.deps = record.deps),
    (reaction.dv = reaction.f & DERIVED ? record.dv.slice() : record.dv),
    reaction.f & DERIVED)
  ) {
    var derived = reaction;
    ((derived.v = record.v),
      (derived.wv = record.wv),
      (derived.f =
        (record.e ? derived.f | ERROR_VALUE : derived.f & ~ERROR_VALUE) &
        ~ASSIGNED),
      updateDerivedStatus(derived));
  }
  (abortSignal(reaction.ac),
    (reaction.ac = record.ac ?? null),
    (record.ac = null));
}
function hasBatchRecord(reaction) {
  for (var batch = firstBatch; batch !== null; batch = batch.next)
    if (batch.records?.has(reaction)) return !0;
  return !1;
}
function pruneEdges(effect) {
  var edges = effect.edges,
    deps = effect.deps;
  if (!(edges === deps || hasBatchRecord(effect))) {
    for (var dep of edges)
      (deps === null || !arrayIncludes.call(deps, dep)) &&
        removeReaction(effect, dep);
    effect.edges = deps;
  }
}
function addReaction(signal, reaction) {
  var reactions = (signal.reactions ??= []);
  arrayIncludes.call(reactions, reaction) || reactions.push(reaction);
}
function removeReaction(signal, dependency) {
  let reactions = dependency.reactions;
  if (reactions !== null) {
    var index = arrayIndexOf.call(reactions, signal);
    if (index !== -1) {
      var newLength = reactions.length - 1;
      newLength === 0
        ? (reactions = dependency.reactions = null)
        : ((reactions[index] = reactions[newLength]), reactions.pop());
    }
  }
  if (
    reactions === null &&
    dependency.f & DERIVED &&
    (newDeps === null || !arrayIncludes.call(newDeps, dependency))
  ) {
    var derived = dependency;
    if (
      (derived.f & CONNECTED && (derived.f ^= CONNECTED),
      derived.v !== UNINITIALIZED && updateDerivedStatus(derived),
      abortAll(derived))
    ) {
      (setSignalStatus(derived, DIRTY), (derived.dv = null));
      for (var b = firstBatch; b !== null; b = b.next)
        b.records?.delete(derived);
      viewCache?.delete(derived);
    }
    (freezeDerivedEffects(derived), removeReactions(derived));
  }
}
function removeReactions(signal) {
  var dependencies = signal.edges;
  if (dependencies !== null)
    for (var i = 0; i < dependencies.length; i++)
      removeReaction(signal, dependencies[i]);
}
function runEffectUpdate(arg363) {
  var local394 = arg363.f;
  if (!(local394 & DESTROYED)) {
    setSignalStatus(arg363, CLEAN);
    var local395 = animationEffectOverride;
    animationEffectOverride = arg363;
    try {
      (local394 & (BLOCK_EFFECT | MANAGED_EFFECT)
        ? destroyBlockEffectChildren(arg363)
        : destroyEffectChildren(arg363),
        executeEffectTeardown(arg363));
      var local396 = updateEffect(arg363);
      ((arg363.teardown = typeof local396 == "function" ? local396 : null),
        (arg363.wv = writeVersion));
      var local397;
      devMode && tracingModeFlag && arg363.f & DIRTY && arg363.edges;
    } finally {
      animationEffectOverride = local395;
    }
  }
}
async function save() {
  (await Promise.resolve(), flushSync());
}
function get(arg364) {
  var local398 = arg364.f,
    local399 = (local398 & DERIVED) !== 0,
    local400 = null;
  if (activeReaction !== null && !untracking) {
    var local401 =
      animationEffectOverride !== null &&
      (animationEffectOverride.f & DESTROYED) !== 0;
    if (!local401 && (currentSources === null || !currentSources.has(arg364))) {
      var deps = activeReaction.deps;
      if (activeReaction.f & REACTION_IS_UPDATING)
        arg364.rv < readVersion &&
          ((arg364.rv = readVersion),
          newDeps === null && deps !== null && deps[skippedDeps] === arg364
            ? skippedDeps++
            : newDeps === null
              ? (newDeps = [arg364])
              : newDeps.push(arg364));
      else {
        local400 = activeReaction;
        var edges = activeReaction.edges;
        ((edges === null || !arrayIncludes.call(edges, arg364)) &&
          (activeReaction.edges =
            edges === null ? [arg364] : [...edges, arg364]),
          addReaction(arg364, activeReaction));
      }
    }
  }
  if (isDestroyingEffect) {
    var local404 = teardownView(arg364);
    if (local404 !== void 0) {
      if (local404.e) throw local404.v;
      return local404.v;
    }
  }
  var local405;
  if (local399) {
    var local406 = arg364,
      local407 =
        (local406.f & CONNECTED) === 0 &&
        !untracking &&
        activeReaction !== null &&
        (activeReaction.f & CONNECTED) !== 0,
      local408 = (local406.f & REACTION_RAN) === 0;
    (local407 && (local406.f |= CONNECTED),
      batchValues !== null
        ? (local405 = getView(local406))
        : updateDerived(local406),
      local407 &&
        !local408 &&
        (unfreezeDerivedEffects(local406), reconnect(local406)));
  } else batchValues !== null && (local405 = batchValues.get(arg364));
  if (
    (local400 !== null &&
      recordLateRead(
        local400,
        arg364,
        local405 === void 0 ? arg364.wv : local405.wv,
      ),
    local405 !== void 0 && local405 !== arg364)
  ) {
    if (local405.e) throw local405.v;
    return local405.v;
  }
  if (arg364.f & ERROR_VALUE) throw arg364.v;
  return arg364.v;
}
function recordLateRead(reaction, signal, version) {
  var run = runOf(reaction),
    deps = run.deps;
  run.dv !== null &&
    (deps === null || !arrayIncludes.call(deps, signal)) &&
    ((run.deps = deps === null ? [signal] : [...deps, signal]),
    run.dv.push(version));
}
function reconnect(derived) {
  if (((derived.f |= CONNECTED), derived.edges !== null))
    for (const local411 of derived.edges)
      (addReaction(local411, derived),
        local411.f & DERIVED &&
          !(local411.f & CONNECTED) &&
          (unfreezeDerivedEffects(local411), reconnect(local411)));
}
function teardownView(signal) {
  var local412 =
    signal.wv > teardownVersion
      ? void 0
      : teardownContext?.reverted_values.get(signal);
  if (!(signal.f & DERIVED)) return local412;
  var local413 = signal,
    derived_cache = (teardownContext ?? pushTeardownContext()).derived_cache,
    value = derived_cache.get(local413);
  if (value !== void 0) return value;
  var local416 = local412 ?? batchValues?.get(local413),
    local417 =
      local416 === void 0 ? (local413.f & ASSIGNED) !== 0 : local416.assigned,
    local418 = local416 === void 0 && !local417 ? local413.dv : null,
    local419 = local413.deps ?? [],
    local420 = local417 || local418 !== null,
    local421 = local418?.length ?? local419.length;
  local416 ??= {
    v: local413.v,
    wv: local413.wv,
    e: (local413.f & ERROR_VALUE) !== 0,
    assigned: (local413.f & ASSIGNED) !== 0,
  };
  for (var local422 = 0; local420 && local422 < local421; local422++) {
    var local423 = teardownVersionOf(local419[local422]);
    local420 =
      local418 === null
        ? local423 <= local416.wv
        : local423 === local418[local422];
  }
  return (
    local420
      ? (value = local416)
      : (executeDerived(local413),
        (value = config3),
        local416.wv < value.wv &&
          !local416.e &&
          !value.e &&
          local413.equals.call(local416, value.v) &&
          (value.wv = local416.wv)),
    derived_cache.set(local413, value),
    value
  );
}
function teardownVersionOf(signal) {
  return (teardownView(signal) ?? batchValues?.get(signal) ?? signal).wv;
}
function captureStoreBinding(fn) {
  var previousIsStoreBinding = untracking;
  try {
    return ((untracking = !0), fn());
  } finally {
    untracking = previousIsStoreBinding;
  }
}
function deepReadState(value) {
  if (!(typeof value != "object" || !value || value instanceof EventTarget)) {
    if (STATE_SYMBOL in value) deepRead(value);
    else if (!Array.isArray(value))
      for (let local425 in value) {
        const local426 = value[local425];
        typeof local426 == "object" &&
          local426 &&
          STATE_SYMBOL in local426 &&
          deepRead(local426);
      }
  }
}
function deepRead(value, arg374 = new Set()) {
  if (
    typeof value == "object" &&
    value !== null &&
    !(value instanceof EventTarget) &&
    !arg374.has(value)
  ) {
    (arg374.add(value), value instanceof Date && value.getTime());
    for (let local428 in value)
      try {
        deepRead(value[local428], arg374);
      } catch {}
    const prototypeOf = getPrototypeOf(value);
    if (
      prototypeOf !== Object.prototype &&
      prototypeOf !== Array.prototype &&
      prototypeOf !== Map.prototype &&
      prototypeOf !== Set.prototype &&
      prototypeOf !== Date.prototype
    ) {
      const local429 = id(prototypeOf);
      for (let local430 in local429) {
        const local431 = local429[local430].get;
        if (local431)
          try {
            local431.call(value);
          } catch {}
      }
    }
  }
}
function isCaptureEvent(name) {
  return (
    name.endsWith("capture") &&
    name !== "gotpointercapture" &&
    name !== "lostpointercapture"
  );
}
const PASSIVE_EVENTS = [
  "beforeinput",
  "click",
  "change",
  "dblclick",
  "contextmenu",
  "focusin",
  "focusout",
  "input",
  "keydown",
  "keyup",
  "mousedown",
  "mousemove",
  "mouseout",
  "mouseover",
  "mouseup",
  "pointerdown",
  "pointermove",
  "pointerout",
  "pointerover",
  "pointerup",
  "touchend",
  "touchmove",
  "touchstart",
];
function isPassiveEvent(name) {
  return PASSIVE_EVENTS.includes(name);
}
const moduleExports = {
  formnovalidate: "formNoValidate",
  ismap: "isMap",
  nomodule: "noModule",
  playsinline: "playsInline",
  readonly: "readOnly",
  defaultvalue: "defaultValue",
  defaultchecked: "defaultChecked",
  srcobject: "srcObject",
  novalidate: "noValidate",
  allowfullscreen: "allowFullscreen",
  disablepictureinpicture: "disablePictureInPicture",
  disableremoteplayback: "disableRemotePlayback",
};
function normalizeEventName(arg377) {
  return ((arg377 = arg377.toLowerCase()), moduleExports[arg377] ?? arg377);
}
const touchEventTypes = ["touchstart", "touchmove"];
function isDelegatedEvent(arg378) {
  return touchEventTypes.includes(arg378);
}
const eventsSymbol = Symbol("events"),
  propagationStoppedSymbol = Symbol("propagation stopped at"),
  delegatedEvents = new Set(),
  delegationListeners = new Set();
function listenToEvent(items, element, handler100, arg382 = {}) {
  function eventHandler2(...arg383) {
    var local432 = arg383[0];
    if (
      (arg382.capture || handleEventPropagation.call(element, local432),
      arg382.capture || local432[propagationStoppedSymbol] !== element)
    )
      return withoutReactiveContext(() => handler100?.call(this, local432));
  }
  return (
    items.startsWith("pointer") ||
    items.startsWith("touch") ||
    items === "wheel"
      ? ((eventHandler2.__removed = !1),
        queueMicroTask(() => {
          eventHandler2.__removed ||
            addEventListener(element, items, eventHandler2, arg382);
        }))
      : addEventListener(element, items, eventHandler2, arg382),
    eventHandler2
  );
}
function eventHandler(arg384, arg385, arg386, capture, passive) {
  var config15 = {
      capture: capture,
      passive: passive,
    },
    local433 = listenToEvent(arg384, arg385, arg386, config15);
  (arg385 === document.body ||
    arg385 === window ||
    arg385 === document ||
    arg385 instanceof HTMLMediaElement) &&
    teardown(() => {
      ((local433.__removed = !0),
        removeEventListener(arg385, arg384, local433, config15));
    });
}
function eventDirective(items, arg390, arg391) {
  (arg390[eventsSymbol] ??= {})[items] = arg391;
}
function delegateEvents(arg392) {
  for (var local434 = 0; local434 < arg392.length; local434++)
    delegatedEvents.add(arg392[local434]);
  for (var local435 of delegationListeners) local435(arg392);
}
const delegationCounts = new Map();
function listenToDelegatedEvents(target) {
  var registeredEvents = new Set(),
    handler95 = (arg394) => {
      for (var local437 = 0; local437 < arg394.length; local437++) {
        var local438 = arg394[local437];
        if (!registeredEvents.has(local438)) {
          registeredEvents.add(local438);
          var local439 = isDelegatedEvent(local438);
          for (const local442 of [target, document]) {
            var value = delegationCounts.get(local442);
            value === void 0 &&
              ((value = new Map()), delegationCounts.set(local442, value));
            var local441 = value.get(local438);
            local441 === void 0
              ? (local442.addEventListener(local438, handleEventPropagation, {
                  passive: local439,
                }),
                value.set(local438, 1))
              : value.set(local438, local441 + 1);
          }
        }
      }
    };
  return (
    handler95(js(delegatedEvents)),
    delegationListeners.add(handler95),
    () => {
      for (var local443 of registeredEvents)
        for (const local446 of [target, document]) {
          var value = delegationCounts.get(local446),
            local445 = value.get(local443);
          --local445 == 0
            ? (local446.removeEventListener(local443, handleEventPropagation),
              value.delete(local443),
              value.size === 0 && delegationCounts.delete(local446))
            : value.set(local443, local445);
        }
      delegationListeners.delete(handler95);
    }
  );
}
let currentEvent = null,
  handlingEvent = !1;
function handleEventPropagation(event) {
  var handlerElement = this,
    wasStopped = event.cancelBubble;
  if (!(wasStopped && event[propagationStoppedSymbol] === handlerElement)) {
    wasStopped || delete event[propagationStoppedSymbol];
    var ownerDocument = handlerElement.ownerDocument,
      eventName = event.type,
      path = event.composedPath?.() || [],
      currentTarget = path[0] || event.target;
    ((currentEvent = event),
      handlingEvent ||
        ((handlingEvent = !0),
        setTimeout(() => {
          ((handlingEvent = !1), (currentEvent = null));
        })));
    var pathIdx = 0,
      handledAt = currentEvent === event && event[eventsSymbol];
    if (handledAt) {
      var atIdx = path.indexOf(handledAt);
      if (
        atIdx !== -1 &&
        (handlerElement === document || handlerElement === window)
      ) {
        event[eventsSymbol] = handlerElement;
        return;
      }
      var handlerIdx = path.indexOf(handlerElement);
      if (handlerIdx === -1) return;
      atIdx <= handlerIdx && (pathIdx = atIdx);
    }
    if (
      ((currentTarget = path[pathIdx] || event.target),
      currentTarget !== handlerElement)
    ) {
      defineProperty(event, "currentTarget", {
        configurable: !0,
        get() {
          return currentTarget || ownerDocument;
        },
      });
      var previousReaction = activeReaction,
        previousEffect = animationEffectOverride;
      (setActiveReaction(null), setAnimationEffectOverride(null));
      try {
        for (
          var throwError, otherErrors = [];
          currentTarget !== null && currentTarget !== handlerElement;
        ) {
          try {
            var delegated = currentTarget[eventsSymbol]?.[eventName];
            delegated != null &&
              (!currentTarget.disabled || event.target === currentTarget) &&
              delegated.call(currentTarget, event);
          } catch (local461) {
            throwError ? otherErrors.push(local461) : (throwError = local461);
          }
          if (event.cancelBubble) {
            wasStopped || (event[propagationStoppedSymbol] = handlerElement);
            break;
          }
          (pathIdx++,
            (currentTarget = pathIdx < path.length ? path[pathIdx] : null));
        }
        if (throwError) {
          for (let local462 of otherErrors)
            queueMicrotask(() => {
              throw local462;
            });
          throw throwError;
        }
      } finally {
        ((event[eventsSymbol] = handlerElement),
          delete event.currentTarget,
          setActiveReaction(previousReaction),
          setAnimationEffectOverride(previousEffect));
      }
    }
  }
}
const policy =
  globalThis?.window?.trustedTypes &&
  globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    createHTML: (arg396) => arg396,
  });
function createTrustedHtml(arg397) {
  return policy?.createHTML(arg397) ?? arg397;
}
function createFragmentFromHtml(html) {
  var elem = createElement("template");
  return (
    setInnerHtml(elem, createTrustedHtml(html.replaceAll("<!>", "<!---->"))),
    elem.content
  );
}
function assignNodes(start, end) {
  var effect = animationEffectOverride;
  effect.nodes === null &&
    (effect.nodes = {
      start: start,
      end: end,
      a: null,
      t: null,
    });
}
function template(elements, expressions) {
  var local465 = (expressions & TEMPLATE_FRAGMENT) !== 0,
    local466 = (expressions & TEMPLATE_USE_IMPORT_NODE) !== 0,
    local467,
    local468 = !elements.startsWith("<!>");
  return () => {
    local467 === void 0 &&
      ((local467 = createFragmentFromHtml(
        local468 ? elements : "<!>" + elements,
      )),
      local465 || (local467 = getFirstChild(local467)));
    var local469 =
      local466 || isFirefox
        ? importNode(local467, !0)
        : cloneNode(local467, !0);
    if (local465) {
      var firstChild = getFirstChild(local469),
        lastChild = getLastChild(local469);
      assignNodes(firstChild, lastChild);
    } else assignNodes(local469, local469);
    return local469;
  };
}
function fromNamespace(content, flags, arg405 = "svg") {
  var local472 = !content.startsWith("<!>"),
    local473 = `<${arg405}>${local472 ? content : "<!>" + content}</${arg405}>`,
    local474;
  return () => {
    if (!local474) {
      var fragmentFromHtml = createFragmentFromHtml(local473),
        firstChild = getFirstChild(fragmentFromHtml);
      local474 = getFirstChild(firstChild);
    }
    var local477 = cloneNode(local474, !0);
    return (assignNodes(local477, local477), local477);
  };
}
function fromSvg(content, flags) {
  return fromNamespace(content, flags, "svg");
}
function textNode(arg408 = "") {
  {
    var local478 = createText(arg408 + "");
    return (assignNodes(local478, local478), local478);
  }
}
function empty() {
  var fragment = createFragment(),
    comment = createComment(""),
    local481 = createText();
  return (
    appendChild(fragment, comment),
    appendChild(fragment, local481),
    assignNodes(comment, local481),
    fragment
  );
}
function appendNode(arg409, arg410) {
  arg409 !== null && insertBeforeNode(arg409, arg410);
}
function assignLocations(fn) {
  let local482 = 0,
    source = createSource(0),
    local484;
  return () => {
    effectTracking() &&
      (get(source),
      renderEffect(
        () => (
          local482 === 0 &&
            (local484 = captureStoreBinding(() => fn(() => increment(source)))),
          (local482 += 1),
          () => {
            queueMicroTask(() => {
              ((local482 -= 1),
                local482 === 0 &&
                  (local484?.(), (local484 = void 0), increment(source)));
            });
          }
        ),
      ));
  };
}
var transparentBlockFlags = EFFECT_TRANSPARENT | EFFECT_PRESERVED;
function boundary(node, props, children, transformError) {
  new Class22(node, props, children, transformError);
}
class Class22 {
  parent;
  is_pending = !1;
  transform_error;
  #t;
  #s = null;
  #e;
  #l;
  #a;
  #i = null;
  #n = null;
  #r = null;
  #u = null;
  #f = 0;
  #d = !1;
  #h = [];
  #o = new Map();
  #v = null;
  #w = assignLocations(
    () => (
      (this.#v = createSource(this.#f)),
      () => {
        this.#v = null;
      }
    ),
  );
  constructor(arg416, arg417, arg418, arg419) {
    ((this.#t = arg416),
      (this.#e = arg417),
      (this.#l = (arg420) => {
        var local485 = animationEffectOverride;
        ((local485.b = this), (local485.f |= BOUNDARY_EFFECT), arg418(arg420));
      }),
      (this.parent = animationEffectOverride.b),
      (this.transform_error =
        arg419 ?? this.parent?.transform_error ?? ((arg421) => arg421)),
      (this.#a = block(() => {
        this.#b();
      }, transparentBlockFlags)));
  }
  #k() {
    try {
      this.#i = branch(() => this.#l(this.#t));
    } catch (local486) {
      this.error(local486);
    }
  }
  #x(arg422) {
    const failed = this.#e.failed,
      { reset: local488, invoke_onerror: local489 } = this.#g(arg422);
    (queueMicroTask(local489),
      failed &&
        (this.#r = branch(() => {
          failed(
            this.#t,
            () => arg422,
            () => local488,
          );
        })));
  }
  #g(arg423) {
    var local490 = !1,
      local491 = !1;
    const handler96 = () => {
      if (!this.#c()) {
        if (local490) {
          svelteWarningSvelteBoundaryResetNoop();
          return;
        }
        ((local490 = !0),
          local491 && svelteErrorSvelteBoundaryResetOnerror(),
          this.#r !== null &&
            pauseEffectChildren(this.#r, () => {
              this.#r = null;
            }),
          this.#m(() => {
            this.#b();
          }));
      }
    };
    return {
      reset: handler96,
      invoke_onerror: () => {
        if (!this.#c())
          try {
            ((local491 = !0),
              this.#e.onerror?.(arg423, handler96),
              (local491 = !1));
          } catch (local492) {
            invokeErrorBoundary(local492, this.#a && this.#a.parent);
          }
      },
    };
  }
  #c() {
    return (this.#a.f & (DESTROYED | DESTROYING)) !== 0;
  }
  #p() {
    const pending = this.#e.pending;
    pending &&
      ((this.is_pending = !0),
      (this.#n = branch(() => pending(this.#t))),
      queueMicroTask(() => {
        if (!this.#c())
          try {
            var local494 = (this.#u = createFragment()),
              local495 = createText();
            (appendChild(local494, local495),
              (this.#i = this.#m(() => {
                try {
                  return branch(() => this.#l(local495));
                } catch (local496) {
                  try {
                    this.error(local496);
                  } catch (local497) {
                    invokeErrorBoundary(local497, this.#a.parent);
                  }
                  return null;
                }
              })),
              this.#i !== null &&
                this.#o.size === 0 &&
                ((this.is_pending = !1),
                insertBeforeNode(this.#t, local494),
                (this.#u = null),
                pauseEffectChildren(this.#n, () => {
                  this.#n = null;
                })));
          } finally {
          }
      }));
  }
  #b() {
    try {
      if (
        ((this.is_pending = this.has_pending_snippet()),
        (this.#f = 0),
        (this.#i = branch(() => {
          this.#l(this.#t);
        })),
        this.#o.size === 0)
      )
        this.is_pending = !1;
      else {
        const pending = this.#e.pending;
        if (pending) {
          var local498 = (this.#u = createFragment());
          (moveEffect(this.#i, local498),
            (this.#n = branch(() => pending(this.#t))));
        }
      }
    } catch (local500) {
      this.error(local500);
    }
  }
  defer_effect(arg424) {
    this.#h.push(arg424);
  }
  has_pending_snippet() {
    return !!this.#e.pending;
  }
  #m(arg425) {
    var local501 = animationEffectOverride,
      local502 = activeReaction,
      local503 = componentContext;
    (setAnimationEffectOverride(this.#a),
      setActiveReaction(this.#a),
      setComponentContext(this.#a.ctx));
    try {
      return (Batch.ensure(), arg425());
    } finally {
      (setAnimationEffectOverride(local501),
        setActiveReaction(local502),
        setComponentContext(local503));
    }
  }
  is_ready(arg426) {
    if (arg426.is_fork && this.#o.size > 0) return !1;
    for (const [local504, local505] of this.#o)
      if (!local504.is_fork) {
        for (const local506 of local505.keys())
          if (arg426.is_blocked_by(local506, this.#i)) return !1;
      }
    return !0;
  }
  reveal(arg427) {
    this.is_pending = !1;
    for (const local507 of this.#h)
      (setSignalStatus(local507, DIRTY), arg427.push(local507));
    if (
      ((this.#h.length = 0),
      this.#n &&
        pauseEffectChildren(this.#n, () => {
          this.#n = null;
        }),
      this.#u)
    )
      try {
        (insertBeforeNode(this.#t, this.#u), (this.#u = null));
      } finally {
      }
  }
  increment(arg428, arg429) {
    var value = this.#o.get(arg429);
    value === void 0 && this.#o.set(arg429, (value = new Map()));
    var local509 = value.get(arg428) ?? 0;
    value.set(arg428, local509 + 1);
  }
  decrement(arg430, arg431) {
    var value = this.#o.get(arg431),
      local511 = value.get(arg430);
    local511 === 1
      ? (value.delete(arg430),
        value.size === 0 && this.#o.delete(arg431),
        queueMicroTask(() => {
          this.is_pending &&
            !this.#c() &&
            Batch.ensure().schedule(this.#a, MAYBE_DIRTY);
        }))
      : value.set(arg430, local511 - 1);
  }
  update_effect_pending(arg432) {
    ((this.#f += arg432),
      !(!this.#v || this.#d) &&
        ((this.#d = !0),
        queueMicroTask(() => {
          ((this.#d = !1), this.#v && checkMutation(this.#v, this.#f));
        })));
  }
  get_effect_pending() {
    return (this.#w(), get(this.#v));
  }
  error(arg433) {
    if (arg433 === config2 || (!this.#e.onerror && !this.#e.failed))
      throw arg433;
    currentBatch?.is_fork
      ? (this.#i && currentBatch.skip_effect(this.#i),
        this.#n && currentBatch.skip_effect(this.#n),
        this.#r && currentBatch.skip_effect(this.#r),
        currentBatch.oncommit(() => {
          this.#c() || this.#_(arg433);
        }))
      : this.#_(arg433);
  }
  #_(arg434) {
    (this.#i && (destroyEffect(this.#i), (this.#i = null)),
      this.#n && (destroyEffect(this.#n), (this.#n = null)),
      this.#r && (destroyEffect(this.#r), (this.#r = null)));
    let failed = this.#e.failed;
    const handler97 = (arg435) => {
      if (this.#c()) return;
      const { reset: local513, invoke_onerror: local514 } = this.#g(arg435);
      (local514(),
        failed &&
          !this.#c() &&
          (this.#r = this.#m(() => {
            try {
              return branch(() => {
                var local515 = animationEffectOverride;
                ((local515.b = this),
                  (local515.f |= BOUNDARY_EFFECT),
                  failed(
                    this.#t,
                    () => arg435,
                    () => local513,
                  ));
              });
            } catch (local516) {
              return (invokeErrorBoundary(local516, this.#a.parent), null);
            }
          })));
    };
    queueMicroTask(() => {
      if (!this.#c()) {
        var local517;
        try {
          local517 = this.transform_error(arg434);
        } catch (local518) {
          invokeErrorBoundary(local518, this.#a && this.#a.parent);
          return;
        }
        local517 !== null &&
        typeof local517 == "object" &&
        typeof local517.then == "function"
          ? local517.then(handler97, (value) =>
              invokeErrorBoundary(value, this.#a && this.#a.parent),
            )
          : handler97(local517);
      }
    });
  }
}
let shouldIntro = !0;
function setText(text, value) {
  var local519 =
    value == null ? "" : typeof value == "object" ? `${value}` : value;
  local519 !== (text[TEXT_CACHE] ??= getNodeValue(text)) &&
    ((text[TEXT_CACHE] = local519), setNodeValue(text, `${local519}`));
}
function mount(arg439, arg440) {
  return mountWithRenderer(arg439, arg440);
}
function mountWithRenderer(arg441, arg442) {
  return mountInner(arg441, arg442);
}
function mountInner(
  fn,
  {
    target: arg444,
    anchor: arg445,
    props: arg450 = {},
    events: arg446,
    context: arg447,
    intro: arg451 = !0,
    transformError: arg448,
    renderer: arg449,
  },
) {
  var local520 = void 0,
    local521 = componentRoot(() => {
      var local522 = arg445 ?? appendChild(arg444, createText());
      boundary(
        local522,
        {
          pending: () => {},
        },
        (_) => {
          push({});
          var local524 = componentContext;
          (arg447 && (local524.c = arg447),
            arg446 && (arg450.$$events = arg446),
            (shouldIntro = arg451),
            (local520 = fn(_, arg450) || markAsComponent()),
            (shouldIntro = !0),
            pop());
        },
        arg448,
      );
      var local523 = arg449 ? null : listenToDelegatedEvents(arg444);
      return () => {
        if ((local523?.(), local522 !== arg445)) {
          var _ = getParentNode(local522);
          _ && removeChild(_, local522);
        }
      };
    });
  return (mountedComponents.set(local520, local521), local520);
}
let mountedComponents = new WeakMap();
class Class32 {
  anchor;
  #t = new Map();
  #s = new Map();
  #e = new Map();
  #l = new Set();
  #a = !0;
  #i = null;
  constructor(arg452, arg453 = !0) {
    ((this.anchor = arg452), (this.#a = arg453), (this.#i = activeEffect));
  }
  #n = (arg454) => {
    if (this.#t.has(arg454))
      try {
        var value = this.#t.get(arg454),
          local526 = this.#s.get(value);
        if (local526) (resumeEffect(local526), this.#l.delete(value));
        else {
          var local527 = this.#e.get(value);
          local527 &&
            (resumeEffect(local527.effect),
            this.#s.set(value, local527.effect),
            this.#e.delete(value),
            removeNode(getLastChild(local527.fragment)),
            insertBeforeNode(this.anchor, local527.fragment),
            (local526 = local527.effect),
            (local526.f &= ~EFFECT_OFFSCREEN));
        }
        this.#r(arg454);
        for (const [local528, local529] of this.#s) {
          if (local528 === value || this.#l.has(local528)) continue;
          const handler98 = () => {
            if (Array.from(this.#t.values()).includes(local528)) {
              var fragment = createFragment();
              (moveEffect(local529, fragment),
                appendChild(fragment, createText()),
                this.#e.set(local528, {
                  effect: local529,
                  fragment: fragment,
                }));
            } else destroyEffect(local529);
            (this.#l.delete(local528), this.#s.delete(local528));
          };
          this.#a || !local526
            ? (this.#l.add(local528),
              pauseEffectChildren(local529, handler98, !1))
            : handler98();
        }
      } finally {
      }
  };
  #r = (arg455) => {
    for (const local532 of this.#t.keys())
      (local532 === arg455 || !local532.linked) && this.#t.delete(local532);
    const items = Array.from(this.#t.values());
    for (const [local533, local534] of this.#e)
      items.includes(local533) ||
        (destroyEffect(local534.effect), this.#e.delete(local533));
  };
  ensure(arg456, arg457) {
    var local535 = currentBatch,
      local536 = shouldDeferAppend();
    if (arg457 && !this.#s.has(arg456) && !this.#e.has(arg456))
      if (local536) {
        var fragment = createFragment(),
          local538 = createText();
        appendChild(fragment, local538);
        var local539 = branch(() => arg457(local538));
        ((local539.f |= EFFECT_OFFSCREEN),
          local535.unskip_new_effect(local539),
          this.#e.set(arg456, {
            effect: local539,
            fragment: fragment,
          }));
      } else
        this.#s.set(
          arg456,
          branch(() => arg457(this.anchor)),
        );
    if ((this.#t.set(local535, arg456), local536)) {
      for (const [local540, local541] of this.#s)
        local540 === arg456
          ? local535.unskip_effect(local541)
          : local535.skip_effect(local541);
      for (const [local542, local543] of this.#e)
        local542 === arg456
          ? local535.unskip_effect(local543.effect)
          : local535.skip_effect(local543.effect);
      (local535.oncommit(this.#n), local535.ondiscard(this.#r));
    } else this.#n(local535);
  }
}
function ifBlock(node, fn, arg460 = !1) {
  var branches = new Class32(node),
    flags = arg460 ? EFFECT_TRANSPARENT : 0;
  function ensureRenderer(arg461, arg462) {
    branches.ensure(arg461, arg462);
  }
  block(() => {
    var local546 = !1;
    (fn((arg463, arg464 = 0) => {
      ((local546 = !0), ensureRenderer(arg464, arg463));
    }),
      local546 || ensureRenderer(-1, null));
  }, flags);
}
const nanSymbol = Symbol("NaN");
function key(arg465, fn, arg467) {
  var local547 = new Class32(arg465),
    local548 = !isRunes();
  block(() => {
    var local549 = fn();
    (local549 !== local549 && (local549 = nanSymbol),
      local548 &&
        local549 !== null &&
        typeof local549 == "object" &&
        (local549 = {}),
      local547.ensure(local549, arg467));
  });
}
function buildClassName(arg468) {
  var local550,
    local551,
    local552 = "";
  if (typeof arg468 == "string" || typeof arg468 == "number")
    local552 += arg468;
  else if (typeof arg468 == "object")
    if (Array.isArray(arg468)) {
      var length = arg468.length;
      for (local550 = 0; local550 < length; local550++)
        arg468[local550] &&
          (local551 = buildClassName(arg468[local550])) &&
          (local552 && (local552 += " "), (local552 += local551));
    } else
      for (local551 in arg468)
        arg468[local551] &&
          (local552 && (local552 += " "), (local552 += local551));
  return local552;
}
function joinClassNames() {
  for (
    var local554,
      local555,
      local556 = 0,
      local557 = "",
      length = arguments.length;
    local556 < length;
    local556++
  )
    (local554 = arguments[local556]) &&
      (local555 = buildClassName(local554)) &&
      (local557 && (local557 += " "), (local557 += local555));
  return local557;
}
function normalizeClassValue(arg469) {
  return typeof arg469 == "object" ? joinClassNames(arg469) : (arg469 ?? "");
}
const whitespaceChars = [
  ...` 	
\r\f \v\uFEFF`,
];
function buildClassAttribute(value, hash, nextClasses) {
  var local559 = value == null ? "" : "" + value;
  if (
    (hash && (local559 = local559 ? local559 + " " + hash : hash), nextClasses)
  ) {
    for (var local560 of Object.keys(nextClasses))
      if (nextClasses[local560])
        local559 = local559 ? local559 + " " + local560 : local560;
      else if (local559.length)
        for (
          var length = local560.length, local562 = 0;
          (local562 = local559.indexOf(local560, local562)) >= 0;
        ) {
          var local563 = local562 + length;
          (local562 === 0 ||
            whitespaceChars.includes(local559[local562 - 1])) &&
          (local563 === local559.length ||
            whitespaceChars.includes(local559[local563]))
            ? (local559 =
                (local562 === 0 ? "" : local559.substring(0, local562)) +
                local559.substring(local563 + 1))
            : (local562 = local563);
        }
  }
  return local559 === "" ? null : local559;
}
function appendStyles(styles, important = !1) {
  var separator = important ? " !important;" : ";",
    styleText = "";
  for (var name of Object.keys(styles)) {
    var value = styles[name];
    value != null &&
      value !== "" &&
      (styleText += " " + name + ": " + value + separator);
  }
  return styleText;
}
function normalizeAttributeName(arg475) {
  return arg475[0] !== "-" || arg475[1] !== "-" ? arg475.toLowerCase() : arg475;
}
function compare(a, b) {
  if (b) {
    var local568 = "",
      local569,
      local570;
    if (
      (Array.isArray(b)
        ? ((local569 = b[0]), (local570 = b[1]))
        : (local569 = b),
      a)
    ) {
      a = String(a)
        .replaceAll(/\/\*.*?\*\//g, "")
        .trim();
      var local571 = !1,
        i = 0,
        local573 = !1,
        items = [];
      (local569 &&
        items.push(...Object.keys(local569).map(normalizeAttributeName)),
        local570 &&
          items.push(...Object.keys(local570).map(normalizeAttributeName)));
      var local575 = 0,
        local576 = -1;
      const length = a.length;
      for (var local577 = 0; local577 < length; local577++) {
        var local578 = a[local577];
        if (
          (local573
            ? local578 === "/" && a[local577 - 1] === "*" && (local573 = !1)
            : local571
              ? local571 === local578 && (local571 = !1)
              : local578 === "/" && a[local577 + 1] === "*"
                ? (local573 = !0)
                : local578 === '"' || local578 === "'"
                  ? (local571 = local578)
                  : local578 === "("
                    ? i++
                    : local578 === ")" && i--,
          !local573 && local571 === !1 && i === 0)
        ) {
          if (local578 === ":" && local576 === -1) local576 = local577;
          else if (local578 === ";" || local577 === length - 1) {
            if (local576 !== -1) {
              var _ = normalizeAttributeName(
                a.substring(local575, local576).trim(),
              );
              if (!items.includes(_)) {
                local578 !== ";" && local577++;
                var text = a.substring(local575, local577).trim();
                local568 += " " + text + ";";
              }
            }
            ((local575 = local577 + 1), (local576 = -1));
          }
        }
      }
    }
    return (
      local569 && (local568 += appendStyles(local569)),
      local570 && (local568 += appendStyles(local570, !0)),
      (local568 = local568.trim()),
      local568 === "" ? null : local568
    );
  }
  return a == null ? null : String(a);
}
function eachIndex(arg478, arg479) {
  return arg479;
}
function pauseEffects(state, toDestroy, controlledAnchor) {
  for (
    var done = [],
      length = toDestroy.length,
      group,
      local584 = toDestroy.length,
      i = 0;
    i < length;
    i++
  ) {
    let local589 = toDestroy[i];
    pauseEffectChildren(
      local589,
      () => {
        if (group) {
          if (
            (group.pending.delete(local589),
            group.done.add(local589),
            group.pending.size === 0)
          ) {
            var outrogroups = state.outrogroups;
            (destroyEffects(state, js(group.done)),
              outrogroups.delete(group),
              outrogroups.size === 0 && (state.outrogroups = null));
          }
        } else local584 -= 1;
      },
      !1,
    );
  }
  if (local584 === 0) {
    var local586 =
      done.length === 0 &&
      controlledAnchor !== null &&
      state.pending.size === 0;
    if (local586) {
      var anchor = controlledAnchor,
        parentNode = getParentNode(anchor);
      (clearTextContent(parentNode),
        appendChild(parentNode, anchor),
        state.items.clear());
    }
    destroyEffects(state, toDestroy, !local586);
  } else
    ((group = {
      pending: new Set(toDestroy),
      done: new Set(),
    }),
      (state.outrogroups ??= new Set()).add(group));
}
function selectedEffects(state) {
  var selected = new Set();
  for (const local592 of state.pending.values())
    for (const local593 of local592) selected.add(state.items.get(local593).e);
  return selected;
}
function destroyEffects(state, toDestroy, arg486 = !0) {
  for (
    var local594 = state.pending.size > 0 ? selectedEffects(state) : void 0,
      i = 0;
    i < toDestroy.length;
    i++
  ) {
    var e = toDestroy[i];
    if (local594?.has(e)) {
      e.f |= EFFECT_OFFSCREEN;
      const fragment = createFragment();
      (moveEffect(e, fragment),
        e !== state.effect.last &&
          (link(state, e.prev, e.next),
          link(state, state.effect.last, e),
          link(state, e, null)));
    } else destroyEffect(toDestroy[i], arg486);
  }
}
function isOutroing(state, effect) {
  if (state.outrogroups !== null) {
    for (const local598 of state.outrogroups)
      if (local598.pending.has(effect) || local598.done.has(effect)) return !0;
  }
  return !1;
}
var offscreenAnchorCache = new WeakMap(),
  config4 = {};
function getOffscreenAnchor() {
  var value = offscreenAnchorCache.get(config4);
  if (value) return value;
  var offscreenAnchor = createText();
  return (offscreenAnchorCache.set(config4, offscreenAnchor), offscreenAnchor);
}
function each(node, flags, getCollection, getKey, renderFn, arg494 = null) {
  var anchor = node,
    items = new Map(),
    isControlled = (flags & EACH_IS_CONTROLLED) !== 0;
  if (isControlled) {
    var renderer = node;
    anchor = appendChild(renderer, createText());
  }
  var fallback = null,
    eachArray = derivedSafeEqual(() => {
      var collection = getCollection();
      return isArray(collection)
        ? collection
        : collection == null
          ? []
          : js(collection);
    }),
    pending = new Map(),
    _ = !0;
  function reconcilePending(arg495) {
    if (!(state.effect.f & DESTROYED)) {
      try {
        state.pending.delete(arg495);
        var local610 = get(eachArray);
        ((state.fallback = fallback),
          reconcile(state, local610, anchor, flags, getKey),
          fallback !== null &&
            (local610.length === 0
              ? fallback.f & EFFECT_OFFSCREEN
                ? ((fallback.f ^= EFFECT_OFFSCREEN),
                  move(fallback, null, anchor))
                : resumeEffect(fallback)
              : pauseEffectChildren(fallback, () => {
                  fallback = null;
                })));
      } finally {
      }
      destroyOutroEffects();
    }
  }
  function discardPending(arg496) {
    (state.pending.delete(arg496),
      state.effect.f & DESTROYED || destroyOutroEffects());
  }
  function destroyOutroEffects() {
    for (var local611, last = state.effect.last; last !== null;) {
      var prev = last.prev;
      if (last.f & BRANCH_EFFECT && last !== fallback) {
        if (!(last.f & EFFECT_OFFSCREEN)) break;
        ((local611 ??= selectedEffects(state)),
          !local611.has(last) &&
            !isOutroing(state, last) &&
            destroyEffect(last));
      }
      last = prev;
    }
  }
  var local608 = block(() => {
      for (
        var local614 = get(eachArray),
          length = local614.length,
          set = new Set(),
          local617 = currentBatch,
          local618 = shouldDeferAppend(),
          local619 = 0;
        local619 < length;
        local619 += 1
      ) {
        var local620 = local614[local619],
          local621 = getKey(local620, local619),
          local622 = _ ? null : items.get(local621);
        (local622
          ? (local622.v && checkMutation(local622.v, local620),
            local622.i && checkMutation(local622.i, local619),
            local618 && local617.unskip_effect(local622.e))
          : ((local622 = createEachItemEffect(
              items,
              _ ? anchor : getOffscreenAnchor(),
              local620,
              local621,
              local619,
              renderFn,
              flags,
              getCollection,
            )),
            _ ||
              ((local622.e.f |= EFFECT_OFFSCREEN),
              local618 && local617.unskip_new_effect(local622.e)),
            items.set(local621, local622)),
          set.add(local621));
      }
      if (
        (length === 0 &&
          arg494 &&
          !fallback &&
          (_
            ? (fallback = branch(() => arg494(anchor)))
            : ((fallback = branch(() => arg494(getOffscreenAnchor()))),
              (fallback.f |= EFFECT_OFFSCREEN),
              local618 && local617.unskip_new_effect(fallback))),
        local618 &&
          fallback !== null &&
          (length === 0
            ? local617.unskip_effect(fallback)
            : local617.skip_effect(fallback)),
        length > set.size && svelteErrorEachKeyDuplicate(),
        !_)
      )
        if ((pending.set(local617, set), local618)) {
          for (const [local623, local624] of items)
            set.has(local623) || local617.skip_effect(local624.e);
          (local617.oncommit(reconcilePending),
            local617.ondiscard(discardPending));
        } else reconcilePending(local617);
      get(eachArray);
    }),
    state = {
      effect: local608,
      flags: flags,
      items: items,
      pending: pending,
      outrogroups: null,
      fallback: fallback,
    };
  _ = !1;
}
function skipToBranch(effect) {
  for (; effect !== null && !(effect.f & BRANCH_EFFECT);) effect = effect.next;
  return effect;
}
function reconcile(state, array, anchor, flags, getKey) {
  var isAnimated = (flags & EACH_IS_ANIMATED) !== 0,
    length = array.length,
    items = state.items,
    current = skipToBranch(state.effect.first),
    seen,
    prev = null,
    toAnimate,
    matched = [],
    stashed = [],
    value,
    key,
    effect,
    i;
  if (isAnimated)
    for (i = 0; i < length; i += 1)
      ((value = array[i]),
        (key = getKey(value, i)),
        (effect = items.get(key).e),
        effect.f & EFFECT_OFFSCREEN ||
          (effect.nodes?.a?.measure(), (toAnimate ??= new Set()).add(effect)));
  for (i = 0; i < length; i += 1) {
    if (
      ((value = array[i]),
      (key = getKey(value, i)),
      (effect = items.get(key).e),
      state.outrogroups !== null)
    )
      for (const local645 of state.outrogroups)
        (local645.pending.delete(effect), local645.done.delete(effect));
    if (
      (effect.f & INERT &&
        (resumeEffect(effect),
        isAnimated &&
          (effect.nodes?.a?.unfix(), (toAnimate ??= new Set()).delete(effect))),
      effect.f & EFFECT_OFFSCREEN)
    )
      if (((effect.f ^= EFFECT_OFFSCREEN), effect === current))
        move(effect, null, anchor);
      else {
        var next = prev ? prev.next : current;
        (effect === state.effect.last && (state.effect.last = effect.prev),
          effect.prev && (effect.prev.next = effect.next),
          effect.next && (effect.next.prev = effect.prev),
          link(state, prev, effect),
          link(state, effect, next),
          move(effect, next, anchor),
          (prev = effect),
          (matched = []),
          (stashed = []),
          (current = skipToBranch(prev.next)));
        continue;
      }
    if (effect !== current) {
      if (seen !== void 0 && seen.has(effect)) {
        if (matched.length < stashed.length) {
          var start = stashed[0],
            j;
          prev = start.prev;
          var a = matched[0],
            b = matched[matched.length - 1];
          for (j = 0; j < matched.length; j += 1)
            move(matched[j], start, anchor);
          for (j = 0; j < stashed.length; j += 1) seen.delete(stashed[j]);
          (link(state, a.prev, b.next),
            link(state, prev, a),
            link(state, b, start),
            (current = start),
            (prev = b),
            (i -= 1),
            (matched = []),
            (stashed = []));
        } else
          (seen.delete(effect),
            move(effect, current, anchor),
            link(state, effect.prev, effect.next),
            link(state, effect, prev === null ? state.effect.first : prev.next),
            link(state, prev, effect),
            (prev = effect));
        continue;
      }
      for (matched = [], stashed = []; current !== null && current !== effect;)
        ((seen ??= new Set()).add(current),
          stashed.push(current),
          (current = skipToBranch(current.next)));
      if (current === null) continue;
    }
    (effect.f & EFFECT_OFFSCREEN || matched.push(effect),
      (prev = effect),
      (current = skipToBranch(effect.next)));
  }
  if (state.outrogroups !== null) {
    for (const local646 of state.outrogroups)
      local646.pending.size === 0 &&
        (destroyEffects(state, js(local646.done)),
        state.outrogroups?.delete(local646));
    state.outrogroups.size === 0 && (state.outrogroups = null);
  }
  if (current !== null || seen !== void 0) {
    var toDestroy = [];
    if (seen !== void 0)
      for (effect of seen) effect.f & INERT || toDestroy.push(effect);
    for (; current !== null;)
      (!(current.f & INERT) &&
        current !== state.fallback &&
        toDestroy.push(current),
        (current = skipToBranch(current.next)));
    var destroyLength = toDestroy.length;
    if (destroyLength > 0) {
      var local644 = flags & EACH_IS_CONTROLLED && length === 0 ? anchor : null;
      if (isAnimated) {
        for (i = 0; i < destroyLength; i += 1) toDestroy[i].nodes?.a?.measure();
        for (i = 0; i < destroyLength; i += 1) toDestroy[i].nodes?.a?.fix();
      }
      pauseEffects(state, toDestroy, local644);
    }
  }
  isAnimated &&
    queueMicroTask(() => {
      if (toAnimate !== void 0)
        for (effect of toAnimate) effect.nodes?.a?.apply();
    });
}
function createEachItemEffect(
  items,
  arg504,
  arg505,
  arg506,
  arg507,
  fn,
  flags,
  getCollection,
) {
  var local647 =
      flags & EACH_ITEM_REACTIVE
        ? flags & EACH_ITEM_IMMUTABLE
          ? createSource(arg505)
          : mutableSource(arg505, !1, !1)
        : null,
    local648 = flags & EACH_INDEX_REACTIVE ? createSource(arg507) : null;
  return {
    v: local647,
    i: local648,
    e: branch(
      () => (
        fn(arg504, local647 ?? arg505, local648 ?? arg507, getCollection),
        () => {
          items.delete(arg506);
        }
      ),
    ),
  };
}
function move(effect, next, anchor) {
  if (effect.nodes)
    for (
      var node = effect.nodes.start,
        end = effect.nodes.end,
        local651 =
          next && !(next.f & EFFECT_OFFSCREEN) ? next.nodes.start : anchor;
      node !== null;
    ) {
      var nextNode = getNextSibling(node);
      if ((insertBeforeNode(local651, node), node === end)) return;
      node = nextNode;
    }
}
function link(state, prev, next) {
  (prev === null ? (state.effect.first = next) : (prev.next = next),
    next === null ? (state.effect.last = prev) : (next.prev = prev));
}
function html(
  node,
  getValue,
  arg519 = !1,
  arg520 = !1,
  arg521 = !1,
  arg522 = !1,
  location,
) {
  var anchor = node,
    value = "";
  if (arg519) var parentNode = node;
  templateEffect(() => {
    var local656 = animationEffectOverride;
    if (value !== (value = getValue() ?? "")) {
      if (arg519) {
        ((local656.nodes = null),
          setInnerHtml(parentNode, value),
          value !== "" &&
            assignNodes(getFirstChild(parentNode), getLastChild(parentNode)));
        return;
      }
      if (
        (local656.nodes !== null &&
          (removeEffectDom(local656.nodes.start, local656.nodes.end),
          (local656.nodes = null)),
        value !== "")
      ) {
        var local657 = arg520
            ? constantHttpWwwW3Org2000S
            : arg521
              ? constant_http_www_w3_org_1998_M
              : void 0,
          element = createElement(
            arg520 ? "svg" : arg521 ? "math" : "template",
            local657,
          );
        setInnerHtml(element, value);
        var _ = arg520 || arg521 ? element : element.content;
        if ((assignNodes(getFirstChild(_), getLastChild(_)), arg520 || arg521))
          for (; getFirstChild(_);) insertBeforeNode(anchor, getFirstChild(_));
        else insertBeforeNode(anchor, _);
      }
    }
  });
}
function snippet(node, getSnippet, ...arg526) {
  var branches = new Class32(node);
  block(() => {
    const local660 = getSnippet() ?? null;
    branches.ensure(
      local660,
      local660 && ((arg527) => local660(arg527, ...arg526)),
    );
  }, EFFECT_TRANSPARENT);
}
const handler4 = () => performance.now(),
  config5 = {
    tick: (arg528) => requestAnimationFrame(arg528),
    now: () => handler4(),
    tasks: new Set(),
  };
function runTasks() {
  const now = config5.now();
  (config5.tasks.forEach((item) => {
    item.c(now) || (config5.tasks.delete(item), item.f());
  }),
    config5.tasks.size !== 0 && config5.tick(runTasks));
}
function loop(callback) {
  let task;
  return (
    config5.tasks.size === 0 && config5.tick(runTasks),
    {
      promise: new Promise((resolve) => {
        config5.tasks.add(
          (task = {
            c: callback,
            f: resolve,
          }),
        );
      }),
      abort() {
        config5.tasks.delete(task);
      },
    }
  );
}
function dispatchEvent(element, type) {
  withoutReactiveContext(() => {
    element.dispatchEvent(new CustomEvent(type));
  });
}
function cssPropertyToCamelcase(style) {
  if (style === "float") return "cssFloat";
  if (style === "offset") return "cssOffset";
  if (style.startsWith("--")) return style;
  const parts = style.split("-");
  return parts.length === 1
    ? parts[0]
    : parts[0] +
        parts
          .slice(1)
          .map((item) => item[0].toUpperCase() + item.slice(1))
          .join("");
}
function cssToKeyframe(css) {
  const keyframe = {},
    parts = css.split(";");
  for (const local665 of parts) {
    const [local666, local667] = local665.split(":");
    if (!local666 || local667 === void 0) break;
    const local668 = cssPropertyToCamelcase(local666.trim());
    keyframe[local668] = local667.trim();
  }
  return keyframe;
}
const handler5 = (arg537) => arg537;
function transition(flags, element, getFn, getParams) {
  var isIntro = (flags & TRANSITION_IN) !== 0,
    isOutro = (flags & TRANSITION_OUT) !== 0,
    isBoth = isIntro && isOutro,
    isGlobal = (flags & TRANSITION_GLOBAL) !== 0,
    direction = isBoth ? "both" : isIntro ? "in" : "out",
    currentOptions,
    inert = element.inert,
    overflow = element.style.overflow,
    intro,
    outro;
  function renderSnippetOnce() {
    return withoutReactiveContext(
      () =>
        (currentOptions ??= getFn()(element, getParams?.() ?? {}, {
          direction: direction,
        })),
    );
  }
  var config18 = {
      is_global: isGlobal,
      in() {
        if (((element.inert = inert), !isIntro)) {
          (outro?.abort(), outro?.reset?.());
          return;
        }
        (isOutro || intro?.abort(),
          (intro = animate(
            element,
            renderSnippetOnce(),
            outro,
            1,
            () => {
              dispatchEvent(element, "introstart");
            },
            () => {
              (dispatchEvent(element, "introend"),
                intro?.abort(),
                (intro = currentOptions = void 0),
                (element.style.overflow = overflow));
            },
          )));
      },
      out(arg542) {
        if (!isOutro) {
          (arg542?.(), (currentOptions = void 0));
          return;
        }
        ((element.inert = !0),
          (outro = animate(
            element,
            renderSnippetOnce(),
            intro,
            0,
            () => {
              dispatchEvent(element, "outrostart");
            },
            () => {
              (dispatchEvent(element, "outroend"), arg542?.());
            },
          )));
      },
      stop: () => {
        (intro?.abort(), outro?.abort());
      },
    },
    e = animationEffectOverride;
  if (((e.nodes.t ??= []).push(config18), isIntro && shouldIntro)) {
    var run = isGlobal;
    if (!run) {
      for (var block = e.parent; block && block.f & EFFECT_TRANSPARENT;)
        for (; (block = block.parent) && !(block.f & BLOCK_EFFECT););
      run = !block || (block.f & REACTION_RAN) !== 0;
    }
    run &&
      effect(() => {
        captureStoreBinding(() => config18.in());
      });
  }
}
function animate(element, options, counterpart, t2, onBegin, onFinish) {
  var isIntro = t2 === 1,
    local682 = !1;
  if (isFunction(options)) {
    var a;
    return (
      queueMicroTask(() => {
        if (!local682) {
          var local688 = options({
            direction: isIntro ? "in" : "out",
          });
          a = animate(element, local688, counterpart, t2, onBegin, onFinish);
        }
      }),
      {
        abort: () => {
          ((local682 = !0), a?.abort());
        },
        deactivate: () => a?.deactivate(),
        reset: () => a?.reset(),
        t: () => a?.t() ?? 1 - t2,
      }
    );
  }
  if ((counterpart?.deactivate(), !options?.duration && !options?.delay))
    return (
      onBegin(),
      onFinish(),
      {
        abort: handler3,
        deactivate: handler3,
        reset: handler3,
        t: () => t2,
      }
    );
  const {
    delay: local686 = 0,
    css: local684,
    tick: local685,
    easing: local687 = handler5,
  } = options;
  var animation,
    getT = () => 1 - t2;
  return (
    queueMicroTask(() => {
      if (!local682) {
        var items = [];
        if (
          isIntro &&
          counterpart === void 0 &&
          (local685 && local685(0, 1), local684)
        ) {
          var local690 = cssToKeyframe(local684(0, 1));
          items.push(local690, local690);
        }
        ((animation = element.animate(items, {
          duration: local686,
          fill: "forwards",
        })),
          (animation.onfinish = () => {
            (animation.cancel(), onBegin());
            var local691 = counterpart?.t() ?? 1 - t2;
            counterpart?.abort();
            var local692 = t2 - local691,
              local693 = options.duration * Math.abs(local692),
              local694 = [];
            if (local693 > 0) {
              var local695 = !1;
              if (local684)
                for (
                  var local696 = Math.ceil(local693 / 16.666666666666668),
                    local697 = 0;
                  local697 <= local696;
                  local697 += 1
                ) {
                  var local698 =
                      local691 + local692 * local687(local697 / local696),
                    local699 = cssToKeyframe(local684(local698, 1 - local698));
                  (local694.push(local699),
                    (local695 ||= local699.overflow === "hidden"));
                }
              (local695 && (element.style.overflow = "hidden"),
                (getT = () => {
                  var currentTime = animation.currentTime;
                  return local691 + local692 * local687(currentTime / local693);
                }),
                local685 &&
                  loop(() => {
                    if (animation.playState !== "running") return !1;
                    var local701 = getT();
                    return (local685(local701, 1 - local701), !0);
                  }));
            }
            ((animation = element.animate(local694, {
              duration: local693,
              fill: "forwards",
            })),
              (animation.onfinish = () => {
                ((getT = () => t2), local685?.(t2, 1 - t2), onFinish());
              }));
          }));
      }
    }),
    {
      abort: () => {
        ((local682 = !0),
          animation &&
            (animation.cancel(),
            (animation.effect = null),
            (animation.onfinish = handler3)));
      },
      deactivate: () => {
        onFinish = handler3;
      },
      reset: () => {
        t2 === 0 && local685?.(1, 0);
      },
      t: () => getT(),
    }
  );
}
function action(dom, action, getValue) {
  effect(() => {
    var local702 = captureStoreBinding(() => action(dom, getValue?.()) || {});
    if (getValue && local702?.update) {
      var local703 = !1,
        config19 = {};
      (renderEffect(() => {
        var value = getValue();
        (deepReadState(value),
          local703 &&
            safeNotEqual(config19, value) &&
            ((config19 = value), local702.update(value)));
      }),
        (local703 = !0));
    }
    if (local702?.destroy) return () => local702.destroy();
  });
}
function renderSnippetEffect(element, fn) {
  var local705 = void 0,
    local706;
  managed(() => {
    local705 !== (local705 = fn()) &&
      (local706 && (destroyEffect(local706), (local706 = null)),
      local705 &&
        (local706 = branch(() => {
          effect(() => local705(element));
        })));
  });
}
function setClass(dom, isHtml, value, hash, prevClasses, nextClasses) {
  var prev = dom[CLASS_CACHE];
  if (prev !== value || prev === void 0 || customRenderersFlag) {
    var nextClassName = buildClassAttribute(value, hash, nextClasses);
    (nextClassName == null
      ? removeAttribute(dom, "class")
      : isHtml
        ? (dom.className = nextClassName)
        : setAttribute(dom, "class", nextClassName),
      (dom[CLASS_CACHE] = value));
  } else if (nextClasses && prevClasses !== nextClasses)
    for (var key in nextClasses) {
      var isPresent = !!nextClasses[key];
      (prevClasses == null || isPresent !== !!prevClasses[key]) &&
        classListToggle(dom, key, isPresent);
    }
  return nextClasses;
}
function applyStyleDiff(dom, arg561 = {}, nextStyles, arg563) {
  for (var local711 in nextStyles) {
    var local712 = nextStyles[local711];
    arg561[local711] !== local712 &&
      (nextStyles[local711] == null
        ? styleRemoveProperty(dom, local711)
        : styleSetProperty(dom, local711, local712, arg563));
  }
}
function setStyle(dom, value, prevStyles, nextStyles) {
  var prev = dom[STYLE_CACHE];
  if (prev !== value || customRenderersFlag) {
    var nextStyleAttr = compare(value, nextStyles);
    (nextStyleAttr == null
      ? removeAttribute(dom, "style")
      : setStyleText(dom, nextStyleAttr),
      (dom[STYLE_CACHE] = value));
  } else
    nextStyles &&
      (Array.isArray(nextStyles)
        ? (applyStyleDiff(dom, prevStyles?.[0], nextStyles[0]),
          applyStyleDiff(dom, prevStyles?.[1], nextStyles[1], "important"))
        : applyStyleDiff(dom, prevStyles, nextStyles));
  return nextStyles;
}
function setSelected(option, selected) {
  selected
    ? hasAttribute(option, "selected") || setAttribute(option, "selected", "")
    : removeAttribute(option, "selected");
}
function setDefaultSelectValue(select, value) {
  var mounting = !("__defaultValue" in select);
  (!mounting && select.__defaultValue === value) ||
    ((select.__defaultValue = value),
    applyDefaultSelectValue(select, !mounting || "__value" in select));
}
function applyDefaultSelectValue(select, preserve) {
  var value = select.__defaultValue,
    multiple = select.multiple,
    values = multiple ? (value ?? []) : null;
  if (!(multiple && !isArray(values))) {
    var index = select.selectedIndex,
      selected = preserve && multiple ? new Set(select.selectedOptions) : null;
    for (var option of select.options) {
      var optionValue = getOptionValue(option);
      setSelected(
        option,
        multiple ? values.includes(optionValue) : is(optionValue, value),
      );
    }
    if (preserve)
      if (selected !== null)
        for (option of select.options) {
          var wasSelected = selected.has(option);
          option.selected !== wasSelected && (option.selected = wasSelected);
        }
      else select.selectedIndex !== index && (select.selectedIndex = index);
  }
}
function selectOption(select, value, arg576 = !1) {
  if (select.multiple) {
    if (value == null) return;
    if (!isArray(value)) return svelteWarningSelectMultipleInvalidValue();
    for (var option of select.options)
      option.selected = value.includes(getOptionValue(option));
    return;
  }
  for (option of select.options) {
    var optionValue = getOptionValue(option);
    if (is(optionValue, value)) {
      option.selected = !0;
      return;
    }
  }
  (!arg576 || value !== void 0) && (select.selectedIndex = -1);
}
function observeSelectValue(arg577) {
  var observer = new MutationObserver((arg578) => {
    arg578.every(isSelectedcontentMutation) ||
      ("__defaultValue" in arg577 && applyDefaultSelectValue(arg577, !1),
      "__value" in arg577 && selectOption(arg577, arg577.__value));
  });
  (observer.observe(arg577, {
    childList: !0,
    subtree: !0,
    attributes: !0,
    attributeFilter: ["value"],
  }),
    teardown(() => {
      observer.disconnect();
    }));
}
function getOptionValue(option) {
  return "__value" in option ? option.__value : option.value;
}
function isSelectedcontentMutation(entry) {
  if (entry.target.closest("selectedcontent") !== null) return !0;
  if (entry.type === "childList") {
    var nodes = [...entry.addedNodes, ...entry.removedNodes];
    return (
      nodes.length > 0 &&
      nodes.every((item) => item.nodeName === "SELECTEDCONTENT")
    );
  }
  return !1;
}
const classSymbol = Symbol("class"),
  styleSymbol = Symbol("style"),
  isCustomElementSymbol = Symbol("is custom element"),
  isHtmlSymbol = Symbol("is html"),
  inputNodeName = IS_XHTML ? "input" : "INPUT",
  optionNodeName = IS_XHTML ? "option" : "OPTION",
  selectNodeName = IS_XHTML ? "select" : "SELECT",
  progressNodeName = IS_XHTML ? "progress" : "PROGRESS";
function setValue(element, value) {
  var attributes = getAttributes(element);
  attributes.value === (attributes.value = value ?? void 0) ||
    (element.value === value &&
      (value !== 0 || nodeName(element) !== progressNodeName)) ||
    setInputValue(element, value);
}
function setAttributeCached(arg584, arg585, type, arg587) {
  var attributes = getAttributes(arg584),
    local730 = attributes[arg585];
  local730 !== (attributes[arg585] = type) &&
    (arg585 === "loading" && (arg584[loadingAttributeBaseSymbol] = type),
    type == null
      ? removeAttribute(arg584, arg585)
      : typeof type != "string" && getSetters(arg584).has(arg585)
        ? (arg584[arg585] = type)
        : setAttribute(arg584, arg585, type));
}
function setAttributes(element, prev, next, cssHash, arg592 = !1, arg593 = !1) {
  var attributes = getAttributes(element),
    isCustomElement = attributes[isCustomElementSymbol],
    preserveAttributeCase = !attributes[isHtmlSymbol],
    current = prev || {},
    isOptionElement = nodeName(element) === optionNodeName,
    isSelectElement = nodeName(element) === selectNodeName;
  try {
    for (var key in prev)
      !(key in next) && key[0] + key[1] !== "$$" && (next[key] = null);
    (next.class
      ? (next.class = normalizeClassValue(next.class))
      : (cssHash || next[classSymbol]) && (next.class = null),
      next[styleSymbol] && (next.style ??= null));
    var setters = getSetters(element);
    if (
      activeEffect == null &&
      nodeName(element) === inputNodeName &&
      "type" in next &&
      ("value" in next || "__value" in next)
    ) {
      var type = next.type;
      (type !== current.type ||
        (type === void 0 && element.hasAttribute("type"))) &&
        ((current.type = type),
        setAttributeCached(element, "type", type, arg593));
    }
    for (const local746 in next) {
      let local747 = next[local746];
      if (isOptionElement && local746 === "value" && local747 == null) {
        ((element.value = element.__value = ""),
          (current[local746] = local747));
        continue;
      }
      if (local746 === "class") {
        var isHtml =
          activeEffect == null &&
          element.namespaceURI === constantHttpWwwW3Org1999X;
        (setClass(
          element,
          isHtml,
          local747,
          cssHash,
          prev?.[classSymbol],
          next[classSymbol],
        ),
          (current[local746] = local747),
          (current[classSymbol] = next[classSymbol]));
        continue;
      }
      if (local746 === "style") {
        (setStyle(element, local747, prev?.[styleSymbol], next[styleSymbol]),
          (current[local746] = local747),
          (current[styleSymbol] = next[styleSymbol]));
        continue;
      }
      var prevValue = current[local746];
      if (!(
        local747 === prevValue &&
        !(local747 === void 0 && hasAttribute(element, local746))
      )) {
        current[local746] = local747;
        var prefix = local746[0] + local746[1];
        if (prefix !== "$$")
          if (prefix === "on") {
            const config20 = {},
              local748 = "$$" + local746;
            let items = local746.slice(2);
            var isDelegated = activeEffect == null && isPassiveEvent(items);
            if (
              (isCaptureEvent(items) &&
                ((items = items.slice(0, -7)), (config20.capture = !0)),
              !isDelegated && prevValue)
            ) {
              if (local747 != null) continue;
              (removeEventListener(element, items, current[local748], config20),
                (current[local748] = null));
            }
            if (isDelegated)
              (eventDirective(items, element, local747),
                delegateEvents([items]));
            else if (local747 != null) {
              let handler100 = function (...arg594) {
                current[local746].apply(this, arg594);
              };
              var name = handler100;
              current[local748] = listenToEvent(
                items,
                element,
                handler100,
                config20,
              );
            }
          } else if (local746 === "style")
            setAttributeCached(element, local746, local747);
          else if (local746 === "autofocus")
            activeEffect == null && autofocus(element, !!local747);
          else if (
            !isCustomElement &&
            (local746 === "__value" ||
              (local746 === "value" && local747 != null))
          )
            ((element.__value = local747),
              (prevValue == null ||
                element.value !== local747 ||
                (local747 === 0 && element.nodeName === progressNodeName)) &&
                setInputValue(element, local747));
          else if (local746 === "selected" && isOptionElement)
            setSelected(element, local747);
          else {
            var local744 = local746;
            preserveAttributeCase || (local744 = normalizeEventName(local744));
            var isDefault =
              local744 === "defaultValue" || local744 === "defaultChecked";
            if (isSelectElement && local744 === "defaultValue") continue;
            if (local747 == null && !isCustomElement && !isDefault) {
              if (
                ((attributes[local746] = null),
                (local744 === "value" || local744 === "checked") &&
                  activeEffect == null)
              ) {
                let local750 = element;
                const local751 = prev === void 0;
                if (local744 === "value") {
                  let defaultValue = local750.defaultValue;
                  (removeAttribute(local750, local744),
                    setInputDefaultValue(local750, defaultValue),
                    setInputValue(
                      local750,
                      (local750.__value = local751 ? defaultValue : null),
                    ));
                } else {
                  let defaultChecked = local750.defaultChecked;
                  (removeAttribute(local750, local744),
                    setInputDefaultChecked(local750, defaultChecked),
                    setInputChecked(local750, local751 ? defaultChecked : !1));
                }
              } else
                (removeAttribute(element, local746),
                  local744 === "value" && (element.__value = null));
            } else
              (isDefault && activeEffect != null) ||
                (isDefault ||
                ((isCustomElement || typeof local747 != "string") &&
                  setters.has(local744))
                  ? ((element[local744] = local747),
                    local744 in attributes &&
                      (attributes[local744] = UNINITIALIZED))
                  : typeof local747 != "function" &&
                    setAttributeCached(element, local744, local747, arg593));
          }
      }
    }
  } finally {
  }
  return current;
}
function attributeEffect(
  element,
  fn,
  arg597 = [],
  arg598 = [],
  arg599 = [],
  cssHash,
  arg601 = !1,
  arg602 = !1,
) {
  flatten(arg599, arg597, arg598, (arg603) => {
    var local754 = void 0,
      config21 = {},
      local755 = nodeName(element) === selectNodeName,
      local756 = !1;
    if (
      (managed(() => {
        var local757 = fn(...arg603.map(get)),
          local758 = setAttributes(
            element,
            local754,
            local757,
            cssHash,
            arg601,
            arg602,
          );
        if (local756 && local755) {
          var local759 = element;
          ("defaultValue" in local757 &&
            setDefaultSelectValue(local759, local757.defaultValue),
            "value" in local757 && selectOption(local759, local757.value));
        }
        for (let local761 of Object.getOwnPropertySymbols(config21))
          local757[local761] || destroyEffect(config21[local761]);
        for (let local762 of Object.getOwnPropertySymbols(local757)) {
          var local760 = local757[local762];
          (local762.description === constantAttach &&
            (!local754 || local760 !== local754[local762]) &&
            (config21[local762] && destroyEffect(config21[local762]),
            (config21[local762] = branch(() =>
              renderSnippetEffect(element, () => local760),
            ))),
            (local758[local762] = local760));
        }
        local754 = local758;
      }),
      local755)
    ) {
      var _ = element;
      effect(() => {
        var local763 = local754;
        ("defaultValue" in local763 &&
          setDefaultSelectValue(_, local763.defaultValue),
          selectOption(_, local763.value, !0),
          observeSelectValue(_));
      });
    }
    local756 = !0;
  });
}
function getAttributes(element) {
  return (element[ATTRIBUTES_CACHE] ??= {
    [isCustomElementSymbol]: nodeName(element).includes("-"),
    [isHtmlSymbol]: element.namespaceURI === constantHttpWwwW3Org1999X,
  });
}
var attributeSetters = new Map();
function getSetters(element) {
  var local764 = getAttribute(element, "is") || nodeName(element),
    setters = attributeSetters.get(local764);
  if (setters) return setters;
  attributeSetters.set(local764, (setters = new Set()));
  for (
    var descriptors, proto = element, elementProto = Element.prototype;
    elementProto !== proto;
  ) {
    descriptors = id(proto);
    for (var key in descriptors)
      descriptors[key].set &&
        key !== "innerHTML" &&
        key !== "textContent" &&
        key !== "innerText" &&
        setters.add(key);
    proto = getPrototypeOf(proto);
  }
  return setters;
}
function bindValue(input, get, arg608 = get) {
  var batches = new WeakSet();
  (bindCheckedListener(input, "input", async (arg609) => {
    var local771 = arg609 ? input.defaultValue : input.value;
    if (
      ((local771 = isNumberlikeInput(input) ? toNumber(local771) : local771),
      arg608(local771),
      currentBatch !== null && batches.add(currentBatch),
      await save(),
      local771 !== (local771 = get()))
    ) {
      var selectionStart = input.selectionStart,
        selectionEnd = input.selectionEnd,
        length = input.value.length;
      if (((input.value = local771 ?? ""), selectionEnd !== null)) {
        var local775 = input.value.length;
        selectionStart === selectionEnd &&
        selectionEnd === length &&
        local775 > length
          ? ((input.selectionStart = local775), (input.selectionEnd = local775))
          : ((input.selectionStart = selectionStart),
            (input.selectionEnd = Math.min(selectionEnd, local775)));
      }
    }
  }),
    captureStoreBinding(get) == null &&
      input.value &&
      (arg608(isNumberlikeInput(input) ? toNumber(input.value) : input.value),
      currentBatch !== null && batches.add(currentBatch)),
    renderEffect(() => {
      var local776 = get();
      (input === document.activeElement && batches.has(viewBatch)) ||
        (isNumberlikeInput(input) && local776 === toNumber(input.value)) ||
        (input.type === "date" && !local776 && !input.value) ||
        (local776 !== input.value && (input.value = local776 ?? ""));
    }));
}
function bindChecked(input, get, arg612 = get) {
  (bindCheckedListener(input, "change", (arg613) => {
    var local777 = arg613 ? input.defaultChecked : input.checked;
    arg612(local777);
  }),
    captureStoreBinding(get) == null && arg612(input.checked),
    renderEffect(() => {
      var local778 = get();
      input.checked = !!local778;
    }));
}
function isNumberlikeInput(input) {
  var type = input.type;
  return type === "number" || type === "range";
}
function toNumber(value) {
  return value === "" ? null : +value;
}
class Class42 {
  #t = new WeakMap();
  #s;
  #e;
  static entries = new WeakMap();
  constructor(arg616) {
    this.#e = arg616;
  }
  observe(arg617, arg618) {
    var local780 = this.#t.get(arg617) || new Set();
    return (
      local780.add(arg618),
      this.#t.set(arg617, local780),
      this.#l().observe(arg617, this.#e),
      () => {
        var value = this.#t.get(arg617);
        (value.delete(arg618),
          value.size === 0 &&
            (this.#t.delete(arg617), this.#s.unobserve(arg617)));
      }
    );
  }
  #l() {
    return (
      this.#s ??
      (this.#s = new ResizeObserver((arg619) => {
        for (var local782 of arg619) {
          Class42.entries.set(local782.target, local782);
          for (var local783 of this.#t.get(local782.target) || [])
            local783(local782);
        }
      }))
    );
  }
}
var resizeObserver = new Class42({
  box: "border-box",
});
function bindElementSize(element, type, set) {
  var unsub = resizeObserver.observe(element, () => set(element[type]));
  effect(() => (captureStoreBinding(() => set(element[type])), unsub));
}
function isBoundThis(boundValue, elementOrComponent) {
  return (
    boundValue === elementOrComponent ||
    boundValue?.[STATE_SYMBOL] === elementOrComponent
  );
}
function bindThis(arg625 = markAsComponent(), update, getValue, getParts) {
  var componentEffect = componentContext.r,
    parent = animationEffectOverride;
  return (
    effect(() => {
      var local787, local788;
      return (
        renderEffect(() => {
          ((local787 = local788),
            (local788 = getParts?.() || []),
            captureStoreBinding(() => {
              isBoundThis(getValue(...local788), arg625) ||
                (update(arg625, ...local788),
                local787 &&
                  isBoundThis(getValue(...local787), arg625) &&
                  update(null, ...local787));
            }));
        }),
        () => {
          let local789 = parent;
          for (
            ;
            local789 !== componentEffect &&
            local789.parent !== null &&
            local789.parent.f & DESTROYING;
          )
            local789 = local789.parent;
          const handler101 = () => {
              local788 &&
                isBoundThis(getValue(...local788), arg625) &&
                update(null, ...local788);
            },
            local790 = local789.teardown;
          local789.teardown = () => {
            (handler101(), local790?.());
          };
        }
      );
    }),
    arg625
  );
}
function inspect(arg629 = !1) {
  const local791 = componentContext,
    local792 = local791.l.u;
  if (!local792) return;
  let handler102 = () => deepReadState(local791.s);
  if (arg629) {
    let local793 = 0,
      config22 = {};
    const local794 = derived(() => {
      let local795 = !1;
      const local796 = local791.s;
      for (const local797 in local796)
        local796[local797] !== config22[local797] &&
          ((config22[local797] = local796[local797]), (local795 = !0));
      return (local795 && local793++, local793);
    });
    handler102 = () => get(local794);
  }
  (local792.b.length &&
    userPreEffect(() => {
      (observeAll(local791, handler102), runAll(local792.b));
    }),
    userEffect(() => {
      const local798 = captureStoreBinding(() => local792.m.map(runFunction));
      return () => {
        for (const local799 of local798)
          typeof local799 == "function" && local799();
      };
    }),
    local792.a.length &&
      userEffect(() => {
        (observeAll(local791, handler102), runAll(local792.a));
      }));
}
function observeAll(context, props) {
  if (context.l.s) for (const local800 of context.l.s) get(local800);
  props();
}
let isUntracking = !1;
function untrack(fn) {
  var previousUntracking = isUntracking;
  try {
    return ((isUntracking = !1), [fn(), isUntracking]);
  } finally {
    isUntracking = previousUntracking;
  }
}
function prop(kind, key, value, arg636) {
  var local802 = !legacyModeFlag || (value & PROPS_IS_RUNES) !== 0,
    local803 = (value & PROPS_IS_BINDABLE) !== 0,
    local804 = (value & PROPS_IS_LAZY_INITIAL) !== 0,
    local805 = arg636,
    local806 = !0,
    local807 = void 0,
    handler103 = () =>
      local804 && local802
        ? ((local807 ??= derived(arg636)), get(local807))
        : (local806 &&
            ((local806 = !1),
            (local805 = local804 ? captureStoreBinding(arg636) : arg636)),
          local805);
  let local808;
  if (local803) {
    var local809 = STATE_SYMBOL in kind || LEGACY_PROPS in kind;
    local808 =
      getOwnPropertyDescriptor(kind, key)?.set ??
      (local809 && key in kind ? (arg637) => (kind[key] = arg637) : void 0);
  }
  var _,
    local810 = !1;
  (local803 ? ([_, local810] = untrack(() => kind[key])) : (_ = kind[key]),
    _ === void 0 &&
      arg636 !== void 0 &&
      ((_ = handler103()),
      local808 && (local802 && svelteErrorPropsInvalidValue(), local808(_))));
  var local811;
  if (
    (local802
      ? (local811 = () => {
          var local816 = kind[key];
          return local816 === void 0
            ? handler103()
            : ((local806 = !0), local816);
        })
      : (local811 = () => {
          var local817 = kind[key];
          return (
            local817 !== void 0 && (local805 = void 0),
            local817 === void 0 ? local805 : local817
          );
        }),
    local802 && !(value & PROPS_IS_UPDATED))
  )
    return local811;
  if (local808) {
    var $$legacy = kind.$$legacy;
    return function (arg638, arg639) {
      return arguments.length > 0
        ? ((!local802 || !arg639 || $$legacy || local810) &&
            local808(arg639 ? local811() : arg638),
          arg638)
        : local811();
    };
  }
  var local813 = !1,
    local814 = (value & PROPS_IS_IMMUTABLE ? derived : derivedSafeEqual)(
      () => ((local813 = !1), local811()),
    );
  local803 && get(local814);
  var local815 = animationEffectOverride;
  return function (arg640, arg641) {
    if (arguments.length > 0) {
      const local818 = arg641
        ? get(local814)
        : local802 && local803
          ? storeSource(arg640)
          : arg640;
      return (
        setNumber(local814, local818),
        (local813 = !0),
        local805 !== void 0 && (local805 = local818),
        arg640
      );
    }
    return (isDestroyingEffect && local813) || local815.f & DESTROYED
      ? local814.v
      : get(local814);
  };
}
endDerivedChecks();
const svelteVersion = "5";
typeof window < "u" &&
  ((globalThis.__svelte ??= {}).v ??= new Set()).add(svelteVersion);
setIsRunes();
const isTauri = typeof window < "u" && "__TAURI_INTERNALS__" in window,
  isMac =
    typeof navigator < "u" &&
    /Macintosh|Mac OS X/.test(navigator.userAgent ?? "");
async function invokeCommand(arg642, arg643) {
  const { invoke: local819 } = await handler2(async () => {
    const { invoke: local820 } = await import("./tauri-core.js");
    return {
      invoke: local820,
    };
  }, []);
  return local819(arg642, arg643);
}
const demoTracks = Array.from(
  {
    length: 12,
  },
  (arg644, arg645) => ({
    id: `demo${String(arg645).padStart(7, "0")}`,
    title: [
      "Latte in Polvere",
      "Fortuna",
      "Avatar",
      "I Wonder",
      "Hard",
      "Leanin",
    ][arg645 % 6],
    artist: ["Papa V", "Tony Boy", "Faneto", "Nardo Wick"][arg645 % 4],
    album: "Album di prova",
    duration: 150 + arg645 * 7,
    thumbnail: "",
  }),
);
async function invokeSearchSongs(query) {
  return isTauri
    ? invokeCommand("search_songs", {
        query: query,
      })
    : demoTracks.filter((item) =>
        `${item.title} ${item.artist}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      );
}
async function invokeSearchCards(query) {
  return isTauri
    ? invokeCommand("search_cards", {
        query: query,
      })
    : {
        artists: [],
        albums: [],
      };
}
const requestCache = new Map();
async function cachedRequest(arg649, fn) {
  const value = requestCache.get(arg649);
  if (value && Date.now() - value.at < 10 * 60 * 1e3) return value.value;
  const result = await fn();
  return (
    requestCache.set(arg649, {
      at: Date.now(),
      value: result,
    }),
    result
  );
}
function fetchArtist(arg651) {
  return isTauri
    ? cachedRequest(`artist:${arg651}`, () =>
        invokeCommand("artist", {
          id: arg651,
        }),
      )
    : Promise.resolve({
        name: "Artista di prova",
        thumbnail: "",
        listeners: "100K ascoltatori mensili",
        songs: demoTracks.slice(0, 5),
        albums: [],
        singles: [],
        related: [],
      });
}
function fetchAlbum(arg652) {
  return isTauri
    ? cachedRequest(`album:${arg652}`, () =>
        invokeCommand("album", {
          id: arg652,
        }),
      )
    : Promise.resolve({
        title: "Album di prova",
        artist: "Papa V",
        year: "2025",
        thumbnail: "",
        tracks: demoTracks.slice(0, 8),
      });
}
function fetchLyrics(arg653) {
  if (!isTauri) {
    const items = [
      "Riga di prova",
      "Una frase più lunga per vedere come va a capo il testo",
      "Breve",
      "Seconda strofa che continua",
      "Ritornello",
      "Ancora una riga",
      "Fine della strofa",
    ];
    return Promise.resolve({
      lines: Array.from(
        {
          length: 28,
        },
        (arg654, arg655) => [
          arg655 * 4e3,
          arg655 === 11 ? "" : `${items[arg655 % items.length]} ${arg655 + 1}`,
        ],
      ),
      plain: "",
      instrumental: !1,
    });
  }
  return cachedRequest(`lyrics:${arg653.id}`, () =>
    invokeCommand("lyrics", {
      title: arg653.title,
      artist: arg653.artist,
      duration: Math.round(arg653.duration || 0),
    }),
  );
}
async function invokeSongCover(arg656) {
  return isTauri
    ? invokeCommand("song_cover", {
        title: arg656.title,
        artist: arg656.artist,
      })
    : "";
}
async function invokeStatsRecord(listen) {
  if (isTauri)
    return invokeCommand("stats_record", {
      listen: listen,
    });
}
async function invokeStatsSummary(period, arg659 = null) {
  if (!isTauri) {
    const { default: local824 } = await handler2(async () => {
        const { default: local826 } = await import("./demo-tracks.js");
        return {
          default: local826,
        };
      }, []),
      items = Array.from(
        {
          length: 24,
        },
        (arg660, arg661) => [
          `2026-11-${String(arg661 + 1).padStart(2, "0")}`,
          Math.round(40 + 60 * Math.abs(Math.sin(arg661 * 1.7))),
        ],
      );
    return {
      minutes: 1920,
      plays: 762,
      tracks: 204,
      artists: 75,
      days_active: 17,
      best_day: ["2026-11-06", 348],
      top_tracks: local824.slice(0, 6).map((item, index) => ({
        name: item.title,
        subtitle: item.artist,
        image: item.thumbnail,
        id: item.id,
        minutes: 27 - index * 2,
        plays: 10 - index,
      })),
      top_artists: [
        "Tony Boy",
        "Papa V",
        "Fritu",
        "Night Skinny",
        "Nardo Wick",
      ].map((name, index) => ({
        name: name,
        subtitle: "",
        image: local824[index].thumbnail,
        id: "",
        minutes: 670 - index * 90,
        plays: 0,
      })),
      daily: items,
    };
  }
  return invokeCommand("stats_summary", {
    period: period,
    remote: arg659,
  });
}
const handler6 = () =>
    isTauri
      ? invokeCommand("stats_export")
      : Promise.resolve({
          months: {},
          days: {},
          meta: {},
        }),
  handler7 = (query) =>
    isTauri
      ? cachedRequest(`lsearch:${query}`, () =>
          invokeCommand("lyrics_search", {
            query: query,
          }),
        )
      : Promise.resolve([]),
  handler8 = (arg667) =>
    isTauri
      ? invokeCommand("loudness", {
          id: arg667,
        }).catch(() => null)
      : Promise.resolve(null),
  handler9 = (name, content) =>
    invokeCommand("sync_save", {
      name: name,
      content: content,
    }),
  handler10 = () => invokeCommand("sync_pick"),
  handler11 = () => invokeCommand("sync_folder_pick"),
  handler12 = (folder, content) =>
    invokeCommand("sync_folder_write", {
      folder: folder,
      content: content,
    }),
  handler13 = (folder) =>
    invokeCommand("sync_folder_read", {
      folder: folder,
    }),
  handler14 = () =>
    isTauri
      ? invokeCommand("ytdlp_info")
      : Promise.reject(new Error("Solo nell’app")),
  handler15 = () => invokeCommand("ytdlp_update"),
  handler16 = () =>
    isTauri ? invokeCommand("update_check") : Promise.resolve(null),
  handler17 = (release) =>
    invokeCommand("update_download", {
      release: release,
    }),
  handler18 = (path) =>
    invokeCommand("update_apply", {
      path: path,
    }),
  handler19 = (path) =>
    invokeCommand("update_at_exit", {
      path: path,
    }),
  handler20 = (url) =>
    invokeCommand("update_open", {
      url: url,
    });
async function fetchRadio(arg677) {
  return isTauri
    ? invokeCommand("radio", {
        id: arg677,
      })
    : demoTracks.slice().reverse();
}
async function invokeStreamUrl(arg678) {
  if (!isTauri) throw new Error("La riproduzione funziona solo dentro l’app.");
  const result = await invokeCommand("stream_url", {
    id: arg678,
  });
  if (result.startsWith("local:")) {
    const { convertFileSrc: local828 } = await handler2(async () => {
      const { convertFileSrc: local829 } = await import("./tauri-core.js");
      return {
        convertFileSrc: local829,
      };
    }, []);
    return local828(result.slice(6));
  }
  return result;
}
const prefetchedTracks = new Set();
function prefetchTrack(arg679) {
  !isTauri ||
    !arg679 ||
    prefetchedTracks.has(arg679) ||
    (prefetchedTracks.add(arg679),
    setTimeout(() => prefetchedTracks.delete(arg679), 30 * 60 * 1e3),
    invokeCommand("prefetch", {
      id: arg679,
    }).catch(() => prefetchedTracks.delete(arg679)));
}
async function invokeLibraryLoad() {
  if (!isTauri) {
    const { default: local830 } = await handler2(async () => {
      const { default: local831 } = await import("./demo-tracks.js");
      return {
        default: local831,
      };
    }, []);
    return {
      version: 1,
      playlists: [
        {
          id: "demo",
          name: "Serale",
          tracks: local830,
        },
        {
          id: "demo2",
          name: "Palestra",
          tracks: local830.slice(3),
        },
      ],
      favorites: local830.slice(1, 4),
      recent: local830,
    };
  }
  return invokeCommand("library_load");
}
async function invokeLibrarySave(library) {
  return isTauri
    ? invokeCommand("library_save", {
        library: library,
      })
    : localStorage.setItem("onda-demo-library", JSON.stringify(library));
}
async function windowAction(arg681) {
  if (!isTauri) return;
  const { getCurrentWindow: local832 } = await handler2(
      async () => {
        const { getCurrentWindow: local834 } =
          await import("./tauri-window.js").then(
            (value) => value.moduleExports,
          );
        return {
          getCurrentWindow: local834,
        };
      },
      __vite__mapDeps([0, 1, 2]),
    ),
    local833 = local832();
  (arg681 === "minimize" && (await local833.minimize()),
    arg681 === "maximize" && (await local833.toggleMaximize()),
    arg681 === "close" && (await local833.close()));
}
const handler21 = (arg683) =>
    isTauri
      ? invokeCommand("stream_invalidate", {
          id: arg683,
        })
      : Promise.resolve(),
  handler22 = (query) =>
    isTauri
      ? invokeCommand("search_soundcloud", {
          query: query,
        })
      : Promise.resolve([]),
  handler23 = (url) =>
    invokeCommand("import_link", {
      url: url,
    }),
  handler24 = () => invokeCommand("pick_playlist_file"),
  handler25 = (name, content) =>
    invokeCommand("save_onda", {
      name: name,
      content: content,
    }),
  handler26 = (playlistId) =>
    invokeCommand("pick_cover", {
      playlistId: playlistId,
    }),
  handler27 = (playlistId) =>
    isTauri
      ? invokeCommand("clear_cover", {
          playlistId: playlistId,
        })
      : Promise.resolve(),
  handler28 = (settings) =>
    invokeCommand("backup_create", {
      settings: settings,
    }),
  handler29 = () => invokeCommand("backup_restore"),
  handler30 = () =>
    isTauri ? invokeCommand("autostart_get") : Promise.resolve(!1),
  handler31 = (enabled) =>
    invokeCommand("autostart_set", {
      enabled: enabled,
    }),
  handler32 = () =>
    isTauri ? invokeCommand("launch_minimized") : Promise.resolve(!1),
  handler33 = (text) =>
    isTauri
      ? invokeCommand("tray_tooltip", {
          text: text,
        }).catch(() => {})
      : Promise.resolve();
async function toAssetUrl(cover) {
  if (!isTauri || !cover) return cover || "";
  const { convertFileSrc: local835 } = await handler2(async () => {
    const { convertFileSrc: local836 } = await import("./tauri-core.js");
    return {
      convertFileSrc: local836,
    };
  }, []);
  return local835(cover);
}
const handler34 = () =>
    isTauri ? invokeCommand("media_list") : Promise.resolve([]),
  handler35 = () => invokeCommand("media_pick"),
  handler36 = (paths) =>
    invokeCommand("media_import", {
      paths: paths,
    }),
  handler37 = (track, token) =>
    invokeCommand("media_download", {
      track: track,
      token: token,
    }),
  handler38 = (token) =>
    invokeCommand("media_cancel", {
      token: token,
    }),
  handler39 = (arg698) =>
    invokeCommand("media_remove", {
      id: arg698,
    }),
  moduleExports2 = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        album: fetchAlbum,
        artist: fetchArtist,
        autostartGet: handler30,
        autostartSet: handler31,
        backupCreate: handler28,
        backupRestore: handler29,
        cancelDownload: handler38,
        clearCover: handler27,
        deleteMedia: handler39,
        downloadTrack: handler37,
        fileSrc: toAssetUrl,
        importAudio: handler36,
        importLink: handler23,
        inTauri: isTauri,
        invalidateStream: handler21,
        isMac: isMac,
        launchMinimized: handler32,
        loadLibrary: invokeLibraryLoad,
        loudness: handler8,
        lyrics: fetchLyrics,
        lyricsSearch: handler7,
        mediaList: handler34,
        pickAudio: handler35,
        pickCover: handler26,
        pickPlaylistFile: handler24,
        prefetch: prefetchTrack,
        radio: fetchRadio,
        saveLibrary: invokeLibrarySave,
        saveOnda: handler25,
        searchCards: invokeSearchCards,
        searchSongs: invokeSearchSongs,
        searchSoundcloud: handler22,
        songCover: invokeSongCover,
        statsExport: handler6,
        statsRecord: invokeStatsRecord,
        statsSummary: invokeStatsSummary,
        streamUrl: invokeStreamUrl,
        syncFolderPick: handler11,
        syncFolderRead: handler13,
        syncFolderWrite: handler12,
        syncPick: handler10,
        syncSave: handler9,
        trayTooltip: handler33,
        updateApply: handler18,
        updateAtExit: handler19,
        updateCheck: handler16,
        updateDownload: handler17,
        updateOpen: handler20,
        windowAction: windowAction,
        ytdlpInfo: handler14,
        ytdlpUpdate: handler15,
      },
      Symbol.toStringTag,
      {
        value: "Module",
      },
    ),
  );
var tplDivLights = template(
  '<div class="lights svelte-17yrcpc" role="group" aria-label="Finestra"><button class="close svelte-17yrcpc" aria-label="Chiudi"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-17yrcpc"><path d="M3.5 3.5l5 5M8.5 3.5l-5 5"></path></svg></button> <button class="minimize svelte-17yrcpc" aria-label="Riduci a icona"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-17yrcpc"><path d="M3 6h6"></path></svg></button> <button class="zoom svelte-17yrcpc" aria-label="Ingrandisci"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-17yrcpc"><path d="M3.6 8.4V4.8l3.6 3.6zM8.4 3.6v3.6L4.8 3.6z" class="fill svelte-17yrcpc"></path></svg></button></div>',
);
function WindowControlsView(node17, arg700) {
  (push(arg700, !1), inspect());
  var local837 = tplDivLights(),
    node1 = childNode(local837),
    node2 = siblingNode(node1, 2),
    node3 = siblingNode(node2, 2);
  (eventDirective("click", node1, () => windowAction("close")),
    eventDirective("click", node2, () => windowAction("minimize")),
    eventDirective("click", node3, () => windowAction("maximize")),
    appendNode(node17, local837),
    pop());
}
delegateEvents(["click"]);
const streamUrlCache = new Map(),
  coverBreakpoints = [120, 300, 544];
function pickBreakpoint(arg701) {
  return (
    coverBreakpoints.find((item) => item >= arg701) ??
    coverBreakpoints[coverBreakpoints.length - 1]
  );
}
function resolveThumbnail(src, arg704 = 300) {
  if (!src)
    return {
      src: "",
      fallback: "",
    };
  const local838 = src.match(
    /^https:\/\/i\.ytimg\.com\/vi(?:_webp)?\/([\w-]{11})\//,
  );
  return local838
    ? {
        src: `https://i.ytimg.com/vi/${local838[1]}/maxresdefault.jpg`,
        fallback: `https://i.ytimg.com/vi/${local838[1]}/hqdefault.jpg`,
      }
    : /googleusercontent\.com|ggpht\.com/.test(src) && src.includes("=w")
      ? {
          src: `${src.slice(0, src.lastIndexOf("=w"))}=w${arg704}-h${arg704}-p-l90-rj`,
          fallback: "",
        }
      : {
          src: src,
          fallback: "",
        };
}
let retryAttempts = 0;
const retryWaiters = [];
function acquireImageSlot() {
  return retryAttempts < 4
    ? (retryAttempts++, Promise.resolve())
    : new Promise((resolve) => retryWaiters.push(resolve));
}
function releaseImageSlot() {
  const local839 = retryWaiters.shift();
  local839 ? local839() : retryAttempts--;
}
function loadImage(src) {
  return new Promise((fn, onerror) => {
    const image = new Image();
    ((image.crossOrigin = "anonymous"),
      (image.decoding = "async"),
      (image.onload = () => fn(image)),
      (image.onerror = onerror),
      (image.src = src));
  });
}
async function loadImageWithRetry(arg709) {
  for (const local841 of [0, 1500, 4e3]) {
    (local841 &&
      (await new Promise((resolve) => setTimeout(resolve, local841))),
      await acquireImageSlot());
    try {
      return await loadImage(arg709);
    } catch {
    } finally {
      releaseImageSlot();
    }
  }
  throw new Error(`copertina non caricata: ${arg709}`);
}
function detectImageBounds(arg711) {
  const local842 = 96 / Math.max(arg711.naturalWidth, arg711.naturalHeight),
    local843 = Math.max(1, Math.round(arg711.naturalWidth * local842)),
    local844 = Math.max(1, Math.round(arg711.naturalHeight * local842)),
    local845 = new OffscreenCanvas(local843, local844).getContext("2d", {
      willReadFrequently: !0,
    });
  local845.drawImage(arg711, 0, 0, local843, local844);
  const data = local845.getImageData(0, 0, local843, local844).data,
    handler104 = (arg712, arg713) => {
      const local851 = (arg713 * local843 + arg712) * 4;
      return data[local851] + data[local851 + 1] + data[local851 + 2] < 3 * 22;
    },
    handler105 = (arg714) => {
      let local852 = 0;
      for (let local853 = 0; local853 < local843; local853++)
        local852 += handler104(local853, arg714);
      return local852 / local843 > 0.9;
    },
    handler106 = (arg715, arg716, arg717) => {
      let local854 = 0;
      for (let local855 = arg716; local855 <= arg717; local855++)
        local854 += handler104(arg715, local855);
      return local854 / (arg717 - arg716 + 1) > 0.9;
    };
  let local847 = 0,
    local848 = local844 - 1,
    local849 = 0,
    _ = local843 - 1;
  for (; local847 < local848 && handler105(local847);) local847++;
  for (; local848 > local847 && handler105(local848);) local848--;
  for (; local849 < _ && handler106(local849, local847, local848);) local849++;
  for (; _ > local849 && handler106(_, local847, local848);) _--;
  if (
    _ - local849 + 1 < local843 * 0.3 ||
    local848 - local847 + 1 < local844 * 0.3
  )
    return {
      x: 0,
      y: 0,
      w: arg711.naturalWidth,
      h: arg711.naturalHeight,
    };
  const local850 = 1 / local842;
  return {
    x: local849 * local850,
    y: local847 * local850,
    w: (_ - local849 + 1) * local850,
    h: (local848 - local847 + 1) * local850,
  };
}
async function renderCoverImage(arg718, arg719, arg720) {
  let local856;
  try {
    if (
      ((local856 = await loadImageWithRetry(arg718)),
      arg719 && local856.naturalWidth <= 120)
    )
      throw new Error("segnaposto");
  } catch {
    if (!arg719) throw new Error("copertina non disponibile");
    local856 = await loadImageWithRetry(arg719);
  }
  const local857 = detectImageBounds(local856),
    local858 = new OffscreenCanvas(arg720, arg720),
    local859 = local858.getContext("2d");
  local859.imageSmoothingQuality = "high";
  const local860 = local857.w / local857.h;
  if (local860 > 0.9 && local860 < 1.1) {
    const local862 = Math.min(local857.w, local857.h);
    local859.drawImage(
      local856,
      local857.x + (local857.w - local862) / 2,
      local857.y + (local857.h - local862) / 2,
      local862,
      local862,
      0,
      0,
      arg720,
      arg720,
    );
  } else {
    local859.filter = `blur(${Math.round(arg720 / 18)}px) brightness(0.7) saturate(1.3)`;
    const local863 = Math.max(arg720 / local857.w, arg720 / local857.h) * 1.15;
    (local859.drawImage(
      local856,
      local857.x,
      local857.y,
      local857.w,
      local857.h,
      (arg720 - local857.w * local863) / 2,
      (arg720 - local857.h * local863) / 2,
      local857.w * local863,
      local857.h * local863,
    ),
      (local859.filter = "none"));
    const local864 = Math.min(arg720 / local857.w, arg720 / local857.h);
    local859.drawImage(
      local856,
      local857.x,
      local857.y,
      local857.w,
      local857.h,
      (arg720 - local857.w * local864) / 2,
      (arg720 - local857.h * local864) / 2,
      local857.w * local864,
      local857.h * local864,
    );
  }
  const result = await local858.convertToBlob({
    type: "image/jpeg",
    quality: 0.9,
  });
  return URL.createObjectURL(result);
}
function getCoverUrl(thumbnail, arg722 = 300) {
  if (!thumbnail) return Promise.resolve("");
  const local865 = pickBreakpoint(arg722),
    { src: local866, fallback: local867 } = resolveThumbnail(
      thumbnail,
      local865,
    ),
    local868 = `${local865}|${local866}`;
  if (!streamUrlCache.has(local868)) {
    const local869 =
      /googleusercontent\.com|ggpht\.com/.test(local866) &&
      local866.includes("=w")
        ? loadImageWithRetry(local866)
            .then(() => local866)
            .catch(() => (streamUrlCache.delete(local868), ""))
        : renderCoverImage(local866, local867, local865).catch(
            () => (streamUrlCache.delete(local868), ""),
          );
    streamUrlCache.set(local868, local869);
  }
  return streamUrlCache.get(local868);
}
var tplImg = template('<img alt="" draggable="false"/>'),
  tplSpanArt = template('<span class="art svelte-63j43c"><!></span>');
function CoverImageView(arg723, arg724) {
  push(arg724, !0);
  let local870 = prop(arg724, "url", 3, ""),
    local871 = prop(arg724, "size", 3, 160),
    local872 = prop(arg724, "lazy", 3, !0),
    state4 = state(""),
    local873 = !1;
  function refreshCoverSource() {
    if (local873 || !local870()) {
      setNumber(state4, "");
      return;
    }
    local873 = !0;
    const local875 = (get(state4) === local870(), local870());
    (setNumber(state4, ""),
      setTimeout(() => {
        get(state4) || setNumber(state4, local875, !0);
      }, 1200));
  }
  let state5 = state(!1);
  userEffect(() => {
    const local876 = local870(),
      _ = Math.round(local871() * (window.devicePixelRatio || 1));
    ((local873 = !1),
      getCoverUrl(local876, _).then((value) => {
        local876 === local870() &&
          (value !== get(state4) && setNumber(state5, !1),
          setNumber(state4, value, !0));
      }));
  });
  var local874 = tplSpanArt(),
    node4 = childNode(local874);
  {
    var handler107 = (arg726) => {
      var _ = tplImg();
      let local877;
      (templateEffect(() => {
        (setAttributeCached(_, "src", get(state4)),
          setAttributeCached(_, "loading", local872() ? "lazy" : "eager"),
          (local877 = setClass(_, 1, "svelte-63j43c", null, local877, {
            shown: get(state5),
          })));
      }),
        eventHandler("load", _, () => setNumber(state5, !0)),
        eventHandler("error", _, refreshCoverSource),
        appendNode(arg726, _));
    };
    ifBlock(node4, (fn) => {
      get(state4) && fn(handler107);
    });
  }
  (appendNode(arg723, local874), pop());
}
const moduleExports3 = {
    "volume-off":
      '<path d="M11 5 6 9H3v6h3l5 4Z"/><path d="m16 9 5 6m0-6-5 6"/>',
    refresh:
      '<path d="M3 12a9 9 0 0 1 15.36-6.36L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.36 6.36L3 16"/><path d="M8 16H3v5"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/>',
    heart:
      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    history:
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    list: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    settings:
      '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
    queue:
      '<path d="M21 15V6"/><path d="M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/><path d="M12 12H3"/><path d="M16 6H3"/><path d="M12 18H3"/>',
    lyrics:
      '<path d="m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12"/><path d="M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5"/><circle cx="16" cy="7" r="5"/>',
    shuffle:
      '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
    repeat:
      '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    "repeat-one":
      '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/>',
    more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    trash:
      '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    "volume-low":
      '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/>',
    "volume-high":
      '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
    download:
      '<path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
    chart:
      '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    minimize: '<path d="M6 12h12"/>',
    timer:
      '<path d="M10 2h4"/><path d="M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    mini: '<path d="M2 10V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><rect x="2" y="14" width="10" height="7" rx="2"/>',
    import:
      '<path d="M12 3v12"/><path d="m8 11 4 4 4-4"/><path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4"/>',
    maximize: '<rect width="12" height="12" x="6" y="6" rx="2"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    play: '<path d="M8 5.14v13.72a1.14 1.14 0 0 0 1.74.97l10.9-6.86a1.14 1.14 0 0 0 0-1.94L9.74 4.17A1.14 1.14 0 0 0 8 5.14Z"/>',
    pause:
      '<rect x="6" y="4.5" width="4.2" height="15" rx="1.4"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4"/>',
    next: '<path d="M4.5 6.03v11.94a1 1 0 0 0 1.53.85l9.12-5.97a1 1 0 0 0 0-1.7L6.03 5.18A1 1 0 0 0 4.5 6.03Z"/><rect x="16.8" y="5" width="2.7" height="14" rx="1.35"/>',
    prev: '<path d="M19.5 6.03v11.94a1 1 0 0 1-1.53.85l-9.12-5.97a1 1 0 0 1 0-1.7l9.12-5.97a1 1 0 0 1 1.53.85Z"/><rect x="4.5" y="5" width="2.7" height="14" rx="1.35"/>',
  },
  playbackCommands = new Set(["play", "pause", "next", "prev"]);
var mediaIcon = fromSvg(
  '<svg viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="svelte-186tu3i"></svg>',
);
function IconView(arg728, arg729) {
  push(arg729, !0);
  let local878 = prop(arg729, "size", 3, 22),
    local879 = prop(arg729, "filled", 3, !1),
    derived1 = userDerived(
      () => local879() || playbackCommands.has(arg729.name),
    );
  var local880 = mediaIcon();
  (html(local880, () => moduleExports3[arg729.name] ?? "", !0),
    templateEffect(
      (arg730) => {
        (setAttributeCached(local880, "width", local878()),
          setAttributeCached(local880, "height", local878()),
          setAttributeCached(
            local880,
            "fill",
            get(derived1) ? "currentColor" : "none",
          ),
          setAttributeCached(local880, "stroke", arg730));
      },
      [() => (playbackCommands.has(arg729.name) ? "none" : "currentColor")],
    ),
    appendNode(arg728, local880),
    pop());
}
const maxHistoryEntries = 5e3,
  longTrackSeconds = 600,
  dayMilliseconds = 864e5,
  handler40 = ({
    id: arg731,
    title: arg732 = "",
    artist: arg733 = "",
    album: arg734 = "",
    duration: arg735 = 0,
    thumbnail: arg736 = "",
    artist_id: arg737 = "",
    artists: arg738 = [],
  }) => ({
    id: arg731,
    title: arg732,
    artist: arg733,
    album: arg734,
    duration: arg735,
    thumbnail: arg736,
    artist_id: arg737,
    artists: arg738,
  }),
  handler41 = (arg739) => String(arg739).padStart(2, "0"),
  handler42 = (arg740 = new Date()) =>
    `${arg740.getFullYear()}-${handler41(arg740.getMonth() + 1)}`,
  handler43 = (arg741 = new Date()) =>
    `${handler42(arg741)}-${handler41(arg741.getDate())}`;
function createEmptyStats() {
  return {
    history: [],
    hours: Array(24).fill(0),
    weekdays: Array(7).fill(0),
    first: {},
    last: {},
    plays: {},
    meta: {},
    positions: {},
    notes: {},
    folders: [],
    smart: [],
    seen: [],
    device: "",
    remote: {},
  };
}
function normalizeStats(arg742) {
  const emptyStats = createEmptyStats();
  if (!arg742 || typeof arg742 != "object") return emptyStats;
  const config23 = {
    ...emptyStats,
  };
  for (const local882 of Object.keys(emptyStats)) {
    const local883 = arg742[local882];
    ((Array.isArray(emptyStats[local882])
      ? Array.isArray(local883)
      : local883 && typeof local883 == "object" && !Array.isArray(local883)) ||
      (typeof emptyStats[local882] == "string" &&
        typeof local883 == "string")) &&
      (config23[local882] = local883);
  }
  return (
    config23.hours.length !== 24 &&
      (config23.hours = Array.from(
        {
          length: 24,
        },
        (arg743, arg744) => Number(config23.hours[arg744]) || 0,
      )),
    config23.weekdays.length !== 7 &&
      (config23.weekdays = Array.from(
        {
          length: 7,
        },
        (arg745, arg746) => Number(config23.weekdays[arg746]) || 0,
      )),
    config23
  );
}
function recordPlay(arg747, arg748, arg749, arg750, arg751 = new Date()) {
  if (!arg748?.id || !(arg749 > 0)) return;
  const local884 = arg751.getTime();
  ((arg747.hours[arg751.getHours()] += arg749),
    (arg747.weekdays[(arg751.getDay() + 6) % 7] += arg749),
    (arg747.first[arg748.id] ??= local884),
    (arg747.last[arg748.id] = local884),
    (arg747.meta[arg748.id] = handler40(arg748)));
  const local885 = arg747.history.at(-1);
  arg750
    ? ((arg747.plays[arg748.id] = (arg747.plays[arg748.id] ?? 0) + 1),
      arg747.history.push({
        id: arg748.id,
        at: local884,
        ms: arg749,
      }),
      arg747.history.length > maxHistoryEntries &&
        arg747.history.splice(0, arg747.history.length - maxHistoryEntries))
    : local885?.id === arg748.id &&
      local884 - local885.at < 6 * 36e5 &&
      (local885.ms += arg749);
}
function computeStreak(arg752, arg753 = new Date()) {
  const set = new Set(
      Object.entries(arg752 ?? {})
        .filter(([, arg754]) => arg754 >= 6e4)
        .map(([arg755]) => arg755),
    ),
    sorted = [...set].sort();
  let local888 = 0,
    local889 = 0,
    local890 = null,
    local891 = "";
  for (const local894 of sorted) {
    const local895 = Date.parse(`${local894}T12:00:00`);
    ((local889 =
      local890 !== null &&
      Math.round((local895 - local890) / dayMilliseconds) === 1
        ? local889 + 1
        : 1),
      local889 > local888 && ((local888 = local889), (local891 = local894)),
      (local890 = local895));
  }
  let local892 = 0;
  const date = new Date(arg753);
  for (
    set.has(handler43(date)) || date.setDate(date.getDate() - 1);
    set.has(handler43(date));
  )
    (local892++, date.setDate(date.getDate() - 1));
  return {
    current: local892,
    best: local888,
    bestEnd: local891,
  };
}
function computeTopEntries(arg756, arg757) {
  let local896 = null;
  for (const [local899, local900] of Object.entries(arg756 ?? {}))
    (!local896 || local900 > local896.ms) &&
      (local896 = {
        key: local899,
        ms: local900,
      });
  const map = new Map();
  for (const local901 of arg757 ?? []) {
    const local902 = `${handler43(new Date(local901.at))}|${local901.id}`;
    map.set(local902, (map.get(local902) ?? 0) + 1);
  }
  let local898 = null;
  for (const [local903, local904] of map)
    if (!local898 || local904 > local898.n) {
      const [local905, local906] = local903.split("|");
      local898 = {
        key: local905,
        id: local906,
        n: local904,
      };
    }
  return {
    bestDay: local896,
    repeat: local898 && local898.n > 1 ? local898 : null,
  };
}
const handler44 = (...arg758) =>
  arg758.reduce((arg759, arg760) =>
    arg759.map((item, index) => item + (Number(arg760?.[index]) || 0)),
  );
function mergeRemoteStats(...arg763) {
  const config24 = {};
  for (const local907 of arg763)
    for (const [local908, local909] of Object.entries(local907 ?? {})) {
      const local910 = (config24[local908] ??= {});
      for (const [local911, local912] of Object.entries(local909 ?? {})) {
        const local913 = (local910[local911] ??= {
          ms: 0,
          plays: 0,
        });
        ((local913.ms += Number(local912?.ms) || 0),
          (local913.plays += Number(local912?.plays) || 0));
      }
    }
  return config24;
}
function sumCounters(...arg764) {
  const config25 = {};
  for (const local914 of arg764)
    for (const [local915, local916] of Object.entries(local914 ?? {}))
      config25[local915] = (config25[local915] ?? 0) + (Number(local916) || 0);
  return config25;
}
function collectHistory(extra) {
  const mapped = (extra.history ?? []).map((item) => ({
      ...item,
      device: "",
    })),
    local918 = Object.entries(extra.remote ?? {}).flatMap(([arg767, arg768]) =>
      (arg768.history ?? []).map((item) => ({
        ...item,
        device: arg768.name || arg767,
      })),
    );
  return [...mapped, ...local918].sort(
    (arg770, arg771) => arg771.at - arg770.at,
  );
}
function findTrackMeta(extra, arg773) {
  if (extra.meta?.[arg773]) return extra.meta[arg773];
  for (const local919 of Object.values(extra.remote ?? {}))
    if (local919.meta?.[arg773]) return local919.meta[arg773];
  return null;
}
const wrappedSections = [
    {
      kind: "top-month",
      label: "Più ascoltati del mese",
      describe: () => "I brani che ascolti di più questo mese",
    },
    {
      kind: "top-all",
      label: "Più ascoltati di sempre",
      describe: () => "I brani con più ascolti in assoluto",
    },
    {
      kind: "forgotten",
      label: "Preferiti dimenticati",
      describe: (arg774) =>
        `Preferiti non ascoltati da ${arg774.days ?? 30} giorni`,
    },
    {
      kind: "discovered",
      label: "Scoperti di recente",
      describe: (arg775) =>
        `Brani ascoltati per la prima volta negli ultimi ${arg775.days ?? 30} giorni`,
    },
    {
      kind: "artist",
      label: "Solo un artista",
      describe: (arg776) =>
        `Tutti i brani di ${arg776.artist || "…"} nella tua libreria`,
    },
    {
      kind: "tag",
      label: "Con un tag",
      describe: (arg777) => `Brani con il tag «${arg777.tag || "…"}»`,
    },
    {
      kind: "night",
      label: "Ascolti notturni",
      describe: () => "I brani che ascolti più spesso dopo le 22",
    },
  ],
  handler45 = (arg778) =>
    wrappedSections
      .find((item) => item.kind === arg778?.kind)
      ?.describe(arg778 ?? {}) ?? "",
  handler46 = (arg780 = "") =>
    arg780
      .split(/\s*(?:,|&|\s+e\s+|\s+x\s+|\s+feat\.?\s+)\s*/i)[0]
      .trim()
      .toLowerCase(),
  handler47 = (items) => [
    ...new Map(
      items.filter((item) => item?.id).map((item) => [item.id, item]),
    ).values(),
  ];
function buildWrappedData(arg784, arg785) {
  const local920 = arg785.now ?? Date.now(),
    extra = arg785.extra,
    local922 = handler47([
      ...(arg785.favorites ?? []),
      ...(arg785.playlists ?? []).flatMap((item) => item.tracks),
      ...(arg785.recent ?? []),
    ]),
    map = new Map(local922.map((item) => [item.id, item])),
    handler108 = (arg788) => map.get(arg788) ?? findTrackMeta(extra, arg788),
    handler109 = (arg789) => {
      const _ = new Map();
      for (const local926 of arg789)
        for (const [local927, local928] of Object.entries(
          arg785.months?.[local926] ?? {},
        ))
          _.set(
            local927,
            (_.get(local927) ?? 0) + local928.plays * 4 + local928.ms / 6e4,
          );
      return [..._]
        .sort((arg790, arg791) => arg791[1] - arg790[1])
        .map(([arg792]) => handler108(arg792))
        .filter(Boolean);
    },
    local924 = Number(arg784.days) || 30,
    handler110 = (arg793) =>
      Math.max(
        extra.last?.[arg793] ?? 0,
        ...Object.values(extra.remote ?? {}).map((_) => _.last?.[arg793] ?? 0),
      ),
    handler111 = (arg794) =>
      Math.min(
        extra.first?.[arg794] ?? 1 / 0,
        ...Object.values(extra.remote ?? {}).map(
          (_) => _.first?.[arg794] ?? 1 / 0,
        ),
      );
  let items = [];
  switch (arg784.kind) {
    case "top-month":
      items = handler109([handler42(new Date(local920))]);
      break;
    case "top-all":
      items = handler109(Object.keys(arg785.months ?? {}));
      break;
    case "forgotten":
      items = (arg785.favorites ?? []).filter(
        (item) => local920 - handler110(item.id) > local924 * dayMilliseconds,
      );
      break;
    case "discovered": {
      items = [
        ...new Set([
          ...Object.keys(extra.first ?? {}),
          ...Object.values(extra.remote ?? {}).flatMap((_) =>
            Object.keys(_.first ?? {}),
          ),
        ]),
      ]
        .filter((_) => local920 - handler111(_) <= local924 * dayMilliseconds)
        .sort((_, arg796) => handler111(arg796) - handler111(_))
        .map(handler108)
        .filter(Boolean);
      break;
    }
    case "artist": {
      const text = (arg784.artist ?? "").trim().toLowerCase(),
        _ = handler47([
          ...local922,
          ...Object.keys(extra.meta ?? {}).map(handler108),
        ]);
      items = text
        ? _.filter(
            (item) =>
              (item.artist ?? "")
                .toLowerCase()
                .split(/\s*(?:,|&|\s+e\s+|\s+x\s+|\s+feat\.?\s+)\s*/i)
                .some((arg798) => arg798.trim() === text) ||
              handler46(item.artist) === text,
          )
        : [];
      break;
    }
    case "tag": {
      const text = (arg784.tag ?? "").trim().toLowerCase();
      items = Object.entries(extra.notes ?? {})
        .filter(([, _]) =>
          (_.tags ?? []).some((item) => item.toLowerCase() === text),
        )
        .map(([_]) => handler108(_))
        .filter(Boolean);
      break;
    }
    case "night": {
      const local931 = new Map();
      for (const _ of collectHistory(extra)) {
        const local932 = new Date(_.at).getHours();
        (local932 >= 22 || local932 < 5) &&
          local931.set(_.id, (local931.get(_.id) ?? 0) + 1);
      }
      items = [...local931]
        .sort((_, arg800) => arg800[1] - _[1])
        .map(([_]) => handler108(_))
        .filter(Boolean);
      break;
    }
  }
  return handler47(items).slice(0, 100);
}
const handler48 = (arg801, arg802) => arg801.notes?.[arg802]?.tags ?? [];
function countTags(arg803) {
  const map = new Map();
  for (const local934 of Object.values(arg803.notes ?? {}))
    for (const local935 of local934.tags ?? [])
      map.set(local935, (map.get(local935) ?? 0) + 1);
  return [...map]
    .sort(
      (arg804, arg805) =>
        arg805[1] - arg804[1] || arg804[0].localeCompare(arg805[0]),
    )
    .map(([arg806, arg807]) => ({
      tag: arg806,
      count: arg807,
    }));
}
function parseTags(input) {
  const set = new Set();
  return String(input ?? "")
    .split(/[,#\n]+/)
    .map((item) => item.trim().toLowerCase())
    .filter(
      (item) => item && item.length <= 30 && !set.has(item) && set.add(item),
    )
    .slice(0, 12);
}
function saveTrackNote(arg811, arg812, arg813, arg814) {
  const config26 = {
    note: String(arg813 ?? "")
      .trim()
      .slice(0, 500),
    tags: arg814 ?? [],
  };
  !config26.note && !config26.tags.length
    ? delete arg811.notes[arg812.id]
    : ((arg811.notes[arg812.id] = config26),
      (arg811.meta[arg812.id] ??= handler40(arg812)));
}
const handler49 = (arg815, arg816 = 0) =>
  Math.max(Number(arg815?.duration) || 0, arg816) >= longTrackSeconds;
function getResumePosition(arg817, arg818, arg819 = 0) {
  const local937 = arg817.positions?.[arg818?.id],
    local938 = Math.max(Number(arg818?.duration) || 0, arg819);
  return !local937 ||
    !handler49(arg818, arg819) ||
    local937.pos < 30 ||
    (local938 && local937.pos > local938 - 30)
    ? 0
    : local937.pos;
}
function savePlaybackPosition(arg820, arg821, arg822, arg823 = 0) {
  if (!arg821?.id || !handler49(arg821, arg823)) return !1;
  const local939 = Math.max(Number(arg821.duration) || 0, arg823);
  if (arg822 < 30 || (local939 && arg822 > local939 - 30)) {
    const local942 = !!arg820.positions[arg821.id];
    return (delete arg820.positions[arg821.id], local942);
  }
  const local940 = arg820.positions[arg821.id];
  if (local940 && Math.abs(local940.pos - arg822) < 5) return !1;
  arg820.positions[arg821.id] = {
    pos: Math.round(arg822),
    at: Date.now(),
  };
  const local941 = Object.entries(arg820.positions);
  if (local941.length > 200)
    for (const [local943] of local941
      .sort((arg824, arg825) => arg824[1].at - arg825[1].at)
      .slice(0, local941.length - 200))
      delete arg820.positions[local943];
  return !0;
}
function createSeededRandom(arg826) {
  let local944 = 2166136261;
  for (const local945 of arg826)
    local944 = Math.imul(local944 ^ local945.charCodeAt(0), 16777619);
  return () => (
    (local944 = Math.imul(local944 ^ (local944 >>> 15), 2246822507)),
    (local944 = Math.imul(local944 ^ (local944 >>> 13), 3266489909)),
    ((local944 ^= local944 >>> 16) >>> 0) / 4294967296
  );
}
function buildDailyMix(
  arg827,
  arg828 = handler43(),
  arg829 = 4,
  arg830 = () => !0,
) {
  const seededRandom = createSeededRandom(arg828),
    map = new Map();
  for (const local950 of arg827) {
    if (!local950?.id || !arg830(local950.id)) continue;
    const local951 = handler46(local950.artist);
    (map.has(local951) || map.set(local951, []),
      map.get(local951).length < 3 && map.get(local951).push(local950));
  }
  const local948 = [...map.keys()].slice(0, arg829 * 3);
  for (let local952 = local948.length - 1; local952 > 0; local952--) {
    const local953 = Math.floor(seededRandom() * (local952 + 1));
    [local948[local952], local948[local953]] = [
      local948[local953],
      local948[local952],
    ];
  }
  const items = [];
  for (let local954 = 0; local954 < arg829 && local948.length; local954++) {
    const mapped = local948.splice(0, 2).map((item) => {
      const value = map.get(item);
      return value[Math.floor(seededRandom() * value.length)];
    });
    items.push(mapped);
  }
  return items;
}
function mergeUniqueTracks(arg832 = [], arg833 = []) {
  const set = new Set(arg832.map((item) => item.id));
  return [
    ...arg832,
    ...arg833.filter(
      (item) => item?.id && !set.has(item.id) && set.add(item.id),
    ),
  ];
}
function buildSyncPayload(device, name, arg838) {
  const extra = arg838.extra;
  return {
    format: "onda-sync",
    version: 1,
    device: device,
    name: name,
    at: Date.now(),
    favorites: (arg838.favorites ?? []).map(handler40),
    playlists: (arg838.playlists ?? [])
      .filter((item) => !String(item.id).startsWith("local_"))
      .map((item) => ({
        id: item.id,
        name: item.name,
        tracks: item.tracks.map(handler40),
      })),
    recent: (arg838.recent ?? []).slice(0, 100).map(handler40),
    trims: arg838.trims ?? {},
    taste: arg838.taste ?? null,
    blocked: arg838.blocked ?? null,
    folders: extra.folders ?? [],
    smart: extra.smart ?? [],
    notes: extra.notes ?? {},
    positions: extra.positions ?? {},
    stats: {
      months: arg838.months ?? {},
      days: arg838.days ?? {},
      hours: extra.hours,
      weekdays: extra.weekdays,
      first: extra.first,
      last: extra.last,
      plays: extra.plays,
      history: extra.history,
      meta: extra.meta,
    },
    session: arg838.session ?? null,
  };
}
function importSyncPayload(
  config31,
  data,
  { playable: arg843 = () => !0 } = {},
) {
  if (data?.format !== "onda-sync")
    throw new Error("Non è un file di sincronizzazione di Onda");
  if (data.device && data.device === config31.extra.device)
    throw new Error("Questo file viene da questo stesso dispositivo");
  const handler112 = (arg844) =>
      (arg844 ?? []).filter((item) => item?.id && arg843(item)).map(handler40),
    config27 = {
      playlists: 0,
      favorites: 0,
      folders: 0,
      smart: 0,
      notes: 0,
    };
  for (const local962 of data.playlists ?? []) {
    const local963 = handler112(local962.tracks),
      found = config31.playlists.find((item) => item.id === local962.id);
    if (found) {
      const length = found.tracks.length;
      ((found.tracks = mergeUniqueTracks(found.tracks, local963)),
        found.tracks.length !== length && config27.playlists++);
    } else
      (config31.playlists.push({
        id: local962.id,
        name: local962.name || "Playlist",
        tracks: local963,
      }),
        config27.playlists++);
  }
  const local959 = mergeUniqueTracks(
    config31.favorites,
    handler112(data.favorites),
  );
  ((config27.favorites = local959.length - config31.favorites.length),
    config31.favorites.splice(0, config31.favorites.length, ...local959));
  const items = mergeUniqueTracks(
    config31.recent,
    handler112(data.recent),
  ).slice(0, 200);
  config31.recent.splice(0, config31.recent.length, ...items);
  for (const [local966, local967] of Object.entries(data.trims ?? {}))
    config31.trims[local966] ??= local967;
  const extra = config31.extra;
  for (const local968 of data.folders ?? []) {
    const found = extra.folders.find((item) => item.id === local968.id);
    found
      ? (found.playlists = [
          ...new Set([...found.playlists, ...(local968.playlists ?? [])]),
        ])
      : (extra.folders.push({
          id: local968.id,
          name: local968.name,
          playlists: [...(local968.playlists ?? [])],
        }),
        config27.folders++);
  }
  for (const local970 of data.smart ?? [])
    extra.smart.some((item) => item.id === local970.id) ||
      (extra.smart.push(local970), config27.smart++);
  for (const [local971, local972] of Object.entries(data.notes ?? {})) {
    const local973 = extra.notes[local971];
    local973
      ? (extra.notes[local971] = {
          note: local973.note || local972.note || "",
          tags: [
            ...new Set([...(local973.tags ?? []), ...(local972.tags ?? [])]),
          ],
        })
      : ((extra.notes[local971] = local972), config27.notes++);
  }
  for (const [local974, local975] of Object.entries(data.positions ?? {}))
    (!extra.positions[local974] ||
      extra.positions[local974].at < local975.at) &&
      (extra.positions[local974] = local975);
  return (
    data.device &&
      (extra.remote[data.device] = {
        name: data.name || "Altro dispositivo",
        at: data.at || Date.now(),
        ...(data.stats ?? {}),
      }),
    config27
  );
}
function mergeRemoteExtra(arg849) {
  const local976 = Object.values(arg849.remote ?? {});
  return {
    months: mergeRemoteStats(...local976.map((item) => item.months)),
    days: sumCounters(...local976.map((item) => item.days)),
    hours: handler44(Array(24).fill(0), ...local976.map((item) => item.hours)),
    weekdays: handler44(
      Array(7).fill(0),
      ...local976.map((item) => item.weekdays),
    ),
    meta: Object.assign({}, ...local976.map((item) => item.meta ?? {})),
  };
}
const handler50 = (item) =>
  Number(String(item?.subtitle ?? "").match(/\b(20\d\d)\b/)?.[1]) || 0;
function filterByYear(arg856, arg857 = new Date()) {
  const local977 = arg857.getFullYear(),
    local978 = arg857.getMonth() === 0 ? local977 - 1 : local977;
  return arg856
    .filter((item) => handler50(item) >= local978)
    .sort((arg859, arg860) => handler50(arg860) - handler50(arg859));
}
function formatDayLabel(date, arg862 = new Date()) {
  const local979 = handler43(new Date(date));
  if (local979 === handler43(arg862)) return "Oggi";
  const local980 = new Date(arg862);
  return (
    local980.setDate(local980.getDate() - 1),
    local979 === handler43(local980)
      ? "Ieri"
      : new Date(date).toLocaleDateString("it-IT", {
          weekday: "long",
          day: "numeric",
          month: "long",
          ...(new Date(date).getFullYear() !== arg862.getFullYear()
            ? {
                year: "numeric",
              }
            : {}),
        })
  );
}
const store1 = storeSource({
  ready: !1,
  loading: !1,
  loadError: "",
  saveError: "",
  playlists: [],
  favorites: [],
  recent: [],
  extra: createEmptyStats(),
});
let librarySaveTimer,
  saveVersion = 0;
const handler51 = () => saveVersion;
let appliedSaveVersion = 0,
  librarySavePromise = null,
  config6 = {};
function scheduleLibrarySave() {
  store1.ready &&
    (saveVersion++,
    clearTimeout(librarySaveTimer),
    (librarySaveTimer = setTimeout(
      () => flushLibrarySave().catch(() => {}),
      300,
    )));
}
function flushLibrarySave() {
  return (
    clearTimeout(librarySaveTimer),
    store1.ready
      ? librarySavePromise ||
        ((librarySavePromise = (async () => {
          for (; appliedSaveVersion < saveVersion;) {
            const local981 = saveVersion,
              {
                playlists: local982,
                favorites: local983,
                recent: local984,
                extra: local985,
              } = snapshot(store1),
              moduleExports8 = {
                ...config6,
                version: 1,
                playlists: local982,
                favorites: local983,
                recent: local984,
                covers: {
                  ...config7,
                },
                trims: snapshot(store2),
                extra: local985,
              };
            try {
              (await invokeLibrarySave(moduleExports8),
                (appliedSaveVersion = local981),
                (store1.saveError = ""));
            } catch (local986) {
              throw (
                (store1.saveError = `Modifiche non salvate: ${String(local986?.message ?? local986)}`),
                local986
              );
            }
          }
        })().finally(() => {
          librarySavePromise = null;
        })),
        librarySavePromise)
      : Promise.resolve()
  );
}
async function loadLibrary() {
  if (!(store1.loading || store1.ready)) {
    ((store1.loading = !0), (store1.loadError = ""));
    try {
      const result = await invokeLibraryLoad();
      ((config6 = result),
        (store1.playlists = result.playlists ?? []),
        (store1.favorites = result.favorites ?? []),
        (store1.recent = result.recent ?? []),
        (config7 = result.covers ?? {}),
        Object.assign(store2, result.trims ?? {}),
        (store1.extra = normalizeStats(result.extra)),
        store1.extra.device ||
          (store1.extra.device = `pc-${crypto.randomUUID().slice(0, 8)}`),
        (store1.ready = !0),
        refreshCovers().catch(() => {}));
    } catch (local988) {
      store1.loadError = `Impossibile aprire la libreria: ${String(local988?.message ?? local988)}`;
    } finally {
      store1.loading = !1;
    }
  }
}
let config7 = {};
const handler52 = (arg863) => !arg863 || arg863.includes("i.ytimg.com");
function allLibraryTracks() {
  return [
    ...store1.playlists.flatMap((item) => item.tracks),
    ...store1.favorites,
    ...store1.recent,
  ];
}
function updateTrackThumbnail(arg865, thumbnail) {
  for (const local989 of allLibraryTracks())
    local989.id === arg865 && (local989.thumbnail = thumbnail);
}
async function refreshCovers(arg867 = []) {
  const map = new Map();
  for (const local993 of [...arg867, ...allLibraryTracks()])
    if (!local993.id.startsWith("local_") && handler52(local993.thumbnail)) {
      if (config7[local993.id]) {
        ((local993.thumbnail = config7[local993.id]),
          updateTrackThumbnail(local993.id, config7[local993.id]));
        continue;
      }
      config7[local993.id] === void 0 && map.set(local993.id, local993);
    }
  const items = [...map.values()];
  let local992 = !1;
  async function fetchMissingCovers() {
    for (; items.length;) {
      const local994 = items.shift();
      try {
        const result = await invokeSongCover(local994);
        if (((config7[local994.id] = result || ""), result)) {
          updateTrackThumbnail(local994.id, result);
          for (const local996 of arg867)
            local996.id === local994.id && (local996.thumbnail = result);
          local992 = !0;
        }
      } catch {}
    }
  }
  (await Promise.all([
    fetchMissingCovers(),
    fetchMissingCovers(),
    fetchMissingCovers(),
  ]),
    (local992 || map.size) && scheduleLibrarySave());
}
const store2 = storeSource({});
function getTrackTrim(arg868) {
  return store2[arg868] ?? null;
}
function setTrackTrim(arg869, arg870, arg871) {
  (arg870 <= 0 && arg871 <= 0
    ? delete store2[arg869]
    : (store2[arg869] = {
        start: Math.max(0, Math.round(arg870)),
        end: Math.max(0, Math.round(arg871)),
      }),
    scheduleLibrarySave());
}
const handler53 = ({
  id: arg872,
  title: arg873,
  artist: arg874,
  album: arg875,
  duration: arg876,
  thumbnail: arg877,
  artist_id: arg878 = "",
  artists: arg879 = [],
}) => ({
  id: arg872,
  title: arg873,
  artist: arg874,
  album: arg875,
  duration: arg876,
  thumbnail: arg877,
  artist_id: arg878,
  artists: arg879,
});
function isFavorite(arg880) {
  return store1.favorites.some((item) => item.id === arg880);
}
function toggleFavorite(arg882) {
  ((store1.favorites = isFavorite(arg882.id)
    ? store1.favorites.filter((item) => item.id !== arg882.id)
    : [handler53(arg882), ...store1.favorites]),
    scheduleLibrarySave());
}
function addRecentTrack(arg884) {
  ((store1.recent = [
    handler53(arg884),
    ...store1.recent.filter((item) => item.id !== arg884.id),
  ].slice(0, 200)),
    scheduleLibrarySave());
}
function createPlaylist(input, arg887 = []) {
  const config28 = {
    id: crypto.randomUUID().replaceAll("-", ""),
    name: input.trim() || "Nuova playlist",
    tracks: arg887.map(handler53),
  };
  return (
    (store1.playlists = [...store1.playlists, config28]),
    scheduleLibrarySave(),
    config28
  );
}
function findPlaylist(arg888) {
  return store1.playlists.find((item) => item.id === arg888);
}
function addTracksToPlaylist(arg890, items) {
  const playlist = findPlaylist(arg890);
  if (!playlist) return 0;
  const set = new Set(playlist.tracks.map((item) => item.id)),
    mapped = items.filter((item) => !set.has(item.id)).map(handler53);
  return (
    (playlist.tracks = [...playlist.tracks, ...mapped]),
    scheduleLibrarySave(),
    mapped.length
  );
}
function removeTrackFromPlaylist(arg894, arg895) {
  const playlist = findPlaylist(arg894);
  if (!playlist) return;
  let local1001 = playlist.tracks.indexOf(arg895);
  (local1001 < 0 &&
    (local1001 = playlist.tracks.findIndex((item) => item.id === arg895.id)),
    !(local1001 < 0) &&
      ((playlist.tracks = playlist.tracks.filter(
        (item, index) => index !== local1001,
      )),
      scheduleLibrarySave()));
}
function renamePlaylist(arg899, input) {
  const playlist = findPlaylist(arg899);
  playlist &&
    input.trim() &&
    ((playlist.name = input.trim()), scheduleLibrarySave());
}
function deletePlaylist(arg901) {
  ((store1.playlists = store1.playlists.filter((item) => item.id !== arg901)),
    scheduleLibrarySave());
}
function replacePlaylistTracks(arg903, arg904) {
  const playlist = findPlaylist(arg903);
  return playlist
    ? ((playlist.tracks = arg904.map(handler53)),
      scheduleLibrarySave(),
      playlist)
    : null;
}
function movePlaylistTrack(arg905, arg906, arg907) {
  const playlist = findPlaylist(arg905);
  if (!playlist || arg906 === arg907) return;
  const length = playlist.tracks.length;
  if (
    ![arg906, arg907].every(
      (item) => Number.isInteger(item) && item >= 0 && item < length,
    )
  )
    return;
  const items = [...playlist.tracks],
    [local1007] = items.splice(arg906, 1);
  (items.splice(arg907, 0, local1007),
    (playlist.tracks = items),
    scheduleLibrarySave());
}
function removeTracksFromPlaylist(arg909, items) {
  const playlist = findPlaylist(arg909);
  if (!playlist || !items.length) return 0;
  const set = new Set(items),
    local1010 = new Set(
      items
        .filter((item) => !playlist.tracks.includes(item))
        .map((item) => item.id),
    ),
    length = playlist.tracks.length;
  return (
    (playlist.tracks = playlist.tracks.filter(
      (item) => !set.has(item) && !local1010.has(item.id),
    )),
    scheduleLibrarySave(),
    length - playlist.tracks.length
  );
}
function dedupePlaylist(arg914) {
  const playlist = findPlaylist(arg914);
  if (!playlist) return 0;
  const set = new Set(),
    filtered = playlist.tracks.filter((item) =>
      set.has(item.id) ? !1 : set.add(item.id),
    ),
    local1015 = playlist.tracks.length - filtered.length;
  return (
    local1015 && ((playlist.tracks = filtered), scheduleLibrarySave()),
    local1015
  );
}
function countPlaylistDuplicates(arg916) {
  const playlist = findPlaylist(arg916);
  return playlist
    ? playlist.tracks.length -
        new Set(playlist.tracks.map((item) => item.id)).size
    : 0;
}
function setPlaylistCover(arg918, cover) {
  const playlist = findPlaylist(arg918);
  playlist &&
    (cover ? (playlist.cover = cover) : delete playlist.cover,
    scheduleLibrarySave());
}
function exportPlaylistJson(arg920) {
  const playlist = findPlaylist(arg920);
  return playlist
    ? JSON.stringify(
        {
          format: "onda-playlist",
          version: 1,
          name: playlist.name,
          tracks: snapshot(playlist.tracks).map(handler53),
        },
        null,
        2,
      )
    : null;
}
let librarySaveDebounce = null;
function scheduleLibraryFlush(arg921 = !0) {
  if (store1.ready) {
    if (arg921) return scheduleLibrarySave();
    (saveVersion++,
      (librarySaveDebounce ??= setTimeout(() => {
        ((librarySaveDebounce = null), flushLibrarySave().catch(() => {}));
      }, 6e4)));
  }
}
function saveTrackNoteAndTags(arg922, arg923, input) {
  (saveTrackNote(store1.extra, handler53(arg922), arg923, parseTags(input)),
    scheduleLibrarySave());
}
function createFolder(input) {
  const config29 = {
    id: `f${crypto.randomUUID().replaceAll("-", "").slice(0, 12)}`,
    name: input.trim() || "Nuova cartella",
    playlists: [],
  };
  return (
    (store1.extra.folders = [...store1.extra.folders, config29]),
    scheduleLibrarySave(),
    config29
  );
}
const handler54 = (arg926) =>
    store1.extra.folders.find((item) => item.id === arg926),
  handler55 = (arg928) =>
    store1.extra.folders.find((item) => item.playlists.includes(arg928)) ??
    null;
function togglePlaylistInFolder(arg930, arg931) {
  ((store1.extra.folders = store1.extra.folders.map((item) => ({
    ...item,
    playlists:
      item.id === arg931
        ? [...new Set([...item.playlists, arg930])]
        : item.playlists.filter((arg933) => arg933 !== arg930),
  }))),
    scheduleLibrarySave());
}
function renameFolder(arg934, input) {
  const local1019 = handler54(arg934);
  local1019 &&
    input.trim() &&
    ((local1019.name = input.trim()), scheduleLibrarySave());
}
function deleteFolder(arg936) {
  ((store1.extra.folders = store1.extra.folders.filter(
    (item) => item.id !== arg936,
  )),
    scheduleLibrarySave());
}
function createSmartPlaylist(arg938, rule) {
  const config30 = {
    id: `s${crypto.randomUUID().replaceAll("-", "").slice(0, 12)}`,
    name: arg938.trim() || "Playlist intelligente",
    rule: rule,
  };
  return (
    (store1.extra.smart = [...store1.extra.smart, config30]),
    scheduleLibrarySave(),
    config30
  );
}
const handler56 = (arg940) =>
  store1.extra.smart.find((item) => item.id === arg940);
function renameSmartPlaylist(arg942, input) {
  const local1020 = handler56(arg942);
  local1020 &&
    input.trim() &&
    ((local1020.name = input.trim()), scheduleLibrarySave());
}
function deleteSmartPlaylist(arg944) {
  ((store1.extra.smart = store1.extra.smart.filter(
    (item) => item.id !== arg944,
  )),
    scheduleLibrarySave());
}
function exportSyncFile(arg946, session) {
  const local1021 = snapshot(store1);
  return buildSyncPayload(local1021.extra.device, "PC", {
    favorites: local1021.favorites,
    playlists: local1021.playlists,
    recent: local1021.recent,
    trims: Object.fromEntries(
      Object.entries(snapshot(store2)).map(([arg948, arg949]) => [
        arg948,
        {
          start: arg949.start / 1e3,
          end: arg949.end / 1e3,
        },
      ]),
    ),
    months: arg946?.months ?? {},
    days: arg946?.days ?? {},
    extra: {
      ...local1021.extra,
      meta: {
        ...(arg946?.meta ?? {}),
        ...local1021.extra.meta,
      },
    },
    session: session,
  });
}
function importSyncFile(data) {
  const config31 = {
      favorites: [...store1.favorites],
      playlists: store1.playlists.map((item) => ({
        ...item,
        tracks: [...item.tracks],
      })),
      recent: [...store1.recent],
      trims: {},
      extra: snapshot(store1.extra),
    },
    local1022 = importSyncPayload(config31, data);
  ((store1.favorites = config31.favorites),
    (store1.playlists = config31.playlists),
    (store1.recent = config31.recent),
    (store1.extra = config31.extra));
  for (const [local1023, local1024] of Object.entries(config31.trims))
    !store2[local1023] &&
      local1024 &&
      (local1024.start > 0 || local1024.end > 0) &&
      (store2[local1023] = {
        start: Math.round((local1024.start || 0) * 1e3),
        end: Math.round((local1024.end || 0) * 1e3),
      });
  return (
    scheduleLibrarySave(),
    {
      ...local1022,
      session: data.session ?? null,
    }
  );
}
const store3 = storeSource({
  open: !1,
  x: 0,
  y: 0,
  items: [],
});
function openContextMenu(event, items) {
  (event.preventDefault(),
    event.stopPropagation(),
    (store3.items = items),
    (store3.x = event.clientX),
    (store3.y = event.clientY),
    (store3.open = !0));
}
function closeSearchOverlay() {
  store3.open = !1;
}
const store4 = storeSource({
  text: "",
  id: 0,
});
function showToast(text) {
  store4.text = text;
  const local1025 = ++store4.id;
  setTimeout(() => {
    store4.id === local1025 && (store4.text = "");
  }, 2200);
}
const store5 = storeSource({
  open: !1,
  title: "",
  value: "",
  confirm: "Salva",
  input: !0,
  resolve: null,
});
function promptInput(title, arg956 = "", arg957 = "Salva") {
  return new Promise((resolve) =>
    Object.assign(store5, {
      open: !0,
      title: title,
      value: arg956,
      confirm: arg957,
      input: !0,
      resolve: resolve,
    }),
  );
}
function confirmDialog(title, arg960 = "Conferma") {
  return new Promise((fn) =>
    Object.assign(store5, {
      open: !0,
      title: title,
      value: "ok",
      confirm: arg960,
      input: !1,
      resolve: (arg962) => fn(arg962 !== null),
    }),
  );
}
function resolveDialog(arg963) {
  ((store5.open = !1), store5.resolve?.(arg963), (store5.resolve = null));
}
const store6 = storeSource({
  open: !1,
  track: null,
});
function openTrackModal(track) {
  ((store6.track = track), (store6.open = !0));
}
function closeModal() {
  store6.open = !1;
}
const moduleExports4 = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      answer: resolveDialog,
      ask: promptInput,
      closeMenu: closeSearchOverlay,
      closeTrim: closeModal,
      confirmAction: confirmDialog,
      dialog: store5,
      menu: store3,
      notify: showToast,
      openMenu: openContextMenu,
      openTrim: openTrackModal,
      toast: store4,
      trimDialog: store6,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
var tplDivLights2 = template(
    '<div class="lights svelte-1nhzsi7" data-tauri-drag-region=""><!></div>',
  ),
  tplDivGroup = template('<div class="group svelte-1nhzsi7"> </div>'),
  tplButton = template("<button><!> <span> </span></button>"),
  tplFragment = template("<!> <!>", 1),
  tplButton2 = template(
    '<button><span class="mini smart svelte-1nhzsi7"><!></span> <span class="label svelte-1nhzsi7" translate="no"> </span></button>',
  ),
  tplButton3 = template(
    '<button><span class="mini svelte-1nhzsi7"><!></span> <span class="label svelte-1nhzsi7" translate="no"> </span></button>',
  ),
  tplAsideSidebar = template(
    '<aside class="sidebar svelte-1nhzsi7"><div></div> <!> <div class="brand svelte-1nhzsi7" data-tauri-drag-region=""><div class="logo svelte-1nhzsi7" aria-hidden="true"><span class="svelte-1nhzsi7"></span><span class="svelte-1nhzsi7"></span><span class="svelte-1nhzsi7"></span><span class="svelte-1nhzsi7"></span><span class="svelte-1nhzsi7"></span></div> <span class="name svelte-1nhzsi7" data-tauri-drag-region="">onda</span></div> <nav class="svelte-1nhzsi7"><!> <div class="group row svelte-1nhzsi7"><span>Le tue playlist</span> <button class="add svelte-1nhzsi7" aria-label="Nuova playlist"><!></button></div> <div class="playlists svelte-1nhzsi7"><!> <!> <!></div></nav> <button><!> <span>Impostazioni</span></button></aside>',
  );
function WrappedView(node941, arg966) {
  push(arg966, !0);
  let local1026 = prop(arg966, "page", 15);
  const items = [
    {
      label: null,
      items: [
        ["home", "Home", "home"],
        ["search", "Cerca", "search"],
        ["wrapped", "Wrapped", "chart"],
      ],
    },
    {
      label: "Libreria",
      items: [
        ["favorites", "Preferiti", "heart"],
        ["recent", "Recenti", "history"],
        ["history", "Cronologia", "timer"],
        ["playlists", "Playlist", "list"],
        ["downloads", "Scaricati", "download"],
        ["uploads", "I miei brani", "queue"],
      ],
    },
  ];
  let state6 = state(void 0),
    state7 = state(
      storeSource({
        x: 0,
        y: 0,
        w: 0,
        h: 0,
        on: !1,
      }),
    );
  function syncActiveNavItem() {
    const element = get(state6)?.querySelector(".item.active");
    if (!element) {
      setNumber(
        state7,
        {
          ...get(state7),
          on: !1,
        },
        !0,
      );
      return;
    }
    const local1032 = get(state6).getBoundingClientRect(),
      local1033 = element.getBoundingClientRect(),
      local1034 = element.closest(".playlists")?.getBoundingClientRect(),
      local1035 =
        local1034 &&
        (local1033.bottom < local1034.top + 4 ||
          local1033.top > local1034.bottom - 4);
    setNumber(
      state7,
      {
        x: local1033.left - local1032.left,
        y: local1033.top - local1032.top,
        w: local1033.width,
        h: local1033.height,
        on: !local1035,
      },
      !0,
    );
  }
  userEffect(() => {
    (local1026(),
      store1.playlists.length,
      requestAnimationFrame(() => {
        syncActiveNavItem();
      }));
  });
  async function promptNewPlaylist() {
    const input = await promptInput("Nuova playlist", "", "Crea");
    input && local1026(`playlist:${createPlaylist(input).id}`);
  }
  var local1028 = tplAsideSidebar();
  eventHandler("resize", windowObject, syncActiveNavItem);
  var node5 = childNode(local1028);
  let local1029;
  var node6 = siblingNode(node5, 2);
  {
    var handler113 = (arg967) => {
      var local1037 = tplDivLights2(),
        node17 = childNode(local1037);
      (WindowControlsView(node17, {}), appendNode(arg967, local1037));
    };
    ifBlock(node6, (fn) => {
      isMac && fn(handler113);
    });
  }
  var _ = siblingNode(node6, 4),
    node7 = childNode(_);
  each(
    node7,
    17,
    () => items,
    eachIndex,
    (arg969, arg970) => {
      var local1038 = tplFragment(),
        node18 = childNodeNormalized(local1038);
      {
        var handler114 = (arg971) => {
          var local1039 = tplDivGroup(),
            node20 = firstChildNode(local1039, !0);
          (templateEffect(() => setText(node20, get(arg970).label)),
            appendNode(arg971, local1039));
        };
        ifBlock(node18, (fn) => {
          get(arg970).label && fn(handler114);
        });
      }
      var node19 = siblingNode(node18, 2);
      (each(
        node19,
        17,
        () => get(arg970).items,
        eachIndex,
        (arg973, arg974) => {
          var derived2 = userDerived(() => toArray(get(arg974), 3));
          let handler115 = () => get(derived2)[0],
            handler116 = () => get(derived2)[1],
            handler117 = () => get(derived2)[2];
          var local1040 = tplButton();
          let local1041;
          var node21 = childNode(local1040);
          IconView(node21, {
            get name() {
              return handler117();
            },
            size: 20,
          });
          var node22 = siblingNode(node21, 2),
            node23 = firstChildNode(node22, !0);
          (templateEffect(() => {
            ((local1041 = setClass(
              local1040,
              1,
              "item svelte-1nhzsi7",
              null,
              local1041,
              {
                active: local1026() === handler115(),
              },
            )),
              setText(node23, handler116()));
          }),
            eventDirective("click", local1040, () => local1026(handler115())),
            appendNode(arg973, local1040));
        },
      ),
        appendNode(arg969, local1038));
    },
  );
  var node8 = siblingNode(node7, 2),
    node9 = siblingNode(childNode(node8), 2),
    node10 = childNode(node9);
  IconView(node10, {
    name: "plus",
    size: 16,
  });
  var node11 = siblingNode(node8, 2),
    node12 = childNode(node11);
  each(
    node12,
    17,
    () => store1.extra.smart,
    (arg975) => arg975.id,
    (arg976, arg977) => {
      var local1042 = tplButton2();
      let local1043;
      var node24 = childNode(local1042),
        node25 = childNode(node24);
      IconView(node25, {
        name: "shuffle",
        size: 16,
      });
      var node26 = siblingNode(node24, 2),
        node27 = firstChildNode(node26, !0);
      (templateEffect(() => {
        ((local1043 = setClass(
          local1042,
          1,
          "item playlist svelte-1nhzsi7",
          null,
          local1043,
          {
            active: local1026() === `smart:${get(arg977).id}`,
          },
        )),
          setText(node27, get(arg977).name));
      }),
        eventDirective("click", local1042, () =>
          local1026(`smart:${get(arg977).id}`),
        ),
        appendNode(arg976, local1042));
    },
  );
  var node13 = siblingNode(node12, 2);
  each(
    node13,
    17,
    () => store1.extra.folders,
    (arg978) => arg978.id,
    (arg979, arg980) => {
      var local1044 = tplButton2();
      let local1045;
      var node28 = childNode(local1044),
        node29 = childNode(node28);
      IconView(node29, {
        name: "list",
        size: 16,
      });
      var node30 = siblingNode(node28, 2),
        node31 = firstChildNode(node30, !0);
      (templateEffect(() => {
        ((local1045 = setClass(
          local1044,
          1,
          "item playlist svelte-1nhzsi7",
          null,
          local1045,
          {
            active: local1026() === `folder:${get(arg980).id}`,
          },
        )),
          setText(node31, get(arg980).name));
      }),
        eventDirective("click", local1044, () =>
          local1026(`folder:${get(arg980).id}`),
        ),
        appendNode(arg979, local1044));
    },
  );
  var node14 = siblingNode(node13, 2);
  each(
    node14,
    17,
    () =>
      store1.playlists.filter(
        (item) =>
          !store1.extra.folders.some((arg982) =>
            arg982.playlists.includes(item.id),
          ),
      ),
    (arg983) => arg983.id,
    (arg984, arg985) => {
      const derived3 = userDerived(
        () => get(arg985).tracks.find((item) => item.thumbnail)?.thumbnail,
      );
      var local1046 = tplButton3();
      let local1047;
      var node32 = childNode(local1046),
        node33 = childNode(node32);
      CoverImageView(node33, {
        get url() {
          return get(derived3);
        },
        size: 40,
      });
      var node34 = siblingNode(node32, 2),
        node35 = firstChildNode(node34, !0);
      (templateEffect(() => {
        ((local1047 = setClass(
          local1046,
          1,
          "item playlist svelte-1nhzsi7",
          null,
          local1047,
          {
            active: local1026() === `playlist:${get(arg985).id}`,
          },
        )),
          setText(node35, get(arg985).name));
      }),
        eventDirective("click", local1046, () =>
          local1026(`playlist:${get(arg985).id}`),
        ),
        appendNode(arg984, local1046));
    },
  );
  var node15 = siblingNode(_, 2);
  let local1030;
  var node16 = childNode(node15);
  (IconView(node16, {
    name: "settings",
    size: 20,
  }),
    bindThis(
      local1028,
      (arg987) => setNumber(state6, arg987),
      () => get(state6),
    ),
    templateEffect(() => {
      ((local1029 = setClass(
        node5,
        1,
        "indicator svelte-1nhzsi7",
        null,
        local1029,
        {
          on: get(state7).on,
        },
      )),
        setStyle(
          node5,
          `transform: translate(${get(state7).x ?? ""}px, ${get(state7).y ?? ""}px); width: ${get(state7).w ?? ""}px; height: ${get(state7).h ?? ""}px`,
        ),
        (local1030 = setClass(
          node15,
          1,
          "item svelte-1nhzsi7",
          null,
          local1030,
          {
            active: local1026() === "settings",
          },
        )));
    }),
    eventDirective("click", node9, promptNewPlaylist),
    eventHandler("scroll", node11, syncActiveNavItem),
    eventDirective("click", node15, () => local1026("settings")),
    appendNode(node941, local1028),
    pop());
}
delegateEvents(["click"]);
var tplDivControls = template(
    '<div class="controls svelte-c5nh2o" data-tauri-drag-region=""><button aria-label="Riduci a icona" class="svelte-c5nh2o"><!></button> <button aria-label="Ingrandisci" class="svelte-c5nh2o"><!></button> <button aria-label="Chiudi" class="close svelte-c5nh2o"><!></button></div>',
  ),
  tplHeaderTitlebar = template(
    '<header class="titlebar svelte-c5nh2o" data-tauri-drag-region=""><div class="leading svelte-c5nh2o" data-tauri-drag-region=""><!></div> <!></header>',
  );
function HeaderTitlebarView(node943, arg989) {
  push(arg989, !0);
  var local1048 = tplHeaderTitlebar(),
    node36 = childNode(local1048),
    node37 = childNode(node36);
  snippet(node37, () => arg989.children ?? handler3);
  var node38 = siblingNode(node36, 2);
  {
    var handler118 = (arg990) => {
      var local1049 = tplDivControls(),
        node39 = childNode(local1049),
        node40 = childNode(node39);
      IconView(node40, {
        name: "minimize",
        size: 18,
      });
      var node41 = siblingNode(node39, 2),
        node42 = childNode(node41);
      IconView(node42, {
        name: "maximize",
        size: 16,
      });
      var _ = siblingNode(node41, 2),
        node43 = childNode(_);
      (IconView(node43, {
        name: "close",
        size: 18,
      }),
        eventDirective("click", node39, () => windowAction("minimize")),
        eventDirective("click", node41, () => windowAction("maximize")),
        eventDirective("click", _, () => windowAction("close")),
        appendNode(arg990, local1049));
    };
    ifBlock(node38, (fn) => {
      isMac || fn(handler118);
    });
  }
  (appendNode(node943, local1048), pop());
}
delegateEvents(["click"]);
function popAction(element, arg993) {
  let local1050 = arg993;
  const handler119 = () => {
      (element.classList.remove(`pop-${local1050}`),
        element.offsetWidth,
        element.classList.add(`pop-${local1050}`));
    },
    handler120 = (arg994) => {
      arg994.target !== element && element.classList.remove(`pop-${local1050}`);
    };
  return (
    element.addEventListener("click", handler119),
    element.addEventListener("animationend", handler120),
    {
      update(arg995) {
        local1050 = arg995;
      },
      destroy() {
        (element.removeEventListener("click", handler119),
          element.removeEventListener("animationend", handler120));
      },
    }
  );
}
const titleSuffixPattern =
  /\s*[([](?:official\s*(?:music\s*)?(?:video|audio|visualizer|lyric(?:s)?\s*video)|video\s*ufficiale|audio\s*ufficiale|lyric(?:s)?|audio|visualizer|hd|4k)[)\]]/gi;
function cleanTrackTitle(arg996 = "") {
  return arg996.replace(titleSuffixPattern, "").trim() || arg996;
}
const store7 = storeSource({
  list: [],
});
function logError(arg997) {
  const local1051 = `${new Date().toLocaleString("it-IT")} · ${String(arg997).slice(0, 500)}`;
  store7.list = [...store7.list.slice(-99), local1051];
}
typeof window < "u" &&
  (window.addEventListener("error", (event) =>
    logError(`Errore: ${event.message}`),
  ),
  window.addEventListener("unhandledrejection", (event) =>
    logError(`Promessa rifiutata: ${event.reason?.message ?? event.reason}`),
  ));
function buildErrorReport(arg1000) {
  return [
    `Onda ${arg1000}`,
    `Sistema: ${globalThis.navigator?.userAgent ?? "sconosciuto"}`,
    `Data: ${new Date().toLocaleString("it-IT")}`,
    "",
    store7.list.length
      ? "Ultimi errori:"
      : "Nessun errore registrato in questa sessione.",
    ...store7.list,
  ].join(`
`);
}
const handler57 = (arg1001) => {
    try {
      return globalThis.localStorage?.getItem(arg1001);
    } catch {
      return null;
    }
  },
  handler58 = (arg1002, miniShortcut) => {
    try {
      globalThis.localStorage?.setItem(arg1002, miniShortcut);
    } catch {}
  },
  store8 = storeSource({
    reducedMotion: handler57("onda-motion") === "reduced",
    background: handler57("onda-background") === "on",
    miniShortcut: handler57("onda-mini-shortcut") || "Ctrl+M",
    speed: Number(handler57("onda-speed")) || 1,
    keepPitch: handler57("onda-keep-pitch") !== "off",
    resumeLong: handler57("onda-resume-long") !== "off",
    discoverOnly: handler57("onda-discover") === "on",
    crossfade: Number(handler57("onda-crossfade")) || 0,
    normalize: handler57("onda-normalize") === "on",
  }),
  speedOptions = [0.75, 0.85, 1, 1.1, 1.25, 1.5],
  crossfadeOptions = [0, 4, 8, 12],
  config8 = {
    speed: "onda-speed",
    keepPitch: "onda-keep-pitch",
    resumeLong: "onda-resume-long",
    discoverOnly: "onda-discover",
    crossfade: "onda-crossfade",
    normalize: "onda-normalize",
  };
function setSetting(arg1004, arg1005) {
  ((store8[arg1004] = arg1005),
    handler58(
      config8[arg1004],
      typeof arg1005 == "boolean" ? (arg1005 ? "on" : "off") : String(arg1005),
    ));
}
function applyMotionSetting() {
  typeof document > "u" ||
    (store8.reducedMotion
      ? (document.documentElement.dataset.motion = "reduced")
      : delete document.documentElement.dataset.motion);
}
function setReducedMotion(reducedMotion) {
  ((store8.reducedMotion = reducedMotion),
    handler58("onda-motion", reducedMotion ? "reduced" : "full"),
    applyMotionSetting());
}
function setBackgroundAudio(background) {
  ((store8.background = background),
    handler58("onda-background", background ? "on" : "off"));
}
function formatShortcut(event) {
  if (["Control", "Shift", "Alt", "Meta"].includes(event.key)) return null;
  const items = [];
  (event.ctrlKey && items.push("Ctrl"),
    event.altKey && items.push("Alt"),
    event.shiftKey && items.push("Shift"),
    event.metaKey && items.push("Win"));
  const local1053 = event.code.startsWith("Key")
    ? event.code.slice(3)
    : event.code.startsWith("Digit")
      ? event.code.slice(5)
      : event.key.length === 1
        ? event.key.toUpperCase()
        : event.key;
  return (items.push(local1053), items.join("+"));
}
function setMiniShortcut(miniShortcut) {
  ((store8.miniShortcut = miniShortcut),
    handler58("onda-mini-shortcut", miniShortcut));
}
applyMotionSetting();
const store9 = storeSource({
  months: {},
  days: {},
  meta: {},
  at: 0,
});
async function loadStats(arg1010 = !1) {
  if (!arg1010 && Date.now() - store9.at < 3e5) return store9;
  try {
    const result = await handler6();
    ((store9.months = result?.months ?? {}),
      (store9.days = result?.days ?? {}),
      (store9.meta = result?.meta ?? {}));
  } catch {}
  return ((store9.at = Date.now()), store9);
}
const constantOndaSignals = "onda-signals",
  libraryPreferences = (() => {
    try {
      return (
        JSON.parse(
          globalThis.localStorage?.getItem(constantOndaSignals) ?? "null",
        ) ?? {
          tracks: {},
          artists: {},
        }
      );
    } catch {
      return {
        tracks: {},
        artists: {},
      };
    }
  })();
let signalsSaveTimer;
function saveSignals() {
  (clearTimeout(signalsSaveTimer),
    (signalsSaveTimer = setTimeout(() => {
      try {
        globalThis.localStorage?.setItem(
          constantOndaSignals,
          JSON.stringify(libraryPreferences),
        );
      } catch {}
    }, 1e3)));
}
libraryPreferences.blockedTracks ??= {};
libraryPreferences.blockedArtists ??= {};
libraryPreferences.likedArtists ??= {};
function setLikedArtists(arg1011) {
  libraryPreferences.likedArtists = {};
  for (const local1055 of arg1011) {
    const local1056 = handler62(local1055);
    local1056 && (libraryPreferences.likedArtists[local1056] = local1055);
  }
  saveSignals();
}
function getLikedArtists() {
  return Object.values(libraryPreferences.likedArtists);
}
libraryPreferences.likedGenres ??= [];
libraryPreferences.likedSongs ??= [];
function setLikedGenres(arg1012) {
  ((libraryPreferences.likedGenres = [...arg1012]), saveSignals());
}
function getLikedGenres() {
  return [...libraryPreferences.likedGenres];
}
function setLikedSongs(arg1013) {
  ((libraryPreferences.likedSongs = arg1013.map(
    ({
      id: arg1014,
      title: arg1015,
      artist: arg1016,
      album: arg1017 = "",
      duration: arg1018 = 0,
      thumbnail: arg1019 = "",
    }) => ({
      id: arg1014,
      title: arg1015,
      artist: arg1016,
      album: arg1017,
      duration: arg1018,
      thumbnail: arg1019,
    }),
  )),
    saveSignals());
}
function getLikedSongs() {
  return libraryPreferences.likedSongs.map((item) => ({
    ...item,
  }));
}
const handler59 = (arg1021 = "") =>
    arg1021
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\(.*?\)|\[.*?\]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim(),
  handler60 = (arg1022 = "") =>
    arg1022
      .split(
        /\s*(?:,|&|\s+e\s+|\s+x\s+|\s+feat\.?\s+|\s+ft\.?\s+|\s+with\s+)\s*/i,
      )
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean),
  handler61 = (arg1024) =>
    `${handler59(arg1024.title)}|${handler59(handler62(arg1024.artist))}`;
let blockedTrackKeyCache = null;
function blockedTrackKeys() {
  return (
    (blockedTrackKeyCache ??= new Set(
      Object.values(libraryPreferences.blockedTracks)
        .map((item) => (typeof item == "object" ? item.key : null))
        .filter(Boolean),
    )),
    blockedTrackKeyCache
  );
}
function isTrackBlocked(arg1026) {
  return (
    !!libraryPreferences.blockedTracks[arg1026.id] ||
    blockedTrackKeys().has(handler61(arg1026))
  );
}
function isArtistBlocked(arg1027) {
  return handler60(arg1027).some(
    (item) => libraryPreferences.blockedArtists[item],
  );
}
function isBlocked(arg1029) {
  return isTrackBlocked(arg1029) || isArtistBlocked(arg1029.artist);
}
function blockTrack(arg1030) {
  ((libraryPreferences.blockedTracks[arg1030.id] = {
    label: `${arg1030.title} · ${arg1030.artist}`,
    key: handler61(arg1030),
  }),
    (blockedTrackKeyCache = null),
    saveSignals());
}
function unblockTrack(arg1031) {
  const local1057 = handler61(arg1031);
  for (const [local1058, local1059] of Object.entries(
    libraryPreferences.blockedTracks,
  ))
    (local1058 === arg1031.id ||
      (typeof local1059 == "object" && local1059.key === local1057)) &&
      delete libraryPreferences.blockedTracks[local1058];
  ((blockedTrackKeyCache = null), saveSignals());
}
function blockArtist(arg1032) {
  const local1060 = handler60(arg1032)[0];
  (local1060 &&
    (libraryPreferences.blockedArtists[local1060] =
      arg1032.split(/\s*,\s*/)[0]),
    saveSignals());
}
function unblockArtist(arg1033) {
  for (const local1061 of handler60(arg1033))
    delete libraryPreferences.blockedArtists[local1061];
  saveSignals();
}
function listBlocked() {
  return {
    tracks: Object.entries(libraryPreferences.blockedTracks).map(
      ([arg1034, arg1035]) => ({
        id: arg1034,
        label: typeof arg1035 == "object" ? arg1035.label : arg1035,
      }),
    ),
    artists: Object.entries(libraryPreferences.blockedArtists).map(
      ([arg1036, arg1037]) => ({
        key: arg1036,
        name: arg1037,
      }),
    ),
  };
}
function removeBlockedTrack(arg1038) {
  (delete libraryPreferences.blockedTracks[arg1038],
    (blockedTrackKeyCache = null),
    saveSignals());
}
function removeBlockedArtist(arg1039) {
  (delete libraryPreferences.blockedArtists[arg1039], saveSignals());
}
function clearBlockedTracks() {
  ((libraryPreferences.blockedTracks = {}),
    (libraryPreferences.blockedArtists = {}),
    (blockedTrackKeyCache = null),
    saveSignals());
}
function clearTaste() {
  ((libraryPreferences.tracks = {}),
    (libraryPreferences.artists = {}),
    saveSignals());
}
const handler62 = (arg1040 = "") =>
  arg1040
    .split(/\s*(?:,|&|\s+e\s+|\s+x\s+|\s+feat\.?\s+)\s*/i)[0]
    .trim()
    .toLowerCase();
function recordTrackPlay(arg1041, arg1042, arg1043) {
  if (!arg1041?.id) return;
  const local1062 = (libraryPreferences.tracks[arg1041.id] ??= {
      plays: 0,
      skips: 0,
    }),
    local1063 = (libraryPreferences.artists[handler62(arg1041.artist)] ??= {
      plays: 0,
      skips: 0,
    });
  (arg1042 < 30 || (arg1043 > 0 && arg1042 < arg1043 * 0.25)
    ? (local1062.skips++, local1063.skips++)
    : arg1042 >= Math.min(60, arg1043 * 0.5) &&
      (local1062.plays++, local1063.plays++),
    saveSignals());
}
function artistAffinity(arg1044) {
  const local1064 = libraryPreferences.artists[handler62(arg1044)],
    local1065 =
      (store1.favorites.some(
        (item) => handler62(item.artist) === handler62(arg1044),
      )
        ? 0.35
        : 0) + (libraryPreferences.likedArtists[handler62(arg1044)] ? 0.35 : 0);
  return local1064
    ? Math.max(
        -1,
        Math.min(
          1,
          (local1064.plays - 1.5 * local1064.skips) /
            (local1064.plays + local1064.skips + 3) +
            local1065,
        ),
      )
    : local1065;
}
function pickSimilarArtist(arg1046) {
  const local1066 = handler62(arg1046.artist),
    items = [...store1.favorites, ...store1.recent.slice(0, 60)]
      .filter(
        (item) =>
          handler62(item.artist) !== local1066 &&
          !item.id.startsWith("sc_") &&
          !item.id.startsWith("local_"),
      )
      .sort(
        (arg1048, arg1049) =>
          artistAffinity(arg1049.artist) - artistAffinity(arg1048.artist),
      )
      .slice(0, 8);
  return items[Math.floor(Math.random() * items.length)];
}
async function buildRadioQueue(arg1050, arg1051, arg1052 = 25) {
  if (arg1050.id.startsWith("local_")) {
    const result = await invokeSearchSongs(
      `${arg1050.artist === "File locale" ? "" : arg1050.artist} ${arg1050.title}`,
    ).catch(() => []);
    if (!result.length) return [];
    ((arg1051 = new Set([...arg1051, result[0].id])), (arg1050 = result[0]));
  }
  const local1068 = pickSimilarArtist(arg1050),
    [local1069, local1070] = await Promise.all([
      arg1050.id.startsWith("sc_")
        ? Promise.resolve([])
        : fetchRadio(arg1050.id).catch(() => []),
      local1068
        ? fetchRadio(local1068.id).catch(() => [])
        : Promise.resolve([]),
    ]),
    set = new Set(store1.recent.slice(0, 50).map((item) => item.id)),
    map = new Map(),
    handler121 = (arg1054, _) =>
      arg1054.forEach((track, index) => {
        if (
          arg1051.has(track.id) ||
          track.id === arg1050.id ||
          isBlocked(track)
        )
          return;
        const local1077 = map.get(track.id) ?? {
          track: track,
          score: 0,
          sources: 0,
        };
        ((local1077.score += _ * (1 - index / arg1054.length)),
          local1077.sources++,
          map.set(track.id, local1077));
      });
  (handler121(local1069, 1), handler121(local1070, 0.55));
  const items = [];
  for (const {
    track: local1078,
    score: _,
    sources: local1079,
  } of map.values()) {
    const local1080 = libraryPreferences.tracks[local1078.id];
    if (local1080 && local1080.skips >= 2 && local1080.skips > local1080.plays)
      continue;
    let local1081 = _;
    ((local1081 += local1079 > 1 ? 0.5 : 0),
      (local1081 += 0.6 * artistAffinity(local1078.artist)),
      (local1081 -= set.has(local1078.id) ? 0.9 : 0),
      (local1081 +=
        (local1080?.plays ?? 0) > 0 && !set.has(local1078.id) ? 0.15 : 0),
      (local1081 += Math.random() * 0.12),
      items.push({
        track: local1078,
        value: local1081,
      }));
  }
  items.sort((arg1057, _) => _.value - arg1057.value);
  const local1074 = [],
    local1075 = [...items];
  for (; local1074.length < arg1052 && local1075.length;) {
    const mapped = local1074.slice(-3).map((item) => handler62(item.artist)),
      _ = local1075.findIndex(
        ({ track: arg1059 }) => !mapped.includes(handler62(arg1059.artist)),
      ),
      [{ track: local1083 }] = local1075.splice(_ === -1 ? 0 : _, 1);
    local1074.push(local1083);
  }
  return local1074;
}
const equalizerFrequencies = [60, 230, 910, 3600, 14e3],
  moduleExports5 = {
    Piatto: [0, 0, 0, 0, 0],
    Bassi: [6, 4, 0, 0, 0],
    "Bassi forti": [9, 6, 1, 0, -1],
    Voce: [-2, 0, 3, 4, 1],
    Acuti: [0, 0, 0, 3, 6],
    Rock: [4, 2, -1, 2, 4],
    Elettronica: [5, 3, 0, 2, 4],
    Notte: [-3, -1, 0, -1, -4],
  },
  constantOndaEq = "onda-eq",
  equalizerGainLimit = 12;
function loadEqualizer() {
  try {
    const data = JSON.parse(
      globalThis.localStorage?.getItem(constantOndaEq) ?? "null",
    );
    if (
      data &&
      Array.isArray(data.gains) &&
      data.gains.length === equalizerFrequencies.length
    )
      return {
        on: !!data.on,
        preset: String(data.preset ?? ""),
        gains: data.gains.map((item) => handler63(Number(item) || 0)),
      };
  } catch {}
  return {
    on: !1,
    preset: "Piatto",
    gains: [0, 0, 0, 0, 0],
  };
}
const handler63 = (arg1061) =>
    Math.max(
      -equalizerGainLimit,
      Math.min(equalizerGainLimit, Math.round(arg1061 * 2) / 2),
    ),
  store10 = storeSource({
    ...loadEqualizer(),
    attached: !1,
    error: "",
  });
let equalizerAudio = null,
  equalizerCleanup = null,
  audioContext = null,
  equalizerFilters = [],
  convertFileSrc = null;
function attachAudioElement(arg1062, arg1063) {
  ((equalizerAudio = arg1062),
    (equalizerCleanup = arg1063),
    store10.on && attachEqualizer());
}
function saveEqualizer() {
  try {
    globalThis.localStorage?.setItem(
      constantOndaEq,
      JSON.stringify({
        on: store10.on,
        preset: store10.preset,
        gains: store10.gains,
      }),
    );
  } catch {}
}
function applyEqualizerGains() {
  equalizerFilters.forEach((item, index) => {
    item.gain.value = store10.on ? store10.gains[index] : 0;
  });
}
function attachEqualizer() {
  if (!(store10.attached || !equalizerAudio || typeof AudioContext > "u"))
    try {
      ((equalizerAudio.crossOrigin = "anonymous"),
        (audioContext = new AudioContext()));
      const local1085 = audioContext.createMediaElementSource(equalizerAudio);
      equalizerFilters = equalizerFrequencies.map((value, index) => {
        const local1087 = audioContext.createBiquadFilter();
        return (
          (local1087.type =
            index === 0
              ? "lowshelf"
              : index === equalizerFrequencies.length - 1
                ? "highshelf"
                : "peaking"),
          (local1087.frequency.value = value),
          (local1087.Q.value = 1),
          local1087
        );
      });
      const local1086 = audioContext.createDynamicsCompressor();
      ((local1086.threshold.value = -1),
        (local1086.knee.value = 0),
        (local1086.ratio.value = 20),
        (local1086.attack.value = 0.003),
        (local1086.release.value = 0.1),
        [
          local1085,
          ...equalizerFilters,
          local1086,
          audioContext.destination,
        ].reduce((arg1068, arg1069) => (arg1068.connect(arg1069), arg1069)),
        (store10.attached = !0),
        applyEqualizerGains(),
        handler2(() => import("./tauri-core.js"), [])
          .then((value) => {
            convertFileSrc = value.convertFileSrc;
          })
          .catch(() => {}));
    } catch (local1088) {
      store10.error = String(local1088?.message ?? local1088);
    }
}
async function toProxyUrl(result) {
  return !store10.attached || !/^https:\/\//i.test(result)
    ? result
    : (convertFileSrc ||
        (convertFileSrc = (
          await handler2(async () => {
            const { convertFileSrc: local1089 } =
              await import("./tauri-core.js");
            return {
              convertFileSrc: local1089,
            };
          }, [])
        ).convertFileSrc),
      convertFileSrc(result, "ondaproxy"));
}
function resumeAudioContext() {
  audioContext?.state === "suspended" && audioContext.resume().catch(() => {});
}
function setEqualizerEnabled(arg1072) {
  ((store10.on = !!arg1072),
    saveEqualizer(),
    store10.on &&
      !store10.attached &&
      (attachEqualizer(),
      store10.attached &&
        equalizerAudio?.getAttribute("src")?.startsWith("https:") &&
        equalizerCleanup?.()),
    applyEqualizerGains());
}
function setEqualizerBand(arg1073, arg1074) {
  ((store10.gains[arg1073] = handler63(arg1074)),
    (store10.preset = ""),
    saveEqualizer(),
    applyEqualizerGains());
}
function setEqualizerPreset(preset) {
  const local1090 = moduleExports5[preset];
  local1090 &&
    ((store10.gains = [...local1090]),
    (store10.preset = preset),
    saveEqualizer(),
    applyEqualizerGains());
}
const mainAudio = typeof Audio < "u" ? new Audio() : null,
  store11 = storeSource({
    queue: [],
    index: -1,
    playing: !1,
    loading: !1,
    position: 0,
    duration: 0,
    volume: Number(globalThis.localStorage?.getItem("onda-volume") ?? 0.7),
    shuffle: !1,
    repeat: "off",
    autoplay: !0,
    error: "",
    sessionError: "",
    direction: 1,
    fade: Number(globalThis.localStorage?.getItem("onda-fade") ?? 0) || 0,
  }),
  store12 = storeSource({
    until: 0,
    endOfTrack: !1,
  });
function setSleepTimer(arg1076) {
  ((store12.until = Date.now() + arg1076 * 60 * 1e3),
    (store12.endOfTrack = !1));
}
function setSleepAtEndOfTrack() {
  ((store12.until = 0), (store12.endOfTrack = !0));
}
function clearSleepTimer() {
  ((store12.until = 0),
    (store12.endOfTrack = !1),
    (fadeGain = 1),
    applyVolume());
}
function setFadeSeconds(arg1077) {
  ((store11.fade = Math.max(0, Math.min(12, Math.round(arg1077)))),
    globalThis.localStorage?.setItem("onda-fade", String(store11.fade)),
    store11.fade || ((fadeGain = 1), applyVolume()));
}
let fadeGain = 1,
  normalizationGain = 1;
function applyVolume() {
  mainAudio &&
    (mainAudio.volume = Math.max(
      0,
      Math.min(1, store11.volume * fadeGain * normalizationGain),
    ));
}
function applyPlaybackRate() {
  if (!mainAudio) return;
  const local1091 = Number(store8.speed) || 1;
  ((mainAudio.preservesPitch = store8.keepPitch !== !1),
    mainAudio.playbackRate !== local1091 &&
      (mainAudio.playbackRate = local1091),
    mainAudio.defaultPlaybackRate !== local1091 &&
      (mainAudio.defaultPlaybackRate = local1091));
}
async function applyNormalization(arg1078, arg1079) {
  if (
    ((normalizationGain = 1),
    store8.normalize && /^[A-Za-z0-9_-]{11}$/.test(arg1078))
  ) {
    const result = await handler8(arg1078);
    if (arg1079 !== playRequestId) return;
    Number.isFinite(result) &&
      result > 0 &&
      (normalizationGain = Math.max(0.3, Math.pow(10, -result / 20)));
  }
  applyVolume();
}
function normalizeCurrentTrack() {
  const local1093 = store11.queue[store11.index];
  local1093
    ? applyNormalization(local1093.id, playRequestId)
    : ((normalizationGain = 1), applyVolume());
}
const constantOndaAudioLog = "onda-audio-log",
  store13 = storeSource({
    lines: [],
  });
try {
  store13.lines = JSON.parse(
    globalThis.localStorage?.getItem(constantOndaAudioLog) ?? "[]",
  ).slice(-60);
} catch {}
function logAudioEvent(arg1080) {
  const date = new Date(),
    local1095 = `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")} ${date.toTimeString().slice(0, 8)}`;
  store13.lines = [...store13.lines, `${local1095} ${arg1080}`].slice(-60);
  try {
    globalThis.localStorage?.setItem(
      constantOndaAudioLog,
      JSON.stringify(store13.lines),
    );
  } catch {}
}
function clearAudioLog() {
  store13.lines = [];
  try {
    globalThis.localStorage?.removeItem(constantOndaAudioLog);
  } catch {}
}
const handler64 = (arg1081) =>
  Math.sin((Math.max(0, Math.min(1, arg1081)) * Math.PI) / 2);
let fadeMultiplier = 1;
function updateFadeGain() {
  if (!mainAudio) return;
  let local1096 = fadeMultiplier;
  const local1097 = store11.queue[store11.index],
    trackTrim = getTrackTrim(local1097?.id);
  if (store11.fade > 0) {
    const local1099 = (trackTrim?.start ?? 0) / 1e3,
      local1100 = trackTrim?.end
        ? trackTrim.end / 1e3
        : Number.isFinite(mainAudio.duration)
          ? mainAudio.duration
          : 0;
    ((local1096 = Math.min(
      local1096,
      handler64((mainAudio.currentTime - local1099) / store11.fade),
    )),
      local1100 > 0 &&
        (local1096 = Math.min(
          local1096,
          handler64((local1100 - mainAudio.currentTime) / store11.fade),
        )));
  }
  if (fadeRemainingSeconds > 0) {
    const local1101 = (trackTrim?.start ?? 0) / 1e3,
      local1102 = (mainAudio.currentTime - local1101) / fadeRemainingSeconds;
    local1102 >= 1
      ? (fadeRemainingSeconds = 0)
      : (local1096 = Math.min(local1096, handler64(local1102)));
  }
  (store12.until &&
    (local1096 = Math.min(
      local1096,
      handler64((store12.until - Date.now()) / 1e4),
    )),
    (fadeGain = Math.max(0, Math.min(1, local1096))),
    applyVolume());
}
typeof window < "u" &&
  setInterval(() => {
    (mainAudio &&
      !mainAudio.paused &&
      (store11.fade > 0 ||
        store12.until ||
        fadeMultiplier < 1 ||
        fadeRemainingSeconds > 0) &&
      updateFadeGain(),
      updateCrossfade());
  }, 40);
let fadeRemainingSeconds = 0,
  isFading = !1,
  crossfadeState = null;
const handler65 = () => `${playRequestId}:${store11.index}`;
function currentTrackEnd() {
  if (!mainAudio) return 0;
  const trackTrim = getTrackTrim(store11.queue[store11.index]?.id);
  return trackTrim?.end
    ? trackTrim.end / 1e3
    : Number.isFinite(mainAudio.duration)
      ? mainAudio.duration
      : 0;
}
function stopCrossfade() {
  if (crossfadeState) {
    try {
      (crossfadeState.el.pause(),
        crossfadeState.el.removeAttribute("src"),
        crossfadeState.el.load());
    } catch {}
    crossfadeState = null;
  }
}
function updateCrossfade() {
  const local1104 = Number(store8.crossfade) || 0;
  if (crossfadeState?.started) {
    const local1109 =
      (performance.now() - crossfadeState.started) / ((local1104 || 1) * 1e3);
    local1109 >= 1 || crossfadeState.el.ended
      ? stopCrossfade()
      : (crossfadeState.el.volume = Math.max(
          0,
          Math.min(1, crossfadeState.from * handler64(1 - local1109)),
        ));
    return;
  }
  if (
    !mainAudio ||
    !local1104 ||
    mainAudio.paused ||
    store11.loading ||
    store11.repeat === "one" ||
    store12.endOfTrack
  ) {
    crossfadeState && crossfadeState.key !== handler65() && stopCrossfade();
    return;
  }
  const local1105 =
      store11.index + 1 < store11.queue.length ||
      (store11.repeat === "all" && store11.queue.length > 1),
    local1106 = currentTrackEnd();
  if (!local1105 || local1106 < local1104 * 3) return;
  const local1107 = mainAudio.playbackRate || 1,
    local1108 = (local1106 - mainAudio.currentTime) / local1107;
  if (
    (crossfadeState && crossfadeState.key !== handler65() && stopCrossfade(),
    !crossfadeState &&
      local1108 <= local1104 + 4 &&
      local1108 > local1104 + 0.3)
  ) {
    const audio = new Audio();
    ((audio.preload = "auto"),
      (audio.muted = !0),
      (audio.preservesPitch = mainAudio.preservesPitch),
      audio.addEventListener(
        "loadedmetadata",
        () => {
          ((audio.playbackRate = local1107),
            (audio.currentTime = Math.max(
              0,
              local1106 - local1104 * local1107,
            )));
        },
        {
          once: !0,
        },
      ),
      (audio.src = mainAudio.currentSrc || mainAudio.src),
      (crossfadeState = {
        el: audio,
        key: handler65(),
        started: 0,
        from: 1,
      }));
    return;
  }
  if (crossfadeState && !crossfadeState.started && local1108 <= local1104) {
    const local1111 = crossfadeState.el;
    ((local1111.currentTime = mainAudio.currentTime),
      (crossfadeState.from = Math.max(
        0,
        Math.min(1, store11.volume * fadeGain * normalizationGain),
      )),
      (local1111.volume = crossfadeState.from),
      (local1111.muted = !1),
      (crossfadeState.started = performance.now()),
      local1111.play().catch(() => stopCrossfade()),
      logAudioEvent(`crossfade ${local1104} s`),
      (fadeRemainingSeconds = local1104),
      (isFading = !0),
      recordCurrentPlay(!0),
      onTrackEnded(!0));
  }
}
function fadeOutCurrent() {
  return new Promise((fn) => {
    const local1112 = performance.now(),
      local1113 = fadeMultiplier,
      handler122 = () => {
        ((fadeMultiplier =
          local1113 * (1 - handler64((performance.now() - local1112) / 250))),
          updateFadeGain(),
          fadeMultiplier <= 0.01 ? fn() : setTimeout(handler122, 20));
      };
    handler122();
  });
}
mainAudio &&
  attachAudioElement(mainAudio, () => {
    store11.index >= 0 &&
      store11.queue[store11.index] &&
      playIndex(
        store11.index,
        mainAudio.currentTime || store11.position || 0,
        !1,
      );
  });
function currentTrack() {
  return store11.queue[store11.index] ?? null;
}
function upcomingTracks() {
  return store11.queue.slice(store11.index + 1);
}
if (mainAudio) {
  ((mainAudio.volume = store11.volume),
    (mainAudio.preload = "auto"),
    mainAudio.addEventListener("timeupdate", () => {
      ((store11.position = mainAudio.currentTime),
        (store11.fade > 0 || store12.until) && updateFadeGain());
      const trackTrim = getTrackTrim(store11.queue[store11.index]?.id);
      trackTrim?.end &&
        mainAudio.currentTime * 1e3 >= trackTrim.end &&
        !mainAudio.paused &&
        (store11.repeat === "one"
          ? (mainAudio.currentTime = trackTrim.start / 1e3)
          : (recordCurrentPlay(!0), onTrackEnded(!0)));
    }),
    mainAudio.addEventListener(
      "durationchange",
      () =>
        (store11.duration = Number.isFinite(mainAudio.duration)
          ? mainAudio.duration
          : 0),
    ),
    mainAudio.addEventListener("play", () => {
      ((store11.playing = !0),
        applyPlaybackRate(),
        setMediaPlaybackState("playing"));
    }),
    mainAudio.addEventListener("loadedmetadata", applyPlaybackRate),
    mainAudio.addEventListener("pause", () => {
      ((store11.playing = !1), setMediaPlaybackState("paused"));
    }));
  for (const local1115 of ["durationchange", "seeked", "ratechange", "playing"])
    mainAudio.addEventListener(local1115, updateMediaPosition);
  (mainAudio.addEventListener("ended", () => {
    (logAudioEvent("fine del brano"),
      recordCurrentPlay(!0),
      store11.repeat === "one"
        ? ((mainAudio.currentTime =
            (getTrackTrim(store11.queue[store11.index]?.id)?.start ?? 0) / 1e3),
          (lastRecordedTrack = null),
          (lastRecordedDay = null),
          (pendingPlayMs = 0),
          mainAudio.play().catch((error) => {
            store11.error = String(error?.message ?? error);
          }))
        : onTrackEnded(!0));
  }),
    mainAudio.addEventListener("error", () => {
      const local1116 = mainAudio.getAttribute("src");
      if (!local1116) return;
      const local1117 = store11.queue[store11.index];
      if (
        local1117 &&
        streamRenewRequestId !== playRequestId &&
        local1116.startsWith("https://")
      ) {
        ((streamRenewRequestId = playRequestId + 1),
          logAudioEvent("indirizzo scaduto: rinnovo"));
        const position = store11.position;
        handler21(local1117.id).finally(() =>
          playIndex(store11.index, position, !1),
        );
        return;
      }
      ((store11.loading = !1),
        logAudioEvent(
          `errore audio ${mainAudio.error?.code ?? ""} · ${local1117?.title ?? ""}`,
        ),
        (store11.error = "Impossibile riprodurre questo brano."),
        logError(
          `Riproduzione non riuscita: ${local1117?.title ?? ""} (${local1117?.id ?? ""})`,
        ));
    }));
}
let playRequestId = 0,
  streamRenewRequestId = -1,
  lastRecordedTrack = null;
function recordCurrentPlay(arg1084 = !1) {
  const local1119 = store11.queue[store11.index];
  if (!local1119 || lastRecordedTrack === local1119) return;
  lastRecordedTrack = local1119;
  const local1120 = store11.duration || local1119.duration || 0;
  recordTrackPlay(local1119, arg1084 ? local1120 : store11.position, local1120);
}
async function playIndex(index, arg1086 = 0, arg1087 = !0) {
  if (!mainAudio || index < 0 || index >= store11.queue.length) return;
  const local1121 = ++playRequestId,
    local1122 = isFading;
  if (
    ((isFading = !1),
    local1122 || ((fadeRemainingSeconds = 0), stopCrossfade()),
    !(
      store11.fade > 0 &&
      !local1122 &&
      !mainAudio.paused &&
      mainAudio.getAttribute("src") &&
      (await fadeOutCurrent(), local1121 !== playRequestId)
    ))
  ) {
    ((fadeMultiplier = 1),
      (normalizationGain = 1),
      mainAudio.pause(),
      mainAudio.removeAttribute("src"),
      arg1087 && recordCurrentPlay(),
      mainAudio.load(),
      (store11.direction = index >= store11.index ? 1 : -1),
      (store11.index = index),
      (lastRecordedTrack = null),
      (store11.loading = !0),
      (store11.error = ""),
      (store11.position = 0),
      (store11.duration = store11.queue[index].duration || 0),
      updateMediaMetadata());
    try {
      const result = await invokeStreamUrl(store11.queue[index].id);
      if (local1121 !== playRequestId) return;
      const local1124 = await toProxyUrl(result);
      if (local1121 !== playRequestId) return;
      mainAudio.src = local1124;
      const trackTrim = getTrackTrim(store11.queue[index].id);
      let local1126 = Math.max(arg1086, (trackTrim?.start ?? 0) / 1e3);
      if (local1126 <= 1 && store8.resumeLong) {
        const resumePosition = getResumePosition(
          store1.extra,
          store11.queue[index],
        );
        resumePosition &&
          ((local1126 = resumePosition),
          logAudioEvent(`riprendo da ${formatTime(resumePosition)}`));
      }
      if (
        (local1126 > 1 && (mainAudio.currentTime = local1126),
        applyPlaybackRate(),
        applyVolume(),
        resumeAudioContext(),
        await mainAudio.play(),
        local1121 !== playRequestId)
      )
        return;
      (applyNormalization(store11.queue[index].id, local1121),
        addRecentTrack(store11.queue[index]),
        prefetchUpcoming());
    } catch (local1128) {
      local1121 === playRequestId &&
        ((store11.error = String(local1128?.message ?? local1128)),
        logAudioEvent(
          `brano non avviato: ${store11.queue[index]?.title ?? ""}`,
        ),
        logError(
          `Brano non avviato: ${store11.queue[index]?.title ?? ""}: ${store11.error}`,
        ));
    } finally {
      local1121 === playRequestId && (store11.loading = !1);
    }
  }
}
function prefetchUpcoming() {
  for (const local1129 of upcomingTracks().slice(0, 2))
    prefetchTrack(local1129.id);
  store11.autoplay && upcomingTracks().length <= 3 && extendQueue();
}
let lastExtendedTrackId = null;
async function extendQueue() {
  const local1130 = store11.queue[store11.queue.length - 1];
  if (!(!local1130 || lastExtendedTrackId === local1130.id)) {
    lastExtendedTrackId = local1130.id;
    try {
      const set = new Set(store11.queue.map((item) => item.id));
      if (store8.discoverOnly)
        for (const local1133 of knownTrackIds()) set.add(local1133);
      const mapped = (await buildRadioQueue(local1130, set, 25)).map(
        (item) => ({
          ...item,
          suggested: !0,
        }),
      );
      if (!mapped.length) return;
      store11.queue[store11.queue.length - 1]?.id === local1130.id &&
        ((store11.queue = [...store11.queue, ...mapped]),
        queueOrder && queueOrder.push(...store11.queue.slice(-mapped.length)),
        refreshCovers(store11.queue.slice(-mapped.length)));
      for (const local1134 of upcomingTracks().slice(0, 2))
        prefetchTrack(local1134.id);
    } catch {
      lastExtendedTrackId = null;
    }
  }
}
function knownTrackIds() {
  const set = new Set(Object.keys(store9.meta ?? {}));
  for (const local1136 of Object.keys(store1.extra?.first ?? {}))
    set.add(local1136);
  for (const local1137 of Object.values(store1.extra?.remote ?? {}))
    for (const local1138 of Object.keys(local1137.first ?? {}))
      set.add(local1138);
  return set;
}
function setQueue(arg1090, arg1091 = 0, arg1092 = 0) {
  if (!(
    !arg1090.length ||
    !Number.isInteger(arg1091) ||
    arg1091 < 0 ||
    arg1091 >= arg1090.length
  )) {
    if (
      (recordCurrentPlay(),
      (queueOrder = null),
      (store11.queue = arg1090.map((item) => ({
        ...item,
      }))),
      store11.shuffle && store11.queue.length)
    ) {
      queueOrder = [...store11.queue];
      const [local1139] = store11.queue.splice(arg1091, 1);
      store11.queue = [local1139, ...shuffleArray(store11.queue)];
    }
    playIndex(store11.shuffle ? 0 : arg1091, arg1092, !1);
  }
}
function playTrackNow(arg1094) {
  (recordCurrentPlay(),
    (queueOrder = null),
    (lastExtendedTrackId = null),
    (store11.queue = [
      {
        ...arg1094,
      },
    ]),
    playIndex(0, 0, !1),
    refreshCovers([store11.queue[0]]),
    extendQueue());
}
function playNext(arg1095) {
  if (store11.index < 0) return playTrackNow(arg1095);
  const items = [...store11.queue],
    config32 = {
      ...arg1095,
    },
    local1141 = queueOrder ? new Set(upcomingTracks()) : null;
  if (
    (items.splice(store11.index + 1, 0, config32),
    (store11.queue = items),
    queueOrder)
  ) {
    const local1142 = queueOrder.findIndex((item) => local1141.has(item));
    queueOrder.splice(
      local1142 < 0 ? queueOrder.length : local1142,
      0,
      store11.queue[store11.index + 1],
    );
  }
  prefetchTrack(arg1095.id);
}
function appendToQueue(arg1097) {
  if (store11.index < 0) return playTrackNow(arg1097);
  const config33 = {
    ...arg1097,
  };
  ((store11.queue = [...store11.queue, config33]),
    queueOrder && queueOrder.push(store11.queue[store11.queue.length - 1]));
}
function removeFromQueue(arg1098) {
  if (
    !Number.isInteger(arg1098) ||
    arg1098 < 0 ||
    arg1098 >= upcomingTracks().length
  )
    return;
  const items = [...store11.queue],
    [local1144] = items.splice(store11.index + 1 + arg1098, 1);
  (queueOrder && (queueOrder = queueOrder.filter((item) => item !== local1144)),
    (store11.queue = items));
}
function removeSuggestedTracks(fn) {
  const length = store11.queue.length,
    filtered = store11.queue.filter(
      (item, index) => index <= store11.index || !item.suggested || !fn(item),
    );
  if (filtered.length === length) return 0;
  const set = new Set(store11.queue.filter((item) => !filtered.includes(item)));
  return (
    queueOrder && (queueOrder = queueOrder.filter((item) => !set.has(item))),
    (store11.queue = filtered),
    length - filtered.length
  );
}
function moveQueueItem(arg1105, arg1106) {
  if (
    arg1105 === arg1106 ||
    ![arg1105, arg1106].every(
      (item) =>
        Number.isInteger(item) && item >= 0 && item < upcomingTracks().length,
    )
  )
    return;
  const local1148 = store11.index + 1,
    items = [...store11.queue],
    [local1150] = items.splice(local1148 + arg1105, 1);
  (items.splice(local1148 + arg1106, 0, local1150),
    (store11.queue = items),
    queueOrder && (queueOrder = [...store11.queue]));
}
function playRelative(arg1108) {
  playIndex(store11.index + 1 + arg1108);
}
function togglePlayback() {
  if (mainAudio) return mainAudio.paused ? togglePlay() : pausePlayback();
}
function togglePlay() {
  if (!(!mainAudio || !mainAudio.paused))
    return store11.index < 0
      ? store11.queue.length && playIndex(0)
      : mainAudio.getAttribute("src")
        ? (resumeAudioContext(),
          mainAudio.play().catch((error) => {
            store11.error = String(error?.message ?? error);
          }))
        : playIndex(store11.index, store11.position);
}
function pausePlayback() {
  mainAudio && (mainAudio.pause(), saveSession());
}
function onTrackEnded(arg1110 = !1) {
  if (arg1110 && store12.endOfTrack) {
    ((store12.endOfTrack = !1),
      mainAudio && mainAudio.pause(),
      (store11.playing = !1),
      saveSession());
    return;
  }
  if (store11.index + 1 < store11.queue.length)
    return playIndex(store11.index + 1);
  if (store11.repeat === "all" && store11.queue.length) return playIndex(0);
  arg1110 &&
    (mainAudio && !mainAudio.paused && mainAudio.pause(),
    (store11.playing = !1));
}
function previousTrack() {
  const local1151 =
    (getTrackTrim(store11.queue[store11.index]?.id)?.start ?? 0) / 1e3;
  mainAudio && mainAudio.currentTime > local1151 + 3
    ? (mainAudio.currentTime = local1151)
    : store11.index > 0
      ? playIndex(store11.index - 1)
      : store11.repeat === "all" &&
        store11.queue.length > 1 &&
        playIndex(store11.queue.length - 1);
}
function seekTo(currentTime) {
  mainAudio &&
    Number.isFinite(currentTime) &&
    (mainAudio.currentTime = currentTime);
}
function setVolume(volume) {
  ((store11.volume = volume),
    applyVolume(),
    globalThis.localStorage?.setItem("onda-volume", String(volume)));
}
let queueOrder = null;
function shuffleArray(arg1113) {
  const items = [...arg1113];
  for (let local1153 = items.length - 1; local1153 > 0; local1153--) {
    const local1154 = Math.floor(Math.random() * (local1153 + 1));
    [items[local1153], items[local1154]] = [items[local1154], items[local1153]];
  }
  return items;
}
function toggleShuffle() {
  if (((store11.shuffle = !store11.shuffle), store11.shuffle))
    ((queueOrder = [...store11.queue]),
      (store11.queue = [
        ...store11.queue.slice(0, store11.index + 1),
        ...shuffleArray(upcomingTracks()),
      ]));
  else if (queueOrder) {
    const set = new Set(upcomingTracks()),
      filtered = queueOrder.filter((item) => set.has(item)),
      local1157 = new Set(filtered),
      local1158 = upcomingTracks().filter((item) => !local1157.has(item));
    ((store11.queue = [
      ...store11.queue.slice(0, store11.index + 1),
      ...filtered,
      ...local1158,
    ]),
      (queueOrder = null));
  }
}
function cycleRepeat() {
  store11.repeat = {
    off: "all",
    all: "one",
    one: "off",
  }[store11.repeat];
}
function formatTime(resumePosition) {
  if (!Number.isFinite(resumePosition) || resumePosition <= 0) return "0:00";
  const local1159 = Math.floor(resumePosition);
  return `${Math.floor(local1159 / 60)}:${String(local1159 % 60).padStart(2, "0")}`;
}
function updateMediaMetadata() {
  const mediaSession = globalThis.navigator?.mediaSession,
    local1161 = currentTrack();
  !mediaSession ||
    !local1161 ||
    typeof MediaMetadata > "u" ||
    (mediaSession.metadata = new MediaMetadata({
      title: local1161.title,
      artist: local1161.artist,
      album: local1161.album || "",
      artwork: local1161.thumbnail
        ? [
            {
              src: local1161.thumbnail,
              sizes: "300x300",
              type: "image/jpeg",
            },
          ]
        : [],
    }));
}
function setMediaPlaybackState(playbackState) {
  const mediaSession = globalThis.navigator?.mediaSession;
  mediaSession && (mediaSession.playbackState = playbackState);
}
function updateMediaPosition() {
  const mediaSession = globalThis.navigator?.mediaSession;
  if (!mediaSession?.setPositionState || !mainAudio) return;
  const local1164 = Number.isFinite(mainAudio.duration)
    ? mainAudio.duration
    : 0;
  try {
    local1164 > 0 &&
      mediaSession.setPositionState({
        duration: local1164,
        position: Math.min(mainAudio.currentTime, local1164),
        playbackRate: mainAudio.playbackRate || 1,
      });
  } catch {}
}
if (globalThis.navigator?.mediaSession) {
  const mediaSession = navigator.mediaSession;
  (mediaSession.setActionHandler("play", () => togglePlay()),
    mediaSession.setActionHandler("pause", () => pausePlayback()),
    mediaSession.setActionHandler("nexttrack", () => onTrackEnded()),
    mediaSession.setActionHandler("previoustrack", () => previousTrack()),
    mediaSession.setActionHandler("seekto", (arg1118) =>
      seekTo(arg1118.seekTime),
    ));
}
typeof window < "u" &&
  setInterval(() => {
    store12.until &&
      (Date.now() >= store12.until
        ? ((store12.until = 0), pausePlayback(), (fadeGain = 1), applyVolume())
        : store12.until - Date.now() < 1e4 && updateFadeGain());
  }, 1e3);
isTauri &&
  (handler2(
    async () => {
      const { listen: local1166 } = await import("./tauri-event.js");
      return {
        listen: local1166,
      };
    },
    __vite__mapDeps([2, 1]),
  )
    .then(({ listen: arg1119 }) =>
      arg1119("tray", ({ payload: arg1120 }) => {
        arg1120 === "toggle"
          ? togglePlayback()
          : arg1120 === "next"
            ? onTrackEnded()
            : arg1120 === "previous" && previousTrack();
      }),
    )
    .catch(() => {}),
  effectRoot(() => {
    userEffect(() => {
      const local1167 = store11.queue[store11.index];
      handler33(
        local1167
          ? `${local1167.title} · ${local1167.artist}`.slice(0, 120)
          : "Onda",
      );
    });
  }));
const constantOndaSession = "onda-session",
  maxQueueLength = 400;
function saveSession() {
  try {
    const local1168 = store11.queue[store11.index];
    local1168 &&
      mainAudio?.getAttribute("src") &&
      savePlaybackPosition(
        store1.extra,
        local1168,
        mainAudio.currentTime,
        Number.isFinite(mainAudio.duration) ? mainAudio.duration : 0,
      ) &&
      scheduleLibraryFlush(!1);
  } catch {}
  try {
    let local1169 = 0;
    store11.queue.length > maxQueueLength &&
      (local1169 = Math.max(
        0,
        Math.min(store11.index - 100, store11.queue.length - maxQueueLength),
      ));
    const items = store11.queue.slice(local1169, local1169 + maxQueueLength),
      local1171 = snapshot(items),
      map = new Map(items.map((item, index) => [item, index])),
      local1173 = queueOrder
        ? queueOrder
            .filter((item) => map.has(item))
            .map((item) => map.get(item))
        : null;
    return (
      globalThis.localStorage?.setItem(
        constantOndaSession,
        JSON.stringify({
          version: 2,
          queue: local1171,
          index: store11.index - local1169,
          position: store11.position,
          shuffle: store11.shuffle,
          repeat: store11.repeat,
          autoplay: store11.autoplay,
          originalOrder: local1173,
        }),
      ),
      (store11.sessionError = ""),
      !0
    );
  } catch (local1174) {
    return (
      (store11.sessionError = `Sessione non salvata: ${String(local1174?.message ?? local1174)}`),
      !1
    );
  }
}
function restoreSession() {
  try {
    const data = JSON.parse(
      globalThis.localStorage?.getItem(constantOndaSession) ?? "null",
    );
    if (
      !data ||
      store11.index >= 0 ||
      (typeof data.shuffle == "boolean" && (store11.shuffle = data.shuffle),
      ["off", "all", "one"].includes(data.repeat) &&
        (store11.repeat = data.repeat),
      typeof data.autoplay == "boolean" && (store11.autoplay = data.autoplay),
      !Array.isArray(data.queue) ||
        !data.queue.length ||
        !data.queue.every((item) => item && typeof item.id == "string"))
    )
      return;
    ((store11.queue = data.queue),
      (store11.index = Number.isInteger(data.index)
        ? Math.max(0, Math.min(data.index, data.queue.length - 1))
        : 0),
      (store11.position = Number.isFinite(data.position)
        ? Math.max(0, data.position)
        : 0));
    const originalOrder = data.originalOrder;
    (store11.shuffle &&
      Array.isArray(originalOrder) &&
      originalOrder.length === data.queue.length &&
      new Set(originalOrder).size === originalOrder.length &&
      originalOrder.every(
        (item) =>
          Number.isInteger(item) && item >= 0 && item < data.queue.length,
      ) &&
      (queueOrder = originalOrder.map((item) => store11.queue[item])),
      (store11.duration = store11.queue[store11.index]?.duration || 0),
      updateMediaMetadata());
  } catch {}
}
typeof window < "u" &&
  (setInterval(saveSession, 5e3),
  window.addEventListener("beforeunload", saveSession),
  effectRoot(() => {
    userEffect(() => {
      (store11.index,
        store11.queue,
        store11.shuffle,
        store11.repeat,
        store11.autoplay,
        captureStoreBinding(saveSession));
    });
  }));
let lastRecordedDay = null,
  lastPlaybackTime = 0,
  lastPlaybackTrackId = null,
  pendingPlayMs = 0;
function currentMonthDay() {
  const date = new Date(),
    local1178 = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  return {
    month: local1178,
    day: `${local1178}-${String(date.getDate()).padStart(2, "0")}`,
  };
}
typeof window < "u" &&
  setInterval(() => {
    const local1179 = performance.now(),
      local1180 = lastPlaybackTime ? local1179 - lastPlaybackTime : 0;
    lastPlaybackTime = local1179;
    const local1181 = store11.queue[store11.index];
    if (!store11.playing || !local1181 || local1180 <= 0 || local1180 > 2e4)
      return;
    (lastPlaybackTrackId !== local1181 &&
      ((lastPlaybackTrackId = local1181), (pendingPlayMs = 0)),
      (pendingPlayMs += local1180));
    const local1182 = lastRecordedDay !== local1181 && pendingPlayMs >= 3e4;
    local1182 && (lastRecordedDay = local1181);
    const {
      id: local1183,
      title: local1184,
      artist: local1185,
      album: local1186 = "",
      thumbnail: local1187 = "",
    } = local1181;
    (invokeStatsRecord({
      id: local1183,
      title: local1184,
      artist: local1185,
      album: local1186,
      thumbnail: local1187,
      ms: Math.round(local1180),
      play: local1182,
      ...currentMonthDay(),
    }).catch(() => {}),
      store1.ready &&
        (recordPlay(store1.extra, local1181, Math.round(local1180), local1182),
        scheduleLibraryFlush(!1)));
  }, 1e4);
var tplLabel = template(
  '<label><span class="speaker svelte-ktst3i" aria-hidden="true"><!></span> <span class="slider svelte-ktst3i"><span class="rail svelte-ktst3i" aria-hidden="true"><span class="fill svelte-ktst3i"></span></span> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" class="svelte-ktst3i"/></span></label>',
);
function VolumeControlView(arg1128, arg1129) {
  push(arg1129, !0);
  let local1188 = prop(arg1129, "bright", 3, !1),
    derived4 = userDerived(() => Math.max(0, Math.min(1, store11.volume))),
    derived5 = userDerived(() => Math.round(get(derived4) * 100));
  var local1189 = tplLabel();
  let local1190;
  var node44 = childNode(local1189),
    node45 = childNode(node44);
  {
    let derived6 = userDerived(() =>
      get(derived5) === 0
        ? "volume-off"
        : get(derived5) < 50
          ? "volume-low"
          : "volume-high",
    );
    IconView(node45, {
      get name() {
        return get(derived6);
      },
      size: 16,
    });
  }
  var node46 = siblingNode(node44, 2),
    node47 = childNode(node46),
    node48 = childNode(node47);
  let local1191;
  var _ = siblingNode(node47, 2);
  (templateEffect(() => {
    ((local1190 = setClass(
      local1189,
      1,
      "volume-control svelte-ktst3i",
      null,
      local1190,
      {
        bright: local1188(),
      },
    )),
      setAttributeCached(local1189, "title", `Volume: ${get(derived5) ?? ""}%`),
      (local1191 = setStyle(node48, "", local1191, {
        width: `${get(derived4) * 100}%`,
      })),
      setValue(_, get(derived4)),
      setAttributeCached(_, "aria-valuetext", `${get(derived5) ?? ""}%`));
  }),
    eventDirective("input", _, (event) =>
      setVolume(+event.currentTarget.value),
    ),
    appendNode(arg1128, local1189),
    pop());
}
delegateEvents(["input"]);
const store14 = storeSource({
  request: null,
});
function openRoute(request) {
  store14.request = request;
}
function splitSrcset(arg1132 = "") {
  return arg1132
    .split(/\s*(?:,|&|\s+e\s+|\s+x\s+|\s+feat\.?\s+)\s*/i)
    .map((item) => item.trim())
    .filter(Boolean);
}
const artistIdCache = new Map();
async function openArtistByName(arg1134) {
  if (!arg1134?.name && !arg1134?.id) return;
  if (arg1134.id) return openRoute(`artist:${arg1134.id}`);
  const name = arg1134.name;
  if (!artistIdCache.has(name)) {
    const { artists: local1194 } = await invokeSearchCards(name),
      local1195 =
        local1194.find(
          (item) => item.title.toLowerCase() === name.toLowerCase(),
        ) ?? local1194[0];
    artistIdCache.set(name, local1195?.id ?? "");
  }
  const value = artistIdCache.get(name);
  value && openRoute(`artist:${value}`);
}
var tplSpanSep = template('<span class="sep"> </span>'),
  tplFragment2 = template(
    '<!><button class="name svelte-1987wof"> </button>',
    1,
  );
function TrackArtistsView(arg1136, arg1137) {
  push(arg1137, !0);
  let derived7 = userDerived(() =>
    arg1137.track?.artists?.length
      ? arg1137.track.artists
      : splitSrcset(arg1137.track?.artist).map((name) => ({
          name: name,
          id: "",
        })),
  );
  var node49 = empty(),
    node50 = childNodeNormalized(node49);
  (each(
    node50,
    17,
    () => get(derived7),
    eachIndex,
    (arg1139, arg1140, arg1141) => {
      var local1196 = tplFragment2(),
        node51 = childNodeNormalized(local1196);
      {
        var handler123 = (_) => {
          var local1197 = tplSpanSep(),
            node54 = firstChildNode(local1197, !0);
          (templateEffect(() =>
            setText(
              node54,
              arg1141 === get(derived7).length - 1 ? " e " : ", ",
            ),
          ),
            appendNode(_, local1197));
        };
        ifBlock(node51, (_) => {
          arg1141 > 0 && _(handler123);
        });
      }
      var node52 = siblingNode(node51),
        node53 = firstChildNode(node52, !0);
      (templateEffect(() => setText(node53, get(arg1140).name)),
        eventDirective("click", node52, (_) => {
          (_.stopPropagation(), openArtistByName(get(arg1140)));
        }),
        appendNode(arg1139, local1196));
    },
  ),
    appendNode(arg1136, node49),
    pop());
}
delegateEvents(["click"]);
const handler66 = (arg1142) => arg1142;
function easeOutCubic(arg1143) {
  const local1198 = arg1143 - 1;
  return local1198 * local1198 * local1198 + 1;
}
function parseCssLength(arg1144) {
  const local1199 =
    typeof arg1144 == "string" && arg1144.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);
  return local1199
    ? [parseFloat(local1199[1]), local1199[2] || "px"]
    : [arg1144, "px"];
}
function fadeTransition(
  arg1145,
  {
    delay: arg1146 = 0,
    duration: arg1147 = 400,
    easing: arg1148 = handler66,
  } = {},
) {
  const local1200 = +getComputedStyle(arg1145).opacity;
  return {
    delay: arg1146,
    duration: arg1147,
    easing: arg1148,
    css: (arg1149) => `opacity: ${arg1149 * local1200}`,
  };
}
function flyTransition(
  arg1150,
  {
    delay: arg1151 = 0,
    duration: arg1152 = 400,
    easing: arg1153 = easeOutCubic,
    x: arg1154 = 0,
    y: arg1155 = 0,
    opacity: arg1156 = 0,
  } = {},
) {
  const style = getComputedStyle(arg1150),
    local1202 = +style.opacity,
    local1203 = style.transform === "none" ? "" : style.transform,
    local1204 = local1202 * (1 - arg1156),
    [local1205, local1206] = parseCssLength(arg1154),
    [_, local1207] = parseCssLength(arg1155);
  return {
    delay: arg1151,
    duration: arg1152,
    easing: arg1153,
    css: (arg1157, arg1158) => `
			transform: ${local1203} translate(${(1 - arg1157) * local1205}${local1206}, ${(1 - arg1157) * _}${local1207});
			opacity: ${local1202 - local1204 * arg1158}`,
  };
}
function easeOutCubicAlt(arg1159) {
  const local1208 = arg1159 - 1;
  return local1208 * local1208 * local1208 + 1;
}
var tplSpan = template("<span> </span>"),
  tplSpanArtist = template('<span class="artist svelte-nkmc7p"><!></span>'),
  tplDivText = template(
    '<div class="text svelte-nkmc7p"><span class="title svelte-nkmc7p" translate="no"> </span> <!></div>',
  ),
  tplButton4 = template("<button><!></button>"),
  tplSpanBadge = template('<span class="badge svelte-nkmc7p"> </span>'),
  tplFooterBar = template(
    '<footer class="bar svelte-nkmc7p"><div class="now svelte-nkmc7p"><button aria-label="Apri vista di ascolto"><!></button> <!> <!></div> <div class="center svelte-nkmc7p"><div class="controls svelte-nkmc7p"><button aria-label="Casuale"><!></button> <button class="icon svelte-nkmc7p" aria-label="Precedente"><!></button> <button class="play svelte-nkmc7p"><!></button> <button class="icon svelte-nkmc7p" aria-label="Successivo"><!></button> <button><!></button></div> <div class="timeline svelte-nkmc7p"><span> </span> <input type="range" min="0" step="0.1" aria-label="Posizione" class="svelte-nkmc7p"/> <span> </span></div></div> <div class="side svelte-nkmc7p"><button aria-label="Timer di spegnimento"><!> <!></button> <button aria-label="Testo e vista di ascolto"><!></button> <button aria-label="A seguire"><!></button> <!></div></footer>',
  );
function AFineBranoView(node953, arg1161) {
  push(arg1161, !0);
  let local1209 = prop(arg1161, "queueOpen", 15, !1),
    local1210 = prop(arg1161, "nowOpen", 15, !1),
    derived8 = userDerived(currentTrack),
    derived9 = userDerived(() =>
      get(derived8) ? isFavorite(get(derived8).id) : !1,
    ),
    state8 = state(storeSource(Date.now()));
  userEffect(() => {
    if (!store12.until) return;
    const local1217 = setInterval(
      () => setNumber(state8, Date.now(), !0),
      15e3,
    );
    return (setNumber(state8, Date.now(), !0), () => clearInterval(local1217));
  });
  let derived10 = userDerived(() =>
      store12.until
        ? Math.max(1, Math.ceil((store12.until - get(state8)) / 6e4))
        : 0,
    ),
    derived11 = userDerived(() => !!store12.until || store12.endOfTrack);
  function openSleepTimerMenu(arg1162) {
    const handler126 = (arg1163) => () => {
      (setSleepTimer(arg1163),
        showToast(`La musica si fermerà tra ${arg1163} minuti`));
    };
    openContextMenu(arg1162, [
      {
        label: "15 minuti",
        action: handler126(15),
      },
      {
        label: "30 minuti",
        action: handler126(30),
      },
      {
        label: "45 minuti",
        action: handler126(45),
      },
      {
        label: "1 ora",
        action: handler126(60),
      },
      {
        label: "2 ore",
        action: handler126(120),
      },
      {
        label: "A fine brano",
        action: () => {
          (setSleepAtEndOfTrack(),
            showToast("La musica si fermerà a fine brano"));
        },
      },
      ...(get(derived11)
        ? [
            "separator",
            {
              label: "Disattiva timer",
              danger: !0,
              action: () => {
                (clearSleepTimer(), showToast("Timer disattivato"));
              },
            },
          ]
        : []),
    ]);
  }
  var local1211 = tplFooterBar(),
    node55 = childNode(local1211),
    node56 = childNode(node55);
  let _;
  var node57 = childNode(node56);
  {
    let derived12 = userDerived(() => get(derived8)?.thumbnail);
    CoverImageView(node57, {
      get url() {
        return get(derived12);
      },
      size: 60,
      lazy: !1,
    });
  }
  var node58 = siblingNode(node56, 2);
  key(
    node58,
    () => get(derived8)?.id,
    (arg1164) => {
      var local1218 = tplDivText(),
        node87 = childNode(local1218),
        node88 = firstChildNode(node87, !0),
        node89 = siblingNode(node87, 2);
      {
        var handler127 = (arg1165) => {
            var local1219 = tplSpan();
            let local1220;
            var node90 = firstChildNode(local1219, !0);
            (templateEffect(() => {
              ((local1220 = setClass(
                local1219,
                1,
                "artist svelte-nkmc7p",
                null,
                local1220,
                {
                  error: store11.error,
                },
              )),
                setText(node90, store11.error || "Scegli un brano"));
            }),
              appendNode(arg1165, local1219));
          },
          handler128 = (arg1166) => {
            var local1221 = tplSpanArtist(),
              node91 = childNode(local1221);
            (TrackArtistsView(node91, {
              get track() {
                return get(derived8);
              },
            }),
              appendNode(arg1166, local1221));
          };
        ifBlock(node89, (fn) => {
          store11.error || !get(derived8) ? fn(handler127) : fn(handler128, -1);
        });
      }
      (templateEffect(
        (arg1168) => setText(node88, arg1168),
        [() => (get(derived8) ? cleanTrackTitle(get(derived8).title) : "Onda")],
      ),
        transition(
          1,
          local1218,
          () => flyTransition,
          () => ({
            x: 24 * store11.direction,
            duration: 380,
            easing: easeOutCubicAlt,
          }),
        ),
        appendNode(arg1164, local1218));
    },
  );
  var node59 = siblingNode(node58, 2);
  {
    var handler124 = (arg1169) => {
      var local1222 = tplButton4();
      let local1223;
      var node92 = childNode(local1222);
      (IconView(node92, {
        name: "heart",
        size: 19,
        get filled() {
          return get(derived9);
        },
      }),
        action(
          local1222,
          (arg1170, arg1171) => popAction?.(arg1170, arg1171),
          () => "heart",
        ),
        templateEffect(() => {
          ((local1223 = setClass(
            local1222,
            1,
            "icon heart svelte-nkmc7p",
            null,
            local1223,
            {
              on: get(derived9),
            },
          )),
            setAttributeCached(
              local1222,
              "aria-label",
              get(derived9) ? "Togli dai preferiti" : "Aggiungi ai preferiti",
            ));
        }),
        eventDirective("click", local1222, () => toggleFavorite(get(derived8))),
        appendNode(arg1169, local1222));
    };
    ifBlock(node59, (fn) => {
      get(derived8) && fn(handler124);
    });
  }
  var node60 = siblingNode(node55, 2),
    node61 = childNode(node60),
    node62 = childNode(node61);
  let local1212;
  var node63 = childNode(node62);
  (IconView(node63, {
    name: "shuffle",
    size: 19,
  }),
    action(
      node62,
      (arg1173, arg1174) => popAction?.(arg1173, arg1174),
      () => "shuffle",
    ));
  var node64 = siblingNode(node62, 2),
    node65 = childNode(node64);
  (IconView(node65, {
    name: "prev",
    size: 20,
    filled: !0,
  }),
    action(
      node64,
      (arg1175, arg1176) => popAction?.(arg1175, arg1176),
      () => "prev",
    ));
  var node66 = siblingNode(node64, 2),
    node67 = childNode(node66);
  {
    let derived13 = userDerived(() => (store11.playing ? "pause" : "play"));
    IconView(node67, {
      get name() {
        return get(derived13);
      },
      size: 22,
      filled: !0,
    });
  }
  action(
    node66,
    (arg1177, arg1178) => popAction?.(arg1177, arg1178),
    () => "play",
  );
  var node68 = siblingNode(node66, 2),
    node69 = childNode(node68);
  (IconView(node69, {
    name: "next",
    size: 20,
    filled: !0,
  }),
    action(
      node68,
      (arg1179, arg1180) => popAction?.(arg1179, arg1180),
      () => "next",
    ));
  var node70 = siblingNode(node68, 2);
  let local1213;
  var node71 = childNode(node70);
  {
    let derived14 = userDerived(() =>
      store11.repeat === "one" ? "repeat-one" : "repeat",
    );
    IconView(node71, {
      get name() {
        return get(derived14);
      },
      size: 19,
    });
  }
  action(
    node70,
    (arg1181, arg1182) => popAction?.(arg1181, arg1182),
    () => "repeat",
  );
  var node72 = siblingNode(node61, 2),
    node73 = childNode(node72),
    node74 = firstChildNode(node73, !0),
    node75 = siblingNode(node73, 2),
    node76 = siblingNode(node75, 2),
    node77 = firstChildNode(node76, !0),
    node78 = siblingNode(node60, 2),
    node79 = childNode(node78);
  let local1214;
  var node80 = childNode(node79);
  IconView(node80, {
    name: "timer",
    size: 19,
  });
  var node81 = siblingNode(node80, 2);
  {
    var handler125 = (arg1183) => {
      var local1224 = tplSpanBadge(),
        node93 = firstChildNode(local1224, !0);
      (templateEffect(() => setText(node93, get(derived10))),
        appendNode(arg1183, local1224));
    };
    ifBlock(node81, (fn) => {
      store12.until && fn(handler125);
    });
  }
  action(
    node79,
    (arg1185, arg1186) => popAction?.(arg1185, arg1186),
    () => "hop",
  );
  var node82 = siblingNode(node79, 2);
  let local1215;
  var node83 = childNode(node82);
  (IconView(node83, {
    name: "lyrics",
    size: 19,
  }),
    action(
      node82,
      (arg1187, arg1188) => popAction?.(arg1187, arg1188),
      () => "hop",
    ));
  var node84 = siblingNode(node82, 2);
  let local1216;
  var node85 = childNode(node84);
  (IconView(node85, {
    name: "queue",
    size: 20,
  }),
    action(
      node84,
      (arg1189, arg1190) => popAction?.(arg1189, arg1190),
      () => "hop",
    ));
  var node86 = siblingNode(node84, 2);
  (VolumeControlView(node86, {}),
    templateEffect(
      (arg1191, arg1192) => {
        ((_ = setClass(node56, 1, "cover svelte-nkmc7p", null, _, {
          loading: store11.loading,
        })),
          (local1212 = setClass(
            node62,
            1,
            "icon mode svelte-nkmc7p",
            null,
            local1212,
            {
              on: store11.shuffle,
            },
          )),
          setAttributeCached(node62, "aria-pressed", store11.shuffle),
          setAttributeCached(
            node66,
            "aria-label",
            store11.playing ? "Pausa" : "Riproduci",
          ),
          (local1213 = setClass(
            node70,
            1,
            "icon mode repeat svelte-nkmc7p",
            null,
            local1213,
            {
              on: store11.repeat !== "off",
            },
          )),
          setAttributeCached(
            node70,
            "aria-label",
            `Ripeti: ${store11.repeat ?? ""}`,
          ),
          setText(node74, arg1191),
          setAttributeCached(node75, "max", store11.duration || 0),
          setValue(node75, store11.position),
          setStyle(
            node75,
            `--p:${store11.duration ? (store11.position / store11.duration) * 100 : 0}%`,
          ),
          setText(node77, arg1192),
          (local1214 = setClass(
            node79,
            1,
            "icon extra svelte-nkmc7p",
            null,
            local1214,
            {
              on: get(derived11),
            },
          )),
          setAttributeCached(
            node79,
            "title",
            store12.until
              ? `Si ferma tra ${get(derived10)} min`
              : store12.endOfTrack
                ? "Si ferma a fine brano"
                : "Timer di spegnimento",
          ),
          (local1215 = setClass(
            node82,
            1,
            "icon extra svelte-nkmc7p",
            null,
            local1215,
            {
              on: local1210(),
            },
          )),
          setAttributeCached(node82, "aria-pressed", local1210()),
          (local1216 = setClass(
            node84,
            1,
            "icon svelte-nkmc7p",
            null,
            local1216,
            {
              on: local1209(),
            },
          )),
          setAttributeCached(node84, "aria-pressed", local1209()));
      },
      [() => formatTime(store11.position), () => formatTime(store11.duration)],
    ),
    eventDirective("click", node56, () => local1210(!local1210())),
    eventDirective("click", node62, function (...arg1193) {
      toggleShuffle?.apply(this, arg1193);
    }),
    eventDirective("click", node64, function (...arg1194) {
      previousTrack?.apply(this, arg1194);
    }),
    eventDirective("click", node66, function (...arg1195) {
      togglePlayback?.apply(this, arg1195);
    }),
    eventDirective("click", node68, () => onTrackEnded()),
    eventDirective("click", node70, function (...arg1196) {
      cycleRepeat?.apply(this, arg1196);
    }),
    eventDirective("input", node75, (event) =>
      seekTo(+event.currentTarget.value),
    ),
    eventDirective("click", node79, openSleepTimerMenu),
    eventDirective("click", node82, () => local1210(!local1210())),
    eventDirective("click", node84, () => local1209(!local1209())),
    appendNode(node953, local1211),
    pop());
}
delegateEvents(["click", "input"]);
const store15 = storeSource({
    from: -1,
    over: -1,
  }),
  config9 = {
    enabled: !0,
    onmove: (arg1198, arg1199) => moveQueueItem(arg1198, arg1199),
  };
function sortIndexAttribute(arg1200) {
  return {
    "data-sort-index": arg1200,
  };
}
function findScrollParent(element) {
  for (
    let parentElement = element.parentElement;
    parentElement;
    parentElement = parentElement.parentElement
  ) {
    const style = getComputedStyle(parentElement);
    if (
      /(auto|scroll)/.test(style.overflowY) &&
      parentElement.scrollHeight > parentElement.clientHeight
    )
      return parentElement;
  }
  return document.scrollingElement;
}
function createSortableList(element, arg1203) {
  let local1227 = arg1203,
    local1228 = -1,
    local1229 = -1,
    local1230 = 0,
    local1231 = 0,
    local1232 = !1,
    items = [],
    local1234 = null,
    local1235 = 0;
  const handler129 = (arg1204) => arg1204?.closest?.("[data-sort-index]"),
    handler130 = () =>
      items.forEach((item) =>
        item.classList.remove("sort-before", "sort-after"),
      );
  function _(arg1206) {
    let local1236 = local1229;
    for (const local1237 of items) {
      const local1238 = local1237.getBoundingClientRect();
      if (arg1206 >= local1238.top && arg1206 <= local1238.bottom) {
        local1236 = Number(local1237.dataset.sortIndex);
        break;
      }
    }
    if (items.length) {
      const local1239 = items[0].getBoundingClientRect(),
        local1240 = items[items.length - 1].getBoundingClientRect();
      (arg1206 < local1239.top &&
        (local1236 = Number(items[0].dataset.sortIndex)),
        arg1206 > local1240.bottom &&
          (local1236 = Number(items[items.length - 1].dataset.sortIndex)));
    }
    return local1236;
  }
  function updateSortIndicator() {
    (handler130(),
      !(local1229 < 0 || local1229 === local1228) &&
        items
          .find((item) => Number(item.dataset.sortIndex) === local1229)
          ?.classList.add(
            local1229 > local1228 ? "sort-after" : "sort-before",
          ));
  }
  function autoScrollWhileSorting() {
    if (!local1232 || !local1234) return;
    const local1241 =
        local1234 === document.scrollingElement
          ? {
              top: 0,
              bottom: innerHeight,
            }
          : local1234.getBoundingClientRect(),
      local1242 = 60;
    let local1243 = 0;
    if (
      (local1231 < local1241.top + local1242
        ? (local1243 = -Math.ceil((local1241.top + local1242 - local1231) / 4))
        : local1231 > local1241.bottom - local1242 &&
          (local1243 = Math.ceil(
            (local1231 - (local1241.bottom - local1242)) / 4,
          )),
      local1243)
    ) {
      local1234.scrollTop += local1243;
      const local1244 = _(local1231);
      local1244 !== local1229 &&
        ((local1229 = local1244), updateSortIndicator());
    }
    local1235 = requestAnimationFrame(autoScrollWhileSorting);
  }
  function onSortPointerDown(arg1208) {
    if (!local1227?.enabled || arg1208.button !== 0) return;
    const local1245 = handler129(arg1208.target);
    if (!local1245 || !element.contains(local1245)) return;
    const local1246 = arg1208.target.closest(
      "button, a, input, textarea, select, [data-no-sort]",
    );
    (local1246 && local1246 !== local1245 && local1245.contains(local1246)) ||
      ((local1228 = Number(local1245.dataset.sortIndex)),
      (local1230 = local1231 = arg1208.clientY),
      window.addEventListener("pointermove", onSortPointerMove),
      window.addEventListener("pointerup", onSortPointerUp, {
        once: !0,
      }),
      window.addEventListener("pointercancel", onSortPointerUp, {
        once: !0,
      }));
  }
  function onSortPointerMove(event) {
    if (((local1231 = event.clientY), !local1232)) {
      if (Math.abs(event.clientY - local1230) < 6) return;
      ((local1232 = !0),
        (items = [...element.querySelectorAll("[data-sort-index]")]),
        items
          .find((item) => Number(item.dataset.sortIndex) === local1228)
          ?.classList.add("sort-dragging"),
        document.documentElement.classList.add("sorting"),
        (local1234 = findScrollParent(element)),
        (local1229 = local1228),
        (local1235 = requestAnimationFrame(autoScrollWhileSorting)));
    }
    event.preventDefault();
    const local1247 = _(event.clientY);
    local1247 !== local1229 && ((local1229 = local1247), updateSortIndicator());
  }
  function onSortPointerUp() {
    if (
      (window.removeEventListener("pointermove", onSortPointerMove),
      window.removeEventListener("pointerup", onSortPointerUp),
      window.removeEventListener("pointercancel", onSortPointerUp),
      cancelAnimationFrame(local1235),
      local1232)
    ) {
      (handler130(),
        items.forEach((item) => item.classList.remove("sort-dragging")),
        document.documentElement.classList.remove("sorting"),
        local1229 >= 0 &&
          local1229 !== local1228 &&
          local1227.onmove(local1228, local1229));
      const handler131 = (event) => {
        (event.stopPropagation(), event.preventDefault());
      };
      (window.addEventListener("click", handler131, {
        capture: !0,
        once: !0,
      }),
        setTimeout(
          () =>
            window.removeEventListener("click", handler131, {
              capture: !0,
            }),
          0,
        ));
    }
    ((local1232 = !1), (local1228 = local1229 = -1), (items = []));
  }
  return (
    element.addEventListener("pointerdown", onSortPointerDown),
    {
      update(arg1213) {
        local1227 = arg1213;
      },
      destroy() {
        (element.removeEventListener("pointerdown", onSortPointerDown),
          onSortPointerUp());
      },
    }
  );
}
var tplDivLabel = template(
    '<div class="label svelte-wa4uyw">In ascolto</div> <div class="item now svelte-wa4uyw"><span class="cover svelte-wa4uyw"><!></span> <span class="text svelte-wa4uyw" translate="no"><span class="title svelte-wa4uyw"> </span><span class="meta svelte-wa4uyw"> </span></span></div>',
    1,
  ),
  tplDivLabel2 = template('<div class="label svelte-wa4uyw">Prossimi</div>'),
  tplDivLabel3 = template(
    '<div class="label svelte-wa4uyw">Brani simili</div>',
  ),
  tplFragment3 = template(
    '<!> <!> <div><button class="cover svelte-wa4uyw" aria-label="Riproduci"><!> <span class="overlay svelte-wa4uyw"><!></span></button> <span class="text svelte-wa4uyw" translate="no"><span class="title svelte-wa4uyw"> </span><span class="meta svelte-wa4uyw"> </span></span> <span class="time svelte-wa4uyw"> </span> <button class="remove svelte-wa4uyw" aria-label="Togli dalla coda"><!></button></div>',
    1,
  ),
  tplPEmpty = template('<p class="empty svelte-wa4uyw"> </p>'),
  tplPEmpty2 = template(
    '<p class="empty svelte-wa4uyw">Avvia un brano: qui vedrai cosa viene dopo.</p>',
  ),
  tplAside = template(
    '<aside><header class="svelte-wa4uyw"><h2 class="svelte-wa4uyw">A seguire</h2> <span class="head-actions svelte-wa4uyw"><button class="save svelte-wa4uyw" title="Salva la coda come playlist"><!> Salva</button> <button aria-label="Chiudi coda" class="svelte-wa4uyw"><!></button></span></header> <div class="scroll svelte-wa4uyw"><!> <!> <!></div></aside>',
  );
function SalvaLaCodaComePlaylistView(node954, arg1215) {
  push(arg1215, !0);
  let local1248 = prop(arg1215, "open", 15, !1),
    derived15 = userDerived(currentTrack),
    derived16 = userDerived(upcomingTracks),
    derived17 = userDerived(() =>
      get(derived16).findIndex((item) => item.suggested),
    );
  async function saveQueueAsPlaylist() {
    const input = await promptInput(
      "Salva la coda come playlist",
      "La mia coda",
      "Salva",
    );
    if (!input) return;
    const playlist = createPlaylist(
      input,
      [get(derived15), ...get(derived16)].filter(Boolean),
    );
    showToast(`Creata ${playlist.name} (${playlist.tracks.length} brani)`);
  }
  var local1249 = tplAside();
  let local1250;
  var node94 = childNode(local1249),
    node95 = siblingNode(childNode(node94), 2),
    node96 = childNode(node95),
    node97 = childNode(node96);
  IconView(node97, {
    name: "plus",
    size: 15,
  });
  var _ = siblingNode(node96, 2),
    node98 = childNode(_);
  IconView(node98, {
    name: "close",
    size: 18,
  });
  var node99 = siblingNode(node94, 2),
    node100 = childNode(node99);
  {
    var handler132 = (arg1217) => {
      var local1253 = tplDivLabel(),
        node103 = siblingNode(childNodeNormalized(local1253), 2),
        node104 = childNode(node103),
        node105 = childNode(node104);
      CoverImageView(node105, {
        get url() {
          return get(derived15).thumbnail;
        },
        lazy: !1,
      });
      var node106 = siblingNode(node104, 2),
        node107 = childNode(node106),
        node108 = firstChildNode(node107, !0),
        node109 = siblingNode(node107),
        node110 = firstChildNode(node109, !0);
      (templateEffect(
        (arg1218) => {
          (setText(node108, arg1218), setText(node110, get(derived15).artist));
        },
        [() => cleanTrackTitle(get(derived15).title)],
      ),
        appendNode(arg1217, local1253));
    };
    ifBlock(node100, (fn) => {
      get(derived15) && fn(handler132);
    });
  }
  var node101 = siblingNode(node100, 2);
  each(
    node101,
    19,
    () => get(derived16),
    (arg1220, arg1221) => arg1220.id + ":" + arg1221,
    (arg1222, arg1223, arg1224) => {
      var local1254 = tplFragment3(),
        node111 = childNodeNormalized(local1254);
      {
        var handler134 = (arg1225) => {
          var local1255 = tplDivLabel2();
          appendNode(arg1225, local1255);
        };
        ifBlock(node111, (fn) => {
          get(arg1224) === 0 && get(derived17) !== 0 && fn(handler134);
        });
      }
      var node112 = siblingNode(node111, 2);
      {
        var handler135 = (arg1227) => {
          var local1256 = tplDivLabel3();
          appendNode(arg1227, local1256);
        };
        ifBlock(node112, (fn) => {
          get(arg1224) === get(derived17) && fn(handler135);
        });
      }
      var node113 = siblingNode(node112, 2),
        handler136 = () => playRelative(get(arg1224)),
        handler137 = (arg1229) =>
          arg1229.key === "Enter" && playRelative(get(arg1224));
      attributeEffect(
        node113,
        (arg1230) => ({
          class: "item",
          role: "button",
          tabindex: "0",
          ...arg1230,
          ondblclick: handler136,
          onkeydown: handler137,
          [classSymbol]: {
            dragging: store15.from === get(arg1224),
            target:
              store15.over === get(arg1224) && store15.from !== get(arg1224),
          },
        }),
        [() => sortIndexAttribute(get(arg1224))],
        void 0,
        void 0,
        "svelte-wa4uyw",
      );
      var node114 = childNode(node113),
        node115 = childNode(node114);
      CoverImageView(node115, {
        get url() {
          return get(arg1223).thumbnail;
        },
        size: 56,
      });
      var node116 = siblingNode(node115, 2),
        node117 = childNode(node116);
      IconView(node117, {
        name: "play",
        size: 14,
        filled: !0,
      });
      var node118 = siblingNode(node114, 2),
        node119 = childNode(node118),
        node120 = firstChildNode(node119, !0),
        node121 = siblingNode(node119),
        node122 = firstChildNode(node121, !0),
        node123 = siblingNode(node118, 2),
        node124 = firstChildNode(node123, !0),
        node125 = siblingNode(node123, 2),
        node126 = childNode(node125);
      (IconView(node126, {
        name: "close",
        size: 16,
      }),
        templateEffect(
          (arg1231, arg1232) => {
            (setText(node120, arg1231),
              setText(node122, get(arg1223).artist),
              setText(node124, arg1232));
          },
          [
            () => cleanTrackTitle(get(arg1223).title),
            () => formatTime(get(arg1223).duration),
          ],
        ),
        eventDirective("click", node114, () => playRelative(get(arg1224))),
        eventDirective("click", node125, () => removeFromQueue(get(arg1224))),
        appendNode(arg1222, local1254));
    },
    (arg1233) => {
      var node127 = empty(),
        node128 = childNodeNormalized(node127);
      {
        var handler138 = (arg1234) => {
          var local1257 = tplPEmpty(),
            node129 = firstChildNode(local1257, !0);
          (templateEffect(() =>
            setText(
              node129,
              store11.autoplay
                ? "Cerco brani simili…"
                : "Nessun altro brano in coda.",
            ),
          ),
            appendNode(arg1234, local1257));
        };
        ifBlock(node128, (fn) => {
          get(derived15) && fn(handler138);
        });
      }
      appendNode(arg1233, node127);
    },
  );
  var node102 = siblingNode(node101, 2);
  {
    var handler133 = (arg1236) => {
      var local1258 = tplPEmpty2();
      appendNode(arg1236, local1258);
    };
    ifBlock(node102, (fn) => {
      get(derived15) || fn(handler133);
    });
  }
  (action(
    node99,
    (arg1238, arg1239) => createSortableList?.(arg1238, arg1239),
    () => config9,
  ),
    templateEffect(() => {
      ((local1250 = setClass(
        local1249,
        1,
        "queue svelte-wa4uyw",
        null,
        local1250,
        {
          open: local1248(),
        },
      )),
        setAttributeCached(local1249, "aria-hidden", !local1248()),
        (node96.disabled = !get(derived15)));
    }),
    eventDirective("click", node96, saveQueueAsPlaylist),
    eventDirective("click", _, () => local1248(!1)),
    appendNode(node954, local1249),
    pop());
}
delegateEvents(["click"]);
var tplDivSeparator = template('<div class="separator svelte-5fqpto"></div>'),
  tplSpanArrow = template('<span class="arrow svelte-5fqpto">›</span>'),
  tplButton5 = template(
    '<button role="menuitem" class="svelte-5fqpto"> </button>',
  ),
  tplSpanEmpty = template(
    '<span class="empty svelte-5fqpto">Nessuna playlist</span>',
  ),
  tplDivMenu = template(
    '<div class="menu submenu svelte-5fqpto" role="menu"></div>',
  ),
  tplDivEntry = template(
    '<div class="entry svelte-5fqpto" role="none"><button role="menuitem"> <!></button> <!></div>',
  ),
  tplDivBackdrop = template(
    '<div class="backdrop svelte-5fqpto" role="presentation"></div> <div class="menu svelte-5fqpto" role="menu"></div>',
    1,
  );
function EscapeView(node165, arg1241) {
  push(arg1241, !0);
  let state9 = state(void 0),
    state10 = state(null),
    state11 = state(
      storeSource({
        x: 0,
        y: 0,
      }),
    );
  userEffect(() => {
    if (!store3.open || !get(state9)) return;
    setNumber(state10, null);
    const { width: local1259, height: local1260 } =
      get(state9).getBoundingClientRect();
    setNumber(
      state11,
      {
        x: Math.min(store3.x, window.innerWidth - local1259 - 8),
        y: Math.min(store3.y, window.innerHeight - local1260 - 8),
      },
      !0,
    );
  });
  function positionContextMenu(arg1242) {
    arg1242.style.maxHeight = `${Math.min(420, window.innerHeight - 8 * 2)}px`;
    const local1261 = arg1242.parentElement.getBoundingClientRect(),
      { width: _, height: local1262 } = arg1242.getBoundingClientRect(),
      local1263 = local1261.right + 4 + _ <= window.innerWidth - 8,
      local1264 = local1261.left - 4 - _ >= 8;
    !local1263 &&
      (local1264 || local1261.left > window.innerWidth - local1261.right) &&
      ((arg1242.style.left = "auto"),
      (arg1242.style.right = "calc(100% + 4px)"));
    const local1265 = local1261.top - 6,
      local1266 = local1265 + local1262 - (window.innerHeight - 8);
    local1266 > 0 &&
      (arg1242.style.top = `${-6 - Math.min(local1266, local1265 - 8)}px`);
  }
  function runMenuAction(arg1243) {
    arg1243.items || (closeSearchOverlay(), arg1243.action?.());
  }
  var node130 = empty();
  (eventHandler(
    "keydown",
    windowObject,
    (arg1244) => arg1244.key === "Escape" && closeSearchOverlay(),
  ),
    eventHandler("resize", windowObject, function (...arg1245) {
      closeSearchOverlay?.apply(this, arg1245);
    }));
  var node131 = childNodeNormalized(node130);
  {
    var handler139 = (arg1246) => {
      var local1267 = tplDivBackdrop(),
        node132 = childNodeNormalized(local1267),
        _ = siblingNode(node132, 2);
      (each(
        _,
        21,
        () => store3.items,
        eachIndex,
        (arg1247, arg1248, arg1249) => {
          var node133 = empty(),
            node134 = childNodeNormalized(node133);
          {
            var handler140 = (arg1250) => {
                var local1268 = tplDivSeparator();
                appendNode(arg1250, local1268);
              },
              handler141 = (arg1251) => {
                var local1269 = tplDivEntry(),
                  node135 = childNode(local1269);
                let local1270;
                var node136 = childNode(node135),
                  node137 = siblingNode(node136);
                {
                  var handler142 = (arg1252) => {
                    var local1271 = tplSpanArrow();
                    appendNode(arg1252, local1271);
                  };
                  ifBlock(node137, (fn) => {
                    get(arg1248).items && fn(handler142);
                  });
                }
                var node138 = siblingNode(node135, 2);
                {
                  var handler143 = (arg1254) => {
                    var local1272 = tplDivMenu();
                    (each(
                      local1272,
                      21,
                      () => get(arg1248).items,
                      eachIndex,
                      (arg1255, arg1256) => {
                        var local1273 = tplButton5(),
                          node139 = firstChildNode(local1273, !0);
                        (templateEffect(() =>
                          setText(node139, get(arg1256).label),
                        ),
                          eventDirective("click", local1273, () =>
                            runMenuAction(get(arg1256)),
                          ),
                          appendNode(arg1255, local1273));
                      },
                      (arg1257) => {
                        var local1274 = tplSpanEmpty();
                        appendNode(arg1257, local1274);
                      },
                    ),
                      action(local1272, (arg1258) =>
                        positionContextMenu?.(arg1258),
                      ),
                      appendNode(arg1254, local1272));
                  };
                  ifBlock(node138, (fn) => {
                    get(state10) === arg1249 &&
                      get(arg1248).items &&
                      fn(handler143);
                  });
                }
                (templateEffect(() => {
                  ((local1270 = setClass(
                    node135,
                    1,
                    "svelte-5fqpto",
                    null,
                    local1270,
                    {
                      danger: get(arg1248).danger,
                    },
                  )),
                    setText(node136, get(arg1248).label));
                }),
                  eventHandler("pointerenter", local1269, () =>
                    setNumber(state10, get(arg1248).items ? arg1249 : null, !0),
                  ),
                  eventDirective("click", node135, () =>
                    runMenuAction(get(arg1248)),
                  ),
                  appendNode(arg1251, local1269));
              };
            ifBlock(node134, (fn) => {
              get(arg1248) === "separator"
                ? fn(handler140)
                : fn(handler141, -1);
            });
          }
          appendNode(arg1247, node133);
        },
      ),
        bindThis(
          _,
          (arg1261) => setNumber(state9, arg1261),
          () => get(state9),
        ),
        templateEffect(() =>
          setStyle(
            _,
            `left:${get(state11).x ?? ""}px; top:${get(state11).y ?? ""}px`,
          ),
        ),
        eventDirective("pointerdown", node132, function (...arg1262) {
          closeSearchOverlay?.apply(this, arg1262);
        }),
        eventDirective("contextmenu", node132, (event) => {
          (event.preventDefault(), closeSearchOverlay());
        }),
        appendNode(arg1246, local1267));
    };
    ifBlock(node131, (fn) => {
      store3.open && fn(handler139);
    });
  }
  (appendNode(node165, node130), pop());
}
delegateEvents(["pointerdown", "contextmenu", "click"]);
var tplDivBar = template(
    '<div class="bar svelte-1abuolj" aria-hidden="true"><span class="svelte-1abuolj"></span></div>',
  ),
  tplButton6 = template(
    '<button type="button" class="svelte-1abuolj">Posizione attuale</button>',
  ),
  tplPError = template('<p class="error svelte-1abuolj"> </p>'),
  tplButtonGhost = template(
    '<button type="button" class="ghost svelte-1abuolj">Rimuovi taglio</button>',
  ),
  tplDivScrim = template(
    '<div class="scrim svelte-1abuolj" role="presentation"><form class="dialog svelte-1abuolj"><div class="head svelte-1abuolj"><span class="thumb svelte-1abuolj"><!></span> <div class="names svelte-1abuolj"><h2 class="svelte-1abuolj">Taglia inizio e fine</h2> <p class="svelte-1abuolj"> </p></div></div> <!> <div class="fields svelte-1abuolj"><label class="svelte-1abuolj"><span class="svelte-1abuolj">Inizio</span> <div class="field svelte-1abuolj"><input placeholder="0:00" inputmode="numeric" spellcheck="false" class="svelte-1abuolj"/> <!></div></label> <label class="svelte-1abuolj"><span class="svelte-1abuolj">Fine</span> <div class="field svelte-1abuolj"><input inputmode="numeric" spellcheck="false" class="svelte-1abuolj"/> <!></div></label></div> <!> <div class="buttons svelte-1abuolj"><!> <span class="spacer svelte-1abuolj"></span> <button type="button" class="svelte-1abuolj">Annulla</button> <button type="submit" class="primary svelte-1abuolj">Salva</button></div></form></div>',
  );
function EscapeView2(node166, arg1266) {
  push(arg1266, !0);
  let state12 = state(""),
    state13 = state(""),
    state14 = state(""),
    derived18 = userDerived(() => store6.track),
    derived19 = userDerived(
      () =>
        get(derived18)?.duration ||
        (currentTrack()?.id === get(derived18)?.id ? store11.duration : 0) ||
        0,
    ),
    derived20 = userDerived(() => currentTrack()?.id === get(derived18)?.id);
  const handler144 = (arg1267) =>
    arg1267 > 0
      ? `${Math.floor(arg1267 / 6e4)}:${String(Math.floor(arg1267 / 1e3) % 60).padStart(2, "0")}`
      : "";
  function parseTimecode(arg1268) {
    const text = arg1268.trim();
    if (!text) return 0;
    const mapped = text.split(":").map(Number);
    return mapped.some((item) => !Number.isFinite(item) || item < 0)
      ? NaN
      : Math.round(
          (mapped.length === 2 ? mapped[0] * 60 + mapped[1] : mapped[0]) * 1e3,
        );
  }
  userEffect(() => {
    if (!store6.open || !get(derived18)) return;
    const trackTrim = getTrackTrim(get(derived18).id);
    (setNumber(state12, handler144(trackTrim?.start ?? 0), !0),
      setNumber(state13, handler144(trackTrim?.end ?? 0), !0),
      setNumber(state14, ""));
  });
  let derived21 = userDerived(() => parseTimecode(get(state12))),
    derived22 = userDerived(() => parseTimecode(get(state13))),
    derived23 = userDerived(() => get(derived19) * 1e3);
  function _() {
    if (Number.isNaN(get(derived21)) || Number.isNaN(get(derived22)))
      return setNumber(
        state14,
        "Scrivi i tempi come minuti:secondi, per esempio 0:44.",
      );
    if (get(derived22) && get(derived22) - get(derived21) < 5e3)
      return setNumber(
        state14,
        "La fine deve essere almeno 5 secondi dopo l’inizio.",
      );
    if (
      get(derived23) &&
      (get(derived21) >= get(derived23) || get(derived22) > get(derived23))
    )
      return setNumber(state14, `Il brano dura ${handler144(get(derived23))}.`);
    (setTrackTrim(get(derived18).id, get(derived21), get(derived22)),
      get(derived20) &&
        store11.position * 1e3 < get(derived21) &&
        seekTo(get(derived21) / 1e3),
      closeModal());
  }
  function clearTrim() {
    (setTrackTrim(get(derived18).id, 0, 0), closeModal());
  }
  var node140 = empty();
  eventHandler(
    "keydown",
    windowObject,
    (arg1270) => store6.open && arg1270.key === "Escape" && closeModal(),
  );
  var node141 = childNodeNormalized(node140);
  {
    var handler145 = (arg1271) => {
      var local1278 = tplDivScrim(),
        node142 = childNode(local1278),
        node143 = childNode(node142),
        node144 = childNode(node143),
        node145 = childNode(node144);
      CoverImageView(node145, {
        get url() {
          return get(derived18).thumbnail;
        },
        size: 56,
        lazy: !1,
      });
      var node146 = siblingNode(node144, 2),
        node147 = siblingNode(childNode(node146), 2),
        node148 = firstChildNode(node147),
        node149 = siblingNode(node143, 2);
      {
        var handler146 = (arg1272) => {
          var local1279 = tplDivBar(),
            node163 = firstChildNode(local1279);
          (templateEffect(
            (arg1273, arg1274) =>
              setStyle(
                node163,
                `left:${arg1273 ?? ""}%; right:${arg1274 ?? ""}%`,
              ),
            [
              () =>
                Math.min(100, ((get(derived21) || 0) / get(derived23)) * 100),
              () =>
                get(derived22)
                  ? Math.max(0, 100 - (get(derived22) / get(derived23)) * 100)
                  : 0,
            ],
          ),
            appendNode(arg1272, local1279));
        };
        ifBlock(node149, (fn) => {
          get(derived23) && fn(handler146);
        });
      }
      var node150 = siblingNode(node149, 2),
        node151 = childNode(node150),
        node152 = siblingNode(childNode(node151), 2),
        node153 = childNode(node152),
        node154 = siblingNode(node153, 2);
      {
        var handler147 = (arg1276) => {
          var local1280 = tplButton6();
          (eventDirective("click", local1280, () =>
            setNumber(state12, handler144(store11.position * 1e3), !0),
          ),
            appendNode(arg1276, local1280));
        };
        ifBlock(node154, (fn) => {
          get(derived20) && fn(handler147);
        });
      }
      var node155 = siblingNode(node151, 2),
        node156 = siblingNode(childNode(node155), 2),
        node157 = childNode(node156),
        node158 = siblingNode(node157, 2);
      {
        var handler148 = (arg1278) => {
          var local1281 = tplButton6();
          (eventDirective("click", local1281, () =>
            setNumber(state13, handler144(store11.position * 1e3), !0),
          ),
            appendNode(arg1278, local1281));
        };
        ifBlock(node158, (fn) => {
          get(derived20) && fn(handler148);
        });
      }
      var node159 = siblingNode(node150, 2);
      {
        var handler149 = (arg1280) => {
          var local1282 = tplPError(),
            node164 = firstChildNode(local1282, !0);
          (templateEffect(() => setText(node164, get(state14))),
            appendNode(arg1280, local1282));
        };
        ifBlock(node159, (fn) => {
          get(state14) && fn(handler149);
        });
      }
      var node160 = siblingNode(node159, 2),
        node161 = childNode(node160);
      {
        var handler150 = (arg1282) => {
            var local1283 = tplButtonGhost();
            (eventDirective("click", local1283, clearTrim),
              appendNode(arg1282, local1283));
          },
          derived24 = userDerived(() => getTrackTrim(get(derived18).id));
        ifBlock(node161, (fn) => {
          get(derived24) && fn(handler150);
        });
      }
      var node162 = siblingNode(node161, 4);
      (templateEffect(
        (arg1284, arg1285) => {
          (setText(
            node148,
            `${arg1284 ?? ""} · ${get(derived18).artist ?? ""}`,
          ),
            setAttributeCached(node157, "placeholder", arg1285));
        },
        [
          () => cleanTrackTitle(get(derived18).title),
          () =>
            get(derived23) ? handler144(get(derived23)) : "fino alla fine",
        ],
      ),
        eventDirective(
          "pointerdown",
          local1278,
          (event) => event.target === event.currentTarget && closeModal(),
        ),
        eventHandler("submit", node142, (event) => {
          (event.preventDefault(), _());
        }),
        bindValue(
          node153,
          () => get(state12),
          (arg1288) => setNumber(state12, arg1288),
        ),
        bindValue(
          node157,
          () => get(state13),
          (arg1289) => setNumber(state13, arg1289),
        ),
        eventDirective("click", node162, function (...arg1290) {
          closeModal?.apply(this, arg1290);
        }),
        appendNode(arg1271, local1278));
    };
    ifBlock(node141, (fn) => {
      store6.open && get(derived18) && fn(handler145);
    });
  }
  (appendNode(node166, node140), pop());
}
delegateEvents(["pointerdown", "click"]);
var tplInput = template('<input spellcheck="false" class="svelte-6bq9mi"/>'),
  tplDivScrim2 = template(
    '<div class="scrim svelte-6bq9mi" role="presentation"><form class="dialog svelte-6bq9mi"><h2 class="svelte-6bq9mi"> </h2> <!> <div class="buttons svelte-6bq9mi"><button type="button" class="svelte-6bq9mi">Annulla</button> <button type="submit" class="primary svelte-6bq9mi"> </button></div></form></div>',
  ),
  tplDivToast = template(
    '<div class="toast svelte-6bq9mi" role="status"> </div>',
  ),
  tplFragment4 = template("<!> <!> <!> <!>", 1);
function EscapeView3(node939, arg1293) {
  push(arg1293, !0);
  let state15 = state(void 0);
  userEffect(() => {
    store5.open &&
      get(state15) &&
      (get(state15).focus(), get(state15).select());
  });
  var local1284 = tplFragment4(),
    node165 = childNodeNormalized(local1284);
  EscapeView(node165, {});
  var node166 = siblingNode(node165, 2);
  EscapeView2(node166, {});
  var node167 = siblingNode(node166, 2);
  {
    var handler151 = (arg1294) => {
      var local1285 = tplDivScrim2(),
        node169 = childNode(local1285),
        _ = childNode(node169),
        node170 = firstChildNode(_, !0),
        node171 = siblingNode(_, 2);
      {
        var handler153 = (arg1295) => {
          var local1286 = tplInput();
          (bindThis(
            local1286,
            (arg1296) => setNumber(state15, arg1296),
            () => get(state15),
          ),
            eventDirective(
              "keydown",
              local1286,
              (arg1297) => arg1297.key === "Escape" && resolveDialog(null),
            ),
            bindValue(
              local1286,
              () => store5.value,
              (value) => (store5.value = value),
            ),
            appendNode(arg1295, local1286));
        };
        ifBlock(node171, (fn) => {
          store5.input && fn(handler153);
        });
      }
      var node172 = siblingNode(node171, 2),
        node173 = childNode(node172),
        node174 = siblingNode(node173, 2),
        node175 = firstChildNode(node174, !0);
      (templateEffect(() => {
        (setText(node170, store5.title), setText(node175, store5.confirm));
      }),
        eventDirective(
          "pointerdown",
          local1285,
          (event) =>
            event.target === event.currentTarget && resolveDialog(null),
        ),
        eventHandler("submit", node169, (event) => {
          (event.preventDefault(),
            resolveDialog(store5.input ? store5.value.trim() : store5.value));
        }),
        eventDirective("click", node173, () => resolveDialog(null)),
        appendNode(arg1294, local1285));
    };
    ifBlock(node167, (fn) => {
      store5.open && fn(handler151);
    });
  }
  var node168 = siblingNode(node167, 2);
  {
    var handler152 = (arg1303) => {
      var node176 = empty(),
        node177 = childNodeNormalized(node176);
      (key(
        node177,
        () => store4.id,
        (_) => {
          var local1287 = tplDivToast(),
            node178 = firstChildNode(local1287, !0);
          (templateEffect(() => setText(node178, store4.text)),
            appendNode(_, local1287));
        },
      ),
        appendNode(arg1303, node176));
    };
    ifBlock(node168, (fn) => {
      store4.text && fn(handler152);
    });
  }
  (appendNode(node939, local1284), pop());
}
delegateEvents(["pointerdown", "keydown", "click"]);
const languages = [
    {
      id: "it",
      label: "Italiano",
      locale: "it-IT",
    },
    {
      id: "en",
      label: "English",
      locale: "en-GB",
    },
  ],
  constantOndaLang = "onda-lang",
  defaultLanguage = (() => {
    try {
      return globalThis.localStorage?.getItem(constantOndaLang);
    } catch {
      return null;
    }
  })(),
  store16 = storeSource({
    value: languages.some((item) => item.id === defaultLanguage)
      ? defaultLanguage
      : "it",
  }),
  handler67 = () =>
    languages.find((item) => item.id === store16.value)?.locale ?? "it-IT",
  moduleExports6 = {
    Home: "Home",
    Cerca: "Search",
    Wrapped: "Wrapped",
    Libreria: "Library",
    Preferiti: "Favorites",
    Recenti: "Recent",
    Playlist: "Playlists",
    Scaricati: "Downloaded",
    "I miei brani": "My tracks",
    "Le tue playlist": "Your playlists",
    Impostazioni: "Settings",
    Indietro: "Back",
    "Riduci a icona": "Minimize",
    Ingrandisci: "Maximize",
    Chiudi: "Close",
    "Nuova playlist": "New playlist",
    "Scorri a sinistra": "Scroll left",
    "Scorri a destra": "Scroll right",
    Artista: "Artist",
    Artisti: "Artists",
    Album: "Albums",
    Brani: "Tracks",
    Buongiorno: "Good morning",
    "Buon pomeriggio": "Good afternoon",
    Buonasera: "Good evening",
    Buonanotte: "Good night",
    "Ascoltati di recente": "Recently played",
    "Scelti per te": "Picked for you",
    "Cerca un brano o un artista: qui troverai i tuoi ascolti e brani scelti per te.":
      "Search for a track or an artist: your listening and picks for you will show up here.",
    "Apro la tua libreria…": "Opening your library…",
    "Libreria non disponibile": "Library not available",
    Riprova: "Retry",
    "Chiudi Onda": "Close Onda",
    "I dati esistenti sono conservati. Riprova dopo aver risolto il problema.":
      "Your existing data is kept. Try again after fixing the problem.",
    "Riprova salvataggio": "Retry saving",
    "Riprova sessione": "Retry session",
    "Caricamento dei tuoi brani…": "Uploading your tracks…",
    Riproduci: "Play",
    Pausa: "Pause",
    Precedente: "Previous",
    Successivo: "Next",
    Casuale: "Shuffle",
    Posizione: "Position",
    Volume: "Volume",
    "Aggiungi ai preferiti": "Add to favorites",
    "Togli dai preferiti": "Remove from favorites",
    "Apri vista di ascolto": "Open now playing",
    "Testo e vista di ascolto": "Lyrics and now playing",
    "A seguire": "Up next",
    "Scegli un brano": "Pick a track",
    Onda: "Onda",
    "Impossibile riprodurre questo brano.": "This track can’t be played.",
    "Timer di spegnimento": "Sleep timer",
    "Mini-player": "Mini player",
    "15 minuti": "15 minutes",
    "30 minuti": "30 minutes",
    "45 minuti": "45 minutes",
    "1 ora": "1 hour",
    "2 ore": "2 hours",
    "A fine brano": "End of track",
    "Disattiva timer": "Turn off timer",
    "Timer disattivato": "Timer off",
    "La musica si fermerà a fine brano":
      "Music will stop at the end of the track",
    "Si ferma a fine brano": "Stops at end of track",
    "Finestra completa": "Full window",
    "Torna alla finestra completa": "Back to the full window",
    "Chiudi vista di ascolto": "Close now playing",
    "Mostra testo": "Show lyrics",
    "Nascondi testo": "Hide lyrics",
    "Testo non disponibile": "Lyrics not available",
    "Testo non disponibile per questo brano": "No lyrics for this track",
    "Carico il testo": "Loading lyrics",
    "Brano strumentale": "Instrumental",
    Comandi: "Controls",
    Ripeti: "Repeat",
    "Altre azioni": "More actions",
    Prossimi: "Next up",
    "Brani simili": "Similar tracks",
    "Cerco brani simili…": "Looking for similar tracks…",
    "Nessun altro brano in coda.": "No more tracks in the queue.",
    "Nessun brano": "No track",
    "In ascolto": "Now playing",
    "Chiudi coda": "Close queue",
    "Togli dalla coda": "Remove from queue",
    "Avvia un brano: qui vedrai cosa viene dopo.":
      "Start a track: you’ll see what comes next here.",
    "Brani, artisti, album o link": "Tracks, artists, albums or links",
    "Ricerca in corso": "Searching",
    "Scrivi un brano, un artista o un album nella barra in alto, oppure incolla un link di YouTube, SoundCloud o Spotify.":
      "Type a track, artist or album in the bar above, or paste a YouTube, SoundCloud or Spotify link.",
    "Apro il link…": "Opening link…",
    "Salva come playlist": "Save as playlist",
    "Importa come playlist": "Import as playlist",
    SoundCloud: "SoundCloud",
    "Riproduci in casuale": "Shuffle play",
    Opzioni: "Options",
    "Scarica tutti i brani": "Download all tracks",
    "Scarica tutti i brani per ascolto offline":
      "Download all tracks for offline listening",
    "Seleziona più brani": "Select multiple tracks",
    "Cerca qui": "Search here",
    "Tocca i brani da selezionare": "Tap the tracks to select",
    "Seleziona tutti": "Select all",
    "Deseleziona tutti": "Deselect all",
    Azioni: "Actions",
    Fine: "Done",
    "Trascina i brani per cambiarne l’ordine.": "Drag tracks to reorder them.",
    "Tocca il cuore su un brano per ritrovarlo qui.":
      "Tap the heart on a track to find it here.",
    "I brani che ascolti compariranno qui.":
      "Tracks you listen to will show up here.",
    "Playlist vuota. Aggiungi brani dal menu ⋯ di qualsiasi canzone.":
      "Empty playlist. Add tracks from the ⋯ menu of any song.",
    "Album senza brani disponibili.": "Album with no available tracks.",
    "Carico l’album…": "Loading album…",
    "Radio dell'artista": "Artist radio",
    "Riproduci i brani più ascoltati": "Play top tracks",
    "Brani più ascoltati": "Top tracks",
    "Singoli ed EP": "Singles & EPs",
    "Artisti simili": "Similar artists",
    Importa: "Import",
    "Importazione in corso…": "Importing…",
    "Da link…": "From link…",
    "Da file (.onda, CSV, TXT, XML, M3U)…":
      "From file (.onda, CSV, TXT, XML, M3U)…",
    "Link di playlist, album o set (YouTube, YouTube Music, SoundCloud, Spotify)":
      "Playlist, album or set link (YouTube, YouTube Music, SoundCloud, Spotify)",
    "Leggo il link…": "Reading link…",
    "Scegli un file…": "Choose a file…",
    "Riproduci dopo": "Play next",
    "Aggiungi alla coda": "Add to queue",
    "Avvia radio del brano": "Start track radio",
    "Taglia inizio e fine…": "Trim start and end…",
    "Modifica taglio…": "Edit trim…",
    "Scarica per ascolto offline": "Download for offline listening",
    "Già disponibile offline": "Already available offline",
    "Aggiungi a playlist": "Add to playlist",
    "Nuova playlist…": "New playlist…",
    "Nessuna playlist": "No playlists",
    Consigli: "Recommendations",
    "Non consigliare questo brano": "Don’t recommend this track",
    "Rimuovi da questa playlist": "Remove from this playlist",
    "Sarà il prossimo brano": "It will play next",
    "Aggiunto alla coda": "Added to queue",
    "Non verrà più proposto dalla radio": "Radio won’t suggest it again",
    "Artista escluso dai consigli": "Artist excluded from recommendations",
    "Rinomina…": "Rename…",
    "Rinomina playlist": "Rename playlist",
    "Cambia copertina…": "Change cover…",
    "Usa copertine dei brani": "Use track covers",
    "Nessun duplicato": "No duplicates",
    "Condividi come file .onda…": "Share as .onda file…",
    "Elimina playlist": "Delete playlist",
    "Copertina aggiornata": "Cover updated",
    "Playlist salvata: si apre da Playlist > Importa":
      "Playlist saved: open it from Playlists > Import",
    Crea: "Create",
    Salva: "Save",
    Annulla: "Cancel",
    Conferma: "Confirm",
    Elimina: "Delete",
    Rimuovi: "Remove",
    "Chiudi comunque": "Close anyway",
    "Alcune modifiche non sono state salvate. Chiudere comunque?":
      "Some changes weren’t saved. Close anyway?",
    "Taglia inizio e fine": "Trim start and end",
    Inizio: "Start",
    "fino alla fine": "to the end",
    "Posizione attuale": "Current position",
    "Rimuovi taglio": "Remove trim",
    "Scrivi i tempi come minuti:secondi, per esempio 0:44.":
      "Write times as minutes:seconds, for example 0:44.",
    "La fine deve essere almeno 5 secondi dopo l’inizio.":
      "The end must be at least 5 seconds after the start.",
    "Aggiorna elenco": "Refresh list",
    "Aggiorna elenco audio": "Refresh audio list",
    "Aggiorno…": "Refreshing…",
    "Elenco aggiornato": "List refreshed",
    "Carica brani": "Upload tracks",
    "Carico i brani…": "Loading tracks…",
    "Carico i tuoi brani…": "Loading your tracks…",
    "Annulla brano": "Cancel track",
    "Avanzamento download": "Download progress",
    "Download in corso": "Downloading",
    "Download non riuscito": "Download failed",
    "In attesa": "Waiting",
    "Preparo il download…": "Preparing download…",
    "Scarico…": "Downloading…",
    "Chiudi errore": "Close error",
    "Gestisci spazio": "Manage space",
    "I brani salvati qui partono anche senza Internet. Scaricali dal menu ⋯ di un brano o di una raccolta.":
      "Tracks saved here play even without Internet. Download them from the ⋯ menu of a track or a collection.",
    "I file restano sul tuo computer. Puoi trascinarli su Onda o caricarli da qui.":
      "Files stay on your computer. Drag them onto Onda or upload them from here.",
    "Carica il tuo primo file audio: MP3, M4A, FLAC, WAV, AAC, OGG, OPUS o WEBM.":
      "Upload your first audio file: MP3, M4A, FLAC, WAV, AAC, OGG, OPUS or WEBM.",
    "Nessun brano scaricato. Dal menu ⋯ scegli “Scarica per ascolto offline”.":
      "No downloaded tracks. From the ⋯ menu choose “Download for offline listening”.",
    "Annulla brano interrompe quel download. I brani già scaricati restano disponibili; puoi rimuoverli da Gestisci spazio.":
      "Cancel track stops that download. Tracks already downloaded stay available; you can remove them from Manage space.",
    "Brani già disponibili o già in download":
      "Tracks already available or already downloading",
    "Rimuovere la copia offline? Il brano resterà ascoltabile con Internet.":
      "Remove the offline copy? The track will still play with Internet.",
    "Il tuo Wrapped": "Your Wrapped",
    "Questo mese": "This month",
    "Quest’anno": "This year",
    "Quest'anno": "This year",
    Sempre: "All time",
    "minuti di ascolto": "minutes listened",
    ascolti: "plays",
    "brani diversi": "different tracks",
    artisti: "artists",
    "giorni di musica": "days of music",
    record: "record",
    "Minuti di ascolto per giorno": "Minutes listened per day",
    "Artisti più ascoltati": "Top artists",
    "Scarica immagine": "Download image",
    "Creo l’immagine…": "Creating image…",
    "Immagine salvata in Immagini \\ Onda": "Image saved in Pictures \\ Onda",
    Aspetto: "Appearance",
    Tema: "Theme",
    Scuro: "Dark",
    Chiaro: "Light",
    Nero: "Black",
    Notte: "Night",
    Lingua: "Language",
    "Scuro, chiaro, nero puro per schermi OLED o blu notte.":
      "Dark, light, pure black for OLED screens or midnight blue.",
    "Riduci animazioni": "Reduce animations",
    "Niente movimenti e dissolvenze nell’interfaccia.":
      "No motion or fades in the interface.",
    Riproduzione: "Playback",
    Autoplay: "Autoplay",
    "A fine coda continua con brani simili.":
      "When the queue ends, keep playing similar tracks.",
    Dissolvenza: "Fade",
    No: "Off",
    "Il volume sale a inizio brano e scende alla fine. I brani non si sovrappongono.":
      "Volume rises at the start of a track and falls at the end. Tracks don’t overlap.",
    "Mostra su Discord": "Show on Discord",
    "“Sta ascoltando Onda” nel tuo profilo: brano, artista, copertina e avanzamento. In pausa sparisce.":
      "“Listening to Onda” on your profile: track, artist, cover and progress. Hidden while paused.",
    "Finestra e sistema": "Window and system",
    "Continua in sottofondo": "Keep playing in the background",
    "Chiudendo la finestra la musica continua; Onda resta nell’area di notifica. Per uscire: clic destro sull’icona › Esci da Onda.":
      "Closing the window keeps the music going; Onda stays in the notification area. To quit: right-click the icon › Esci da Onda.",
    "Avvia all’accesso": "Start at sign-in",
    "Onda parte all’accesso, nascosta nell’area di notifica.":
      "Onda starts when you sign in, hidden in the notification area.",
    "Una piccola barra sempre in primo piano. Anche dal pulsante accanto al volume.":
      "A small bar that stays on top. Also from the button next to the volume.",
    Apri: "Open",
    "Esclusi dalla radio": "Excluded from radio",
    Azzera: "Reset",
    "Gusti dei consigli": "Recommendation taste",
    Dimentica: "Forget",
    "Ascolti completi e salti usati per ordinare la radio. Statistiche e Wrapped non cambiano.":
      "Full listens and skips used to order the radio. Stats and Wrapped don’t change.",
    Dati: "Data",
    Backup: "Backup",
    "Crea backup": "Create backup",
    Ripristina: "Restore",
    "Salvo…": "Saving…",
    "Ripristino…": "Restoring…",
    "Scegli backup": "Choose backup",
    "Playlist, preferiti, tagli, statistiche e preferenze in una cartella a tua scelta. I file audio non sono inclusi.":
      "Playlists, favorites, trims, stats and preferences in a folder of your choice. Audio files aren’t included.",
    "Rapporto errori": "Error report",
    Copia: "Copy",
    "Rapporto copiato negli appunti": "Report copied to the clipboard",
    Informazioni: "About",
    "La tua libreria": "Your library",
    "Download offline e file audio locali. La libreria della versione Python è stata importata e non viene modificata.":
      "Offline downloads and local audio files. The library from the Python version was imported and is never modified.",
    "Questionario iniziale": "Welcome questionnaire",
    Rifai: "Redo",
    "Lingua, tema, artisti preferiti e abitudini di ascolto.":
      "Language, theme, favorite artists and listening habits.",
    "Esclusioni dei consigli azzerate": "Recommendation exclusions cleared",
    "Gusti dei consigli azzerati": "Recommendation taste reset",
    "Dimenticare ascolti e salti usati per i consigli? Statistiche e Wrapped restano.":
      "Forget listens and skips used for recommendations? Stats and Wrapped stay.",
    "Ripristinare un backup? Playlist, preferiti e statistiche attuali verranno sostituiti (una copia resta nella cartella dati, in “prima-del-ripristino”).":
      "Restore a backup? Current playlists, favorites and stats will be replaced (a copy stays in the data folder, in “prima-del-ripristino”).",
    "Onda partirà all’accesso, nell’area di notifica":
      "Onda will start when you sign in, in the notification area",
    "Avvio automatico disattivato": "Start at sign-in turned off",
    "Aggiornamenti automatici": "Automatic updates",
    "Controlla ora": "Check now",
    "Controllo…": "Checking…",
    "Aggiorna ora": "Update now",
    "Apri pagina": "Open page",
    "Più tardi": "Later",
    "Salta versione": "Skip version",
    "Onda è aggiornata": "Onda is up to date",
    "Cerco aggiornamenti…": "Checking for updates…",
    "Onda controlla le nuove versioni su GitHub all’avvio e ogni 6 ore.":
      "Onda checks GitHub for new versions at startup and every 6 hours.",
    "Avvio l’installazione: Onda si riaprirà aggiornata":
      "Starting the installer: Onda will reopen updated",
    "Benvenuto in Onda": "Welcome to Onda",
    "Scegli la lingua": "Choose your language",
    Avanti: "Next",
    Salta: "Skip",
    Inizia: "Start",
    "Che aspetto preferisci?": "Which look do you prefer?",
    "Si cambia quando vuoi dalle Impostazioni.":
      "You can change it any time in Settings.",
    "Quali artisti ascolti di più?": "Which artists do you listen to most?",
    "Scrivi un artista": "Type an artist",
    "Li useremo per i consigli e la radio. Puoi saltare questo passo.":
      "We’ll use them for recommendations and radio. You can skip this step.",
    "Come ascolti di solito?": "How do you usually listen?",
    "Continua con brani simili a fine coda":
      "Keep playing similar tracks when the queue ends",
    "Musica in sottofondo quando chiudi la finestra":
      "Music in the background when you close the window",
    "Mostra cosa ascolti su Discord":
      "Show what you’re listening to on Discord",
    "Dissolvenza tra i brani": "Fade between tracks",
    "Tutto pronto": "All set",
    "Il questionario si può rifare dalle Impostazioni.":
      "You can redo the questionnaire from Settings.",
    Aggiungi: "Add",
    Togli: "Remove",
    "Cerca artisti": "Search artists",
    Passo: "Step",
    "Che generi ascolti?": "Which genres do you listen to?",
    "Scegline quanti vuoi: servono a suggerirti artisti e brani.":
      "Pick as many as you like: they help suggest artists and tracks.",
    "Aggiungine quanti vuoi. Li useremo per i consigli e la radio.":
      "Add as many as you like. We’ll use them for recommendations and radio.",
    "Cerco artisti per i tuoi generi…": "Finding artists for your genres…",
    "Quali brani ti piacciono?": "Which tracks do you like?",
    "Suggeriti in base a generi e artisti scelti. Aggiungine quanti vuoi.":
      "Suggested from your genres and artists. Add as many as you like.",
    "Cerca brani": "Search tracks",
    "Cerco brani per te…": "Finding tracks for you…",
    "Creo la playlist “Per te”…": "Creating your “For you” playlist…",
    "Ascolta “Per te”": "Play “For you”",
    "Rap italiano": "Italian rap",
    "Pop italiano": "Italian pop",
    Cantautori: "Singer-songwriters",
    Elettronica: "Electronic",
    Latino: "Latin",
    "Soul e funk": "Soul & funk",
    Classica: "Classical",
    "Colonne sonore": "Soundtracks",
    "Gusti e consigli": "Taste and recommendations",
    "I tuoi gusti": "Your taste",
    "Non ancora indicati.": "Not set yet.",
    Modifica: "Edit",
    "Lingua, tema, generi, artisti, brani e abitudini; alla fine aggiorna la playlist “Per te”.":
      "Language, theme, genres, artists, tracks and habits; at the end it updates the “For you” playlist.",
    "Una piccola scheda sempre in primo piano. Scorciatoia: clicca e premi la nuova combinazione (Esc annulla).":
      "A small card that stays on top. Shortcut: click and press the new combination (Esc cancels).",
    "Usa almeno Ctrl o Alt nella combinazione":
      "Use at least Ctrl or Alt in the combination",
    "Consiglia di nuovo questo brano": "Recommend this track again",
    "Il brano può tornare nella radio": "The track can come back in the radio",
    "Artista di nuovo nei consigli": "Artist back in recommendations",
    "Non verrà più proposto · tolto dalla coda":
      "Won’t be suggested again · removed from the queue",
    "Tocca × per farli tornare nei consigli.":
      "Tap × to bring them back into recommendations.",
    "Nessuno. Si aggiungono dal menu ⋯ di un brano › Consigli.":
      "None. Add them from a track’s ⋯ menu › Recommendations.",
    "Consiglia di nuovo": "Recommend again",
    "Testo non disponibile": "Lyrics not available",
    "Rimuovi download": "Remove downloads",
    "Rimuovi tutti i download": "Remove all downloads",
    "Nessun download da rimuovere": "No downloads to remove",
    "Seleziona brani": "Select tracks",
    "Fine selezione": "End selection",
  },
  italianPluralPatterns = [
    [/^(\d+) brani$/, "$1 tracks"],
    [/^(\d+) brani · (.+)$/, "$1 tracks · $2"],
    [/^(.+) · (\d+) brani$/, "$1 · $2 tracks"],
    [/^(.+) · (\d+) brani · (.+)$/, "$1 · $2 tracks · $3"],
    [/^(\d+) h (\d+) min$/, "$1 h $2 min"],
    [/^(\d+) selezionati$/, "$1 selected"],
    [/^Altri (\d+) brani…$/, "$1 more tracks…"],
    [/^Aggiunto a (.+)$/, "Added to $1"],
    [/^Già in (.+)$/, "Already in $1"],
    [/^Creata (.+)$/, "Created $1"],
    [/^Salvato in (.+)$/, "Saved in $1"],
    [/^(\d+) brani in coda$/, "$1 tracks queued"],
    [/^(\d+) brani aggiunti a (.+)$/, "$1 tracks added to $2"],
    [
      /^Rimuovi (\d+) brani dalla playlist$/,
      "Remove $1 tracks from the playlist",
    ],
    [
      /^Rimuovere (\d+) brani da questa playlist\?$/,
      "Remove $1 tracks from this playlist?",
    ],
    [/^Rimuovi (\d+) duplicati$/, "Remove $1 duplicates"],
    [/^Tolti (\d+) duplicati$/, "Removed $1 duplicates"],
    [/^Eliminare “(.+)”\?$/, "Delete “$1”?"],
    [/^Non consigliare (.+)$/, "Don’t recommend $1"],
    [
      /^La musica si fermerà tra (\d+) minuti$/,
      "Music will stop in $1 minutes",
    ],
    [/^Si ferma tra (\d+) min$/, "Stops in $1 min"],
    [/^Riproduci (.+)$/, "Play $1"],
    [/^Seleziona (.+)$/, "Select $1"],
    [
      /^Importati (\d+) brani, (\d+) non trovati$/,
      "Imported $1 tracks, $2 not found",
    ],
    [/^Importati (\d+) brani$/, "Imported $1 tracks"],
    [/^Importo “(.+)”…$/, "Importing “$1”…"],
    [
      /^(\d+) brani dell’ultima importazione non trovati$/,
      "$1 tracks from the last import not found",
    ],
    [
      /^(\d+) brani da Spotify, da cercare su YouTube Music$/,
      "$1 Spotify tracks, to look up on YouTube Music",
    ],
    [/^Importazione non riuscita: (.+)$/, "Import failed: $1"],
    [/^Backup creato in (.+)$/, "Backup created in $1"],
    [/^Backup non riuscito: (.+)$/, "Backup failed: $1"],
    [/^Ripristino non riuscito: (.+)$/, "Restore failed: $1"],
    [/^Copertina non cambiata: (.+)$/, "Cover not changed: $1"],
    [/^Condivisione non riuscita: (.+)$/, "Sharing failed: $1"],
    [/^Non riuscito: (.+)$/, "Failed: $1"],
    [/^(\d+) download in corso · Mostra$/, "$1 downloads in progress · Show"],
    [
      /^(\d+) playlist · (\d+) preferiti · (\d+) ascoltati di recente$/,
      "$1 playlists · $2 favorites · $3 recently played",
    ],
    [
      /^(\d+) problemi in questa sessione\. (.+)$/,
      "$1 problems in this session. Copy the text to paste it into a message: nothing is sent automatically.",
    ],
    [
      /^Nessun problema in questa sessione\. (.+)$/,
      "No problems in this session. Copy the text to paste it into a message: nothing is sent automatically.",
    ],
    [
      /^(\d+) brani · (\d+) artisti(.*)\. Si aggiungono dal menu ⋯ di un brano › Consigli\.$/,
      "$1 tracks · $2 artists$3. Add them from a track’s ⋯ menu › Recommendations.",
    ],
    [/^Nessun risultato per “(.+)”\.$/, "No results for “$1”."],
    [/^Ricerca non riuscita: (.+)$/, "Search failed: $1"],
    [/^Volume: (\d+)%$/, "Volume: $1%"],
    [/^Ripeti: (.+)$/, "Repeat: $1"],
    [/^Onda (\d+\.\d+\.\d+)$/, "Onda $1"],
    [/^(\d+) s$/, "$1 s"],
    [/^Passo (\d+) di (\d+)$/, "Step $1 of $2"],
    [/^Consiglia di nuovo (.+)$/, "Recommend $1 again"],
    [
      /^Artista escluso · (\d+) brani tolti dalla coda$/,
      "Artist excluded · $1 tracks removed from the queue",
    ],
    [/^Rimuovi download \((\d+)\)$/, "Remove downloads ($1)"],
    [/^Rimossi (\d+) download$/, "Removed $1 downloads"],
    [
      /^Rimuovere (.+)\? I brani resteranno ascoltabili con Internet\.$/,
      "Remove $1? The tracks will still play with Internet.",
    ],
    [
      /^Playlist “Per te” pronta: (\d+) brani\.$/,
      "“For you” playlist ready: $1 tracks.",
    ],
    [/^Playlist non creata: (.+)$/, "Playlist not created: $1"],
    [/^(\d+) brani scelti$/, "$1 tracks chosen"],
    [/^Finestra completa \((.+)\)$/, "Full window ($1)"],
    [/^È disponibile Onda (\S+)$/, "Onda $1 is available"],
    [
      /^È disponibile Onda (\S+): scaricala dalla pagina della release$/,
      "Onda $1 is available: download it from the release page",
    ],
    [/^Disponibile Onda (\S+)$/, "Onda $1 available"],
    [/^Scarico Onda (\S+)… (\d+)%$/, "Downloading Onda $1… $2%"],
  ];
function translateString(arg1307) {
  if (store16.value === "it" || !arg1307) return arg1307;
  const local1288 = /^(\s*)([\s\S]*?)(\s*)$/.exec(arg1307),
    local1289 = local1288[2];
  if (!local1289) return arg1307;
  let local1290 = moduleExports6[local1289];
  if (local1290 === void 0) {
    for (const [local1291, local1292] of italianPluralPatterns)
      if (local1291.test(local1289)) {
        local1290 = local1289.replace(local1291, local1292);
        break;
      }
  }
  return local1290 === void 0
    ? arg1307
    : local1288[1] + local1290 + local1288[3];
}
const translatableAttributes = ["aria-label", "title", "placeholder"],
  originalTextCache = new WeakMap(),
  translatedTextCache = new WeakMap(),
  translatedAttributeCache = new WeakMap();
function isTranslationSkipped(element) {
  return (
    !element || element.closest('[translate="no"], script, style, textarea')
  );
}
function translateTextNode(node) {
  if (isTranslationSkipped(node.parentElement)) return;
  const nodeValue = node.nodeValue;
  translatedTextCache.get(node) !== nodeValue &&
    originalTextCache.set(node, nodeValue);
  const local1294 = originalTextCache.get(node) ?? nodeValue,
    local1295 = translateString(local1294);
  local1295 !== nodeValue
    ? (translatedTextCache.set(node, local1295), (node.nodeValue = local1295))
    : translatedTextCache.set(node, nodeValue);
}
function translateAttribute(element, arg1311) {
  if (!element.hasAttribute(arg1311) || isTranslationSkipped(element)) return;
  const local1296 = element.getAttribute(arg1311),
    local1297 = translatedAttributeCache.get(element) ?? {},
    local1298 = local1297[arg1311] ?? {};
  local1298.written !== local1296 && (local1298.original = local1296);
  const local1299 = translateString(local1298.original);
  ((local1298.written = local1299),
    (local1297[arg1311] = local1298),
    translatedAttributeCache.set(element, local1297),
    local1299 !== local1296 && element.setAttribute(arg1311, local1299));
}
function translateSubtree(node) {
  if (node.nodeType === Node.TEXT_NODE) return translateTextNode(node);
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  for (const local1301 of translatableAttributes)
    translateAttribute(node, local1301);
  const local1300 = document.createTreeWalker(
    node,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
  );
  for (
    let local1302 = local1300.nextNode();
    local1302;
    local1302 = local1300.nextNode()
  )
    if (local1302.nodeType === Node.TEXT_NODE) translateTextNode(local1302);
    else
      for (const local1303 of translatableAttributes)
        translateAttribute(local1302, local1303);
}
let translationObserver = null;
function startTranslationObserver() {
  translationObserver ||
    typeof MutationObserver > "u" ||
    typeof document > "u" ||
    ((translationObserver = new MutationObserver((arg1313) => {
      for (const local1304 of arg1313)
        local1304.type === "characterData"
          ? translateTextNode(local1304.target)
          : local1304.type === "attributes"
            ? translateAttribute(local1304.target, local1304.attributeName)
            : local1304.addedNodes.forEach(translateSubtree);
    })),
    translationObserver.observe(document.body, {
      subtree: !0,
      childList: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: translatableAttributes,
    }),
    translateSubtree(document.body));
}
function setLanguage(arg1314) {
  if (languages.some((item) => item.id === arg1314)) {
    store16.value = arg1314;
    try {
      globalThis.localStorage?.setItem(constantOndaLang, arg1314);
    } catch {}
    typeof document < "u" &&
      ((document.documentElement.lang = arg1314),
      translateSubtree(document.body));
  }
}
typeof document < "u" &&
  ((document.documentElement.lang = store16.value),
  document.body
    ? startTranslationObserver()
    : document.addEventListener("DOMContentLoaded", startTranslationObserver));
var tplH2 = template('<h2 class="svelte-1tehwcb"> </h2>'),
  tplSpanBubble = template('<span class="bubble svelte-1tehwcb"><!></span>'),
  tplButton7 = template(
    '<button><span class="art svelte-1tehwcb"><!><!></span> <span class="name svelte-1tehwcb" translate="no"> </span> <span class="sub svelte-1tehwcb"> </span></button>',
  ),
  tplButtonArrow = template(
    '<button class="arrow left svelte-1tehwcb" aria-label="Scorri a sinistra"><!></button>',
  ),
  tplButtonArrow2 = template(
    '<button class="arrow right svelte-1tehwcb" aria-label="Scorri a destra"><!></button>',
  ),
  tplSectionShelf = template(
    '<section class="shelf svelte-1tehwcb"><!> <div class="wrap svelte-1tehwcb"><div class="strip svelte-1tehwcb"></div> <!> <!></div></section>',
  );
function ArtistaView(arg1316, arg1317) {
  push(arg1317, !0);
  let local1305 = prop(arg1317, "title", 3, ""),
    local1306 = prop(arg1317, "cards", 19, () => []),
    state16 = state(void 0),
    state17 = state(!1),
    state18 = state(!1);
  function updateScrollArrows() {
    get(state16) &&
      (setNumber(state17, get(state16).scrollLeft > 4),
      setNumber(
        state18,
        get(state16).scrollLeft + get(state16).clientWidth <
          get(state16).scrollWidth - 4,
      ));
  }
  userEffect(() => {
    (local1306(), queueMicrotask(updateScrollArrows));
  });
  function scrollRow(arg1318) {
    get(state16).scrollBy({
      left: arg1318 * get(state16).clientWidth * 0.85,
      behavior: "smooth",
    });
  }
  var node179 = empty(),
    node180 = childNodeNormalized(node179);
  {
    var handler154 = (arg1319) => {
      var _ = tplSectionShelf(),
        node181 = childNode(_);
      {
        var handler155 = (arg1320) => {
          var local1307 = tplH2(),
            node186 = firstChildNode(local1307, !0);
          (templateEffect(() => setText(node186, local1305())),
            appendNode(arg1320, local1307));
        };
        ifBlock(node181, (fn) => {
          local1305() && fn(handler155);
        });
      }
      var node182 = siblingNode(node181, 2),
        node183 = childNode(node182);
      (each(
        node183,
        23,
        local1306,
        (arg1322) => arg1322.id,
        (arg1323, arg1324, arg1325) => {
          var local1308 = tplButton7();
          let local1309;
          var node187 = childNode(local1308),
            node188 = childNode(node187);
          CoverImageView(node188, {
            get url() {
              return get(arg1324).thumbnail;
            },
            size: 200,
          });
          var node189 = siblingNode(node188);
          {
            var handler158 = (arg1326) => {
              var local1310 = tplSpanBubble(),
                node194 = childNode(local1310);
              (IconView(node194, {
                name: "play",
                size: 18,
              }),
                appendNode(arg1326, local1310));
            };
            ifBlock(node189, (fn) => {
              get(arg1324).kind !== "artist" && fn(handler158);
            });
          }
          var node190 = siblingNode(node187, 2),
            node191 = firstChildNode(node190, !0),
            node192 = siblingNode(node190, 2),
            node193 = firstChildNode(node192, !0);
          (templateEffect(() => {
            ((local1309 = setClass(
              local1308,
              1,
              "card rise svelte-1tehwcb",
              null,
              local1309,
              {
                round: get(arg1324).kind === "artist",
              },
            )),
              setStyle(local1308, `--i:${get(arg1325) ?? ""}`),
              setText(node191, get(arg1324).title),
              setText(
                node193,
                get(arg1324).kind === "artist"
                  ? "Artista"
                  : get(arg1324).subtitle,
              ));
          }),
            eventDirective("click", local1308, () =>
              arg1317.onopen(get(arg1324)),
            ),
            appendNode(arg1323, local1308));
        },
      ),
        bindThis(
          node183,
          (arg1328) => setNumber(state16, arg1328),
          () => get(state16),
        ));
      var node184 = siblingNode(node183, 2);
      {
        var handler156 = (arg1329) => {
          var local1311 = tplButtonArrow(),
            node195 = childNode(local1311);
          (IconView(node195, {
            name: "back",
            size: 18,
          }),
            eventDirective("click", local1311, () => scrollRow(-1)),
            appendNode(arg1329, local1311));
        };
        ifBlock(node184, (fn) => {
          get(state17) && fn(handler156);
        });
      }
      var node185 = siblingNode(node184, 2);
      {
        var handler157 = (arg1331) => {
          var local1312 = tplButtonArrow2(),
            node196 = childNode(local1312);
          (IconView(node196, {
            name: "back",
            size: 18,
          }),
            eventDirective("click", local1312, () => scrollRow(1)),
            appendNode(arg1331, local1312));
        };
        ifBlock(node185, (fn) => {
          get(state18) && fn(handler157);
        });
      }
      (eventHandler("scroll", node183, updateScrollArrows),
        appendNode(arg1319, _));
    };
    ifBlock(node180, (fn) => {
      local1306().length && fn(handler154);
    });
  }
  (appendNode(arg1316, node179), pop());
}
delegateEvents(["click"]);
const genrePresets = [
    {
      id: "rap-it",
      label: "Rap italiano",
      query: "rap italiano",
    },
    {
      id: "trap",
      label: "Trap",
      query: "trap italiana",
    },
    {
      id: "hiphop",
      label: "Hip hop",
      query: "hip hop",
    },
    {
      id: "drill",
      label: "Drill",
      query: "drill",
    },
    {
      id: "pop-it",
      label: "Pop italiano",
      query: "pop italiano",
    },
    {
      id: "pop",
      label: "Pop",
      query: "pop hits",
    },
    {
      id: "rnb",
      label: "R&B",
      query: "r&b",
    },
    {
      id: "indie",
      label: "Indie",
      query: "indie italiano",
    },
    {
      id: "cantautori",
      label: "Cantautori",
      query: "cantautori italiani",
    },
    {
      id: "rock",
      label: "Rock",
      query: "rock",
    },
    {
      id: "metal",
      label: "Metal",
      query: "metal",
    },
    {
      id: "punk",
      label: "Punk",
      query: "punk rock",
    },
    {
      id: "elettronica",
      label: "Elettronica",
      query: "elettronica",
    },
    {
      id: "house",
      label: "House",
      query: "house music",
    },
    {
      id: "techno",
      label: "Techno",
      query: "techno",
    },
    {
      id: "reggaeton",
      label: "Reggaeton",
      query: "reggaeton",
    },
    {
      id: "latin",
      label: "Latino",
      query: "latin pop",
    },
    {
      id: "afro",
      label: "Afrobeats",
      query: "afrobeats",
    },
    {
      id: "kpop",
      label: "K-pop",
      query: "k-pop",
    },
    {
      id: "lofi",
      label: "Lo-fi",
      query: "lofi",
    },
    {
      id: "jazz",
      label: "Jazz",
      query: "jazz",
    },
    {
      id: "soul",
      label: "Soul e funk",
      query: "soul funk",
    },
    {
      id: "classica",
      label: "Classica",
      query: "musica classica",
    },
    {
      id: "colonne",
      label: "Colonne sonore",
      query: "colonne sonore",
    },
  ],
  handler68 = (item) => genrePresets.find((item) => item.id === item),
  handler69 = (item, arg1337) =>
    item.trim().toLowerCase() === arg1337.trim().toLowerCase(),
  handler70 = (arg1338) =>
    Promise.all(arg1338.map((item) => item.catch(() => [])));
async function suggestArtists(arg1340, arg1341 = []) {
  const result = await handler70(
      arg1340
        .slice(0, 8)
        .map((item) =>
          invokeSearchCards(handler68(item)?.query ?? item).then(
            (value) => value.artists,
          ),
        ),
    ),
    set = new Set(),
    items = [];
  for (let local1316 = 0; local1316 < 10; local1316++)
    for (const local1317 of result) {
      const local1318 = local1317[local1316];
      !local1318 ||
        set.has(local1318.title.toLowerCase()) ||
        arg1341.some((item) => handler69(item, local1318.title)) ||
        (set.add(local1318.title.toLowerCase()), items.push(local1318));
    }
  return items.slice(0, 24);
}
async function suggestSongs(arg1345, likedArtists, arg1347 = []) {
  const set = new Set(arg1347.map((item) => item.id)),
    result = await handler70([
      ...likedArtists.slice(0, 10).map((item) => invokeSearchSongs(item)),
      ...arg1345
        .slice(0, 5)
        .map((item) => invokeSearchSongs(handler68(item)?.query ?? item)),
    ]),
    items = [];
  for (let local1322 = 0; local1322 < 4; local1322++)
    for (const local1323 of result) {
      const local1324 = local1323[local1322];
      !local1324 ||
        set.has(local1324.id) ||
        (set.add(local1324.id), items.push(local1324));
    }
  return items.slice(0, 30);
}
const handler71 = (arg1351 = "") =>
  arg1351
    .split(/\s*(?:,|&|\s+e\s+|\s+x\s+|\s+feat\.?\s+)\s*/i)[0]
    .trim()
    .toLowerCase();
function shuffleCopy(arg1352) {
  const items = [...arg1352];
  for (let local1327 = items.length - 1; local1327 > 0; local1327--) {
    const local1328 = Math.floor(Math.random() * (local1327 + 1));
    [items[local1327], items[local1328]] = [items[local1328], items[local1327]];
  }
  const local1326 = [];
  for (; items.length;) {
    const local1329 = handler71(local1326[local1326.length - 1]?.artist),
      local1330 = items.findIndex(
        (item) => handler71(item.artist) !== local1329,
      );
    local1326.push(items.splice(local1330 < 0 ? 0 : local1330, 1)[0]);
  }
  return local1326;
}
const constantOndaForyouId = "onda-foryou-id";
async function buildDiscoveryPool({
  genres: arg1354 = [],
  artists: arg1355 = [],
  songs: arg1356 = [],
}) {
  const map = new Map(),
    handler159 = (arg1357) => {
      arg1357?.id &&
        !map.has(arg1357.id) &&
        !isBlocked(arg1357) &&
        map.set(arg1357.id, arg1357);
    };
  arg1356.forEach(handler159);
  const result = await handler70(
    arg1355.slice(0, 20).map((item) => invokeSearchSongs(item)),
  );
  result.forEach((item) => item.slice(0, 8).forEach(handler159));
  const local1333 = await handler70(
    arg1354
      .slice(0, 8)
      .map((item) => invokeSearchSongs(handler68(item)?.query ?? item)),
  );
  local1333.forEach((item) => item.slice(0, 10).forEach(handler159));
  const filtered = [
      ...arg1356,
      ...result.map((item) => item[0]),
      ...result.map((item) => item[1]),
      ...local1333.map((item) => item[0]),
    ].filter(Boolean),
    items = [
      ...new Map(filtered.map((item) => [item.id, item])).values(),
    ].slice(0, 12);
  for (let local1339 = 0; local1339 < items.length; local1339 += 4)
    (
      await handler70(
        items
          .slice(local1339, local1339 + 4)
          .map((item) => fetchRadio(item.id)),
      )
    ).forEach((item) => item.slice(1, 21).forEach(handler159));
  const local1336 = shuffleCopy([...map.values()]).slice(0, 150);
  if (!local1336.length) return null;
  let local1337 = null;
  try {
    local1337 = globalThis.localStorage?.getItem(constantOndaForyouId);
  } catch {}
  let local1338 =
    local1337 && findPlaylist(local1337)
      ? replacePlaylistTracks(local1337, local1336)
      : null;
  if (!local1338) {
    local1338 = createPlaylist("Per te", local1336);
    try {
      globalThis.localStorage?.setItem(constantOndaForyouId, local1338.id);
    } catch {}
  }
  return (refreshCovers(local1338.tracks).catch(() => {}), local1338);
}
const handler72 = (arg1368) =>
    typeof arg1368 == "string" && /^[A-Za-z0-9_-]{11}$/.test(arg1368),
  handler73 = (arg1369 = "") =>
    arg1369.split(/\s*(?:,|&|\s+e\s+|\s+x\s+|\s+feat\.?\s+)\s*/i)[0].trim();
function discoverySeeds() {
  const local1340 = mergeRemoteStats(
      store9.months,
      mergeRemoteExtra(store1.extra).months,
    ),
    items = Object.keys(local1340).sort().slice(-2),
    map = new Map();
  for (const local1343 of items)
    for (const [local1344, local1345] of Object.entries(local1340[local1343]))
      map.set(
        local1344,
        (map.get(local1344) ?? 0) + local1345.plays * 3 + local1345.ms / 6e4,
      );
  const handler160 = (arg1370) =>
    store9.meta?.[arg1370] ?? findTrackMeta(store1.extra, arg1370);
  return [
    ...[...map]
      .sort((arg1371, arg1372) => arg1372[1] - arg1371[1])
      .map(([arg1373]) => handler160(arg1373))
      .filter(Boolean),
    ...store1.favorites,
    ...store1.recent,
  ].filter((item) => !isBlocked(item));
}
const store17 = storeSource({
  cards: [],
  day: "",
});
async function loadDailyMixes() {
  const local1346 = handler43();
  return (
    (store17.day === local1346 && store17.cards.length) ||
      (await loadStats(),
      (store17.cards = buildDailyMix(
        discoverySeeds(),
        local1346,
        4,
        handler72,
      ).map((item, index) => ({
        id: `daily:${index}`,
        kind: "daily",
        index: index,
        title: `Mix del giorno ${index + 1}`,
        subtitle: item.map((arg1377) => handler73(arg1377.artist)).join(", "),
        thumbnail: item[0]?.thumbnail ?? "",
        seeds: item,
      }))),
      (store17.day = local1346)),
    store17.cards
  );
}
const dailyMixCache = new Map();
async function loadDailyMix(arg1378) {
  const local1347 = (await loadDailyMixes())[arg1378];
  if (!local1347) throw new Error("Mix non disponibile");
  const local1348 = `${store17.day}:${local1347.seeds.map((item) => item.id).join(",")}`;
  if (dailyMixCache.has(local1348))
    return {
      card: local1347,
      tracks: dailyMixCache.get(local1348),
    };
  const result = await Promise.all(
      local1347.seeds.map((item) => fetchRadio(item.id).catch(() => [])),
    ),
    map = new Map();
  for (
    let local1352 = 0;
    local1352 < Math.max(0, ...result.map((item) => item.length));
    local1352++
  )
    for (const local1353 of result) {
      const local1354 = local1353[local1352];
      local1354?.id &&
        !isBlocked(local1354) &&
        !map.has(local1354.id) &&
        map.set(local1354.id, local1354);
    }
  const items = [...map.values()].slice(0, 50);
  if (!items.length) throw new Error("Mix non disponibile");
  return (
    dailyMixCache.set(local1348, items),
    {
      card: local1347,
      tracks: items,
    }
  );
}
function topArtists(arg1382 = 12) {
  const map = new Map();
  for (const [local1356, local1357] of [
    [1, store1.recent],
    [2, store1.favorites],
    [1, store1.playlists.flatMap((item) => item.tracks)],
  ])
    for (const local1358 of local1357) {
      const local1359 = local1358.artists?.[0]?.id || local1358.artist_id,
        local1360 = local1358.artists?.[0]?.name || handler73(local1358.artist);
      if (!local1359 || !local1360) continue;
      const local1361 = map.get(local1359) ?? {
        id: local1359,
        name: local1360,
        score: 0,
      };
      ((local1361.score += local1356), map.set(local1359, local1361));
    }
  return [...map.values()]
    .sort((arg1384, arg1385) => arg1385.score - arg1384.score)
    .slice(0, arg1382);
}
const constantOndaReleases = "onda-releases",
  store18 = storeSource({
    cards: [],
    loading: !1,
    at: 0,
  });
try {
  const data = JSON.parse(
    globalThis.localStorage?.getItem(constantOndaReleases) ?? "null",
  );
  data?.cards && ((store18.cards = data.cards), (store18.at = data.at || 0));
} catch {}
async function loadNewReleases(arg1386 = !1) {
  if (
    store18.loading ||
    (!arg1386 && Date.now() - store18.at < 12 * 36e5 && store18.cards.length)
  )
    return;
  const local1363 = topArtists();
  if (local1363.length) {
    store18.loading = !0;
    try {
      const map = new Map();
      for (const local1365 of local1363)
        try {
          const artist = await fetchArtist(local1365.id);
          for (const local1367 of filterByYear([
            ...(artist.singles ?? []),
            ...(artist.albums ?? []),
          ]))
            map.has(local1367.id) ||
              map.set(local1367.id, {
                ...local1367,
                kind: "album",
                subtitle: `${local1365.name} · ${local1367.subtitle}`,
              });
        } catch {}
      ((store18.cards = [...map.values()].slice(0, 30)),
        (store18.at = Date.now()));
      try {
        globalThis.localStorage?.setItem(
          constantOndaReleases,
          JSON.stringify({
            cards: store18.cards,
            at: store18.at,
          }),
        );
      } catch {}
    } finally {
      store18.loading = !1;
    }
  }
}
const handler74 = (arg1387) => (store1.extra?.seen ?? []).includes(arg1387),
  handler75 = () => store18.cards.filter((item) => !handler74(item.id)).length;
function markTrackSeen(arg1389) {
  handler74(arg1389) ||
    ((store1.extra.seen = [...store1.extra.seen, arg1389].slice(-500)),
    scheduleLibraryFlush());
}
var tplButtonTile = template(
    '<button class="tile rise svelte-mqnx2g"><span class="art svelte-mqnx2g"><!></span> <span class="name svelte-mqnx2g"> </span></button>',
  ),
  tplDivTiles = template('<div class="tiles svelte-mqnx2g"></div>'),
  tplFragment5 = template(
    '<!> <!> <div class="empty svelte-mqnx2g"><p class="svelte-mqnx2g">Cerca un brano o un artista: qui troverai i tuoi ascolti e brani scelti per te.</p> <button class="start svelte-mqnx2g"><!> Cerca</button></div>',
    1,
  ),
  tplSection = template(
    '<section><header class="svelte-mqnx2g"><h1 class="svelte-mqnx2g"> </h1> <p class="date svelte-mqnx2g"> </p></header> <!> <!> <!> <!> <!> <!></section>',
  );
function BuonanotteView(arg1390, arg1391) {
  (push(arg1391, !0),
    userEffect(() => {
      store1.ready &&
        (store1.recent.length || store1.favorites.length) &&
        (loadDailyMixes().catch(() => {}), loadNewReleases().catch(() => {}));
    }));
  let derived25 = userDerived(() =>
    store18.cards.map((item) => ({
      ...item,
      title: handler74(item.id) ? item.title : `● ${item.title}`,
    })),
  );
  const date = new Date(),
    local1369 = date.getHours(),
    local1370 =
      local1369 < 6
        ? "Buonanotte"
        : local1369 < 12
          ? "Buongiorno"
          : local1369 < 18
            ? "Buon pomeriggio"
            : "Buonasera",
    local1371 = date.toLocaleDateString(handler67(), {
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
    handler161 = (track) => ({
      id: track.id,
      kind: "song",
      title: track.title,
      subtitle: track.artist,
      thumbnail: track.thumbnail,
      track: track,
    });
  let derived26 = userDerived(() =>
      [
        ...(store1.favorites.length
          ? [
              {
                key: "favorites",
                name: "Preferiti",
                cover: store1.favorites[0]?.thumbnail,
                icon: "heart",
              },
            ]
          : []),
        ...store1.playlists.map((item) => ({
          key: item.id,
          name: item.name,
          cover: item.tracks.find((arg1395) => arg1395.thumbnail)?.thumbnail,
        })),
      ].slice(0, 8),
    ),
    derived27 = userDerived(() => store1.recent.slice(0, 16).map(handler161)),
    state19 = state(storeSource([])),
    derived28 = userDerived(() => store1.recent[0]?.id);
  userEffect(() => {
    const local1375 = get(derived28);
    local1375 &&
      buildRadioQueue(
        store1.recent[0],
        new Set(store1.recent.map((item) => item.id)),
        16,
      )
        .then((value) => {
          local1375 === get(derived28) &&
            setNumber(state19, value.map(handler161), !0);
        })
        .catch(() => setNumber(state19, [], !0));
  });
  const items = ["rap-it", "pop-it", "trap", "indie"];
  let _ = state(storeSource([])),
    state20 = state(storeSource([])),
    local1373 = !1;
  userEffect(() => {
    if (store1.recent.length || local1373) return;
    local1373 = !0;
    const local1376 = getLikedGenres().length ? getLikedGenres() : items,
      likedArtists = getLikedArtists();
    (suggestArtists(local1376, likedArtists)
      .then((value) => setNumber(_, value.slice(0, 16), !0))
      .catch(() => {}),
      suggestSongs(local1376, likedArtists)
        .then((value) =>
          setNumber(state20, value.slice(0, 16).map(handler161), !0),
        )
        .catch(() => {}));
  });
  function openReleaseCard(arg1400) {
    (arg1400.kind === "album" &&
      store18.cards.some((item) => item.id === arg1400.id) &&
      markTrackSeen(arg1400.id),
      arg1400.kind === "song"
        ? playTrackNow(arg1400.track)
        : arg1391.onopen(arg1400));
  }
  var local1374 = tplSection(),
    node197 = childNode(local1374),
    node198 = childNode(node197),
    node199 = firstChildNode(node198, !0),
    node200 = siblingNode(node198, 2),
    node201 = firstChildNode(node200, !0),
    node202 = siblingNode(node197, 2);
  {
    var handler162 = (arg1402) => {
      var local1378 = tplDivTiles();
      (each(
        local1378,
        23,
        () => get(derived26),
        (arg1403) => arg1403.key,
        (arg1404, arg1405, arg1406) => {
          var local1379 = tplButtonTile(),
            node208 = childNode(local1379),
            node209 = childNode(node208);
          {
            var handler164 = (arg1407) => {
                CoverImageView(arg1407, {
                  get url() {
                    return get(arg1405).cover;
                  },
                  size: 72,
                  lazy: !1,
                });
              },
              handler165 = (arg1408) => {
                {
                  let derived29 = userDerived(
                    () => get(arg1405).icon ?? "list",
                  );
                  IconView(arg1408, {
                    get name() {
                      return get(derived29);
                    },
                    size: 24,
                  });
                }
              };
            ifBlock(node209, (fn) => {
              get(arg1405).cover ? fn(handler164) : fn(handler165, -1);
            });
          }
          var node210 = siblingNode(node208, 2),
            node211 = firstChildNode(node210, !0);
          (templateEffect(() => {
            (setStyle(local1379, `--i:${get(arg1406) ?? ""}`),
              setText(node211, get(arg1405).name));
          }),
            eventDirective("click", local1379, () =>
              arg1391.onopen({
                kind:
                  get(arg1405).key === "favorites" ? "favorites" : "playlist",
                id: get(arg1405).key,
              }),
            ),
            appendNode(arg1404, local1379));
        },
      ),
        appendNode(arg1402, local1378));
    };
    ifBlock(node202, (fn) => {
      get(derived26).length && fn(handler162);
    });
  }
  var node203 = siblingNode(node202, 2);
  ArtistaView(node203, {
    title: "Ascoltati di recente",
    get cards() {
      return get(derived27);
    },
    onopen: openReleaseCard,
  });
  var node204 = siblingNode(node203, 2);
  ArtistaView(node204, {
    title: "Scelti per te",
    get cards() {
      return get(state19);
    },
    onopen: openReleaseCard,
  });
  var node205 = siblingNode(node204, 2);
  ArtistaView(node205, {
    title: "Mix del giorno",
    get cards() {
      return store17.cards;
    },
    onopen: openReleaseCard,
  });
  var node206 = siblingNode(node205, 2);
  {
    let derived30 = userDerived(() =>
      handler75()
        ? `Nuove uscite · ${handler75()} da ascoltare`
        : "Nuove uscite",
    );
    ArtistaView(node206, {
      get title() {
        return get(derived30);
      },
      get cards() {
        return get(derived25);
      },
      onopen: openReleaseCard,
    });
  }
  var node207 = siblingNode(node206, 2);
  {
    var handler163 = (arg1411) => {
      var local1380 = tplFragment5(),
        node212 = childNodeNormalized(local1380);
      ArtistaView(node212, {
        title: "Brani da scoprire",
        get cards() {
          return get(state20);
        },
        onopen: openReleaseCard,
      });
      var node213 = siblingNode(node212, 2);
      ArtistaView(node213, {
        title: "Artisti da scoprire",
        get cards() {
          return get(_);
        },
        onopen: openReleaseCard,
      });
      var node214 = siblingNode(node213, 2),
        node215 = siblingNode(childNode(node214), 2),
        node216 = childNode(node215);
      (IconView(node216, {
        name: "search",
        size: 18,
      }),
        eventDirective("click", node215, function (...arg1412) {
          arg1391.onsearch?.apply(this, arg1412);
        }),
        appendNode(arg1411, local1380));
    };
    ifBlock(node207, (fn) => {
      get(derived27).length || fn(handler163);
    });
  }
  (templateEffect(() => {
    (setText(node199, local1370), setText(node201, local1371));
  }),
    appendNode(arg1390, local1374),
    pop());
}
delegateEvents(["click"]);
const constant_ONDA1 = "ONDA1:",
  constant_ONDA0 = "ONDA0:",
  maxShareTracks = 2e3,
  handler76 = (arg1414) => {
    let local1381 = "";
    for (let local1382 = 0; local1382 < arg1414.length; local1382 += 32768)
      local1381 += String.fromCharCode(
        ...arg1414.subarray(local1382, local1382 + 32768),
      );
    return btoa(local1381)
      .replaceAll("+", "-")
      .replaceAll("/", "_")
      .replace(/=+$/, "");
  },
  handler77 = (arg1415) => {
    const local1383 = atob(arg1415.replaceAll("-", "+").replaceAll("_", "/"));
    return Uint8Array.from(local1383, (arg1416) => arg1416.charCodeAt(0));
  };
async function compressStream(arg1417, arg1418) {
  const local1384 = new Blob([arg1417]).stream().pipeThrough(arg1418);
  return new Uint8Array(await new Response(local1384).arrayBuffer());
}
async function encodeShareCode(arg1419, arg1420) {
  const mapped = arg1420
    .filter(
      (item) =>
        item &&
        typeof item.id == "string" &&
        !item.id.startsWith("local_") &&
        !item.id.startsWith("file_"),
    )
    .slice(0, maxShareTracks)
    .map((item) => [
      item.id,
      item.title ?? "",
      item.artist ?? "",
      Math.round(Number(item.duration) || 0),
    ]);
  if (!mapped.length)
    throw new Error("Nessun brano condivisibile in questa playlist");
  const local1386 = new TextEncoder().encode(
    JSON.stringify({
      n: String(arg1419 || "Playlist"),
      t: mapped,
    }),
  );
  return typeof CompressionStream > "u"
    ? constant_ONDA0 + handler76(local1386)
    : constant_ONDA1 +
        handler76(
          await compressStream(local1386, new CompressionStream("deflate-raw")),
        );
}
const handler78 = (text) =>
    /^\s*ONDA[01]:[A-Za-z0-9_-]+\s*$/.test(String(text ?? "")),
  handler79 = (arg1424) =>
    /^[A-Za-z0-9_-]{11}$/.test(arg1424)
      ? `https://i.ytimg.com/vi/${arg1424}/hqdefault.jpg`
      : "";
async function decodeShareCode(input) {
  const text = String(input ?? "").trim();
  if (!handler78(text)) throw new Error("Codice non valido");
  let local1388;
  try {
    if (
      ((local1388 = handler77(text.slice(constant_ONDA1.length))),
      text.startsWith(constant_ONDA1))
    ) {
      if (typeof DecompressionStream > "u")
        throw new Error("Questo dispositivo non legge i codici compressi");
      local1388 = await compressStream(
        local1388,
        new DecompressionStream("deflate-raw"),
      );
    }
  } catch (local1390) {
    throw new Error(
      local1390?.message?.startsWith("Questo")
        ? local1390.message
        : "Codice incompleto: copialo per intero",
    );
  }
  let local1389;
  try {
    local1389 = JSON.parse(new TextDecoder().decode(local1388));
  } catch {
    throw new Error("Codice non leggibile");
  }
  if (!local1389 || !Array.isArray(local1389.t))
    throw new Error("Codice non leggibile");
  const moduleExports9 = local1389.t
    .filter(
      (item) =>
        Array.isArray(item) &&
        typeof item[0] == "string" &&
        /^([A-Za-z0-9_-]{11}|sc_[A-Za-z0-9_-]{1,200})$/.test(item[0]),
    )
    .slice(0, maxShareTracks)
    .map(([arg1427, arg1428, arg1429, arg1430]) => ({
      id: arg1427,
      title: String(arg1428 || arg1427),
      artist: String(arg1429 || ""),
      album: "",
      duration: Number(arg1430) || 0,
      thumbnail: handler79(arg1427),
      artist_id: "",
      artists: [],
    }));
  if (!moduleExports9.length) throw new Error("Il codice non contiene brani");
  return {
    name: String(local1389.n || "Playlist condivisa").slice(0, 120),
    tracks: moduleExports9,
  };
}
const store19 = storeSource({
  ready: !1,
  importing: !1,
  refreshing: !1,
  refreshError: "",
  error: "",
  entries: [],
  jobs: [],
});
let downloadsInitialized = !1,
  downloadsRefreshPromise = null,
  downloadsRefreshCount = 0,
  downloadsRefreshId = 0;
async function refreshOfflineList({ feedback: arg1431 = !1 } = {}) {
  const local1391 = ++downloadsRefreshId;
  (downloadsRefreshCount++, (store19.refreshing = !0));
  try {
    const result = await handler34();
    return (
      local1391 === downloadsRefreshId &&
        ((store19.entries = result),
        (store19.ready = !0),
        (store19.refreshError = "")),
      arg1431 && showToast("Elenco aggiornato"),
      !0
    );
  } catch (local1393) {
    return (
      local1391 === downloadsRefreshId &&
        (store19.refreshError = `Elenco non aggiornato: ${String(local1393?.message ?? local1393)}`),
      !1
    );
  } finally {
    store19.refreshing = --downloadsRefreshCount > 0;
  }
}
async function listenOfflineProgress() {
  if (!downloadsInitialized) {
    if (((downloadsInitialized = !0), isTauri))
      try {
        const { listen: local1394 } = await handler2(
          async () => {
            const { listen: local1396 } = await import("./tauri-event.js");
            return {
              listen: local1396,
            };
          },
          __vite__mapDeps([2, 1]),
        );
        await local1394("offline-progress", ({ payload: arg1432 }) => {
          const found = store19.jobs.find(
            (item) =>
              item.track.id === arg1432.id &&
              ["resolving", "downloading"].includes(item.state),
          );
          found &&
            ((found.state = "downloading"),
            (found.received = arg1432.received),
            (found.total = arg1432.total));
        });
        const { getCurrentWebview: local1395 } = await handler2(
          async () => {
            const { getCurrentWebview: local1398 } =
              await import("./tauri-webview.js");
            return {
              getCurrentWebview: local1398,
            };
          },
          __vite__mapDeps([3, 0, 1, 2]),
        );
        await local1395().onDragDropEvent(({ payload: arg1434 }) => {
          arg1434.type === "drop" && importLocalFiles(arg1434.paths);
        });
      } catch (local1399) {
        store19.error = `Inizializzazione audio: ${String(local1399?.message ?? local1399)}`;
      }
    await refreshOfflineList();
  }
}
function isDownloaded(arg1435) {
  return store19.entries.some((item) => item.track.id === arg1435);
}
function activeDownloads() {
  return store19.jobs.filter((item) =>
    ["queued", "resolving", "downloading"].includes(item.state),
  );
}
async function importLocalFiles(arg1438) {
  if (!isTauri) {
    showToast("Carica i file dalla versione desktop di Onda.");
    return;
  }
  if (store19.importing) {
    showToast("Attendi la fine del caricamento in corso.");
    return;
  }
  ((store19.importing = !0), (store19.error = ""));
  try {
    const local1400 = arg1438 ?? (await handler35());
    if (!local1400.length) return;
    openRoute("uploads");
    const result = await handler36(local1400);
    (await refreshOfflineList(),
      showToast(
        `${result.added} brani caricati${result.skipped ? ` · ${result.skipped} già presenti` : ""}`,
      ),
      result.errors.length &&
        (store19.error = result.errors.join(`
`)));
  } catch (local1402) {
    store19.error = String(local1402?.message ?? local1402);
  } finally {
    store19.importing = !1;
  }
}
function queueDownloads(arg1439) {
  if (!isTauri) {
    showToast("Scarica i brani dalla versione desktop di Onda.");
    return;
  }
  let local1403 = 0;
  for (const local1404 of arg1439) {
    if (
      !local1404?.id ||
      local1404.id.startsWith("local_") ||
      isDownloaded(local1404.id)
    )
      continue;
    const found = store19.jobs.find((item) => item.track.id === local1404.id);
    (found && ["queued", "resolving", "downloading"].includes(found.state)) ||
      (found
        ? ((found.token = crypto.randomUUID()),
          (found.state = "queued"),
          (found.error = ""),
          (found.received = 0),
          (found.total = null))
        : store19.jobs.push({
            track: snapshot(local1404),
            token: crypto.randomUUID(),
            state: "queued",
            received: 0,
            total: null,
            error: "",
          }),
      local1403++);
  }
  (showToast(
    local1403
      ? `${local1403} brani in download`
      : "Brani già disponibili o già in download",
  ),
    runDownloadQueue());
}
async function runDownloadQueue() {
  return (
    downloadsRefreshPromise ||
    ((downloadsRefreshPromise = (async () => {
      for (;;) {
        const found = store19.jobs.find((item) => item.state === "queued");
        if (!found) break;
        found.state = "resolving";
        const token = found.token;
        try {
          (await handler37(snapshot(found.track), token),
            found.token === token && (found.state = "done"),
            await refreshOfflineList());
        } catch (local1408) {
          found.token === token &&
            found.state !== "cancelled" &&
            ((found.state = "failed"),
            (found.error = String(local1408?.message ?? local1408)));
        }
      }
    })().finally(() => {
      downloadsRefreshPromise = null;
    })),
    downloadsRefreshPromise)
  );
}
async function cancelDownload(arg1442) {
  const local1409 = ["resolving", "downloading"].includes(arg1442.state),
    token = arg1442.token;
  if (((arg1442.state = "cancelled"), local1409))
    try {
      await handler38(token);
    } catch (local1411) {
      arg1442.token === token &&
        ((arg1442.state = "failed"),
        (arg1442.error = String(local1411?.message ?? local1411)));
    }
}
async function removeOfflineEntry(arg1443) {
  const local1412 = arg1443.kind === "upload";
  if (
    await confirmDialog(
      local1412
        ? "Rimuovere questo brano da I miei brani? Il file originale resta sul computer; i riferimenti nelle playlist non saranno più riproducibili."
        : "Rimuovere la copia offline? Il brano resterà ascoltabile con Internet.",
      "Rimuovi",
    )
  )
    try {
      (await handler39(arg1443.track.id), await refreshOfflineList());
    } catch (local1413) {
      store19.error = String(local1413?.message ?? local1413);
    }
}
async function removeDownloads(items) {
  const set = new Set(items.map((item) => item.id)),
    filtered = store19.entries.filter(
      (item) =>
        item.kind === "download" && item.can_remove && set.has(item.track.id),
    ),
    local1416 = activeDownloads().filter((item) =>
      set.has(item.track?.id ?? item.id),
    );
  if (!filtered.length && !local1416.length)
    return (showToast("Nessun download da rimuovere"), 0);
  const text = [
    filtered.length ? `${filtered.length} copie offline` : "",
    local1416.length ? `${local1416.length} download in corso` : "",
  ]
    .filter(Boolean)
    .join(" e ");
  if (
    !(await confirmDialog(
      `Rimuovere ${text}? I brani resteranno ascoltabili con Internet.`,
      "Rimuovi",
    ))
  )
    return 0;
  for (const local1419 of local1416) await cancelDownload(local1419);
  let local1418 = 0;
  for (const local1420 of filtered)
    try {
      (await handler39(local1420.track.id), local1418++);
    } catch (local1421) {
      store19.error = String(local1421?.message ?? local1421);
    }
  return (
    await refreshOfflineList(),
    showToast(`Rimossi ${local1418} download`),
    local1418
  );
}
function countDownloads(items) {
  const set = new Set(items.map((item) => item.id));
  return (
    store19.entries.filter(
      (item) =>
        item.kind === "download" && item.can_remove && set.has(item.track.id),
    ).length +
    activeDownloads().filter((item) => set.has(item.track?.id ?? item.id))
      .length
  );
}
async function prepareClose() {
  if (store19.importing)
    return (
      showToast("Attendi la fine del caricamento dei file prima di chiudere."),
      !1
    );
  const local1423 = activeDownloads();
  return local1423.length &&
    !(await confirmDialog(
      "Ci sono download in corso. Interromperli e chiudere Onda?",
      "Interrompi e chiudi",
    ))
    ? !1
    : (await Promise.all(local1423.map(cancelDownload)),
      await downloadsRefreshPromise,
      !0);
}
function formatMegabytes(arg1452) {
  return arg1452
    ? `${(arg1452 / (1024 * 1024)).toLocaleString("it-IT", {
        maximumFractionDigits: 1,
      })} MB`
    : "0 MB";
}
function trackContextMenu(arg1453, arg1454, arg1455 = {}) {
  const items = [
    {
      label: "Riproduci dopo",
      action: () => {
        (playNext(arg1454), showToast("Sarà il prossimo brano"));
      },
    },
    {
      label: "Aggiungi alla coda",
      action: () => {
        (appendToQueue(arg1454), showToast("Aggiunto alla coda"));
      },
    },
    {
      label: "Avvia radio del brano",
      action: () => playTrackNow(arg1454),
    },
    ...(/^[A-Za-z0-9_-]{11}$/.test(arg1454.id)
      ? [
          {
            label: "Brani simili",
            action: () => {
              (tracksById.set(arg1454.id, arg1454),
                openRoute(`similar:${arg1454.id}`));
            },
          },
        ]
      : []),
    {
      label: getTrackTrim(arg1454.id)
        ? "Modifica taglio…"
        : "Taglia inizio e fine…",
      action: () => openTrackModal(arg1454),
    },
    "separator",
    {
      label: isFavorite(arg1454.id)
        ? "Togli dai preferiti"
        : "Aggiungi ai preferiti",
      action: () => toggleFavorite(arg1454),
    },
    {
      label: "Aggiungi a playlist",
      items: [
        {
          label: "Nuova playlist…",
          action: () => createPlaylistFromTrack(arg1454),
        },
        ...store1.playlists
          .filter((item) => item.id !== arg1455.playlistId)
          .map((item) => ({
            label: item.name,
            action: () =>
              showToast(
                addTracksToPlaylist(item.id, [arg1454])
                  ? `Aggiunto a ${item.name}`
                  : `Già in ${item.name}`,
              ),
          })),
      ],
    },
  ];
  arg1454.id.startsWith("local_") ||
    items.splice(4, 0, {
      label: isDownloaded(arg1454.id)
        ? "Già disponibile offline"
        : "Scarica per ascolto offline",
      action: () => queueDownloads([arg1454]),
    });
  const local1425 = store1.extra?.notes?.[arg1454.id];
  items.push({
    label: local1425
      ? `Note e tag (${[...(local1425.tags ?? []).map((item) => `#${item}`), local1425.note ? "nota" : ""].filter(Boolean).join(" ")})…`
      : "Note e tag…",
    action: () => editTrackNotes(arg1454),
  });
  const local1426 = arg1454.artist ? arg1454.artist.split(/\s*,\s*/)[0] : "",
    local1427 = isTrackBlocked(arg1454),
    local1428 = local1426 && isArtistBlocked(local1426);
  (items.push("separator", {
    label: "Consigli",
    items: [
      local1427
        ? {
            label: "Consiglia di nuovo questo brano",
            action: () => {
              (unblockTrack(arg1454),
                showToast("Il brano può tornare nella radio"));
            },
          }
        : {
            label: "Non consigliare questo brano",
            action: () => {
              blockTrack(arg1454);
              const local1429 = removeSuggestedTracks(isBlocked);
              showToast(
                local1429
                  ? "Non verrà più proposto · tolto dalla coda"
                  : "Non verrà più proposto dalla radio",
              );
            },
          },
      ...(local1426
        ? [
            local1428
              ? {
                  label: `Consiglia di nuovo ${local1426}`,
                  action: () => {
                    (unblockArtist(local1426),
                      showToast("Artista di nuovo nei consigli"));
                  },
                }
              : {
                  label: `Non consigliare ${local1426}`,
                  action: () => {
                    blockArtist(local1426);
                    const local1430 = removeSuggestedTracks(isBlocked);
                    showToast(
                      local1430
                        ? `Artista escluso · ${local1430} brani tolti dalla coda`
                        : "Artista escluso dai consigli",
                    );
                  },
                },
          ]
        : []),
    ],
  }),
    arg1455.playlistId &&
      items.push("separator", {
        label: "Rimuovi da questa playlist",
        danger: !0,
        action: () => removeTrackFromPlaylist(arg1455.playlistId, arg1454),
      }),
    openContextMenu(arg1453, items));
}
const tracksById = new Map();
async function editTrackNotes(arg1459) {
  const local1431 = store1.extra?.notes?.[arg1459.id] ?? {
      note: "",
    },
    input = await promptInput(
      "Tag del brano (es. palestra, notte)",
      handler48(store1.extra, arg1459.id).join(", "),
      "Avanti",
    );
  if (input === null) return;
  const local1433 = await promptInput(
    "Nota sul brano",
    local1431.note ?? "",
    "Salva",
  );
  local1433 !== null &&
    (saveTrackNoteAndTags(arg1459, local1433, input),
    showToast(
      input.trim() || local1433.trim() ? "Note salvate" : "Note tolte",
    ));
}
async function createPlaylistFromTrack(arg1460) {
  const input = await promptInput(
    "Nuova playlist",
    arg1460.artist || "Nuova playlist",
    "Crea",
  );
  if (input === null) return;
  const playlist = createPlaylist(input, [arg1460]);
  showToast(`Creata ${playlist.name}`);
}
var tplSpanGrip = template(
    '<span class="grip svelte-eq5irq" aria-hidden="true">⠿</span>',
  ),
  tplSpan2 = template('<span role="checkbox"><!></span>'),
  tplSpan3 = template(
    '<span aria-label="In ascolto"><i class="svelte-eq5irq"></i><i class="svelte-eq5irq"></i><i class="svelte-eq5irq"></i></span>',
  ),
  tplSpanIndex = template('<span class="index svelte-eq5irq"><!></span>'),
  tplLi = template(
    '<li><!> <!> <button class="cover svelte-eq5irq"><!> <span class="overlay svelte-eq5irq"><!></span></button> <span class="text svelte-eq5irq" translate="no"><span class="title svelte-eq5irq"> </span> <span class="meta svelte-eq5irq"><!> </span></span> <button><!></button> <span class="time svelte-eq5irq"> </span> <button class="action svelte-eq5irq" aria-label="Altre azioni"><!></button></li>',
  ),
  tplDivMore = template('<div class="more svelte-eq5irq"> </div>'),
  tplUlList = template('<ul class="list svelte-eq5irq"></ul> <!>', 1);
function TogliDaiPreferitiView(arg1461, arg1462) {
  push(arg1462, !0);
  let local1436 = prop(arg1462, "tracks", 19, () => []),
    local1437 = prop(arg1462, "single", 3, !1),
    local1438 = prop(arg1462, "playlistId", 3, null),
    local1439 = prop(arg1462, "numbered", 19, () => !local1437()),
    local1440 = prop(arg1462, "reorder", 3, null),
    local1441 = prop(arg1462, "selecting", 3, !1),
    local1442 = prop(arg1462, "selected", 31, () => storeSource([]));
  function playFromList(arg1463) {
    if (local1441()) return toggleSelection(local1436()[arg1463]);
    local1437()
      ? playTrackNow(local1436()[arg1463])
      : setQueue(local1436(), arg1463);
  }
  function toggleSelection(arg1464) {
    local1442(
      local1442().includes(arg1464)
        ? local1442().filter((item) => item !== arg1464)
        : [...local1442(), arg1464],
    );
  }
  const local1443 = 150;
  let state21 = state(local1443),
    _ = state(void 0),
    derived31 = userDerived(() =>
      local1436().length > get(state21)
        ? local1436().slice(0, get(state21))
        : local1436(),
    );
  userEffect(() => {
    if (!get(_) || typeof IntersectionObserver > "u") return;
    const observer = new IntersectionObserver(
      (arg1466) => {
        arg1466.some((item) => item.isIntersecting) &&
          setNumber(state21, get(state21) + local1443);
      },
      {
        rootMargin: "600px",
      },
    );
    return (observer.observe(get(_)), () => observer.disconnect());
  });
  let local1444;
  function schedulePrefetch(arg1468) {
    (clearTimeout(local1444),
      (local1444 = setTimeout(() => prefetchTrack(arg1468.id), 150)));
  }
  var local1445 = tplUlList(),
    node217 = childNodeNormalized(local1445);
  (each(
    node217,
    23,
    () => get(derived31),
    (arg1469, arg1470) => arg1469.id + ":" + arg1470,
    (arg1471, arg1472, arg1473) => {
      const derived32 = userDerived(
          () => currentTrack()?.id === get(arg1472).id,
        ),
        derived33 = userDerived(() => isFavorite(get(arg1472).id)),
        derived34 = userDerived(
          () => local1441() && local1442().includes(get(arg1472)),
        );
      var local1447 = tplLi();
      let local1448;
      var node219 = childNode(local1447);
      {
        var handler167 = (arg1474) => {
          var local1450 = tplSpanGrip();
          appendNode(arg1474, local1450);
        };
        ifBlock(node219, (fn) => {
          local1440() && !local1441() && fn(handler167);
        });
      }
      var node220 = siblingNode(node219, 2);
      {
        var handler168 = (arg1476) => {
            var local1451 = tplSpan2();
            let local1452;
            var node237 = childNode(local1451);
            (IconView(node237, {
              name: "check",
              size: 14,
            }),
              templateEffect(() => {
                ((local1452 = setClass(
                  local1451,
                  1,
                  "check svelte-eq5irq",
                  null,
                  local1452,
                  {
                    on: get(derived34),
                  },
                )),
                  setAttributeCached(local1451, "aria-checked", get(derived34)),
                  setAttributeCached(
                    local1451,
                    "aria-label",
                    `Seleziona ${get(arg1472).title ?? ""}`,
                  ));
              }),
              appendNode(arg1476, local1451));
          },
          handler169 = (arg1477) => {
            var local1453 = tplSpanIndex(),
              node238 = childNode(local1453);
            {
              var handler170 = (arg1478) => {
                  var local1454 = tplSpan3();
                  let local1455;
                  (templateEffect(
                    () =>
                      (local1455 = setClass(
                        local1454,
                        1,
                        "bars svelte-eq5irq",
                        null,
                        local1455,
                        {
                          still: !store11.playing,
                        },
                      )),
                  ),
                    appendNode(arg1478, local1454));
                },
                handler171 = (arg1479) => {
                  var node239 = textNode();
                  (templateEffect(() => setText(node239, get(arg1473) + 1)),
                    appendNode(arg1479, node239));
                };
              ifBlock(node238, (fn) => {
                get(derived32) ? fn(handler170) : fn(handler171, -1);
              });
            }
            appendNode(arg1477, local1453);
          };
        ifBlock(node220, (fn) => {
          local1441() ? fn(handler168) : local1439() && fn(handler169, 1);
        });
      }
      var node221 = siblingNode(node220, 2),
        node222 = childNode(node221);
      CoverImageView(node222, {
        get url() {
          return get(arg1472).thumbnail;
        },
        size: 56,
      });
      var node223 = siblingNode(node222, 2),
        node224 = childNode(node223);
      IconView(node224, {
        name: "play",
        size: 18,
        filled: !0,
      });
      var node225 = siblingNode(node221, 2),
        node226 = childNode(node225),
        node227 = firstChildNode(node226, !0),
        node228 = siblingNode(node226, 2),
        node229 = childNode(node228);
      TrackArtistsView(node229, {
        get track() {
          return get(arg1472);
        },
      });
      var node230 = siblingNode(node229, 1, !0),
        node231 = siblingNode(node225, 2);
      let local1449;
      var node232 = childNode(node231);
      (IconView(node232, {
        name: "heart",
        size: 18,
        get filled() {
          return get(derived33);
        },
      }),
        action(
          node231,
          (arg1482, arg1483) => popAction?.(arg1482, arg1483),
          () => "heart",
        ));
      var node233 = siblingNode(node231, 2),
        node234 = firstChildNode(node233, !0),
        node235 = siblingNode(node233, 2),
        node236 = childNode(node235);
      (IconView(node236, {
        name: "more",
        size: 20,
      }),
        templateEffect(
          (arg1484, arg1485) => {
            ((local1448 = setClass(
              local1447,
              1,
              "row rise svelte-eq5irq",
              null,
              local1448,
              {
                playing: get(derived32),
                checked: get(derived34),
                reorderable: local1440() && !local1441(),
              },
            )),
              setStyle(local1447, `--i:${get(arg1473) ?? ""}`),
              setAttributeCached(local1447, "data-sort-index", get(arg1473)),
              setAttributeCached(
                node221,
                "aria-label",
                `Riproduci ${get(arg1472).title ?? ""}`,
              ),
              setText(node227, arg1484),
              setText(
                node230,
                get(arg1472).album ? ` · ${get(arg1472).album}` : "",
              ),
              (local1449 = setClass(
                node231,
                1,
                "action heart svelte-eq5irq",
                null,
                local1449,
                {
                  on: get(derived33),
                },
              )),
              setAttributeCached(
                node231,
                "aria-label",
                get(derived33)
                  ? "Togli dai preferiti"
                  : "Aggiungi ai preferiti",
              ),
              setText(node234, arg1485));
          },
          [
            () => cleanTrackTitle(get(arg1472).title),
            () =>
              get(arg1472).duration ? formatTime(get(arg1472).duration) : "",
          ],
        ),
        eventDirective(
          "click",
          local1447,
          () => local1441() && toggleSelection(get(arg1472)),
        ),
        eventDirective(
          "dblclick",
          local1447,
          () => !local1441() && playFromList(get(arg1473)),
        ),
        eventHandler("pointerenter", local1447, () =>
          schedulePrefetch(get(arg1472)),
        ),
        eventHandler("pointerleave", local1447, () => clearTimeout(local1444)),
        eventDirective("contextmenu", local1447, (arg1486) =>
          trackContextMenu(arg1486, get(arg1472), {
            playlistId: local1438(),
            index: get(arg1473),
          }),
        ),
        eventDirective("click", node221, (event) => {
          (event.stopPropagation(), playFromList(get(arg1473)));
        }),
        eventDirective("click", node231, () => toggleFavorite(get(arg1472))),
        eventDirective("click", node235, (arg1488) =>
          trackContextMenu(arg1488, get(arg1472), {
            playlistId: local1438(),
            index: get(arg1473),
          }),
        ),
        appendNode(arg1471, local1447));
    },
  ),
    action(
      node217,
      (arg1489, arg1490) => createSortableList?.(arg1489, arg1490),
      () => ({
        enabled: !!local1440() && !local1441(),
        onmove: (arg1491, arg1492) => local1440()?.(arg1491, arg1492),
      }),
    ));
  var node218 = siblingNode(node217, 2);
  {
    var handler166 = (arg1493) => {
      var local1456 = tplDivMore(),
        node240 = firstChildNode(local1456);
      (bindThis(
        local1456,
        (arg1494) => setNumber(_, arg1494),
        () => get(_),
      ),
        templateEffect(() =>
          setText(node240, `Altri ${local1436().length - get(state21)} brani…`),
        ),
        appendNode(arg1493, local1456));
    };
    ifBlock(node218, (fn) => {
      local1436().length > get(state21) && fn(handler166);
    });
  }
  (appendNode(arg1461, local1445), pop());
}
delegateEvents(["click", "dblclick", "contextmenu"]);
const store20 = storeSource({
  active: !1,
  label: "",
  done: 0,
  total: 0,
  missing: [],
  error: "",
});
function parseDelimitedText(text) {
  const local1457 = text.split(/\r?\n/, 1)[0] ?? "",
    local1458 =
      (local1457.match(/;/g)?.length ?? 0) >
      (local1457.match(/,/g)?.length ?? 0)
        ? ";"
        : local1457.includes("	") && !local1457.includes(",")
          ? "	"
          : ",",
    items = [];
  let local1460 = [],
    local1461 = "",
    local1462 = !1;
  for (let local1463 = 0; local1463 < text.length; local1463++) {
    const local1464 = text[local1463];
    local1462
      ? local1464 === '"' && text[local1463 + 1] === '"'
        ? ((local1461 += '"'), local1463++)
        : local1464 === '"'
          ? (local1462 = !1)
          : (local1461 += local1464)
      : local1464 === '"'
        ? (local1462 = !0)
        : local1464 === local1458
          ? (local1460.push(local1461), (local1461 = ""))
          : local1464 ===
                `
` || local1464 === "\r"
            ? (local1464 === "\r" &&
                text[local1463 + 1] ===
                  `
` &&
                local1463++,
              local1460.push(local1461),
              items.push(local1460),
              (local1460 = []),
              (local1461 = ""))
            : (local1461 += local1464);
  }
  return (
    (local1461 || local1460.length) &&
      (local1460.push(local1461), items.push(local1460)),
    items.filter((item) => item.some((arg1498) => arg1498.trim()))
  );
}
function parseTrackTable(text) {
  const delimitedText = parseDelimitedText(text);
  if (!delimitedText.length) return [];
  const mapped = delimitedText[0].map((item) => item.trim().toLowerCase()),
    handler172 = (...arg1501) =>
      mapped.findIndex((item) =>
        arg1501.some((arg1503) => item === arg1503 || item.startsWith(arg1503)),
      ),
    local1467 = handler172(
      "track name",
      "title",
      "titolo",
      "brano",
      "song",
      "name",
      "nome",
    ),
    local1468 = handler172(
      "artist name",
      "artist",
      "artista",
      "artisti",
      "creator",
      "autore",
    ),
    local1469 = handler172("duration (ms)", "duration", "durata");
  return local1467 < 0
    ? delimitedText.map((item) => ({
        title: item.join(" ").trim(),
        artist: "",
      }))
    : delimitedText
        .slice(1)
        .map((item) => {
          let local1470 = Number(item[local1469]) || 0;
          return (
            mapped[local1469]?.includes("ms") &&
              (local1470 = Math.round(local1470 / 1e3)),
            {
              title: (item[local1467] ?? "").trim(),
              artist: (item[local1468] ?? "").trim(),
              duration: local1470,
            }
          );
        })
        .filter((item) => item.title);
}
function parseTrackList(text) {
  return text
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter((item) => item && !item.startsWith("#"))
    .map((item) => {
      const [local1471, local1472] = item.includes(" - ")
        ? item.split(" - ", 2)
        : ["", item];
      return {
        title: local1472.trim(),
        artist: local1471.trim(),
      };
    });
}
function parseM3uPlaylist(text) {
  const items = [];
  let local1474 = null;
  for (const local1475 of text.split(/\r?\n/)) {
    const text = local1475.trim();
    if (text.startsWith("#EXTINF:")) {
      const [, local1477 = ""] = text.split(/,(.*)/s),
        [local1478, local1479] = local1477.includes(" - ")
          ? local1477.split(" - ", 2)
          : ["", local1477];
      local1474 = {
        title: local1479.trim(),
        artist: local1478.trim(),
        duration: Math.max(0, parseInt(text.slice(8), 10) || 0),
      };
    } else if (text && !text.startsWith("#")) {
      if (local1474?.title) items.push(local1474);
      else {
        const local1480 = text
            .split(/[\\/]/)
            .pop()
            .replace(/\.[a-z0-9]{2,5}$/i, ""),
          [local1481, local1482] = local1480.includes(" - ")
            ? local1480.split(" - ", 2)
            : ["", local1480];
        items.push({
          title: local1482.trim(),
          artist: local1481.trim(),
        });
      }
      local1474 = null;
    }
  }
  return items;
}
function parseXmlPlaylist(text) {
  const local1483 = new DOMParser().parseFromString(text, "application/xml");
  if (local1483.querySelector("parsererror"))
    throw new Error("XML non leggibile");
  const filtered = [...local1483.getElementsByTagName("track")]
    .map((item) => ({
      title: item.getElementsByTagName("title")[0]?.textContent?.trim() ?? "",
      artist:
        item.getElementsByTagName("creator")[0]?.textContent?.trim() ?? "",
      duration: Math.round(
        (Number(item.getElementsByTagName("duration")[0]?.textContent) || 0) /
          1e3,
      ),
    }))
    .filter((item) => item.title);
  if (filtered.length) return filtered;
  const items = [];
  for (const local1486 of local1483.getElementsByTagName("dict")) {
    const config34 = {},
      local1487 = [...local1486.children];
    for (let local1488 = 0; local1488 < local1487.length - 1; local1488++)
      local1487[local1488].tagName === "key" &&
        (config34[local1487[local1488].textContent] =
          local1487[local1488 + 1].textContent);
    config34.Name &&
      (config34.Artist || config34["Total Time"]) &&
      items.push({
        title: config34.Name.trim(),
        artist: (config34.Artist ?? "").trim(),
        duration: Math.round((Number(config34["Total Time"]) || 0) / 1e3),
      });
  }
  return items;
}
function parsePlaylistFile(name, arg1516) {
  const text = arg1516.trim();
  if (text.startsWith("{")) {
    const data = JSON.parse(text);
    if (data?.format !== "onda-playlist" || !Array.isArray(data.tracks))
      throw new Error("File JSON non riconosciuto come playlist di Onda");
    const filtered = data.tracks.filter(
      (item) =>
        item &&
        typeof item.id == "string" &&
        typeof item.title == "string" &&
        !item.id.startsWith("local_"),
    );
    return {
      name: String(data.name || name),
      tracks: filtered.map((item) =>
        handler53({
          album: "",
          duration: 0,
          thumbnail: "",
          artist: "",
          ...item,
        }),
      ),
      wanted: [],
    };
  }
  if (text.startsWith("<"))
    return {
      name: name,
      tracks: [],
      wanted: parseXmlPlaylist(text),
    };
  if (
    text.startsWith("#EXTM3U") ||
    /\.(mp3|m4a|flac|wav|ogg|opus)\s*$/im.test(text)
  )
    return {
      name: name,
      tracks: [],
      wanted: parseM3uPlaylist(text),
    };
  const local1490 = text.split(/\r?\n/, 1)[0];
  return /[,;\t]/.test(local1490) &&
    /(title|titolo|track|name|nome|artist)/i.test(local1490)
    ? {
        name: name,
        tracks: [],
        wanted: parseTrackTable(text),
      }
    : {
        name: name,
        tracks: [],
        wanted: parseTrackList(text),
      };
}
const handler80 = (arg1519) =>
  arg1519
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\(.*?\)|\[.*?\]/g, " ")
    .split(/[^a-z0-9]+/)
    .filter((item) => item.length > 1);
function findBestTrackMatch(result, arg1522) {
  const local1493 = handler80(arg1522.title);
  return (
    result.find((item) =>
      local1493.every((arg1524) => handler80(item.title).includes(arg1524)),
    ) ??
    result[0] ??
    null
  );
}
async function resolveWantedTracks(arg1525) {
  const local1494 = new Array(arg1525.length).fill(null);
  let local1495 = 0;
  async function resolveWantedTrack() {
    for (; local1495 < arg1525.length;) {
      const local1496 = local1495++,
        local1497 = arg1525[local1496];
      try {
        const result = await invokeSearchSongs(
          `${local1497.artist} ${local1497.title}`.trim(),
        );
        local1494[local1496] = findBestTrackMatch(result, local1497);
      } catch {
        local1494[local1496] = null;
      }
      store20.done++;
    }
  }
  return (
    await Promise.all([
      resolveWantedTrack(),
      resolveWantedTrack(),
      resolveWantedTrack(),
    ]),
    local1494
  );
}
async function importPlaylistTracks(playlistFile) {
  ((store20.total = playlistFile.tracks.length + playlistFile.wanted.length),
    (store20.done = playlistFile.tracks.length));
  const local1499 = playlistFile.wanted.length
      ? await resolveWantedTracks(playlistFile.wanted)
      : [],
    mapped = playlistFile.wanted
      .filter((item, index) => !local1499[index])
      .map((item) =>
        item.artist ? `${item.artist} - ${item.title}` : item.title,
      ),
    items = [...playlistFile.tracks, ...local1499.filter(Boolean)];
  if (!items.length) throw new Error("Nessun brano trovato");
  const playlist = createPlaylist(
    playlistFile.name || "Playlist importata",
    items,
  );
  return (
    (store20.missing = mapped),
    {
      playlist: playlist,
      missing: mapped,
    }
  );
}
async function runImport(label, fn) {
  if (store20.active) throw new Error("Un’importazione è già in corso");
  Object.assign(store20, {
    active: !0,
    label: label,
    done: 0,
    total: 0,
    missing: [],
    error: "",
  });
  try {
    return await fn();
  } catch (local1503) {
    throw (
      (store20.error = String(local1503?.message ?? local1503)),
      local1503
    );
  } finally {
    store20.active = !1;
  }
}
function importFromLink(input) {
  return runImport("Leggo il link…", async () => {
    const local1504 = handler78(input)
      ? {
          ...(await decodeShareCode(input)),
          wanted: [],
        }
      : await handler23(input.trim());
    return (
      (store20.label = `Importo “${local1504.name}”…`),
      importPlaylistTracks(local1504)
    );
  });
}
function importFromFile() {
  return runImport("Scegli un file…", async () => {
    const result = await handler24();
    if (!result) return null;
    const playlistFile = parsePlaylistFile(result.name, result.text);
    return (
      (store20.label = `Importo “${playlistFile.name}”…`),
      importPlaylistTracks(playlistFile)
    );
  });
}
const handler81 = (text) =>
  /^https?:\/\/(www\.|m\.|music\.)?(youtube\.com|youtu\.be|soundcloud\.com|on\.soundcloud\.com|open\.spotify\.com)\//i.test(
    text.trim(),
  );
var tplPStatus = template(
    '<p class="status svelte-1387u27">Apro il link…</p> <div class="loading svelte-1387u27" aria-label="Caricamento"><i class="svelte-1387u27"></i><i class="svelte-1387u27"></i><i class="svelte-1387u27"></i></div>',
    1,
  ),
  tplPStatus2 = template('<p class="status svelte-1387u27"> </p>'),
  tplButton8 = template(
    '<button class="svelte-1387u27">Salva come playlist</button>',
  ),
  tplDivLinkbar = template(
    '<div class="linkbar svelte-1387u27"><span class="svelte-1387u27"><b class="svelte-1387u27"> </b> </span> <button class="svelte-1387u27">Riproduci</button> <!></div> <!>',
    1,
  ),
  tplDivLinkbar2 = template(
    '<div class="linkbar svelte-1387u27"><span class="svelte-1387u27"><b class="svelte-1387u27"> </b> </span> <button class="svelte-1387u27"> </button></div>',
  ),
  tplPStatus3 = template(
    '<p class="status svelte-1387u27">Scrivi un brano, un artista o un album nella barra in alto, oppure incolla un link di YouTube, SoundCloud o Spotify.</p>',
  ),
  tplH22 = template('<h2 class="svelte-1387u27">Brani</h2> <!>', 1),
  tplButtonLyricHit = template(
    '<button class="lyric-hit svelte-1387u27"><span class="line svelte-1387u27"> </span> <span class="who svelte-1387u27" translate="no"> </span></button>',
  ),
  tplH23 = template(
    '<h2 class="svelte-1387u27">Nel testo</h2> <div class="lyric-hits svelte-1387u27"></div>',
    1,
  ),
  tplSpanDots = template(
    '<span class="dots svelte-1387u27"><i class="svelte-1387u27"></i><i class="svelte-1387u27"></i><i class="svelte-1387u27"></i></span>',
  ),
  tplH24 = template('<h2 class="svelte-1387u27">SoundCloud <!></h2> <!>', 1),
  tplDivLoading = template(
    '<div class="loading svelte-1387u27" aria-label="Ricerca in corso"><i class="svelte-1387u27"></i><i class="svelte-1387u27"></i><i class="svelte-1387u27"></i></div>',
  ),
  tplFragment6 = template("<!> <div><!> <!> <!> <!> <!></div> <!>", 1),
  tplSection2 = template(
    '<section class="svelte-1387u27"><h1 class="svelte-1387u27">Cerca</h1> <!></section>',
  );
function ImportaComePlaylistView(arg1534, arg1535) {
  push(arg1535, !0);
  let local1507 = prop(arg1535, "query", 3, "");
  const map = new Map();
  let state22 = state(storeSource([])),
    state23 = state(!1);
  userEffect(() => {
    const text = local1507().trim();
    if (!text || handler81(text) || handler78(text)) {
      (setNumber(state22, [], !0), setNumber(state23, !1));
      return;
    }
    const local1512 = text.toLowerCase();
    if (map.has(local1512)) {
      (setNumber(state22, map.get(local1512), !0), setNumber(state23, !1));
      return;
    }
    setNumber(state23, !0);
    const timeout = setTimeout(() => {
      handler22(text)
        .then((value) => {
          (map.set(local1512, value),
            local1507().trim().toLowerCase() === local1512 &&
              setNumber(state22, value, !0));
        })
        .catch(() => {
          local1507().trim().toLowerCase() === local1512 &&
            setNumber(state22, [], !0);
        })
        .finally(() => {
          local1507().trim().toLowerCase() === local1512 &&
            setNumber(state23, !1);
        });
    }, 600);
    return () => clearTimeout(timeout);
  });
  let state24 = state(storeSource([]));
  userEffect(() => {
    const text = local1507().trim();
    if (
      (setNumber(state24, [], !0),
      !text ||
        handler81(text) ||
        handler78(text) ||
        text.split(/\s+/).length < 3)
    )
      return;
    const timeout = setTimeout(() => {
      handler7(text)
        .then((value) => {
          local1507().trim() === text && setNumber(state24, value ?? [], !0);
        })
        .catch(() => {});
    }, 800);
    return () => clearTimeout(timeout);
  });
  async function playFirstMatch(arg1538) {
    const result = await invokeSearchSongs(
      `${arg1538.artist} ${arg1538.title}`,
    ).catch(() => []);
    result[0]
      ? playTrackNow(result[0])
      : showToast("Brano non trovato su YouTube Music");
  }
  let derived35 = userDerived(() =>
      handler81(local1507()) || handler78(local1507())
        ? local1507().trim()
        : "",
    ),
    state25 = state(null),
    state26 = state(""),
    state27 = state(!1);
  userEffect(() => {
    const local1517 = get(derived35);
    (setNumber(state25, null),
      setNumber(state26, ""),
      local1517 &&
        (setNumber(state27, !0),
        (handler78(local1517)
          ? decodeShareCode(local1517).then((value) => ({
              ...value,
              wanted: [],
            }))
          : handler23(local1517)
        )
          .then((value) => {
            get(derived35) === local1517 && setNumber(state25, value, !0);
          })
          .catch((error) => {
            get(derived35) === local1517 &&
              setNumber(state26, String(error?.message ?? error), !0);
          })
          .finally(() => {
            get(derived35) === local1517 && setNumber(state27, !1);
          })));
  });
  function saveImportedPlaylist() {
    if (!get(state25)?.tracks.length) return;
    const playlist = createPlaylist(get(state25).name, get(state25).tracks);
    (showToast(`Creata ${playlist.name}`),
      (store14.request = `playlist:${playlist.id}`));
  }
  function _() {
    importFromLink(get(derived35))
      .then(({ playlist: arg1542, missing: arg1543 }) => {
        (showToast(
          arg1543.length
            ? `Importati ${arg1542.tracks.length} brani, ${arg1543.length} non trovati`
            : `Importati ${arg1542.tracks.length} brani`,
        ),
          (store14.request = `playlist:${arg1542.id}`));
      })
      .catch((error) =>
        showToast(`Importazione non riuscita: ${error?.message ?? error}`),
      );
  }
  const local1509 = new Map();
  let state28 = state(storeSource([])),
    state29 = state(storeSource([])),
    state30 = state(storeSource([])),
    state31 = state(!1),
    state32 = state(""),
    state33 = state("");
  function setOverride(arg1545, arg1546, arg1547) {
    local1509.set(arg1545, {
      ...(local1509.get(arg1545) ?? {}),
      [arg1546]: arg1547,
    });
  }
  userEffect(() => {
    const text = local1507().trim();
    if ((setNumber(state32, ""), !text || handler81(text) || handler78(text))) {
      (setNumber(state28, [], !0),
        setNumber(state29, [], !0),
        setNumber(state30, [], !0),
        setNumber(state33, ""),
        setNumber(state31, !1));
      return;
    }
    const value = local1509.get(text.toLowerCase());
    if (
      (value?.songs &&
        (setNumber(state28, value.songs, !0), setNumber(state33, text, !0)),
      value?.cards &&
        (setNumber(state29, value.cards.artists, !0),
        setNumber(state30, value.cards.albums, !0)),
      value?.songs && value?.cards)
    ) {
      setNumber(state31, !1);
      return;
    }
    setNumber(state31, !0);
    const local1521 = text.toLowerCase(),
      timeout = setTimeout(() => {
        (value?.songs ||
          invokeSearchSongs(text)
            .then((arg1548) => {
              (setOverride(local1521, "songs", arg1548),
                local1507().trim().toLowerCase() === local1521 &&
                  (setNumber(state28, arg1548, !0),
                  setNumber(state33, text, !0),
                  setNumber(state31, !1),
                  prefetchTrack(arg1548[0]?.id)));
            })
            .catch((error) => {
              local1507().trim().toLowerCase() === local1521 &&
                (setNumber(state32, `Ricerca non riuscita: ${error}`),
                setNumber(state31, !1));
            }),
          value?.cards ||
            invokeSearchCards(text)
              .then((arg1550) => {
                (setOverride(local1521, "cards", arg1550),
                  local1507().trim().toLowerCase() === local1521 &&
                    (setNumber(state29, arg1550.artists, !0),
                    setNumber(state30, arg1550.albums, !0)));
              })
              .catch(() => {}));
      }, 120);
    return () => clearTimeout(timeout);
  });
  var local1510 = tplSection2(),
    node241 = siblingNode(childNode(local1510), 2);
  {
    var handler173 = (arg1551) => {
        var node242 = empty(),
          node243 = childNodeNormalized(node242);
        {
          var handler175 = (arg1552) => {
              var local1523 = tplPStatus();
              appendNode(arg1552, local1523);
            },
            handler176 = (arg1553) => {
              var local1524 = tplPStatus2(),
                node244 = firstChildNode(local1524, !0);
              (templateEffect(() => setText(node244, get(state26))),
                appendNode(arg1553, local1524));
            },
            handler177 = (arg1554) => {
              var local1525 = tplDivLinkbar(),
                node245 = childNodeNormalized(local1525),
                node246 = childNode(node245),
                node247 = childNode(node246),
                node248 = firstChildNode(node247, !0),
                node249 = siblingNode(node247),
                node250 = siblingNode(node246, 2),
                node251 = siblingNode(node250, 2);
              {
                var handler179 = (arg1555) => {
                  var local1526 = tplButton8();
                  (eventDirective("click", local1526, saveImportedPlaylist),
                    appendNode(arg1555, local1526));
                };
                ifBlock(node251, (fn) => {
                  get(state25).tracks.length > 1 && fn(handler179);
                });
              }
              var node252 = siblingNode(node245, 2);
              {
                let derived36 = userDerived(
                  () => get(state25).tracks.length === 1,
                );
                TogliDaiPreferitiView(node252, {
                  get tracks() {
                    return get(state25).tracks;
                  },
                  get single() {
                    return get(derived36);
                  },
                });
              }
              (templateEffect(() => {
                (setText(node248, get(state25).name),
                  setText(
                    node249,
                    ` · ${get(state25).tracks.length ?? ""} brani`,
                  ));
              }),
                eventDirective("click", node250, () =>
                  get(state25).tracks.length === 1
                    ? playTrackNow(get(state25).tracks[0])
                    : setQueue(get(state25).tracks, 0),
                ),
                appendNode(arg1554, local1525));
            },
            handler178 = (arg1557) => {
              var local1527 = tplDivLinkbar2(),
                node253 = childNode(local1527),
                node254 = childNode(node253),
                node255 = firstChildNode(node254, !0),
                node256 = siblingNode(node254),
                node257 = siblingNode(node253, 2),
                node258 = firstChildNode(node257, !0);
              (templateEffect(() => {
                (setText(node255, get(state25).name),
                  setText(
                    node256,
                    ` · ${get(state25).wanted.length ?? ""} brani da Spotify, da cercare su YouTube Music`,
                  ),
                  (node257.disabled = store20.active),
                  setText(
                    node258,
                    store20.active
                      ? `${store20.done}/${store20.total}`
                      : "Importa come playlist",
                  ));
              }),
                eventDirective("click", node257, _),
                appendNode(arg1557, local1527));
            };
          ifBlock(node243, (fn) => {
            get(state27)
              ? fn(handler175)
              : get(state26)
                ? fn(handler176, 1)
                : get(state25)?.tracks.length
                  ? fn(handler177, 2)
                  : get(state25)?.wanted.length && fn(handler178, 3);
          });
        }
        appendNode(arg1551, node242);
      },
      handler174 = (arg1559) => {
        var local1528 = tplFragment6(),
          node259 = childNodeNormalized(local1528);
        {
          var handler180 = (arg1560) => {
              var local1530 = tplPStatus3();
              appendNode(arg1560, local1530);
            },
            derived37 = userDerived(() => !local1507().trim()),
            handler181 = (arg1561) => {
              var local1531 = tplPStatus2(),
                node267 = firstChildNode(local1531, !0);
              (templateEffect(() => setText(node267, get(state32))),
                appendNode(arg1561, local1531));
            },
            handler182 = (arg1562) => {
              var local1532 = tplPStatus2(),
                node268 = firstChildNode(local1532);
              (templateEffect(
                (arg1563) =>
                  setText(node268, `Nessun risultato per “${arg1563 ?? ""}”.`),
                [() => local1507().trim()],
              ),
                appendNode(arg1562, local1532));
            };
          ifBlock(node259, (fn) => {
            get(derived37)
              ? fn(handler180)
              : get(state32)
                ? fn(handler181, 1)
                : !get(state31) &&
                  !get(state23) &&
                  !get(state28).length &&
                  !get(state29).length &&
                  !get(state30).length &&
                  !get(state22).length &&
                  fn(handler182, 2);
          });
        }
        var node260 = siblingNode(node259, 2);
        let local1529;
        var node261 = childNode(node260);
        ArtistaView(node261, {
          title: "Artisti",
          get cards() {
            return get(state29);
          },
          get onopen() {
            return arg1535.onopen;
          },
        });
        var node262 = siblingNode(node261, 2);
        {
          var handler183 = (arg1565) => {
            var local1533 = tplH22(),
              node269 = siblingNode(childNodeNormalized(local1533), 2);
            {
              let derived38 = userDerived(() => get(state28).slice(0, 10));
              TogliDaiPreferitiView(node269, {
                get tracks() {
                  return get(derived38);
                },
                single: !0,
              });
            }
            appendNode(arg1565, local1533);
          };
          ifBlock(node262, (fn) => {
            get(state28).length && fn(handler183);
          });
        }
        var node263 = siblingNode(node262, 2);
        ArtistaView(node263, {
          title: "Album",
          get cards() {
            return get(state30);
          },
          get onopen() {
            return arg1535.onopen;
          },
        });
        var node264 = siblingNode(node263, 2);
        {
          var handler184 = (arg1567) => {
            var local1534 = tplH23(),
              node270 = siblingNode(childNodeNormalized(local1534), 2);
            (each(
              node270,
              21,
              () => get(state24),
              (arg1568) => arg1568.title + arg1568.artist,
              (arg1569, arg1570) => {
                var local1535 = tplButtonLyricHit(),
                  node271 = childNode(local1535),
                  node272 = firstChildNode(node271),
                  node273 = siblingNode(node271, 2),
                  node274 = firstChildNode(node273);
                (templateEffect(() => {
                  (setText(node272, `«${get(arg1570).line ?? ""}»`),
                    setText(
                      node274,
                      `${get(arg1570).title ?? ""} · ${get(arg1570).artist ?? ""}`,
                    ));
                }),
                  eventDirective("click", local1535, () =>
                    playFirstMatch(get(arg1570)),
                  ),
                  appendNode(arg1569, local1535));
              },
            ),
              appendNode(arg1567, local1534));
          };
          ifBlock(node264, (fn) => {
            get(state24).length && fn(handler184);
          });
        }
        var node265 = siblingNode(node264, 2);
        {
          var handler185 = (arg1572) => {
            var local1536 = tplH24(),
              node275 = childNodeNormalized(local1536),
              node276 = siblingNode(childNode(node275));
            {
              var handler187 = (arg1573) => {
                var local1537 = tplSpanDots();
                appendNode(arg1573, local1537);
              };
              ifBlock(node276, (fn) => {
                get(state23) && fn(handler187);
              });
            }
            var node277 = siblingNode(node275, 2);
            (TogliDaiPreferitiView(node277, {
              get tracks() {
                return get(state22);
              },
              single: !0,
            }),
              appendNode(arg1572, local1536));
          };
          ifBlock(node265, (fn) => {
            (get(state22).length || (get(state23) && get(state28).length)) &&
              fn(handler185);
          });
        }
        var node266 = siblingNode(node260, 2);
        {
          var handler186 = (arg1576) => {
            var local1538 = tplDivLoading();
            appendNode(arg1576, local1538);
          };
          ifBlock(node266, (fn) => {
            get(state31) && !get(state28).length && fn(handler186);
          });
        }
        (templateEffect(
          (stale) =>
            (local1529 = setClass(
              node260,
              1,
              "results svelte-1387u27",
              null,
              local1529,
              {
                stale: stale,
              },
            )),
          [
            () =>
              get(state31) &&
              get(state33) &&
              get(state33) !== local1507().trim(),
          ],
        ),
          appendNode(arg1559, local1528));
      };
    ifBlock(node241, (fn) => {
      get(derived35) ? fn(handler173) : fn(handler174, -1);
    });
  }
  (appendNode(arg1534, local1510), pop());
}
delegateEvents(["click"]);
var tplImg2 = template(
    '<img alt="" draggable="false" class="svelte-1dh414n"/>',
  ),
  tplButtonRound = template(
    '<button class="round svelte-1dh414n" aria-label="Opzioni"><!></button>',
  ),
  tplButtonRound2 = template(
    '<button class="round svelte-1dh414n" aria-label="Scarica tutti i brani per ascolto offline" title="Scarica tutti i brani"><!></button>',
  ),
  tplInputFilter = template(
    '<input class="filter svelte-1dh414n" placeholder="Cerca qui" spellcheck="false"/>',
  ),
  tplDivSelection = template(
    '<div class="selection svelte-1dh414n"><span class="svelte-1dh414n"> </span> <button class="svelte-1dh414n"> </button> <button class="primary svelte-1dh414n">Azioni</button> <button class="svelte-1dh414n">Fine</button></div>',
  ),
  tplPHint = template(
    '<p class="hint svelte-1dh414n">Trascina i brani per cambiarne l’ordine.</p>',
  ),
  tplPEmpty3 = template('<p class="empty svelte-1dh414n"> </p>'),
  tplSection3 = template(
    '<section><header class="svelte-1dh414n"><div><!></div> <div class="info svelte-1dh414n"><h1 class="svelte-1dh414n"> </h1> <p class="svelte-1dh414n"> </p> <div class="actions svelte-1dh414n"><button class="play svelte-1dh414n" aria-label="Riproduci"><!></button> <button class="round svelte-1dh414n" aria-label="Riproduci in casuale"><!></button> <!> <!> <!></div></div></header> <!> <!></section>',
  );
function FineSelezioneView(node543, arg1581) {
  push(arg1581, !0);
  let local1539 = prop(arg1581, "subtitle", 3, ""),
    local1540 = prop(arg1581, "cover", 3, ""),
    local1541 = prop(arg1581, "customCover", 3, ""),
    local1542 = prop(arg1581, "tracks", 19, () => []),
    local1543 = prop(arg1581, "playlistId", 3, null),
    local1544 = prop(arg1581, "empty", 3, ""),
    local1545 = prop(arg1581, "onmore", 3, null),
    state34 = state("");
  userEffect(() => {
    const local1548 = local1541();
    if (!local1548) {
      setNumber(state34, "");
      return;
    }
    toAssetUrl(local1548).then((value) => {
      local1548 === local1541() && setNumber(state34, value, !0);
    });
  });
  let derived39 = userDerived(() =>
      local1542().reduce(
        (arg1583, arg1584) => arg1583 + (arg1584.duration || 0),
        0,
      ),
    ),
    derived40 = userDerived(
      () =>
        get(state34) ||
        local1540() ||
        local1542().find((item) => item.thumbnail)?.thumbnail,
    ),
    derived41 = userDerived(() => {
      if (local1540() || get(state34)) return [];
      const set = new Set(),
        items = [];
      for (const local1551 of local1542())
        if (
          (local1551.thumbnail &&
            !set.has(local1551.thumbnail) &&
            (set.add(local1551.thumbnail), items.push(local1551.thumbnail)),
          items.length === 4)
        )
          break;
      return items.length === 4 ? items : [];
    }),
    _ = state(""),
    derived42 = userDerived(() => {
      const filtered = get(_).toLowerCase().split(/\s+/).filter(Boolean);
      return filtered.length
        ? local1542().filter((item) =>
            filtered.every((arg1587) =>
              `${item.title} ${item.artist} ${item.album}`
                .toLowerCase()
                .includes(arg1587),
            ),
          )
        : local1542();
    }),
    derived43 = userDerived(() =>
      local1543() && !get(_).trim()
        ? (arg1588, arg1589) => movePlaylistTrack(local1543(), arg1588, arg1589)
        : null,
    ),
    state35 = state(!1),
    state36 = state(storeSource([]));
  function exitSelectionMode() {
    (setNumber(state35, !1), setNumber(state36, [], !0));
  }
  function openDownloadSelectionMenu(arg1590) {
    const local1553 = countDownloads(local1542()),
      items = [
        ...(local1542().length > 1
          ? [
              {
                label: get(state35) ? "Fine selezione" : "Seleziona brani",
                action: () =>
                  get(state35) ? exitSelectionMode() : setNumber(state35, !0),
              },
            ]
          : []),
        ...(local1553
          ? [
              {
                label: `Rimuovi download (${local1553})`,
                danger: !0,
                action: () => removeDownloads(local1542()),
              },
            ]
          : []),
      ];
    local1545()
      ? local1545()(arg1590, items.length ? [...items, "separator"] : [])
      : items.length && openContextMenu(arg1590, items);
  }
  function toggleSelectAll() {
    setNumber(
      state36,
      get(state36).length === get(derived42).length ? [] : [...get(derived42)],
      !0,
    );
  }
  function openSelectionMenu(arg1591) {
    if (!get(state36).length) return;
    const items = [...get(state36)];
    openContextMenu(arg1591, [
      {
        label: "Aggiungi alla coda",
        action: () => {
          (items.forEach(appendToQueue),
            showToast(`${items.length} brani in coda`),
            exitSelectionMode());
        },
      },
      {
        label: "Aggiungi a playlist",
        items: [
          {
            label: "Nuova playlist…",
            action: async () => {
              const input = await promptInput("Nuova playlist", "", "Crea");
              if (input) {
                const playlist = createPlaylist(input, items);
                (showToast(`Creata ${playlist.name}`), exitSelectionMode());
              }
            },
          },
          ...store1.playlists
            .filter((item) => item.id !== local1543())
            .map((item) => ({
              label: item.name,
              action: () => {
                (showToast(
                  `${addTracksToPlaylist(item.id, items)} brani aggiunti a ${item.name}`,
                ),
                  exitSelectionMode());
              },
            })),
        ],
      },
      {
        label: "Scarica per ascolto offline",
        action: () => {
          (queueDownloads(
            items.filter((item) => !item.id.startsWith("local_")),
          ),
            exitSelectionMode());
        },
      },
      ...(countDownloads(items)
        ? [
            {
              label: "Rimuovi download",
              action: async () => {
                (await removeDownloads(items)) && exitSelectionMode();
              },
            },
          ]
        : []),
      ...(local1543()
        ? [
            "separator",
            {
              label: `Rimuovi ${items.length} brani dalla playlist`,
              danger: !0,
              action: async () => {
                (await confirmDialog(
                  `Rimuovere ${items.length} brani da questa playlist?`,
                  "Rimuovi",
                )) &&
                  (removeTracksFromPlaylist(local1543(), items),
                  exitSelectionMode());
              },
            },
          ]
        : []),
    ]);
  }
  function formatMinutes(arg1595) {
    const local1558 = Math.round(arg1595 / 60);
    return local1558 < 60
      ? `${local1558} min`
      : `${Math.floor(local1558 / 60)} h ${String(local1558 % 60).padStart(2, "0")} min`;
  }
  function shuffleAndPlay() {
    (store11.shuffle || toggleShuffle(),
      setQueue(local1542(), Math.floor(Math.random() * local1542().length)));
  }
  var local1546 = tplSection3(),
    node278 = childNode(local1546),
    node279 = childNode(node278);
  let local1547;
  var node280 = childNode(node279);
  {
    var handler188 = (arg1596) => {
        var node296 = empty(),
          node297 = childNodeNormalized(node296);
        (each(
          node297,
          17,
          () => get(derived41),
          eachIndex,
          (arg1597, arg1598) => {
            CoverImageView(arg1597, {
              get url() {
                return get(arg1598);
              },
              size: 100,
              lazy: !1,
            });
          },
        ),
          appendNode(arg1596, node296));
      },
      handler189 = (arg1599) => {
        var local1559 = tplImg2();
        (templateEffect(() =>
          setAttributeCached(local1559, "src", get(state34)),
        ),
          appendNode(arg1599, local1559));
      },
      handler190 = (arg1600) => {
        CoverImageView(arg1600, {
          get url() {
            return get(derived40);
          },
          size: 200,
          lazy: !1,
        });
      };
    ifBlock(node280, (fn) => {
      get(derived41).length
        ? fn(handler188)
        : get(state34)
          ? fn(handler189, 1)
          : fn(handler190, -1);
    });
  }
  var node281 = siblingNode(node279, 2),
    node282 = childNode(node281),
    node283 = firstChildNode(node282, !0),
    node284 = siblingNode(node282, 2),
    node285 = firstChildNode(node284),
    node286 = siblingNode(node284, 2),
    node287 = childNode(node286),
    node288 = childNode(node287);
  IconView(node288, {
    name: "play",
    size: 22,
    filled: !0,
  });
  var node289 = siblingNode(node287, 2),
    node290 = childNode(node289);
  IconView(node290, {
    name: "shuffle",
    size: 20,
  });
  var node291 = siblingNode(node289, 2);
  {
    var handler191 = (arg1602) => {
      var local1560 = tplButtonRound(),
        node298 = childNode(local1560);
      (IconView(node298, {
        name: "more",
        size: 22,
      }),
        eventDirective("click", local1560, openDownloadSelectionMenu),
        appendNode(arg1602, local1560));
    };
    ifBlock(node291, (fn) => {
      (local1545() || local1542().length > 1) && fn(handler191);
    });
  }
  var node292 = siblingNode(node291, 2);
  {
    var handler192 = (arg1604) => {
        var local1561 = tplButtonRound2(),
          node299 = childNode(local1561);
        (IconView(node299, {
          name: "download",
          size: 20,
        }),
          eventDirective("click", local1561, () => queueDownloads(local1542())),
          appendNode(arg1604, local1561));
      },
      derived44 = userDerived(() =>
        local1542().some((item) => !item.id.startsWith("local_")),
      );
    ifBlock(node292, (fn) => {
      get(derived44) && fn(handler192);
    });
  }
  var node293 = siblingNode(node292, 2);
  {
    var handler193 = (arg1607) => {
      var local1562 = tplInputFilter();
      (bindValue(
        local1562,
        () => get(_),
        (arg1608) => setNumber(_, arg1608),
      ),
        appendNode(arg1607, local1562));
    };
    ifBlock(node293, (fn) => {
      local1542().length > 0 && fn(handler193);
    });
  }
  var node294 = siblingNode(node278, 2);
  {
    var handler194 = (arg1610) => {
        var local1563 = tplDivSelection(),
          node300 = childNode(local1563),
          node301 = firstChildNode(node300, !0),
          node302 = siblingNode(node300, 2),
          node303 = firstChildNode(node302, !0),
          node304 = siblingNode(node302, 2),
          node305 = siblingNode(node304, 2);
        (templateEffect(() => {
          (setText(
            node301,
            get(state36).length
              ? `${get(state36).length} selezionati`
              : "Tocca i brani da selezionare",
          ),
            setText(
              node303,
              get(state36).length === get(derived42).length
                ? "Deseleziona tutti"
                : "Seleziona tutti",
            ),
            (node304.disabled = !get(state36).length));
        }),
          eventDirective("click", node302, toggleSelectAll),
          eventDirective("click", node304, openSelectionMenu),
          eventDirective("click", node305, exitSelectionMode),
          appendNode(arg1610, local1563));
      },
      handler195 = (arg1611) => {
        var local1564 = tplPHint();
        appendNode(arg1611, local1564);
      };
    ifBlock(node294, (fn) => {
      get(state35)
        ? fn(handler194)
        : get(derived43) && local1542().length > 1 && fn(handler195, 1);
    });
  }
  var node295 = siblingNode(node294, 2);
  {
    var handler196 = (arg1613) => {
        TogliDaiPreferitiView(arg1613, {
          get tracks() {
            return get(derived42);
          },
          get playlistId() {
            return local1543();
          },
          get reorder() {
            return get(derived43);
          },
          get selecting() {
            return get(state35);
          },
          get selected() {
            return get(state36);
          },
          set selected(arg1614) {
            setNumber(state36, arg1614, !0);
          },
        });
      },
      handler197 = (arg1615) => {
        var local1565 = tplPEmpty3(),
          node306 = firstChildNode(local1565, !0);
        (templateEffect(() => setText(node306, local1544())),
          appendNode(arg1615, local1565));
      };
    ifBlock(node295, (fn) => {
      local1542().length ? fn(handler196) : fn(handler197, -1);
    });
  }
  (templateEffect(
    (arg1617) => {
      ((local1547 = setClass(
        node279,
        1,
        "art svelte-1dh414n",
        null,
        local1547,
        {
          grid: get(derived41).length,
        },
      )),
        setText(node283, arg1581.title),
        setText(
          node285,
          `${local1539() ? `${local1539()} · ` : ""}${local1542().length ?? ""} brani${arg1617 ?? ""}`,
        ),
        (node287.disabled = !local1542().length),
        (node289.disabled = !local1542().length));
    },
    [() => (get(derived39) ? ` · ${formatMinutes(get(derived39))}` : "")],
  ),
    eventDirective("click", node287, () => setQueue(local1542(), 0)),
    eventDirective("click", node289, shuffleAndPlay),
    appendNode(node543, local1546),
    pop());
}
delegateEvents(["click"]);
var tplH1 = template(
    '<h1 translate="no" class="svelte-mymdd6"> </h1> <span class="tools svelte-mymdd6"><button class="import svelte-mymdd6"><!> Cartella</button></span>',
    1,
  ),
  tplH12 = template(
    '<h1 class="svelte-mymdd6">Playlist</h1> <span class="tools svelte-mymdd6"><button class="import svelte-mymdd6"><!> Nuova cartella</button> <button class="import svelte-mymdd6"><!> </button></span>',
    1,
  ),
  tplLi2 = template("<li> </li>"),
  tplDetailsMissing = template(
    '<details class="missing svelte-mymdd6"><summary class="svelte-mymdd6"> </summary> <ul class="svelte-mymdd6"></ul></details>',
  ),
  tplButtonSmartCard = template(
    '<button class="smart-card svelte-mymdd6"><span class="smart-ico svelte-mymdd6"><!></span> <span class="smart-text svelte-mymdd6"><b translate="no" class="svelte-mymdd6"> </b><small class="svelte-mymdd6"> </small></span></button>',
  ),
  tplDivSmart = template('<div class="smart svelte-mymdd6"></div>'),
  tplPHint2 = template(
    '<p class="hint svelte-mymdd6">Si aggiornano da sole: più ascoltati del mese, preferiti dimenticati, scoperti di recente, un artista, un tag, ascolti notturni.</p>',
  ),
  tplButton9 = template(
    '<button class="svelte-mymdd6"> <small class="svelte-mymdd6"> </small></button>',
  ),
  tplDivTags = template('<div class="tags svelte-mymdd6"></div>'),
  tplDivSub = template(
    '<div class="sub svelte-mymdd6"><h2 class="svelte-mymdd6">Intelligenti</h2><button class="small svelte-mymdd6"><!> Nuova</button></div> <!> <!> <div class="sub svelte-mymdd6"><h2 class="svelte-mymdd6">Le tue playlist</h2></div>',
    1,
  ),
  tplButtonCard = template(
    '<button class="card svelte-mymdd6"><span class="art folder svelte-mymdd6"><!><span class="badge svelte-mymdd6"><!></span></span> <span class="name svelte-mymdd6" translate="no"> </span> <span class="count svelte-mymdd6"> </span></button>',
  ),
  tplImg3 = template('<img alt="" draggable="false" class="svelte-mymdd6"/>'),
  tplButtonCard2 = template(
    '<button class="card svelte-mymdd6"><span class="art svelte-mymdd6"><!></span> <span class="name svelte-mymdd6" translate="no"> </span> <span class="count svelte-mymdd6"> </span></button>',
  ),
  tplPHint3 = template(
    '<p class="hint svelte-mymdd6">Cartella vuota: dal menu ⋯ di una playlist scegli «Sposta in cartella».</p>',
  ),
  tplSection4 = template(
    '<section><header class="svelte-mymdd6"><!></header> <!> <!> <div class="grid svelte-mymdd6"><button class="card new svelte-mymdd6"><span class="art svelte-mymdd6"><!></span> <span class="name svelte-mymdd6">Nuova playlist</span></button> <!> <!></div> <!></section>',
  );
function NuovaPlaylistView(arg1618, arg1619) {
  push(arg1619, !0);
  let local1566 = prop(arg1619, "folderId", 3, null),
    derived45 = userDerived(() =>
      local1566() ? handler54(local1566()) : null,
    ),
    derived46 = userDerived(
      () => new Set(store1.extra.folders.flatMap((item) => item.playlists)),
    ),
    derived47 = userDerived(() =>
      get(derived45)
        ? get(derived45).playlists.map(findPlaylist).filter(Boolean)
        : store1.playlists.filter((item) => !get(derived46).has(item.id)),
    ),
    derived48 = userDerived(() => countTags(store1.extra));
  async function promptPlaylistInFolder() {
    const input = await promptInput("Nuova playlist", "", "Crea");
    if (!input) return;
    const playlist = createPlaylist(input);
    (get(derived45) && togglePlaylistInFolder(playlist.id, get(derived45).id),
      arg1619.onopen(playlist.id));
  }
  async function promptNewFolder() {
    const input = await promptInput("Nuova cartella", "", "Crea");
    input && openRoute(`folder:${createFolder(input).id}`);
  }
  function openFolderMenu(arg1622) {
    openContextMenu(arg1622, [
      {
        label: "Rinomina…",
        action: async () => {
          const input = await promptInput(
            "Rinomina cartella",
            get(derived45).name,
          );
          input && renameFolder(get(derived45).id, input);
        },
      },
      "separator",
      {
        label: "Elimina cartella (le playlist restano)",
        danger: !0,
        action: async () => {
          (await confirmDialog(
            `Eliminare la cartella “${get(derived45).name}”?`,
            "Elimina",
          )) && (deleteFolder(get(derived45).id), openRoute("playlists"));
        },
      },
    ]);
  }
  function openTagMenu(arg1623) {
    openContextMenu(
      arg1623,
      wrappedSections.map((item) =>
        item.kind === "tag"
          ? {
              label: item.label,
              items: get(derived48).length
                ? get(derived48).map((arg1625) => ({
                    label: `#${arg1625.tag} (${arg1625.count})`,
                    action: () =>
                      openRoute(
                        `smart:${
                          createSmartPlaylist(`#${arg1625.tag}`, {
                            kind: "tag",
                            tag: arg1625.tag,
                          }).id
                        }`,
                      ),
                  }))
                : [
                    {
                      label: "Nessun tag: menu ⋯ di un brano › Note e tag",
                      action: () => {},
                    },
                  ],
            }
          : {
              label: item.label,
              action: async () => {
                let config35 = {
                  kind: item.kind,
                  days: 30,
                };
                if (item.kind === "artist") {
                  const input = await promptInput(
                    "Nome dell’artista",
                    "",
                    "Crea",
                  );
                  if (!input) return;
                  config35 = {
                    ...config35,
                    artist: input,
                  };
                }
                openRoute(
                  `smart:${createSmartPlaylist(item.kind === "artist" ? `Tutto ${config35.artist}` : item.label, config35).id}`,
                );
              },
            },
      ),
    );
  }
  function finishImport(arg1626) {
    if (!arg1626) return;
    const { playlist: local1573, missing: local1574 } = arg1626;
    (showToast(
      local1574.length
        ? `Importati ${local1573.tracks.length} brani, ${local1574.length} non trovati`
        : `Importati ${local1573.tracks.length} brani`,
    ),
      arg1619.onopen(local1573.id));
  }
  function openImportMenu(arg1627) {
    openContextMenu(arg1627, [
      {
        label: "Da link o codice…",
        action: async () => {
          const input = await promptInput(
            "Link di playlist, album o set (YouTube, YouTube Music, SoundCloud, Spotify) o codice Onda",
            "",
            "Importa",
          );
          input?.trim() &&
            importFromLink(input)
              .then(finishImport)
              .catch((error) =>
                showToast(
                  `Importazione non riuscita: ${error?.message ?? error}`,
                ),
              );
        },
      },
      {
        label: "Da file (.onda, CSV, TXT, XML, M3U)…",
        action: () => {
          importFromFile()
            .then(finishImport)
            .catch((error) =>
              showToast(
                `Importazione non riuscita: ${error?.message ?? error}`,
              ),
            );
        },
      },
    ]);
  }
  let _ = storeSource({});
  userEffect(() => {
    for (const local1576 of store1.playlists) {
      const cover = local1576.cover;
      cover &&
        _[local1576.id]?.path !== cover &&
        toAssetUrl(cover).then(
          (src) =>
            (_[local1576.id] = {
              path: cover,
              src: src,
            }),
        );
    }
  });
  const handler198 = (arg1631) =>
    arg1631.tracks.find((item) => item.thumbnail)?.thumbnail;
  var local1567 = tplSection4(),
    node307 = childNode(local1567),
    node308 = childNode(node307);
  {
    var handler199 = (arg1633) => {
        var local1578 = tplH1(),
          node318 = childNodeNormalized(local1578),
          node319 = firstChildNode(node318, !0),
          node320 = siblingNode(node318, 2),
          node321 = childNode(node320),
          node322 = childNode(node321);
        (IconView(node322, {
          name: "more",
          size: 18,
        }),
          templateEffect(() => setText(node319, get(derived45).name)),
          eventDirective("click", node321, openFolderMenu),
          appendNode(arg1633, local1578));
      },
      handler200 = (arg1634) => {
        var local1579 = tplH12(),
          node323 = siblingNode(childNodeNormalized(local1579), 2),
          node324 = childNode(node323),
          node325 = childNode(node324);
        IconView(node325, {
          name: "list",
          size: 18,
        });
        var node326 = siblingNode(node324, 2),
          node327 = childNode(node326);
        IconView(node327, {
          name: "import",
          size: 18,
        });
        var node328 = siblingNode(node327, 1, !0);
        (templateEffect(() => {
          ((node326.disabled = store20.active),
            setText(
              node328,
              store20.active ? "Importazione in corso…" : "Importa",
            ));
        }),
          eventDirective("click", node324, promptNewFolder),
          eventDirective("click", node326, openImportMenu),
          appendNode(arg1634, local1579));
      };
    ifBlock(node308, (fn) => {
      get(derived45) ? fn(handler199) : fn(handler200, -1);
    });
  }
  var node309 = siblingNode(node307, 2);
  {
    var handler201 = (arg1636) => {
      var local1580 = tplDetailsMissing(),
        node329 = childNode(local1580),
        node330 = firstChildNode(node329),
        node331 = siblingNode(node329, 2);
      (each(
        node331,
        21,
        () => store20.missing.slice(0, 200),
        eachIndex,
        (arg1637, arg1638) => {
          var local1581 = tplLi2(),
            node332 = firstChildNode(local1581, !0);
          (templateEffect(() => setText(node332, get(arg1638))),
            appendNode(arg1637, local1581));
        },
      ),
        templateEffect(() =>
          setText(
            node330,
            `${store20.missing.length ?? ""} brani dell’ultima importazione non trovati`,
          ),
        ),
        appendNode(arg1636, local1580));
    };
    ifBlock(node309, (fn) => {
      store20.missing.length &&
        !store20.active &&
        !get(derived45) &&
        fn(handler201);
    });
  }
  var node310 = siblingNode(node309, 2);
  {
    var handler202 = (arg1640) => {
      var local1582 = tplDivSub(),
        node333 = childNodeNormalized(local1582),
        node334 = siblingNode(childNode(node333)),
        node335 = childNode(node334);
      IconView(node335, {
        name: "plus",
        size: 15,
      });
      var node336 = siblingNode(node333, 2);
      {
        var handler205 = (arg1641) => {
            var local1583 = tplDivSmart();
            (each(
              local1583,
              21,
              () => store1.extra.smart,
              (arg1642) => arg1642.id,
              (arg1643, arg1644) => {
                var local1584 = tplButtonSmartCard(),
                  node338 = childNode(local1584),
                  node339 = childNode(node338);
                IconView(node339, {
                  name: "shuffle",
                  size: 18,
                });
                var node340 = siblingNode(node338, 2),
                  node341 = childNode(node340),
                  node342 = firstChildNode(node341, !0),
                  node343 = siblingNode(node341),
                  node344 = firstChildNode(node343, !0);
                (templateEffect(
                  (arg1645) => {
                    (setText(node342, get(arg1644).name),
                      setText(node344, arg1645));
                  },
                  [() => handler45(get(arg1644).rule)],
                ),
                  eventDirective("click", local1584, () =>
                    openRoute(`smart:${get(arg1644).id}`),
                  ),
                  appendNode(arg1643, local1584));
              },
            ),
              appendNode(arg1641, local1583));
          },
          handler206 = (arg1646) => {
            var local1585 = tplPHint2();
            appendNode(arg1646, local1585);
          };
        ifBlock(node336, (fn) => {
          store1.extra.smart.length ? fn(handler205) : fn(handler206, -1);
        });
      }
      var node337 = siblingNode(node336, 2);
      {
        var handler207 = (arg1648) => {
          var local1586 = tplDivTags();
          (each(
            local1586,
            21,
            () => get(derived48),
            (arg1649) => arg1649.tag,
            (arg1650, arg1651) => {
              var local1587 = tplButton9(),
                node345 = childNode(local1587),
                node346 = siblingNode(node345),
                node347 = firstChildNode(node346, !0);
              (templateEffect(() => {
                (setText(node345, `#${get(arg1651).tag ?? ""} `),
                  setText(node347, get(arg1651).count));
              }),
                eventDirective("click", local1587, () =>
                  openRoute(`tag:${get(arg1651).tag}`),
                ),
                appendNode(arg1650, local1587));
            },
          ),
            appendNode(arg1648, local1586));
        };
        ifBlock(node337, (fn) => {
          get(derived48).length && fn(handler207);
        });
      }
      (eventDirective("click", node334, openTagMenu),
        appendNode(arg1640, local1582));
    };
    ifBlock(node310, (fn) => {
      get(derived45) || fn(handler202);
    });
  }
  var node311 = siblingNode(node310, 2),
    node312 = childNode(node311),
    node313 = childNode(node312),
    node314 = childNode(node313);
  IconView(node314, {
    name: "plus",
    size: 34,
  });
  var node315 = siblingNode(node312, 2);
  {
    var handler203 = (arg1654) => {
      var node348 = empty(),
        node349 = childNodeNormalized(node348);
      (each(
        node349,
        17,
        () => store1.extra.folders,
        (arg1655) => arg1655.id,
        (arg1656, arg1657) => {
          const derived49 = userDerived(() =>
            get(arg1657).playlists.map(findPlaylist).find(Boolean),
          );
          var local1588 = tplButtonCard(),
            node350 = childNode(local1588),
            node351 = childNode(node350);
          {
            var handler208 = (arg1658) => {
              {
                let derived50 = userDerived(() => handler198(get(derived49)));
                CoverImageView(arg1658, {
                  get url() {
                    return get(derived50);
                  },
                  size: 200,
                });
              }
            };
            ifBlock(node351, (fn) => {
              get(derived49) && fn(handler208);
            });
          }
          var node352 = siblingNode(node351),
            node353 = childNode(node352);
          IconView(node353, {
            name: "list",
            size: 16,
          });
          var node354 = siblingNode(node350, 2),
            node355 = firstChildNode(node354, !0),
            node356 = siblingNode(node354, 2),
            node357 = firstChildNode(node356);
          (templateEffect(() => {
            (setText(node355, get(arg1657).name),
              setText(
                node357,
                `Cartella · ${get(arg1657).playlists.length ?? ""} playlist`,
              ));
          }),
            eventDirective("click", local1588, () =>
              openRoute(`folder:${get(arg1657).id}`),
            ),
            appendNode(arg1656, local1588));
        },
      ),
        appendNode(arg1654, node348));
    };
    ifBlock(node315, (fn) => {
      get(derived45) || fn(handler203);
    });
  }
  var node316 = siblingNode(node315, 2);
  each(
    node316,
    17,
    () => get(derived47),
    (arg1661) => arg1661.id,
    (arg1662, arg1663) => {
      const derived51 = userDerived(() =>
        get(arg1663).cover && _[get(arg1663).id]?.path === get(arg1663).cover
          ? _[get(arg1663).id].src
          : "",
      );
      var local1589 = tplButtonCard2(),
        node358 = childNode(local1589),
        node359 = childNode(node358);
      {
        var handler209 = (arg1664) => {
            var local1590 = tplImg3();
            (templateEffect(() =>
              setAttributeCached(local1590, "src", get(derived51)),
            ),
              appendNode(arg1664, local1590));
          },
          handler210 = (arg1665) => {
            {
              let derived52 = userDerived(() => handler198(get(arg1663)));
              CoverImageView(arg1665, {
                get url() {
                  return get(derived52);
                },
                size: 200,
              });
            }
          };
        ifBlock(node359, (fn) => {
          get(derived51) ? fn(handler209) : fn(handler210, -1);
        });
      }
      var node360 = siblingNode(node358, 2),
        node361 = firstChildNode(node360, !0),
        node362 = siblingNode(node360, 2),
        node363 = firstChildNode(node362);
      (templateEffect(() => {
        (setText(node361, get(arg1663).name),
          setText(node363, `${get(arg1663).tracks.length ?? ""} brani`));
      }),
        eventDirective("click", local1589, () =>
          arg1619.onopen(get(arg1663).id),
        ),
        appendNode(arg1662, local1589));
    },
  );
  var node317 = siblingNode(node311, 2);
  {
    var handler204 = (arg1667) => {
      var local1591 = tplPHint3();
      appendNode(arg1667, local1591);
    };
    ifBlock(node317, (fn) => {
      get(derived45) && !get(derived47).length && fn(handler204);
    });
  }
  (eventDirective("click", node312, promptPlaylistInFolder),
    appendNode(arg1618, local1567),
    pop());
}
delegateEvents(["click"]);
const constantOndaSyncFolder = "onda-sync-folder",
  constantOndaSyncApplied = "onda-sync-applied",
  handler82 = (arg1669) => {
    try {
      return globalThis.localStorage?.getItem(arg1669) ?? "";
    } catch {
      return "";
    }
  },
  handler83 = (arg1670, result) => {
    try {
      globalThis.localStorage?.setItem(arg1670, result);
    } catch {}
  },
  store21 = storeSource({
    folder: handler82(constantOndaSyncFolder),
    busy: !1,
    status: "",
    last: 0,
  });
let lastSyncVersion = -1,
  lastSyncTime = 0;
async function chooseSyncFolder() {
  const result = await handler11();
  return result
    ? ((store21.folder = result),
      handler83(constantOndaSyncFolder, result),
      (lastSyncVersion = -1),
      await pullSyncFile(),
      !0)
    : !1;
}
function clearSyncFolder() {
  ((store21.folder = ""),
    (store21.status = ""),
    handler83(constantOndaSyncFolder, ""));
}
async function pullSyncFile() {
  if (!(!isTauri || !store21.folder || store21.busy || !store1.ready)) {
    store21.busy = !0;
    try {
      const result = await handler13(store21.folder);
      if (result?.content) {
        const data = JSON.parse(result.content),
          local1595 = Number(handler82(constantOndaSyncApplied)) || 0;
        if (data?.format === "onda-sync" && Number(data.at) > local1595) {
          const local1596 = handler51() === lastSyncVersion,
            local1597 = importSyncFile(data);
          (local1596 && (lastSyncVersion = handler51()),
            handler83(constantOndaSyncApplied, String(data.at)),
            (local1597.playlists || local1597.favorites) &&
              showToast(
                `Sincronizzato con l’iPhone: ${local1597.playlists} playlist, ${local1597.favorites} preferiti`,
              ));
        }
      }
      if (
        handler51() !== lastSyncVersion ||
        Date.now() - lastSyncTime > 30 * 6e4
      ) {
        const stats = await loadStats(!0),
          local1599 = handler51();
        (await handler12(
          store21.folder,
          JSON.stringify(exportSyncFile(snapshot(stats), null)),
        ),
          (lastSyncVersion = local1599),
          (lastSyncTime = Date.now()));
      }
      ((store21.last = Date.now()), (store21.status = ""));
    } catch (local1600) {
      store21.status = String(local1600?.message ?? local1600);
    } finally {
      store21.busy = !1;
    }
  }
}
typeof window < "u" &&
  isTauri &&
  (setTimeout(pullSyncFile, 15e3),
  setInterval(pullSyncFile, 2 * 6e4),
  window.addEventListener("focus", () => {
    Date.now() - store21.last > 3e4 && pullSyncFile();
  }));
const themes = [
    {
      id: "dark",
      label: "Scuro",
      base: "#050506",
    },
    {
      id: "light",
      label: "Chiaro",
      base: "#f4f4f6",
    },
    {
      id: "oled",
      label: "Nero",
      base: "#000000",
    },
    {
      id: "midnight",
      label: "Notte",
      base: "#070b16",
    },
  ],
  handler84 = (arg1672) =>
    themes.some((item) => item.id === arg1672) ? arg1672 : "dark",
  store22 = storeSource({
    mode: handler84(globalThis.localStorage?.getItem("onda-theme") ?? "dark"),
  });
function applyTheme(arg1674) {
  ((store22.mode = arg1674),
    (document.documentElement.dataset.theme = arg1674),
    (document.documentElement.style.background = themes.find(
      (item) => item.id === arg1674,
    ).base),
    globalThis.localStorage?.setItem("onda-theme", arg1674));
}
function setTheme(arg1676) {
  if (((arg1676 = handler84(arg1676)), arg1676 === store22.mode)) return;
  const local1601 =
    globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.motion === "reduced";
  if (!document.startViewTransition || local1601) return applyTheme(arg1676);
  document.startViewTransition(() => applyTheme(arg1676));
}
typeof document < "u" &&
  (document.documentElement.dataset.theme = store22.mode);
const store23 = storeSource({
  enabled: globalThis.localStorage?.getItem("onda-discord") !== "off",
});
function setDiscordPresence(enabled) {
  ((store23.enabled = enabled),
    globalThis.localStorage?.setItem("onda-discord", enabled ? "on" : "off"),
    invokeDiscordUpdate());
}
async function invokeDiscordUpdate() {
  if (!isTauri) return;
  const local1602 = store11.queue[store11.index],
    { invoke: local1603 } = await handler2(async () => {
      const { invoke: local1604 } = await import("./tauri-core.js");
      return {
        invoke: local1604,
      };
    }, []);
  local1603("discord_update", {
    presence: {
      enabled: store23.enabled,
      playing: store11.playing && !store11.loading,
      id: local1602?.id ?? "",
      title: local1602?.title ?? "",
      artist: local1602?.artist ?? "",
      album: local1602?.album ?? "",
      thumbnail: local1602?.thumbnail ?? "",
      artist_id: local1602?.artist_id ?? local1602?.artists?.[0]?.id ?? "",
      position: store11.position,
      duration: store11.duration || local1602?.duration || 0,
    },
  }).catch(() => {});
}
if (typeof window < "u") {
  let local1605 = 0;
  effectRoot(() => {
    (userEffect(() => {
      (store11.index, store11.playing, store11.loading, invokeDiscordUpdate());
    }),
      userEffect(() => {
        const position = store11.position;
        (Math.abs(position - local1605) > 3 && invokeDiscordUpdate(),
          (local1605 = position));
      }));
  });
}
const constantOndaOnboarded = "onda-onboarded",
  onboarded = (() => {
    try {
      return globalThis.localStorage?.getItem(constantOndaOnboarded) === "1";
    } catch {
      return !0;
    }
  })(),
  store24 = storeSource({
    open: !onboarded,
    step: 0,
  });
function finishOnboarding() {
  store24.open = !1;
  try {
    globalThis.localStorage?.setItem(constantOndaOnboarded, "1");
  } catch {}
}
function openOnboarding(arg1678 = 0) {
  ((store24.step = arg1678), (store24.open = !0));
}
const config10 = {
    width: 470,
    height: 58,
  },
  config11 = {
    width: 560,
    height: 190,
  },
  panelAnimationMs = 340,
  store25 = storeSource({
    on: !1,
    expanded: !1,
    anchor: "top",
    lyrics: !0,
  });
let windowState = null,
  isUpdatingWindow = !1,
  panelOffset = 0;
const windowBackgroundColor = [5, 5, 6, 255],
  transparentColor = [0, 0, 0, 0];
function applyMiniMode(arg1679) {
  typeof document > "u" ||
    (arg1679
      ? (document.documentElement.dataset.mini = "on")
      : delete document.documentElement.dataset.mini);
}
async function loadWindowApi() {
  const result = await handler2(
    () => import("./tauri-window.js").then((value) => value.moduleExports),
    __vite__mapDeps([0, 1, 2]),
  );
  return {
    ...result,
    win: result.getCurrentWindow(),
  };
}
async function setWindowBackground(arg1681) {
  const { win: local1608 } = await loadWindowApi();
  await local1608.setBackgroundColor(arg1681).catch(() => {});
  const { getCurrentWebview: local1609 } = await handler2(
    async () => {
      const { getCurrentWebview: local1610 } =
        await import("./tauri-webview.js");
      return {
        getCurrentWebview: local1610,
      };
    },
    __vite__mapDeps([3, 0, 1, 2]),
  );
  await local1609()
    .setBackgroundColor(arg1681)
    .catch(() => {});
}
const handler85 = (arg1682) =>
  new Promise((resolve) => setTimeout(resolve, arg1682));
async function setMiniPlayer(arg1684) {
  if (!(arg1684 === store25.on || isUpdatingWindow)) {
    if (!isTauri) {
      ((store25.on = arg1684), (store25.expanded = !1), applyMiniMode(arg1684));
      return;
    }
    isUpdatingWindow = !0;
    try {
      const {
        win: local1611,
        LogicalSize: local1612,
        PhysicalPosition: local1613,
        PhysicalSize: local1614,
      } = await loadWindowApi();
      arg1684
        ? ((windowState = {
            size: await local1611.innerSize(),
            position: await local1611.outerPosition(),
            maximized: await local1611.isMaximized(),
          }),
          windowState.maximized && (await local1611.unmaximize()),
          applyMiniMode(!0),
          await setWindowBackground(transparentColor),
          (store25.on = !0),
          (store25.expanded = !1),
          (store25.anchor = "top"),
          (panelOffset = 0),
          await local1611.setShadow(!1).catch(() => {}),
          await local1611.setMinSize(
            new local1612(config10.width, config10.height),
          ),
          await local1611.setSize(
            new local1612(config10.width, config10.height),
          ),
          await local1611.setAlwaysOnTop(!0))
        : ((store25.expanded = !1),
          await local1611.setAlwaysOnTop(!1),
          await local1611.setShadow(!0).catch(() => {}),
          await local1611.setMinSize(new local1612(940, 600)),
          windowState
            ? (await local1611.setSize(
                new local1614(windowState.size.width, windowState.size.height),
              ),
              await local1611.setPosition(
                new local1613(windowState.position.x, windowState.position.y),
              ),
              windowState.maximized && (await local1611.toggleMaximize()))
            : await local1611.setSize(new local1612(1360, 900)),
          await setWindowBackground(windowBackgroundColor),
          (store25.on = !1),
          applyMiniMode(!1));
    } finally {
      isUpdatingWindow = !1;
    }
  }
}
const handler86 = () => setMiniPlayer(!store25.on);
let windowUpdateChain = Promise.resolve(),
  isMiniExpanded = !1;
function expandMiniPlayer(expanded) {
  return (
    (isMiniExpanded = expanded),
    (windowUpdateChain = windowUpdateChain
      .then(async () => {
        if (
          !store25.on ||
          isMiniExpanded !== expanded ||
          store25.expanded === expanded
        )
          return;
        if (!isTauri) {
          store25.expanded = expanded;
          return;
        }
        const {
            win: local1615,
            LogicalSize: local1616,
            PhysicalPosition: local1617,
            currentMonitor: local1618,
          } = await loadWindowApi(),
          result = await local1615.scaleFactor();
        if (expanded) {
          const local1620 = await local1615.outerPosition(),
            local1621 = await local1618().catch(() => null),
            local1622 = local1621
              ? local1621.position.y + local1621.size.height
              : 1 / 0;
          ((panelOffset =
            local1620.y + Math.round(config11.height * result) > local1622
              ? Math.round((config11.height - config10.height) * result)
              : 0),
            (store25.anchor = panelOffset ? "bottom" : "top"),
            await local1615.setMinSize(
              new local1616(config10.width, config10.height),
            ),
            await local1615.setSize(
              new local1616(config11.width, config11.height),
            ),
            panelOffset &&
              (await local1615.setPosition(
                new local1617(local1620.x, local1620.y - panelOffset),
              )),
            await handler85(16),
            (store25.expanded = !0));
        } else {
          if (
            ((store25.expanded = !1),
            await handler85(panelAnimationMs),
            store25.expanded || !store25.on || isMiniExpanded)
          )
            return;
          const local1623 = await local1615.outerPosition();
          (await local1615.setSize(
            new local1616(config10.width, config10.height),
          ),
            panelOffset &&
              (await local1615.setPosition(
                new local1617(local1623.x, local1623.y + panelOffset),
              )),
            (panelOffset = 0),
            (store25.anchor = "top"));
        }
      })
      .catch(() => {})),
    windowUpdateChain
  );
}
const constant070 = "0.7.0",
  constantOndaBackground = "onda-background";
function isBackgroundEnabled() {
  try {
    return globalThis.localStorage?.getItem(constantOndaBackground) === "on";
  } catch {
    return !1;
  }
}
async function applyWindowShape() {
  const { getCurrentWindow: local1624 } = await handler2(
      async () => {
        const { getCurrentWindow: local1628 } =
          await import("./tauri-window.js").then(
            (value) => value.moduleExports,
          );
        return {
          getCurrentWindow: local1628,
        };
      },
      __vite__mapDeps([0, 1, 2]),
    ),
    local1625 = local1624();
  let local1626 = !1,
    local1627 = !1;
  try {
    const { listen: local1629 } = await handler2(
      async () => {
        const { listen: local1630 } = await import("./tauri-event.js");
        return {
          listen: local1630,
        };
      },
      __vite__mapDeps([2, 1]),
    );
    await local1629("tray", ({ payload: arg1687 }) => {
      arg1687 === "quit" && ((local1627 = !0), local1625.close());
    });
  } catch {}
  return local1625.onCloseRequested(async (event) => {
    if ((event.preventDefault(), !local1626)) {
      if (isBackgroundEnabled() && !local1627) {
        (saveSession(),
          flushLibrarySave().catch(() => {}),
          await local1625.hide());
        return;
      }
      local1626 = !0;
      try {
        if (!(await prepareClose())) return;
        const local1631 = saveSession();
        try {
          if ((await flushLibrarySave(), !local1631))
            throw new Error("Sessione non salvata");
        } catch {
          if (
            !(await confirmDialog(
              "Alcune modifiche non sono state salvate. Chiudere comunque?",
              "Chiudi comunque",
            ))
          )
            return;
        }
        await local1625.destroy();
      } finally {
        ((local1626 = !1), (local1627 = !1));
      }
    }
  });
}
async function onlyChild() {
  if (!(await prepareClose())) return !1;
  const local1632 = saveSession();
  try {
    if ((await flushLibrarySave(), !local1632))
      throw new Error("Sessione non salvata");
  } catch {
    return confirmDialog(
      "Alcune modifiche non sono state salvate. Aggiornare comunque?",
      "Aggiorna comunque",
    );
  }
  return !0;
}
const constantOndaAutoUpdates = "onda-auto-updates",
  constantOndaUpdateSkip = "onda-update-skip",
  handler87 = (arg1689) => {
    try {
      return globalThis.localStorage?.getItem(arg1689);
    } catch {
      return null;
    }
  },
  handler88 = (arg1690, arg1691) => {
    try {
      globalThis.localStorage?.setItem(arg1690, arg1691);
    } catch {}
  },
  store26 = storeSource({
    auto: handler87(constantOndaAutoUpdates) !== "off",
    checking: !1,
    release: null,
    status: "",
    progress: -1,
    error: "",
    hidden: !1,
    background: !1,
    ready: "",
  });
function setAutoUpdates(auto) {
  ((store26.auto = auto),
    handler88(constantOndaAutoUpdates, auto ? "on" : "off"),
    auto && checkForUpdates());
}
async function checkForUpdates({ automatic: arg1693 = !1 } = {}) {
  if (
    !(
      !isTauri ||
      store26.checking ||
      store26.progress >= 0 ||
      store26.background
    ) &&
    !(arg1693 && !store26.auto)
  ) {
    ((store26.checking = !0), (store26.status = "Cerco aggiornamenti…"));
    try {
      const result = await handler16();
      if (
        result &&
        arg1693 &&
        handler87(constantOndaUpdateSkip) === result.version
      ) {
        store26.status = `Onda ${result.version} disponibile (saltata)`;
        return;
      }
      if (
        result &&
        store26.ready &&
        store26.release?.version === result.version
      ) {
        store26.status = `Onda ${result.version} pronta: si installa quando esci da Onda`;
        return;
      }
      ((store26.release = result),
        (store26.error = ""),
        (store26.ready = ""),
        result
          ? ((store26.hidden = !1),
            (store26.status = `Disponibile Onda ${result.version}`),
            store26.auto && result.installable && downloadUpdate(result))
          : (store26.status = "Onda è aggiornata"));
    } catch (local1634) {
      store26.status = String(local1634?.message ?? local1634);
    } finally {
      store26.checking = !1;
    }
  }
}
async function downloadUpdate(result) {
  store26.background = !0;
  try {
    const result = await handler17(snapshot(result));
    if (store26.release?.version !== result.version) return;
    (await handler19(result),
      (store26.ready = result),
      (store26.status = `Onda ${result.version} pronta: si installa quando esci da Onda`));
  } catch (local1636) {
    store26.status = `Disponibile Onda ${result.version} (download automatico non riuscito: ${String(local1636?.message ?? local1636)})`;
  } finally {
    store26.background = !1;
  }
}
async function openUpdatePage() {
  const release = store26.release;
  if (!release || store26.progress >= 0 || store26.background) return;
  if (((store26.error = ""), !release.installable)) {
    try {
      await handler20(release.page_url);
    } catch (local1639) {
      store26.error = String(local1639?.message ?? local1639);
    }
    return;
  }
  store26.progress = 0;
  let local1638 = null;
  try {
    let ready = store26.ready;
    if (!ready) {
      const { listen: local1641 } = await handler2(
        async () => {
          const { listen: local1642 } = await import("./tauri-event.js");
          return {
            listen: local1642,
          };
        },
        __vite__mapDeps([2, 1]),
      );
      ((local1638 = await local1641(
        "update-progress",
        ({ payload: arg1695 }) => {
          store26.progress = Number(arg1695) || 0;
        },
      )),
        (ready = await handler17(snapshot(release))));
    }
    if (((store26.progress = 100), !(await onlyChild()))) {
      store26.progress = -1;
      return;
    }
    await handler18(ready);
  } catch (local1643) {
    ((store26.error = `Aggiornamento non riuscito: ${String(local1643?.message ?? local1643)}`),
      (store26.ready = ""),
      (store26.progress = -1));
  } finally {
    local1638?.();
  }
}
function skipUpdate() {
  (store26.release &&
    handler88(constantOndaUpdateSkip, store26.release.version),
    store26.ready && (handler19("").catch(() => {}), (store26.ready = "")),
    (store26.hidden = !0));
}
typeof window < "u" &&
  isTauri &&
  (setTimeout(
    () =>
      checkForUpdates({
        automatic: !0,
      }),
    1e4,
  ),
  setInterval(
    () =>
      checkForUpdates({
        automatic: !0,
      }),
    6 * 36e5,
  ));
var tplButton10 = template("<button> </button>"),
  tplLabelBand = template(
    '<label class="band svelte-lqmuci"><span class="db svelte-lqmuci"> </span> <input type="range" min="-12" max="12" step="0.5" class="svelte-lqmuci"/> <span class="hz"> </span></label>',
  ),
  tplDivRow = template(
    '<div class="row eq svelte-lqmuci"><div class="presets svelte-lqmuci"></div> <div class="bands svelte-lqmuci"></div></div>',
  ),
  tplSpan4 = template('<span class="svelte-lqmuci"> </span>'),
  tplDivTags2 = template('<div class="tags svelte-lqmuci"></div>'),
  tplDivTags3 = template(
    '<div class="tags svelte-lqmuci" translate="no"><!><!></div>',
  ),
  tplDivHint = template('<div class="hint svelte-lqmuci"> </div>'),
  tplSpan5 = template(
    '<span class="svelte-lqmuci"> <button aria-label="Consiglia di nuovo" class="svelte-lqmuci">×</button></span>',
  ),
  tplDivTags4 = template(
    '<div class="tags removable svelte-lqmuci" translate="no"></div>',
  ),
  tplButtonAction = template(
    '<button class="action svelte-lqmuci"> </button> <button class="action svelte-lqmuci">Disattiva</button>',
    1,
  ),
  tplButtonAction2 = template(
    '<button class="action svelte-lqmuci">Scegli cartella</button>',
  ),
  tplPreLog = template('<pre class="log svelte-lqmuci"> </pre>'),
  tplButtonAction3 = template(
    '<button class="action warn svelte-lqmuci"> </button>',
  ),
  tplSection5 = template(
    '<section><h1 class="svelte-lqmuci">Impostazioni</h1> <div class="columns svelte-lqmuci"><div class="column svelte-lqmuci"><div class="group rise svelte-lqmuci" style="--i:1">Aspetto</div> <div class="card rise svelte-lqmuci" style="--i:2"><div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Lingua</div></div> <div class="segmented svelte-lqmuci" translate="no"><span class="thumb svelte-lqmuci" aria-hidden="true"></span> <!></div></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Tema</div><div class="hint svelte-lqmuci">Scuro, chiaro, nero puro per schermi OLED o blu notte.</div></div> <div class="segmented svelte-lqmuci"><span class="thumb svelte-lqmuci" aria-hidden="true"></span> <!></div></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Riduci animazioni</div><div class="hint svelte-lqmuci">Niente movimenti e dissolvenze nell’interfaccia.</div></div> <button role="switch" aria-label="Riduci animazioni"><span class="svelte-lqmuci"></span></button></div></div> <div class="group rise svelte-lqmuci" style="--i:3">Riproduzione</div> <div class="card rise svelte-lqmuci" style="--i:4"><div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Autoplay</div><div class="hint svelte-lqmuci">A fine coda continua con brani simili.</div></div> <button role="switch" aria-label="Autoplay"><span class="svelte-lqmuci"></span></button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Dissolvenza</div><div class="hint svelte-lqmuci">Il volume sale a inizio brano e scende alla fine. I brani non si sovrappongono.</div></div> <div class="segmented svelte-lqmuci"><span class="thumb svelte-lqmuci" aria-hidden="true"></span> <!></div></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Crossfade</div><div class="hint svelte-lqmuci">Gli ultimi secondi di un brano si sovrappongono all’inizio del successivo.</div></div> <div class="segmented svelte-lqmuci"><span class="thumb svelte-lqmuci" aria-hidden="true"></span> <!></div></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Velocità</div><div class="hint svelte-lqmuci"> </div></div> <div class="segmented svelte-lqmuci"><span class="thumb svelte-lqmuci" aria-hidden="true"></span> <!></div></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Mantieni la tonalità</div><div class="hint svelte-lqmuci">Spento: più veloce = più acuto, come un vinile.</div></div> <button role="switch" aria-label="Mantieni la tonalità"><span class="svelte-lqmuci"></span></button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Volume uniforme</div><div class="hint svelte-lqmuci">Abbassa i brani YouTube più forti del normale (dato di YouTube), così non cambia il volume da un brano all’altro.</div></div> <button role="switch" aria-label="Volume uniforme"><span class="svelte-lqmuci"></span></button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Equalizzatore</div><div class="hint svelte-lqmuci"> </div></div> <button role="switch" aria-label="Equalizzatore"><span class="svelte-lqmuci"></span></button></div> <!> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Riprendi i brani lunghi</div><div class="hint svelte-lqmuci"> </div></div> <button role="switch" aria-label="Riprendi i brani lunghi"><span class="svelte-lqmuci"></span></button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Modalità Scopri</div><div class="hint svelte-lqmuci">La radio automatica propone solo brani mai ascoltati (anche sull’iPhone).</div></div> <button role="switch" aria-label="Modalità Scopri"><span class="svelte-lqmuci"></span></button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Mostra su Discord</div><div class="hint svelte-lqmuci">“Sta ascoltando Onda” nel tuo profilo: brano, artista, copertina e avanzamento. In pausa sparisce.</div></div> <button role="switch" aria-label="Mostra su Discord"><span class="svelte-lqmuci"></span></button></div></div> <div class="group rise svelte-lqmuci" style="--i:5">Finestra e sistema</div> <div class="card rise svelte-lqmuci" style="--i:6"><div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Continua in sottofondo</div><div class="hint svelte-lqmuci">Chiudendo la finestra la musica continua; Onda resta nell’area di notifica. Per uscire: clic destro sull’icona › Esci da Onda.</div></div> <button role="switch" aria-label="Continua in sottofondo"><span class="svelte-lqmuci"></span></button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Avvia all’accesso</div><div class="hint svelte-lqmuci">Onda parte all’accesso, nascosta nell’area di notifica.</div></div> <button role="switch" aria-label="Avvia all’accesso"><span class="svelte-lqmuci"></span></button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Mini-player</div><div class="hint svelte-lqmuci">Una piccola scheda sempre in primo piano. Scorciatoia: clicca e premi la nuova combinazione (Esc annulla).</div></div> <span class="buttons svelte-lqmuci"><button data-shortcut-recorder="" translate="no"> </button> <button class="action svelte-lqmuci">Apri</button></span></div></div></div> <div class="column svelte-lqmuci"><div class="group rise svelte-lqmuci" style="--i:7">Gusti e consigli</div> <div class="card rise svelte-lqmuci" style="--i:8"><div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">I tuoi gusti</div> <div class="hint svelte-lqmuci"> </div> <!> <!> <!></div> <button class="action svelte-lqmuci">Modifica</button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Questionario iniziale</div><div class="hint svelte-lqmuci">Lingua, tema, generi, artisti, brani e abitudini; alla fine aggiorna la playlist “Per te”.</div></div> <button class="action svelte-lqmuci">Rifai</button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Esclusi dalla radio</div> <div class="hint svelte-lqmuci"> </div> <!> <!></div> <button class="action svelte-lqmuci">Azzera</button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Gusti dei consigli</div><div class="hint svelte-lqmuci">Ascolti completi e salti usati per ordinare la radio. Statistiche e Wrapped non cambiano.</div></div> <button class="action svelte-lqmuci">Dimentica</button></div></div> <div class="group rise svelte-lqmuci" style="--i:9">iPhone</div> <div class="card rise svelte-lqmuci" style="--i:10"><div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Sincronizzazione automatica</div> <div class="hint svelte-lqmuci"><!></div></div> <span class="buttons svelte-lqmuci"><!></span></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Sincronizza con l’iPhone</div><div class="hint svelte-lqmuci">File .onda-sync con playlist, preferiti, statistiche, cronologia, note, cartelle e il brano in ascolto. Salvalo dove lo vede l’iPhone (iCloud Drive, OneDrive…), poi sull’iPhone: Libreria › Importa. Importare due volte non raddoppia nulla.</div> <!></div> <span class="buttons svelte-lqmuci"><button class="action svelte-lqmuci"> </button> <button class="action svelte-lqmuci">Importa</button></span></div></div> <div class="group rise svelte-lqmuci" style="--i:9">Dati</div> <div class="card rise svelte-lqmuci" style="--i:10"><div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Backup</div><div class="hint svelte-lqmuci">Playlist, preferiti, tagli, statistiche e preferenze in una cartella a tua scelta. I file audio non sono inclusi.</div></div> <span class="buttons svelte-lqmuci"><button class="action svelte-lqmuci"> </button> <button class="action svelte-lqmuci"> </button></span></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Rapporto errori</div><div class="hint svelte-lqmuci"> </div></div> <button class="action svelte-lqmuci">Copia</button></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Registro audio</div><div class="hint svelte-lqmuci"> </div></div> <span class="buttons svelte-lqmuci"><button class="action svelte-lqmuci"> </button> <button class="action svelte-lqmuci">Copia</button> <button class="action svelte-lqmuci">Svuota</button></span></div> <!> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">yt-dlp</div> <div class="hint svelte-lqmuci"><!> Serve come riserva del motore veloce e per SoundCloud.</div></div> <button> </button></div></div> <div class="group rise svelte-lqmuci" style="--i:11">Informazioni</div> <div class="card rise svelte-lqmuci" style="--i:12"><div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci"> </div><div class="hint svelte-lqmuci">Download offline e file audio locali. La libreria della versione Python è stata importata e non viene modificata.</div></div></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">Aggiornamenti automatici</div> <div class="hint svelte-lqmuci"> </div></div> <span class="buttons svelte-lqmuci"><!> <button class="action svelte-lqmuci"> </button> <button role="switch" aria-label="Aggiornamenti automatici"><span class="svelte-lqmuci"></span></button></span></div> <div class="row svelte-lqmuci"><div><div class="name svelte-lqmuci">La tua libreria</div><div class="hint svelte-lqmuci"> </div></div></div></div></div></div></section>',
  );
function ContinuaView(arg1696, arg1697) {
  push(arg1697, !0);
  let derived53 = userDerived(() =>
      Math.max(0, speedOptions.indexOf(store8.speed)),
    ),
    derived54 = userDerived(() =>
      Math.max(0, crossfadeOptions.indexOf(store8.crossfade)),
    );
  const handler211 = (arg1698) => `${String(arg1698).replace(".", ",")}×`;
  let state37 = state(!1),
    derived55 = userDerived(() => Object.values(store1.extra.remote ?? {}));
  async function syncToPhone() {
    setNumber(state45, "sync");
    try {
      const stats = await loadStats(!0),
        local1660 = currentTrack()
          ? {
              queue: snapshot(
                store11.queue.slice(store11.index, store11.index + 200),
              ),
              index: 0,
              position: store11.position,
            }
          : null,
        local1661 = JSON.stringify(exportSyncFile(snapshot(stats), local1660));
      (await handler9(
        `onda-pc-${new Date().toISOString().slice(0, 10)}.onda-sync`,
        local1661,
      )) && showToast("File salvato: aprilo sull’iPhone da Libreria › Importa");
    } catch (local1662) {
      showToast(`Esportazione non riuscita: ${local1662}`);
    } finally {
      setNumber(state45, "");
    }
  }
  async function syncFromPhone() {
    setNumber(state45, "sync");
    try {
      const result = await handler10();
      if (!result) return;
      const local1664 = importSyncFile(JSON.parse(result));
      showToast(
        `Sincronizzato con l’iPhone: ${local1664.playlists} playlist, ${local1664.favorites} preferiti`,
      );
      const session = local1664.session,
        local1666 = session?.queue?.[session.index];
      local1666 &&
        (await confirmDialog(
          `Continuare «${local1666.title}» da dove eri sull’iPhone?`,
          "Continua",
        )) &&
        setQueue(session.queue, session.index, session.position || 0);
    } catch (local1667) {
      showToast(
        `Importazione non riuscita: ${local1667?.message ?? local1667}`,
      );
    } finally {
      setNumber(state45, "");
    }
  }
  let state38 = state(null),
    state39 = state("");
  handler14()
    .then((value) => setNumber(state38, value, !0))
    .catch((error) => setNumber(state39, String(error?.message ?? error), !0));
  async function updateYtdlp() {
    setNumber(state45, "ytdlp");
    try {
      const result = await handler15();
      (showToast(result || "yt-dlp aggiornato"),
        setNumber(state38, await handler14(), !0));
    } catch (local1669) {
      showToast(`Aggiornamento non riuscito: ${local1669}`);
    } finally {
      setNumber(state45, "");
    }
  }
  async function copyAudioLog() {
    try {
      (await navigator.clipboard.writeText(
        store13.lines.join(`
`),
      ),
        showToast("Registro copiato"));
    } catch (local1670) {
      showToast(`Copia non riuscita: ${local1670}`);
    }
  }
  let _ = userDerived(() =>
    Math.max(
      0,
      languages.findIndex((item) => item.id === store16.value),
    ),
  );
  const items = [0, 3, 6, 10];
  let derived56 = userDerived(() =>
      Math.max(
        0,
        themes.findIndex((item) => item.id === store22.mode),
      ),
    ),
    derived57 = userDerived(() => Math.max(0, items.indexOf(store11.fade))),
    state40 = state(
      storeSource({
        genres: getLikedGenres(),
        artists: getLikedArtists(),
        songs: getLikedSongs(),
      }),
    );
  userEffect(() => {
    store24.open ||
      setNumber(
        state40,
        {
          genres: getLikedGenres(),
          artists: getLikedArtists(),
          songs: getLikedSongs(),
        },
        !0,
      );
  });
  let state41 = state(!1);
  function onShortcutRecorderKey(event) {
    if (!get(state41)) return;
    if (
      (event.preventDefault(), event.stopPropagation(), event.key === "Escape")
    ) {
      setNumber(state41, !1);
      return;
    }
    const local1671 = formatShortcut(event);
    if (local1671) {
      if (!/^(Ctrl|Alt|Win)\+/.test(local1671)) {
        showToast("Usa almeno Ctrl o Alt nella combinazione");
        return;
      }
      (setMiniShortcut(local1671),
        setNumber(state41, !1),
        showToast(`Mini-player: ${local1671}`));
    }
  }
  let state42 = state(!1),
    state43 = state(!1);
  handler30().then((value) => setNumber(state42, value, !0));
  async function toggleAutostart() {
    setNumber(state43, !0);
    try {
      (await handler31(!get(state42)),
        setNumber(state42, !get(state42)),
        showToast(
          get(state42)
            ? "Onda partirà all’accesso, nell’area di notifica"
            : "Avvio automatico disattivato",
        ));
    } catch (local1672) {
      showToast(`Non riuscito: ${local1672}`);
    } finally {
      setNumber(state43, !1);
    }
  }
  let state44 = state(storeSource(listBlocked()));
  const handler212 = () => setNumber(state44, listBlocked(), !0);
  async function resetTaste() {
    (clearBlockedTracks(),
      handler212(),
      showToast("Esclusioni dei consigli azzerate"));
  }
  async function resetTasteConfirm() {
    (await confirmDialog(
      "Dimenticare ascolti e salti usati per i consigli? Statistiche e Wrapped restano.",
      "Azzera",
    )) && (clearTaste(), showToast("Gusti dei consigli azzerati"));
  }
  function collectOndaStorage() {
    const config36 = {};
    try {
      for (let local1673 = 0; local1673 < localStorage.length; local1673++) {
        const local1674 = localStorage.key(local1673);
        local1674?.startsWith("onda-") &&
          (config36[local1674] = localStorage.getItem(local1674));
      }
    } catch {}
    return config36;
  }
  let state45 = state("");
  async function createBackup() {
    setNumber(state45, "backup");
    try {
      await flushLibrarySave();
      const result = await handler28(collectOndaStorage());
      result && showToast(`Backup creato in ${result}`);
    } catch (local1676) {
      showToast(`Backup non riuscito: ${local1676}`);
    } finally {
      setNumber(state45, "");
    }
  }
  async function restoreBackup() {
    if (
      await confirmDialog(
        "Ripristinare un backup? Playlist, preferiti e statistiche attuali verranno sostituiti (una copia resta nella cartella dati, in “prima-del-ripristino”).",
        "Scegli backup",
      )
    ) {
      setNumber(state45, "restore");
      try {
        await flushLibrarySave();
        const result = await handler29();
        if (!result) return;
        try {
          for (const [local1678, local1679] of Object.entries(
            result.settings ?? {},
          ))
            local1678.startsWith("onda-") &&
              local1678 !== "onda-session" &&
              typeof local1679 == "string" &&
              localStorage.setItem(local1678, local1679);
        } catch {}
        location.reload();
      } catch (local1680) {
        showToast(`Ripristino non riuscito: ${local1680}`);
      } finally {
        setNumber(state45, "");
      }
    }
  }
  async function copyErrorReport() {
    try {
      (await navigator.clipboard.writeText(buildErrorReport(constant070)),
        showToast("Rapporto copiato negli appunti"));
    } catch (local1681) {
      showToast(`Copia non riuscita: ${local1681}`);
    }
  }
  var local1645 = tplSection5(),
    node364 = siblingNode(childNode(local1645), 2),
    node365 = childNode(node364),
    node366 = siblingNode(childNode(node365), 2),
    node367 = childNode(node366),
    node368 = siblingNode(childNode(node367), 2),
    node369 = siblingNode(childNode(node368), 2);
  each(
    node369,
    17,
    () => languages,
    eachIndex,
    (arg1705, arg1706) => {
      var local1682 = tplButton10();
      let local1683;
      var node500 = firstChildNode(local1682, !0);
      (templateEffect(() => {
        ((local1683 = setClass(local1682, 1, "svelte-lqmuci", null, local1683, {
          on: store16.value === get(arg1706).id,
        })),
          setText(node500, get(arg1706).label));
      }),
        eventDirective("click", local1682, () => setLanguage(get(arg1706).id)),
        appendNode(arg1705, local1682));
    },
  );
  var node370 = siblingNode(node367, 2),
    node371 = siblingNode(childNode(node370), 2),
    node372 = siblingNode(childNode(node371), 2);
  each(
    node372,
    17,
    () => themes,
    eachIndex,
    (arg1707, arg1708) => {
      var local1684 = tplButton10();
      let local1685;
      var node501 = firstChildNode(local1684, !0);
      (templateEffect(() => {
        ((local1685 = setClass(local1684, 1, "svelte-lqmuci", null, local1685, {
          on: store22.mode === get(arg1708).id,
        })),
          setText(node501, get(arg1708).label));
      }),
        eventDirective("click", local1684, () => setTheme(get(arg1708).id)),
        appendNode(arg1707, local1684));
    },
  );
  var node373 = siblingNode(node370, 2),
    node374 = siblingNode(childNode(node373), 2);
  let local1646;
  var node375 = siblingNode(node366, 4),
    node376 = childNode(node375),
    node377 = siblingNode(childNode(node376), 2);
  let local1647;
  var node378 = siblingNode(node376, 2),
    node379 = siblingNode(childNode(node378), 2),
    node380 = siblingNode(childNode(node379), 2);
  each(
    node380,
    17,
    () => items,
    eachIndex,
    (arg1709, arg1710) => {
      var local1686 = tplButton10();
      let local1687;
      var node502 = firstChildNode(local1686, !0);
      (templateEffect(() => {
        ((local1687 = setClass(local1686, 1, "svelte-lqmuci", null, local1687, {
          on: store11.fade === get(arg1710),
        })),
          setText(node502, get(arg1710) ? `${get(arg1710)} s` : "No"));
      }),
        eventDirective("click", local1686, () => setFadeSeconds(get(arg1710))),
        appendNode(arg1709, local1686));
    },
  );
  var node381 = siblingNode(node378, 2),
    node382 = siblingNode(childNode(node381), 2),
    node383 = siblingNode(childNode(node382), 2);
  each(
    node383,
    17,
    () => crossfadeOptions,
    eachIndex,
    (arg1711, arg1712) => {
      var local1688 = tplButton10();
      let local1689;
      var node503 = firstChildNode(local1688, !0);
      (templateEffect(() => {
        ((local1689 = setClass(local1688, 1, "svelte-lqmuci", null, local1689, {
          on: store8.crossfade === get(arg1712),
        })),
          setText(node503, get(arg1712) ? `${get(arg1712)} s` : "No"));
      }),
        eventDirective("click", local1688, () =>
          setSetting("crossfade", get(arg1712)),
        ),
        appendNode(arg1711, local1688));
    },
  );
  var node384 = siblingNode(node381, 2),
    node385 = childNode(node384),
    node386 = siblingNode(childNode(node385)),
    node387 = firstChildNode(node386, !0),
    node388 = siblingNode(node385, 2),
    node389 = siblingNode(childNode(node388), 2);
  each(
    node389,
    17,
    () => speedOptions,
    eachIndex,
    (arg1713, arg1714) => {
      var local1690 = tplButton10();
      let local1691;
      var node504 = firstChildNode(local1690, !0);
      (templateEffect(
        (arg1715) => {
          ((local1691 = setClass(
            local1690,
            1,
            "svelte-lqmuci",
            null,
            local1691,
            {
              on: store8.speed === get(arg1714),
            },
          )),
            setText(node504, arg1715));
        },
        [() => handler211(get(arg1714))],
      ),
        eventDirective("click", local1690, () => {
          (setSetting("speed", get(arg1714)), applyPlaybackRate());
        }),
        appendNode(arg1713, local1690));
    },
  );
  var node390 = siblingNode(node384, 2),
    node391 = siblingNode(childNode(node390), 2);
  let local1648;
  var node392 = siblingNode(node390, 2),
    node393 = siblingNode(childNode(node392), 2);
  let local1649;
  var node394 = siblingNode(node392, 2),
    node395 = childNode(node394),
    node396 = siblingNode(childNode(node395)),
    node397 = firstChildNode(node396, !0),
    node398 = siblingNode(node395, 2);
  let local1650;
  var node399 = siblingNode(node394, 2);
  {
    var handler213 = (arg1716) => {
      var local1692 = tplDivRow(),
        node505 = childNode(local1692);
      each(
        node505,
        21,
        () => Object.keys(moduleExports5),
        eachIndex,
        (arg1717, arg1718) => {
          var local1693 = tplButton10();
          let local1694;
          var node507 = firstChildNode(local1693, !0);
          (templateEffect(() => {
            ((local1694 = setClass(
              local1693,
              1,
              "action svelte-lqmuci",
              null,
              local1694,
              {
                on: store10.preset === get(arg1718),
              },
            )),
              setText(node507, get(arg1718)));
          }),
            eventDirective("click", local1693, () =>
              setEqualizerPreset(get(arg1718)),
            ),
            appendNode(arg1717, local1693));
        },
      );
      var node506 = siblingNode(node505, 2);
      (each(
        node506,
        21,
        () => equalizerFrequencies,
        eachIndex,
        (arg1719, arg1720, arg1721) => {
          var local1695 = tplLabelBand(),
            node508 = childNode(local1695),
            node509 = firstChildNode(node508),
            node510 = siblingNode(node508, 2),
            node511 = siblingNode(node510, 2),
            node512 = firstChildNode(node511, !0);
          (templateEffect(() => {
            (setText(
              node509,
              `${store10.gains[arg1721] > 0 ? "+" : ""}${store10.gains[arg1721] ?? ""}`,
            ),
              setValue(node510, store10.gains[arg1721]),
              setAttributeCached(
                node510,
                "aria-label",
                `${get(arg1720) ?? ""} Hz`,
              ),
              setText(
                node512,
                get(arg1720) >= 1e3 ? `${get(arg1720) / 1e3}k` : get(arg1720),
              ));
          }),
            eventDirective("input", node510, (event) =>
              setEqualizerBand(arg1721, Number(event.currentTarget.value)),
            ),
            appendNode(arg1719, local1695));
        },
      ),
        appendNode(arg1716, local1692));
    };
    ifBlock(node399, (fn) => {
      store10.on && fn(handler213);
    });
  }
  var node400 = siblingNode(node399, 2),
    node401 = childNode(node400),
    node402 = siblingNode(childNode(node401)),
    node403 = firstChildNode(node402),
    node404 = siblingNode(node401, 2);
  let local1651;
  var node405 = siblingNode(node400, 2),
    node406 = siblingNode(childNode(node405), 2);
  let local1652;
  var node407 = siblingNode(node405, 2),
    node408 = siblingNode(childNode(node407), 2);
  let local1653;
  var node409 = siblingNode(node375, 4),
    node410 = childNode(node409),
    node411 = siblingNode(childNode(node410), 2);
  let local1654;
  var node412 = siblingNode(node410, 2),
    node413 = siblingNode(childNode(node412), 2);
  let local1655;
  var node414 = siblingNode(node412, 2),
    node415 = siblingNode(childNode(node414), 2),
    node416 = childNode(node415);
  let local1656;
  var node417 = firstChildNode(node416, !0),
    node418 = siblingNode(node416, 2),
    node419 = siblingNode(node365, 2),
    node420 = siblingNode(childNode(node419), 2),
    node421 = childNode(node420),
    node422 = childNode(node421),
    node423 = siblingNode(childNode(node422), 2),
    node424 = firstChildNode(node423, !0),
    node425 = siblingNode(node423, 2);
  {
    var handler214 = (arg1724) => {
      var local1696 = tplDivTags2();
      (each(
        local1696,
        21,
        () => get(state40).genres,
        eachIndex,
        (arg1725, arg1726) => {
          var local1697 = tplSpan4(),
            node513 = firstChildNode(local1697, !0);
          (templateEffect(
            (arg1727) => setText(node513, arg1727),
            [() => handler68(get(arg1726))?.label ?? get(arg1726)],
          ),
            appendNode(arg1725, local1697));
        },
      ),
        appendNode(arg1724, local1696));
    };
    ifBlock(node425, (fn) => {
      get(state40).genres.length && fn(handler214);
    });
  }
  var node426 = siblingNode(node425, 2);
  {
    var handler215 = (arg1729) => {
      var local1698 = tplDivTags3(),
        node514 = childNode(local1698);
      each(
        node514,
        17,
        () => get(state40).artists.slice(0, 12),
        eachIndex,
        (arg1730, arg1731) => {
          var local1699 = tplSpan4(),
            node516 = firstChildNode(local1699, !0);
          (templateEffect(() => setText(node516, get(arg1731))),
            appendNode(arg1730, local1699));
        },
      );
      var node515 = siblingNode(node514);
      {
        var handler229 = (arg1732) => {
          var local1700 = tplSpan4(),
            node517 = firstChildNode(local1700);
          (templateEffect(() =>
            setText(node517, `+${get(state40).artists.length - 12}`),
          ),
            appendNode(arg1732, local1700));
        };
        ifBlock(node515, (fn) => {
          get(state40).artists.length > 12 && fn(handler229);
        });
      }
      appendNode(arg1729, local1698);
    };
    ifBlock(node426, (fn) => {
      get(state40).artists.length && fn(handler215);
    });
  }
  var node427 = siblingNode(node426, 2);
  {
    var handler216 = (arg1735) => {
      var local1701 = tplDivHint(),
        node518 = firstChildNode(local1701);
      (templateEffect(() =>
        setText(node518, `${get(state40).songs.length ?? ""} brani scelti`),
      ),
        appendNode(arg1735, local1701));
    };
    ifBlock(node427, (fn) => {
      get(state40).songs.length && fn(handler216);
    });
  }
  var node428 = siblingNode(node422, 2),
    node429 = siblingNode(node421, 2),
    node430 = siblingNode(childNode(node429), 2),
    node431 = siblingNode(node429, 2),
    node432 = childNode(node431),
    node433 = siblingNode(childNode(node432), 2),
    node434 = firstChildNode(node433, !0),
    node435 = siblingNode(node433, 2);
  {
    var handler217 = (arg1737) => {
      var local1702 = tplDivTags4();
      (each(
        local1702,
        21,
        () => get(state44).artists,
        (arg1738) => arg1738.key,
        (arg1739, arg1740) => {
          var local1703 = tplSpan5(),
            node519 = childNode(local1703),
            node520 = siblingNode(node519);
          (templateEffect(() => setText(node519, get(arg1740).name)),
            eventDirective("click", node520, () => {
              (removeBlockedArtist(get(arg1740).key), handler212());
            }),
            appendNode(arg1739, local1703));
        },
      ),
        appendNode(arg1737, local1702));
    };
    ifBlock(node435, (fn) => {
      get(state44).artists.length && fn(handler217);
    });
  }
  var node436 = siblingNode(node435, 2);
  {
    var handler218 = (arg1742) => {
      var local1704 = tplDivTags4();
      (each(
        local1704,
        21,
        () => get(state44).tracks,
        (arg1743) => arg1743.id,
        (arg1744, arg1745) => {
          var local1705 = tplSpan5(),
            node521 = childNode(local1705),
            node522 = siblingNode(node521);
          (templateEffect(() => setText(node521, get(arg1745).label)),
            eventDirective("click", node522, () => {
              (removeBlockedTrack(get(arg1745).id), handler212());
            }),
            appendNode(arg1744, local1705));
        },
      ),
        appendNode(arg1742, local1704));
    };
    ifBlock(node436, (fn) => {
      get(state44).tracks.length && fn(handler218);
    });
  }
  var node437 = siblingNode(node432, 2),
    node438 = siblingNode(node431, 2),
    node439 = siblingNode(childNode(node438), 2),
    node440 = siblingNode(node420, 4),
    node441 = childNode(node440),
    node442 = childNode(node441),
    node443 = siblingNode(childNode(node442), 2),
    node444 = childNode(node443);
  {
    var handler219 = (arg1747) => {
        var node523 = textNode();
        (templateEffect(
          (arg1748) =>
            setText(
              node523,
              `Cartella: ${store21.folder ?? ""}${arg1748 ?? ""}${store21.status ? ` · ${store21.status}` : ""}`,
            ),
          [
            () =>
              store21.last
                ? ` · ultimo giro ${new Date(store21.last).toLocaleTimeString()}`
                : "",
          ],
        ),
          appendNode(arg1747, node523));
      },
      handler220 = (arg1749) => {
        var node524 = textNode(
          "Scegli una cartella che vede anche l’iPhone (iCloud Drive, OneDrive…). Sull’iPhone scegli la stessa in Impostazioni › Sincronizzazione automatica: da lì in poi PC e iPhone si aggiornano da soli ogni pochi minuti.",
        );
        appendNode(arg1749, node524);
      };
    ifBlock(node444, (fn) => {
      store21.folder ? fn(handler219) : fn(handler220, -1);
    });
  }
  var node445 = siblingNode(node442, 2),
    node446 = childNode(node445);
  {
    var handler221 = (arg1751) => {
        var local1706 = tplButtonAction(),
          node525 = childNodeNormalized(local1706),
          node526 = firstChildNode(node525, !0),
          node527 = siblingNode(node525, 2);
        (templateEffect(() => {
          ((node525.disabled = store21.busy),
            setText(node526, store21.busy ? "…" : "Sincronizza ora"));
        }),
          eventDirective("click", node525, function (...arg1752) {
            pullSyncFile?.apply(this, arg1752);
          }),
          eventDirective("click", node527, function (...arg1753) {
            clearSyncFolder?.apply(this, arg1753);
          }),
          appendNode(arg1751, local1706));
      },
      handler222 = (arg1754) => {
        var local1707 = tplButtonAction2();
        (templateEffect(() => (local1707.disabled = !isTauri)),
          eventDirective("click", local1707, () =>
            chooseSyncFolder().catch((error) =>
              showToast(`Cartella non scelta: ${error?.message ?? error}`),
            ),
          ),
          appendNode(arg1754, local1707));
      };
    ifBlock(node446, (fn) => {
      store21.folder ? fn(handler221) : fn(handler222, -1);
    });
  }
  var node447 = siblingNode(node441, 2),
    node448 = childNode(node447),
    node449 = siblingNode(childNode(node448), 3);
  {
    var handler223 = (arg1757) => {
      var local1708 = tplDivHint(),
        node528 = firstChildNode(local1708);
      (templateEffect(
        (arg1758) => setText(node528, `Ricevuto: ${arg1758 ?? ""}`),
        [
          () =>
            get(derived55)
              .map(
                (item) => `${item.name}, ${new Date(item.at).toLocaleString()}`,
              )
              .join(" · "),
        ],
      ),
        appendNode(arg1757, local1708));
    };
    ifBlock(node449, (fn) => {
      get(derived55).length && fn(handler223);
    });
  }
  var node450 = siblingNode(node448, 2),
    node451 = childNode(node450),
    node452 = firstChildNode(node451, !0),
    node453 = siblingNode(node451, 2),
    node454 = siblingNode(node440, 4),
    node455 = childNode(node454),
    node456 = siblingNode(childNode(node455), 2),
    node457 = childNode(node456),
    node458 = firstChildNode(node457, !0),
    node459 = siblingNode(node457, 2),
    node460 = firstChildNode(node459, !0),
    node461 = siblingNode(node455, 2),
    node462 = childNode(node461),
    node463 = siblingNode(childNode(node462)),
    node464 = firstChildNode(node463),
    node465 = siblingNode(node462, 2),
    node466 = siblingNode(node461, 2),
    node467 = childNode(node466),
    node468 = siblingNode(childNode(node467)),
    node469 = firstChildNode(node468),
    node470 = siblingNode(node467, 2),
    node471 = childNode(node470),
    node472 = firstChildNode(node471, !0),
    node473 = siblingNode(node471, 2),
    node474 = siblingNode(node473, 2),
    node475 = siblingNode(node466, 2);
  {
    var handler224 = (arg1761) => {
      var local1709 = tplPreLog(),
        node529 = firstChildNode(local1709, !0);
      (templateEffect(
        (arg1762) => setText(node529, arg1762),
        [
          () =>
            store13.lines.length
              ? [...store13.lines].reverse().join(`
`)
              : "Nessun evento",
        ],
      ),
        appendNode(arg1761, local1709));
    };
    ifBlock(node475, (fn) => {
      get(state37) && fn(handler224);
    });
  }
  var node476 = siblingNode(node475, 2),
    node477 = childNode(node476),
    node478 = siblingNode(childNode(node477), 2),
    node479 = childNode(node478);
  {
    var handler225 = (arg1764) => {
        var node530 = textNode();
        (templateEffect(() =>
          setText(
            node530,
            `Versione ${get(state38).version ?? ""}${get(state38).age_days !== null && get(state38).age_days !== void 0 ? ` · ${get(state38).age_days} giorni fa` : ""}${get(state38).age_days > 60 ? " · vecchia: alcuni brani potrebbero non partire" : ""}`,
          ),
        ),
          appendNode(arg1764, node530));
      },
      handler226 = (arg1765) => {
        var node531 = textNode();
        (templateEffect(() => setText(node531, get(state39))),
          appendNode(arg1765, node531));
      },
      handler227 = (arg1766) => {
        var node532 = textNode("Controllo…");
        appendNode(arg1766, node532);
      };
    ifBlock(node479, (fn) => {
      get(state38)
        ? fn(handler225)
        : get(state39)
          ? fn(handler226, 1)
          : fn(handler227, -1);
    });
  }
  var node480 = siblingNode(node477, 2);
  let local1657;
  var node481 = firstChildNode(node480, !0),
    node482 = siblingNode(node454, 4),
    node483 = childNode(node482),
    node484 = childNode(node483),
    node485 = childNode(node484),
    node486 = firstChildNode(node485),
    node487 = siblingNode(node483, 2),
    node488 = childNode(node487),
    node489 = siblingNode(childNode(node488), 2),
    node490 = firstChildNode(node489),
    node491 = siblingNode(node488, 2),
    node492 = childNode(node491);
  {
    var handler228 = (arg1768) => {
      var local1710 = tplButtonAction3(),
        node533 = firstChildNode(local1710, !0);
      (templateEffect(() => {
        ((local1710.disabled = store26.progress >= 0 || store26.background),
          setText(
            node533,
            store26.progress >= 0
              ? `${store26.progress}%`
              : store26.background
                ? "Scarico…"
                : store26.ready
                  ? "Riavvia e aggiorna"
                  : store26.release.installable
                    ? "Aggiorna ora"
                    : "Apri pagina",
          ));
      }),
        eventDirective("click", local1710, function (...arg1769) {
          openUpdatePage?.apply(this, arg1769);
        }),
        appendNode(arg1768, local1710));
    };
    ifBlock(node492, (fn) => {
      store26.release && fn(handler228);
    });
  }
  var node493 = siblingNode(node492, 2),
    node494 = firstChildNode(node493, !0),
    node495 = siblingNode(node493, 2);
  let local1658;
  var node496 = siblingNode(node487, 2),
    node497 = childNode(node496),
    node498 = siblingNode(childNode(node497)),
    node499 = firstChildNode(node498);
  (templateEffect(
    (arg1771) => {
      (setStyle(node368, `--n:${languages.length ?? ""}; --at:${get(_) ?? ""}`),
        setStyle(
          node371,
          `--n:${themes.length ?? ""}; --at:${get(derived56) ?? ""}`,
        ),
        (local1646 = setClass(
          node374,
          1,
          "switch svelte-lqmuci",
          null,
          local1646,
          {
            on: store8.reducedMotion,
          },
        )),
        setAttributeCached(node374, "aria-checked", store8.reducedMotion),
        (local1647 = setClass(
          node377,
          1,
          "switch svelte-lqmuci",
          null,
          local1647,
          {
            on: store11.autoplay,
          },
        )),
        setAttributeCached(node377, "aria-checked", store11.autoplay),
        setStyle(
          node379,
          `--n:${items.length ?? ""}; --at:${get(derived57) ?? ""}`,
        ),
        setStyle(
          node382,
          `--n:${crossfadeOptions.length ?? ""}; --at:${get(derived54) ?? ""}`,
        ),
        setText(
          node387,
          store8.keepPitch
            ? "Stessa tonalità."
            : "Cambia anche la tonalità (sped up / slowed).",
        ),
        setStyle(
          node388,
          `--n:${speedOptions.length ?? ""}; --at:${get(derived53) ?? ""}`,
        ),
        (local1648 = setClass(
          node391,
          1,
          "switch svelte-lqmuci",
          null,
          local1648,
          {
            on: store8.keepPitch,
          },
        )),
        setAttributeCached(node391, "aria-checked", store8.keepPitch),
        (local1649 = setClass(
          node393,
          1,
          "switch svelte-lqmuci",
          null,
          local1649,
          {
            on: store8.normalize,
          },
        )),
        setAttributeCached(node393, "aria-checked", store8.normalize),
        setText(
          node397,
          store10.error
            ? `Non disponibile: ${store10.error}`
            : "Bassi, medi e acuti. Attivandolo il brano riparte dal punto in cui era.",
        ),
        (local1650 = setClass(
          node398,
          1,
          "switch svelte-lqmuci",
          null,
          local1650,
          {
            on: store10.on,
          },
        )),
        setAttributeCached(node398, "aria-checked", store10.on),
        setText(
          node403,
          `Mix e live oltre 10 minuti ripartono da dove eri (${arg1771 ?? ""} ricordati).`,
        ),
        (local1651 = setClass(
          node404,
          1,
          "switch svelte-lqmuci",
          null,
          local1651,
          {
            on: store8.resumeLong,
          },
        )),
        setAttributeCached(node404, "aria-checked", store8.resumeLong),
        (local1652 = setClass(
          node406,
          1,
          "switch svelte-lqmuci",
          null,
          local1652,
          {
            on: store8.discoverOnly,
          },
        )),
        setAttributeCached(node406, "aria-checked", store8.discoverOnly),
        (local1653 = setClass(
          node408,
          1,
          "switch svelte-lqmuci",
          null,
          local1653,
          {
            on: store23.enabled,
          },
        )),
        setAttributeCached(node408, "aria-checked", store23.enabled),
        (local1654 = setClass(
          node411,
          1,
          "switch svelte-lqmuci",
          null,
          local1654,
          {
            on: store8.background,
          },
        )),
        setAttributeCached(node411, "aria-checked", store8.background),
        (local1655 = setClass(
          node413,
          1,
          "switch svelte-lqmuci",
          null,
          local1655,
          {
            on: get(state42),
          },
        )),
        (node413.disabled = !isTauri || get(state43)),
        setAttributeCached(node413, "aria-checked", get(state42)),
        (local1656 = setClass(
          node416,
          1,
          "action key svelte-lqmuci",
          null,
          local1656,
          {
            recording: get(state41),
          },
        )),
        setText(node417, get(state41) ? "…" : store8.miniShortcut),
        setText(
          node424,
          get(state40).genres.length ||
            get(state40).artists.length ||
            get(state40).songs.length
            ? ""
            : "Non ancora indicati.",
        ),
        setText(
          node434,
          get(state44).tracks.length || get(state44).artists.length
            ? "Tocca × per farli tornare nei consigli."
            : "Nessuno. Si aggiungono dal menu ⋯ di un brano › Consigli.",
        ),
        (node437.disabled =
          !get(state44).tracks.length && !get(state44).artists.length),
        (node451.disabled = !isTauri || !!get(state45)),
        setText(node452, get(state45) === "sync" ? "…" : "Esporta"),
        (node453.disabled = !isTauri || !!get(state45)),
        (node457.disabled = !isTauri || !!get(state45)),
        setText(node458, get(state45) === "backup" ? "Salvo…" : "Crea backup"),
        (node459.disabled = !isTauri || !!get(state45)),
        setText(
          node460,
          get(state45) === "restore" ? "Ripristino…" : "Ripristina",
        ),
        setText(
          node464,
          `${store7.list.length ? `${store7.list.length} problemi in questa sessione.` : "Nessun problema in questa sessione."} Copia il testo per incollarlo in un messaggio: non viene inviato nulla in automatico.`,
        ),
        setText(
          node469,
          `Avvii, fine brano, crossfade, indirizzi rinnovati ed errori (${store13.lines.length ?? ""} eventi).`,
        ),
        setText(node472, get(state37) ? "Nascondi" : "Mostra"),
        (node473.disabled = !store13.lines.length),
        (node474.disabled = !store13.lines.length),
        (local1657 = setClass(
          node480,
          1,
          "action svelte-lqmuci",
          null,
          local1657,
          {
            warn: get(state38)?.age_days > 60,
          },
        )),
        (node480.disabled =
          !get(state38) || !get(state38).writable || !!get(state45)),
        setAttributeCached(
          node480,
          "title",
          get(state38) && !get(state38).writable
            ? "La cartella di yt-dlp non è scrivibile"
            : "",
        ),
        setText(node481, get(state45) === "ytdlp" ? "Aggiorno…" : "Aggiorna"),
        setText(node486, `Onda ${constant070}`),
        setText(
          node490,
          `${(store26.status || "Onda controlla le nuove versioni su GitHub all’avvio e ogni 6 ore, le scarica in sottofondo e le installa quando esci.") ?? ""}${store26.error ? ` · ${store26.error}` : ""}`,
        ),
        (node493.disabled =
          store26.checking || store26.progress >= 0 || store26.background),
        setText(node494, store26.checking ? "Controllo…" : "Controlla ora"),
        (local1658 = setClass(
          node495,
          1,
          "switch svelte-lqmuci",
          null,
          local1658,
          {
            on: store26.auto,
          },
        )),
        setAttributeCached(node495, "aria-checked", store26.auto),
        setText(
          node499,
          `${store1.playlists.length ?? ""} playlist · ${store1.favorites.length ?? ""} preferiti · ${store1.recent.length ?? ""} ascoltati di recente`,
        ));
    },
    [() => Object.keys(store1.extra.positions).length],
  ),
    eventDirective("click", node374, () =>
      setReducedMotion(!store8.reducedMotion),
    ),
    eventDirective(
      "click",
      node377,
      () => (store11.autoplay = !store11.autoplay),
    ),
    eventDirective("click", node391, () => {
      (setSetting("keepPitch", !store8.keepPitch), applyPlaybackRate());
    }),
    eventDirective("click", node393, () => {
      (setSetting("normalize", !store8.normalize), normalizeCurrentTrack());
    }),
    eventDirective("click", node398, () => setEqualizerEnabled(!store10.on)),
    eventDirective("click", node404, () =>
      setSetting("resumeLong", !store8.resumeLong),
    ),
    eventDirective("click", node406, () =>
      setSetting("discoverOnly", !store8.discoverOnly),
    ),
    eventDirective("click", node408, () =>
      setDiscordPresence(!store23.enabled),
    ),
    eventDirective("click", node411, () =>
      setBackgroundAudio(!store8.background),
    ),
    eventDirective("click", node413, toggleAutostart),
    eventDirective("click", node416, () => setNumber(state41, !get(state41))),
    eventDirective("keydown", node416, onShortcutRecorderKey),
    eventHandler("blur", node416, () => setNumber(state41, !1)),
    eventDirective("click", node418, () => setMiniPlayer(!0)),
    eventDirective("click", node428, () => openOnboarding(2)),
    eventDirective("click", node430, () => openOnboarding(0)),
    eventDirective("click", node437, resetTaste),
    eventDirective("click", node439, resetTasteConfirm),
    eventDirective("click", node451, syncToPhone),
    eventDirective("click", node453, syncFromPhone),
    eventDirective("click", node457, createBackup),
    eventDirective("click", node459, restoreBackup),
    eventDirective("click", node465, copyErrorReport),
    eventDirective("click", node471, () => setNumber(state37, !get(state37))),
    eventDirective("click", node473, copyAudioLog),
    eventDirective("click", node474, function (...arg1772) {
      clearAudioLog?.apply(this, arg1772);
    }),
    eventDirective("click", node480, updateYtdlp),
    eventDirective("click", node493, () => checkForUpdates()),
    eventDirective("click", node495, () => setAutoUpdates(!store26.auto)),
    appendNode(arg1696, local1645),
    pop());
}
delegateEvents(["click", "input", "keydown"]);
var tplButtonPrimary = template(
    '<button class="primary svelte-zuyycm"><!> </button>',
  ),
  tplDivError = template(
    '<div class="error svelte-zuyycm" role="alert"><span> </span><button aria-label="Chiudi errore" class="svelte-zuyycm"><!></button></div>',
  ),
  tplProgress = template(
    '<progress aria-label="Avanzamento download" class="svelte-zuyycm"></progress>',
  ),
  tplButton11 = template('<button class="svelte-zuyycm">Riprova</button>'),
  tplButton12 = template(
    '<button class="svelte-zuyycm">Annulla brano</button>',
  ),
  tplDivJob = template(
    '<div class="job svelte-zuyycm"><div class="details svelte-zuyycm"><strong class="svelte-zuyycm"> </strong><span class="svelte-zuyycm"> </span><small class="svelte-zuyycm"> </small> <!></div> <!></div>',
  ),
  tplSectionJobs = template(
    '<section class="jobs svelte-zuyycm" aria-label="Download in corso"><h2 class="svelte-zuyycm"> </h2> <p class="cancel-hint svelte-zuyycm">Annulla brano interrompe quel download. I brani già scaricati restano disponibili; puoi rimuoverli da Gestisci spazio.</p> <!></section>',
  ),
  tplButtonRemoveAll = template(
    '<button class="remove-all svelte-zuyycm">Rimuovi tutti i download</button>',
  ),
  tplDivManageRow = template(
    '<div class="manage-row svelte-zuyycm"><span> <small class="svelte-zuyycm"> </small></span><button class="svelte-zuyycm"><!></button></div>',
  ),
  tplDetailsManage = template(
    '<details class="manage svelte-zuyycm"><summary class="svelte-zuyycm"> </summary> <!> <!></details>',
  ),
  tplDivTools = template(
    '<div class="tools svelte-zuyycm"><p class="svelte-zuyycm"> </p> <!> <button aria-label="Aggiorna elenco audio" class="svelte-zuyycm"><span><!></span> </button></div> <!> <!> <!> <!>',
    1,
  );
function InAttesaView(arg1773, arg1774) {
  push(arg1774, !0);
  let local1711 = prop(arg1774, "kind", 3, "downloads"),
    derived58 = userDerived(() => local1711() === "uploads"),
    derived59 = userDerived(() =>
      store19.entries.filter((item) =>
        get(derived58) ? item.kind === "upload" : item.kind !== "upload",
      ),
    ),
    derived60 = userDerived(() => get(derived59).map((item) => item.track)),
    derived61 = userDerived(() =>
      store19.jobs.filter(
        (item) => item.state !== "done" && item.state !== "cancelled",
      ),
    ),
    derived62 = userDerived(() =>
      get(derived59).reduce((arg1778, arg1779) => arg1778 + arg1779.bytes, 0),
    );
  const config37 = {
    queued: "In attesa",
    resolving: "Preparo il download…",
    downloading: "Scarico…",
    failed: "Download non riuscito",
  };
  var local1712 = tplDivTools(),
    node534 = childNodeNormalized(local1712),
    node535 = childNode(node534),
    node536 = firstChildNode(node535, !0),
    _ = siblingNode(node535, 2);
  {
    var handler230 = (arg1780) => {
      var local1714 = tplButtonPrimary(),
        node545 = childNode(local1714);
      IconView(node545, {
        name: "plus",
        size: 18,
      });
      var node546 = siblingNode(node545, 1, !0);
      (templateEffect(() => {
        ((local1714.disabled = store19.importing),
          setText(
            node546,
            store19.importing ? "Carico i brani…" : "Carica brani",
          ));
      }),
        eventDirective("click", local1714, () => importLocalFiles()),
        appendNode(arg1780, local1714));
    };
    ifBlock(_, (fn) => {
      get(derived58) && fn(handler230);
    });
  }
  var node537 = siblingNode(_, 2),
    node538 = childNode(node537);
  let local1713;
  var node539 = childNode(node538);
  IconView(node539, {
    name: "refresh",
    size: 16,
  });
  var node540 = siblingNode(node538, 1, !0),
    node541 = siblingNode(node534, 2);
  {
    var handler231 = (arg1782) => {
      var local1715 = tplDivError(),
        node547 = childNode(local1715),
        node548 = firstChildNode(node547, !0),
        node549 = siblingNode(node547),
        node550 = childNode(node549);
      (IconView(node550, {
        name: "close",
        size: 18,
      }),
        templateEffect(
          (arg1783) => setText(node548, arg1783),
          [
            () =>
              [store19.error, store19.refreshError].filter(Boolean).join(`
`),
          ],
        ),
        eventDirective("click", node549, () => {
          ((store19.error = ""), (store19.refreshError = ""));
        }),
        appendNode(arg1782, local1715));
    };
    ifBlock(node541, (fn) => {
      (store19.error || store19.refreshError) && fn(handler231);
    });
  }
  var node542 = siblingNode(node541, 2);
  {
    var handler232 = (arg1785) => {
      var local1716 = tplSectionJobs(),
        node551 = childNode(local1716),
        node552 = firstChildNode(node551),
        node553 = siblingNode(node551, 4);
      (each(
        node553,
        17,
        () => get(derived61),
        (arg1786) => arg1786.track.id,
        (arg1787, arg1788) => {
          var local1717 = tplDivJob(),
            node554 = childNode(local1717),
            node555 = childNode(node554),
            node556 = firstChildNode(node555, !0),
            node557 = siblingNode(node555),
            node558 = firstChildNode(node557, !0),
            node559 = siblingNode(node557),
            node560 = firstChildNode(node559),
            node561 = siblingNode(node559, 2);
          {
            var handler234 = (arg1789) => {
              var local1718 = tplProgress();
              (templateEffect(() => {
                (setAttributeCached(local1718, "max", get(arg1788).total || 1),
                  setValue(
                    local1718,
                    get(arg1788).total ? get(arg1788).received : void 0,
                  ));
              }),
                appendNode(arg1789, local1718));
            };
            ifBlock(node561, (fn) => {
              get(arg1788).state === "downloading" && fn(handler234);
            });
          }
          var node562 = siblingNode(node554, 2);
          {
            var handler235 = (arg1791) => {
                var local1719 = tplButton11();
                (eventDirective("click", local1719, () =>
                  queueDownloads([get(arg1788).track]),
                ),
                  appendNode(arg1791, local1719));
              },
              handler236 = (arg1792) => {
                var local1720 = tplButton12();
                (eventDirective("click", local1720, () =>
                  cancelDownload(get(arg1788)),
                ),
                  appendNode(arg1792, local1720));
              };
            ifBlock(node562, (fn) => {
              get(arg1788).state === "failed"
                ? fn(handler235)
                : fn(handler236, -1);
            });
          }
          (templateEffect(
            (arg1794) => {
              (setText(node556, get(arg1788).track.title),
                setText(node558, get(arg1788).track.artist),
                setText(
                  node560,
                  `${(get(arg1788).error || config37[get(arg1788).state]) ?? ""} ${arg1794 ?? ""}`,
                ));
            },
            [
              () =>
                get(arg1788).received
                  ? `· ${formatMegabytes(get(arg1788).received)}${get(arg1788).total ? ` / ${formatMegabytes(get(arg1788).total)}` : ""}`
                  : "",
            ],
          ),
            appendNode(arg1787, local1717));
        },
      ),
        templateEffect(() =>
          setText(node552, `Download · ${get(derived61).length ?? ""}`),
        ),
        appendNode(arg1785, local1716));
    };
    ifBlock(node542, (fn) => {
      !get(derived58) && get(derived61).length && fn(handler232);
    });
  }
  var node543 = siblingNode(node542, 2);
  {
    let derived64 = userDerived(() =>
        get(derived58) ? "I miei brani" : "Scaricati",
      ),
      derived65 = userDerived(() => formatMegabytes(get(derived62))),
      derived66 = userDerived(() =>
        store19.ready
          ? get(derived58)
            ? "Carica il tuo primo file audio: MP3, M4A, FLAC, WAV, AAC, OGG, OPUS o WEBM."
            : "Nessun brano scaricato. Dal menu ⋯ scegli “Scarica per ascolto offline”."
          : "Carico i tuoi brani…",
      );
    FineSelezioneView(node543, {
      get title() {
        return get(derived64);
      },
      get subtitle() {
        return get(derived65);
      },
      get tracks() {
        return get(derived60);
      },
      get empty() {
        return get(derived66);
      },
    });
  }
  var node544 = siblingNode(node543, 2);
  {
    var handler233 = (arg1796) => {
        var local1721 = tplDetailsManage(),
          node563 = childNode(local1721),
          node564 = firstChildNode(node563),
          node565 = siblingNode(node563, 2);
        {
          var handler237 = (arg1797) => {
              var local1722 = tplButtonRemoveAll();
              (eventDirective("click", local1722, () =>
                removeDownloads(
                  get(derived59)
                    .filter(
                      (item) => item.can_remove && item.kind === "download",
                    )
                    .map((item) => item.track),
                ),
              ),
                appendNode(arg1797, local1722));
            },
            derived67 = userDerived(
              () =>
                get(derived59).filter(
                  (item) => item.can_remove && item.kind === "download",
                ).length > 1,
            );
          ifBlock(node565, (fn) => {
            get(derived67) && fn(handler237);
          });
        }
        var node566 = siblingNode(node565, 2);
        (each(
          node566,
          17,
          () => get(derived59).filter((item) => item.can_remove),
          (arg1803) => arg1803.track.id,
          (arg1804, arg1805) => {
            var local1723 = tplDivManageRow(),
              node567 = childNode(local1723),
              node568 = childNode(node567),
              node569 = siblingNode(node568),
              node570 = firstChildNode(node569),
              node571 = siblingNode(node567),
              node572 = childNode(node571);
            (IconView(node572, {
              name: "trash",
              size: 18,
            }),
              templateEffect(
                (arg1806) => {
                  (setText(node568, get(arg1805).track.title),
                    setText(
                      node570,
                      `${get(arg1805).track.artist ?? ""} · ${arg1806 ?? ""}`,
                    ),
                    setAttributeCached(
                      node571,
                      "aria-label",
                      `Rimuovi ${get(arg1805).track.title ?? ""}`,
                    ));
                },
                [() => formatMegabytes(get(arg1805).bytes)],
              ),
              eventDirective("click", node571, () =>
                removeOfflineEntry(get(arg1805)),
              ),
              appendNode(arg1804, local1723));
          },
        ),
          templateEffect(
            (arg1807) => setText(node564, `Gestisci spazio · ${arg1807 ?? ""}`),
            [() => formatMegabytes(get(derived62))],
          ),
          appendNode(arg1796, local1721));
      },
      derived63 = userDerived(() =>
        get(derived59).some((item) => item.can_remove),
      );
    ifBlock(node544, (fn) => {
      get(derived63) && fn(handler233);
    });
  }
  (templateEffect(() => {
    (setText(
      node536,
      get(derived58)
        ? "I file restano sul tuo computer. Puoi trascinarli su Onda o caricarli da qui."
        : "I brani salvati qui partono anche senza Internet. Scaricali dal menu ⋯ di un brano o di una raccolta.",
    ),
      (node537.disabled = store19.refreshing),
      setAttributeCached(node537, "aria-busy", store19.refreshing),
      (local1713 = setClass(node538, 1, "svelte-zuyycm", null, local1713, {
        spinning: store19.refreshing,
      })),
      setText(node540, store19.refreshing ? "Aggiorno…" : "Aggiorna elenco"));
  }),
    eventDirective("click", node537, () =>
      refreshOfflineList({
        feedback: !0,
      }),
    ),
    appendNode(arg1773, local1712),
    pop());
}
delegateEvents(["click"]);
var tplPStatus4 = template('<p class="status svelte-19olxfv"> </p>'),
  tplDivHero = template('<div class="hero skeleton svelte-19olxfv"></div>'),
  tplImg4 = template('<img alt=""/>'),
  tplP = template('<p class="svelte-19olxfv"> </p>'),
  tplH25 = template(
    '<h2 class="svelte-19olxfv">Brani più ascoltati</h2> <!>',
    1,
  ),
  artistViewTemplate = template(
    `<section><header><!> <div class="photo svelte-19olxfv"><!></div> <div class="info svelte-19olxfv"><h1 class="svelte-19olxfv"> </h1> <!> <div class="actions svelte-19olxfv"><button class="play svelte-19olxfv" aria-label="Riproduci i brani più ascoltati"><!></button> <button class="pill svelte-19olxfv">Radio dell'artista</button></div></div></header> <!> <!> <!> <!></section>`,
  );
function SingoliEdEPView(arg1810, arg1811) {
  push(arg1811, !0);
  let state46 = state(null),
    state47 = state(""),
    state48 = state(!1);
  userEffect(() => {
    const local1724 = arg1811.id;
    (setNumber(state46, null),
      setNumber(state47, ""),
      setNumber(state48, !1),
      fetchArtist(local1724)
        .then((value) => {
          local1724 === arg1811.id && setNumber(state46, value, !0);
        })
        .catch((error) => {
          local1724 === arg1811.id &&
            setNumber(state47, `Artista non disponibile: ${error}`);
        }));
  });
  var node573 = empty(),
    node574 = childNodeNormalized(node573);
  {
    var handler238 = (arg1814) => {
        var local1725 = tplPStatus4(),
          node575 = firstChildNode(local1725, !0);
        (templateEffect(() => setText(node575, get(state47))),
          appendNode(arg1814, local1725));
      },
      handler239 = (arg1815) => {
        var local1726 = tplDivHero();
        appendNode(arg1815, local1726);
      },
      handler240 = (arg1816) => {
        var local1727 = artistViewTemplate(),
          node576 = childNode(local1727);
        let _;
        var node577 = childNode(node576);
        {
          var handler241 = (arg1817) => {
            var local1728 = tplImg4();
            let local1729;
            (templateEffect(() => {
              ((local1729 = setClass(
                local1728,
                1,
                "banner svelte-19olxfv",
                null,
                local1729,
                {
                  ready: get(state48),
                },
              )),
                setAttributeCached(local1728, "src", get(state46).banner));
            }),
              eventHandler("load", local1728, () => setNumber(state48, !0)),
              appendNode(arg1817, local1728));
          };
          ifBlock(node577, (fn) => {
            get(state46).banner && fn(handler241);
          });
        }
        var node578 = siblingNode(node577, 2),
          node579 = childNode(node578);
        {
          let derived68 = userDerived(
            () => get(state46).avatar || get(state46).thumbnail,
          );
          CoverImageView(node579, {
            get url() {
              return get(derived68);
            },
            size: 200,
            lazy: !1,
          });
        }
        var node580 = siblingNode(node578, 2),
          node581 = childNode(node580),
          node582 = firstChildNode(node581, !0),
          node583 = siblingNode(node581, 2);
        {
          var handler242 = (arg1819) => {
            var local1730 = tplP(),
              node592 = firstChildNode(local1730, !0);
            (templateEffect(() => setText(node592, get(state46).listeners)),
              appendNode(arg1819, local1730));
          };
          ifBlock(node583, (fn) => {
            get(state46).listeners && fn(handler242);
          });
        }
        var node584 = siblingNode(node583, 2),
          node585 = childNode(node584),
          node586 = childNode(node585);
        IconView(node586, {
          name: "play",
          size: 22,
        });
        var node587 = siblingNode(node585, 2),
          node588 = siblingNode(node576, 2);
        {
          var handler243 = (arg1821) => {
            var local1731 = tplH25(),
              node593 = siblingNode(childNodeNormalized(local1731), 2);
            (TogliDaiPreferitiView(node593, {
              get tracks() {
                return get(state46).songs;
              },
            }),
              appendNode(arg1821, local1731));
          };
          ifBlock(node588, (fn) => {
            get(state46).songs.length && fn(handler243);
          });
        }
        var node589 = siblingNode(node588, 2);
        ArtistaView(node589, {
          title: "Album",
          get cards() {
            return get(state46).albums;
          },
          get onopen() {
            return arg1811.onopen;
          },
        });
        var node590 = siblingNode(node589, 2);
        ArtistaView(node590, {
          title: "Singoli ed EP",
          get cards() {
            return get(state46).singles;
          },
          get onopen() {
            return arg1811.onopen;
          },
        });
        var node591 = siblingNode(node590, 2);
        (ArtistaView(node591, {
          title: "Artisti simili",
          get cards() {
            return get(state46).related;
          },
          get onopen() {
            return arg1811.onopen;
          },
        }),
          templateEffect(() => {
            ((_ = setClass(node576, 1, "hero svelte-19olxfv", null, _, {
              flat: !get(state46).banner,
            })),
              setText(node582, get(state46).name),
              (node585.disabled = !get(state46).songs.length),
              (node587.disabled = !get(state46).songs.length));
          }),
          eventDirective("click", node585, () =>
            setQueue(get(state46).songs, 0),
          ),
          eventDirective("click", node587, () =>
            playTrackNow(get(state46).songs[0]),
          ),
          appendNode(arg1816, local1727));
      };
    ifBlock(node574, (fn) => {
      get(state47)
        ? fn(handler238)
        : get(state46)
          ? fn(handler240, -1)
          : fn(handler239, 1);
    });
  }
  (appendNode(arg1810, node573), pop());
}
delegateEvents(["click"]);
var tplPStatus5 = template('<p class="status svelte-cyxk9f"> </p>'),
  tplPStatus6 = template('<p class="status svelte-cyxk9f">Carico l’album…</p>');
function AlbumView(arg1824, arg1825) {
  push(arg1825, !0);
  let state49 = state(null),
    state50 = state("");
  userEffect(() => {
    const local1732 = arg1825.id;
    (setNumber(state49, null),
      setNumber(state50, ""),
      fetchAlbum(local1732)
        .then((value) => {
          local1732 === arg1825.id && setNumber(state49, value, !0);
        })
        .catch((error) => {
          local1732 === arg1825.id &&
            setNumber(state50, `Album non disponibile: ${error}`);
        }));
  });
  function openAlbumMenu(arg1828, arg1829 = []) {
    openContextMenu(arg1828, [
      ...arg1829,
      {
        label: "Salva come playlist",
        action: () => {
          (createPlaylist(get(state49).title, get(state49).tracks),
            showToast(`Salvato in ${get(state49).title}`));
        },
      },
    ]);
  }
  var node594 = empty(),
    node595 = childNodeNormalized(node594);
  {
    var handler244 = (arg1830) => {
        var local1733 = tplPStatus5(),
          node596 = firstChildNode(local1733, !0);
        (templateEffect(() => setText(node596, get(state50))),
          appendNode(arg1830, local1733));
      },
      handler245 = (arg1831) => {
        var local1734 = tplPStatus6();
        appendNode(arg1831, local1734);
      },
      handler246 = (arg1832) => {
        {
          let derived69 = userDerived(() =>
            [get(state49).artist, get(state49).year]
              .filter(Boolean)
              .join(" · "),
          );
          FineSelezioneView(arg1832, {
            get title() {
              return get(state49).title;
            },
            get subtitle() {
              return get(derived69);
            },
            get cover() {
              return get(state49).thumbnail;
            },
            get tracks() {
              return get(state49).tracks;
            },
            empty: "Album senza brani disponibili.",
            onmore: openAlbumMenu,
          });
        }
      };
    ifBlock(node595, (fn) => {
      get(state50)
        ? fn(handler244)
        : get(state49)
          ? fn(handler246, -1)
          : fn(handler245, 1);
    });
  }
  (appendNode(arg1824, node594), pop());
}
var tplDivLayer = template(
    '<div class="layer svelte-18dlyq5"><img alt="" class="wash svelte-18dlyq5"/> <img alt="" class="wash second svelte-18dlyq5"/></div>',
  ),
  tplDivWindow = template(
    '<div class="window svelte-18dlyq5"><button aria-label="Riduci a icona" class="svelte-18dlyq5"><!></button> <button aria-label="Ingrandisci" class="svelte-18dlyq5"><!></button> <button aria-label="Chiudi" class="svelte-18dlyq5"><!></button></div>',
  ),
  tplDivCaption = template(
    '<div class="caption svelte-18dlyq5"><div class="song svelte-18dlyq5" translate="no"> </div> <div class="singer svelte-18dlyq5" translate="no"><!></div></div>',
  ),
  tplDivSlot = template(
    '<div class="slot svelte-18dlyq5"><div><!></div> <!></div>',
  ),
  tplSpanDots2 = template(
    '<span class="dots svelte-18dlyq5"><i class="svelte-18dlyq5"></i><i class="svelte-18dlyq5"></i><i class="svelte-18dlyq5"></i></span>',
  ),
  tplButton13 = template("<button><!></button>"),
  tplDivScroller = template(
    '<div class="scroller svelte-18dlyq5" translate="no"></div>',
  ),
  tplSpan6 = template('<span class="svelte-18dlyq5"></span>'),
  tplDivSkeleton = template(
    '<div class="skeleton svelte-18dlyq5" aria-label="Carico il testo"></div>',
  ),
  tplDivPlain = template('<div class="plain svelte-18dlyq5"> </div>'),
  tplSpanArtist2 = template('<span class="artist svelte-18dlyq5"><!></span>'),
  tplButton14 = template(
    '<button><!></button> <button class="tool svelte-18dlyq5" aria-label="Altre azioni"><!></button>',
    1,
  ),
  tplDivLabel4 = template('<div class="label svelte-18dlyq5">Prossimi</div>'),
  tplDivLabel5 = template(
    '<div class="label svelte-18dlyq5">Brani simili</div>',
  ),
  tplFragment7 = template(
    '<!> <!> <button><span class="thumb svelte-18dlyq5"><!></span> <span class="text svelte-18dlyq5"><span class="t svelte-18dlyq5"> </span><span class="a svelte-18dlyq5"> </span></span> <span class="d svelte-18dlyq5"> </span></button>',
    1,
  ),
  tplPEmpty4 = template('<p class="empty svelte-18dlyq5"> </p>'),
  tplDiv = template(
    '<div><div class="backdrop svelte-18dlyq5" aria-hidden="true"><!></div> <header data-tauri-drag-region="" class="svelte-18dlyq5"><div class="lead svelte-18dlyq5" data-tauri-drag-region=""><!> <button class="glass svelte-18dlyq5" aria-label="Chiudi vista di ascolto"><!></button></div> <div class="right svelte-18dlyq5" data-tauri-drag-region=""><button><!></button> <button aria-label="A seguire"><!></button> <!></div></header> <div><div class="cover svelte-18dlyq5"><div class="stack svelte-18dlyq5"><!></div></div> <div class="lyrics svelte-18dlyq5"><!></div></div> <div class="dock svelte-18dlyq5" role="group" aria-label="Comandi"><div class="progress svelte-18dlyq5"><span class="clock svelte-18dlyq5"> </span> <input class="slider svelte-18dlyq5" type="range" min="0" step="0.1" aria-label="Posizione"/> <span class="clock svelte-18dlyq5"> </span></div> <div class="row svelte-18dlyq5"><div class="names svelte-18dlyq5" translate="no"><span class="title svelte-18dlyq5"> </span> <!></div> <div class="controls svelte-18dlyq5"><button aria-label="Casuale"><!></button> <button class="tool big svelte-18dlyq5" aria-label="Precedente"><!></button> <button class="play svelte-18dlyq5"><!></button> <button class="tool big svelte-18dlyq5" aria-label="Successivo"><!></button> <button aria-label="Ripeti"><!></button></div> <div class="side svelte-18dlyq5"><!> <!></div></div></div> <aside><h2 class="svelte-18dlyq5">A seguire</h2> <div class="list svelte-18dlyq5"></div></aside></div>',
  );
function BranoStrumentaleView(node950, arg1835) {
  push(arg1835, !0);
  const handler247 = (arg1836) =>
      flyTransition(arg1836, {
        x: 110 * store11.direction,
        duration: 560,
        easing: easeOutCubicAlt,
        opacity: 0,
      }),
    handler248 = (arg1837) =>
      flyTransition(arg1837, {
        x: -110 * store11.direction,
        duration: 420,
        easing: easeOutCubicAlt,
        opacity: 0,
      });
  let local1735 = prop(arg1835, "open", 15, !1),
    derived70 = userDerived(currentTrack),
    derived71 = userDerived(() =>
      get(derived70) ? isFavorite(get(derived70).id) : !1,
    ),
    state51 = state("");
  userEffect(() => {
    const thumbnail = get(derived70)?.thumbnail;
    getCoverUrl(thumbnail, 120).then((value) => {
      thumbnail === get(derived70)?.thumbnail && setNumber(state51, value, !0);
    });
  });
  let state52 = state(null),
    state53 = state("");
  userEffect(() => {
    const local1749 = get(derived70);
    (setNumber(state52, null),
      setNumber(state53, ""),
      local1749 &&
        fetchLyrics(local1749)
          .then((value) => {
            currentTrack()?.id === local1749.id &&
              (setNumber(state52, value, !0),
              setNumber(
                state53,
                value
                  ? value.instrumental
                    ? "Brano strumentale"
                    : ""
                  : "Testo non disponibile",
                !0,
              ));
          })
          .catch(() => {
            currentTrack()?.id === local1749.id &&
              setNumber(state53, "Testo non disponibile");
          }));
  });
  let derived72 = userDerived(() => get(state52)?.lines ?? []),
    derived73 = userDerived(() => {
      const local1750 = store11.position * 1e3 + 300;
      let local1751 = -1;
      for (
        let local1752 = 0;
        local1752 < get(derived72).length &&
        get(derived72)[local1752][0] <= local1750;
        local1752++
      )
        local1751 = local1752;
      return local1751;
    }),
    state54 = state(0),
    _ = storeSource([]),
    state55 = state(0),
    local1736,
    derived74 = userDerived(() => {
      const local1753 = _[Math.max(0, get(derived73))];
      return !local1753 || !get(state54)
        ? 0
        : local1753.offsetTop +
            local1753.offsetHeight / 2 -
            get(state54) * 0.42;
    });
  function onLyricsWheel(event) {
    (event.preventDefault(),
      setNumber(state55, get(state55) + event.deltaY),
      clearTimeout(local1736),
      (local1736 = setTimeout(() => setNumber(state55, 0), 3e3)));
  }
  let state56 = state(!1),
    local1737,
    local1738 = !1;
  function showControlsTemporarily() {
    (setNumber(state56, !1),
      clearTimeout(local1737),
      (local1737 = setTimeout(() => {
        store11.playing && !local1738 && setNumber(state56, !0);
      }, 3e3)));
  }
  userEffect(() => {
    local1735() && showControlsTemporarily();
  });
  let local1739;
  userEffect(() => {
    const playing = store11.playing;
    (clearTimeout(local1739),
      playing
        ? local1735() && !get(state56) && showControlsTemporarily()
        : (local1739 = setTimeout(() => {
            !store11.playing &&
              !store11.loading &&
              (setNumber(state56, !1), clearTimeout(local1737));
          }, 500)));
  });
  let state57 = state(!1),
    state58 = state(globalThis.localStorage?.getItem("onda-lyrics") !== "off");
  function toggleLyrics() {
    (setNumber(state58, !get(state58)),
      globalThis.localStorage?.setItem(
        "onda-lyrics",
        get(state58) ? "on" : "off",
      ));
  }
  let derived75 = userDerived(() => !!get(state53)),
    derived76 = userDerived(() => !get(state58) || get(derived75)),
    derived77 = userDerived(upcomingTracks),
    derived78 = userDerived(() =>
      get(derived77).findIndex((item) => item.suggested),
    );
  function onLyricsKey(arg1842) {
    (local1735() && arg1842.key === "Escape" && local1735(!1),
      local1735() && showControlsTemporarily());
  }
  var local1740 = tplDiv();
  (eventHandler("keydown", windowObject, onLyricsKey),
    eventHandler(
      "pointermove",
      windowObject,
      () => local1735() && showControlsTemporarily(),
    ));
  let local1741;
  var node597 = childNode(local1740),
    node598 = childNode(node597);
  key(
    node598,
    () => get(state51),
    (arg1843) => {
      var node644 = empty(),
        node645 = childNodeNormalized(node644);
      {
        var handler256 = (arg1844) => {
          var local1755 = tplDivLayer(),
            node646 = childNode(local1755),
            node647 = siblingNode(node646, 2);
          (templateEffect(() => {
            (setAttributeCached(node646, "src", get(state51)),
              setAttributeCached(node647, "src", get(state51)));
          }),
            eventHandler("error", node646, () => setNumber(state51, "")),
            transition(
              3,
              local1755,
              () => fadeTransition,
              () => ({
                duration: 1100,
              }),
            ),
            appendNode(arg1844, local1755));
        };
        ifBlock(node645, (fn) => {
          get(state51) && fn(handler256);
        });
      }
      appendNode(arg1843, node644);
    },
  );
  var node599 = siblingNode(node597, 2),
    node600 = childNode(node599),
    node601 = childNode(node600);
  {
    var handler249 = (arg1846) => {
      WindowControlsView(arg1846, {});
    };
    ifBlock(node601, (fn) => {
      isMac && fn(handler249);
    });
  }
  var node602 = siblingNode(node601, 2),
    node603 = childNode(node602);
  IconView(node603, {
    name: "down",
    size: 20,
  });
  var node604 = siblingNode(node600, 2),
    node605 = childNode(node604);
  let local1742;
  var node606 = childNode(node605);
  (IconView(node606, {
    name: "lyrics",
    size: 19,
  }),
    action(
      node605,
      (arg1848, arg1849) => popAction?.(arg1848, arg1849),
      () => "hop",
    ));
  var node607 = siblingNode(node605, 2);
  let local1743;
  var node608 = childNode(node607);
  (IconView(node608, {
    name: "queue",
    size: 19,
  }),
    action(
      node607,
      (arg1850, arg1851) => popAction?.(arg1850, arg1851),
      () => "hop",
    ));
  var node609 = siblingNode(node607, 2);
  {
    var handler250 = (arg1852) => {
      var local1756 = tplDivWindow(),
        node648 = childNode(local1756),
        node649 = childNode(node648);
      IconView(node649, {
        name: "minimize",
        size: 18,
      });
      var node650 = siblingNode(node648, 2),
        node651 = childNode(node650);
      IconView(node651, {
        name: "maximize",
        size: 16,
      });
      var node652 = siblingNode(node650, 2),
        node653 = childNode(node652);
      (IconView(node653, {
        name: "close",
        size: 18,
      }),
        eventDirective("click", node648, () => windowAction("minimize")),
        eventDirective("click", node650, () => windowAction("maximize")),
        eventDirective("click", node652, () => windowAction("close")),
        appendNode(arg1852, local1756));
    };
    ifBlock(node609, (fn) => {
      isMac || fn(handler250);
    });
  }
  var node610 = siblingNode(node599, 2);
  let local1744;
  var node611 = childNode(node610),
    node612 = childNode(node611),
    node613 = childNode(node612);
  key(
    node613,
    () => get(derived70)?.id,
    (arg1854) => {
      var local1757 = tplDivSlot(),
        node654 = childNode(local1757);
      let local1758;
      var node655 = childNode(node654);
      {
        let derived79 = userDerived(() => get(derived70)?.thumbnail);
        CoverImageView(node655, {
          get url() {
            return get(derived79);
          },
          size: 520,
          lazy: !1,
        });
      }
      var node656 = siblingNode(node654, 2);
      {
        var handler257 = (arg1855) => {
          var local1759 = tplDivCaption(),
            node657 = childNode(local1759),
            node658 = firstChildNode(node657, !0),
            node659 = siblingNode(node657, 2),
            node660 = childNode(node659);
          (TrackArtistsView(node660, {
            get track() {
              return get(derived70);
            },
          }),
            templateEffect(
              (arg1856) => setText(node658, arg1856),
              [() => cleanTrackTitle(get(derived70).title)],
            ),
            appendNode(arg1855, local1759));
        };
        ifBlock(node656, (fn) => {
          get(derived70) && fn(handler257);
        });
      }
      (templateEffect(
        () =>
          (local1758 = setClass(
            node654,
            1,
            "art svelte-18dlyq5",
            null,
            local1758,
            {
              paused: !store11.playing,
            },
          )),
      ),
        transition(1, local1757, () => handler247),
        transition(2, local1757, () => handler248),
        appendNode(arg1854, local1757));
    },
  );
  var node614 = siblingNode(node611, 2),
    node615 = childNode(node614);
  {
    var handler251 = (arg1858) => {
        var local1760 = tplDivScroller();
        (each(
          local1760,
          21,
          () => get(derived72),
          eachIndex,
          (arg1859, arg1860, arg1861) => {
            var derived80 = userDerived(() => toArray(get(arg1860), 2));
            let handler258 = () => get(derived80)[0],
              handler259 = () => get(derived80)[1];
            const derived81 = userDerived(() =>
              Math.abs(arg1861 - get(derived73)),
            );
            var local1761 = tplButton13();
            let local1762;
            var node661 = childNode(local1761);
            {
              var handler260 = (arg1862) => {
                  var node662 = textNode();
                  (templateEffect(() => setText(node662, handler259())),
                    appendNode(arg1862, node662));
                },
                handler261 = (arg1863) => {
                  var local1763 = tplSpanDots2();
                  appendNode(arg1863, local1763);
                };
              ifBlock(node661, (fn) => {
                handler259() ? fn(handler260) : fn(handler261, -1);
              });
            }
            (bindThis(
              local1761,
              (arg1865, arg1866) => (_[arg1866] = arg1865),
              (arg1867) => _?.[arg1867],
              () => [arg1861],
            ),
              templateEffect(
                (arg1868, arg1869) => {
                  ((local1762 = setClass(
                    local1761,
                    1,
                    "line svelte-18dlyq5",
                    null,
                    local1762,
                    {
                      active: arg1861 === get(derived73),
                    },
                  )),
                    setStyle(
                      local1761,
                      `--blur:${arg1868 ?? ""}px; --i:${arg1869 ?? ""}`,
                    ));
                },
                [
                  () =>
                    arg1861 === get(derived73)
                      ? 0
                      : Math.min(2, get(derived81) * 0.55),
                  () => Math.abs(arg1861 - Math.max(0, get(derived73))),
                ],
              ),
              eventDirective("click", local1761, () =>
                seekTo(handler258() / 1e3),
              ),
              appendNode(arg1859, local1761));
          },
        ),
          templateEffect(() =>
            setStyle(
              local1760,
              `transform: translate3d(0, ${-(get(derived74) + get(state55))}px, 0)`,
            ),
          ),
          appendNode(arg1858, local1760));
      },
      handler252 = (arg1870) => {
        var local1764 = tplDivSkeleton();
        (each(
          local1764,
          20,
          () => [72, 54, 86, 40, 66],
          eachIndex,
          (arg1871, arg1872, arg1873) => {
            var local1765 = tplSpan6();
            (templateEffect(() =>
              setStyle(local1765, `width:${arg1872 ?? ""}%; --i:${arg1873}`),
            ),
              appendNode(arg1871, local1765));
          },
        ),
          appendNode(arg1870, local1764));
      },
      handler253 = (arg1874) => {
        var local1766 = tplDivPlain(),
          node663 = firstChildNode(local1766, !0);
        (templateEffect(() => setText(node663, get(state52).plain)),
          appendNode(arg1874, local1766));
      };
    ifBlock(node615, (fn) => {
      get(derived72).length
        ? fn(handler251)
        : get(derived70) && !get(state52) && !get(state53)
          ? fn(handler252, 1)
          : get(state52)?.plain && fn(handler253, 2);
    });
  }
  var node616 = siblingNode(node610, 2),
    node617 = childNode(node616),
    node618 = childNode(node617),
    node619 = firstChildNode(node618, !0),
    node620 = siblingNode(node618, 2),
    node621 = siblingNode(node620, 2),
    node622 = firstChildNode(node621),
    node623 = siblingNode(node617, 2),
    node624 = childNode(node623),
    node625 = childNode(node624),
    node626 = firstChildNode(node625, !0),
    node627 = siblingNode(node625, 2);
  {
    var handler254 = (arg1876) => {
      var local1767 = tplSpanArtist2(),
        node664 = childNode(local1767);
      (TrackArtistsView(node664, {
        get track() {
          return get(derived70);
        },
      }),
        appendNode(arg1876, local1767));
    };
    ifBlock(node627, (fn) => {
      get(derived70) && fn(handler254);
    });
  }
  var node628 = siblingNode(node624, 2),
    node629 = childNode(node628);
  let local1745;
  var node630 = childNode(node629);
  (IconView(node630, {
    name: "shuffle",
    size: 17,
  }),
    action(
      node629,
      (arg1878, arg1879) => popAction?.(arg1878, arg1879),
      () => "shuffle",
    ));
  var node631 = siblingNode(node629, 2),
    node632 = childNode(node631);
  (IconView(node632, {
    name: "prev",
    size: 22,
    filled: !0,
  }),
    action(
      node631,
      (arg1880, arg1881) => popAction?.(arg1880, arg1881),
      () => "prev",
    ));
  var node633 = siblingNode(node631, 2),
    node634 = childNode(node633);
  {
    let derived82 = userDerived(() => (store11.playing ? "pause" : "play"));
    IconView(node634, {
      get name() {
        return get(derived82);
      },
      size: 22,
      filled: !0,
    });
  }
  action(
    node633,
    (arg1882, arg1883) => popAction?.(arg1882, arg1883),
    () => "play",
  );
  var node635 = siblingNode(node633, 2),
    node636 = childNode(node635);
  (IconView(node636, {
    name: "next",
    size: 22,
    filled: !0,
  }),
    action(
      node635,
      (arg1884, arg1885) => popAction?.(arg1884, arg1885),
      () => "next",
    ));
  var node637 = siblingNode(node635, 2);
  let local1746;
  var node638 = childNode(node637);
  {
    let derived83 = userDerived(() =>
      store11.repeat === "one" ? "repeat-one" : "repeat",
    );
    IconView(node638, {
      get name() {
        return get(derived83);
      },
      size: 17,
    });
  }
  action(
    node637,
    (arg1886, arg1887) => popAction?.(arg1886, arg1887),
    () => "repeat",
  );
  var node639 = siblingNode(node628, 2),
    node640 = childNode(node639);
  {
    var handler255 = (arg1888) => {
      var local1768 = tplButton14(),
        node665 = childNodeNormalized(local1768);
      let local1769;
      var node666 = childNode(node665);
      (IconView(node666, {
        name: "heart",
        size: 17,
        get filled() {
          return get(derived71);
        },
      }),
        action(
          node665,
          (arg1889, arg1890) => popAction?.(arg1889, arg1890),
          () => "heart",
        ));
      var node667 = siblingNode(node665, 2),
        node668 = childNode(node667);
      (IconView(node668, {
        name: "more",
        size: 19,
      }),
        templateEffect(() => {
          ((local1769 = setClass(
            node665,
            1,
            "tool svelte-18dlyq5",
            null,
            local1769,
            {
              on: get(derived71),
            },
          )),
            setAttributeCached(
              node665,
              "aria-label",
              get(derived71) ? "Togli dai preferiti" : "Aggiungi ai preferiti",
            ));
        }),
        eventDirective("click", node665, () => toggleFavorite(get(derived70))),
        eventDirective("click", node667, (arg1891) =>
          trackContextMenu(arg1891, get(derived70)),
        ),
        appendNode(arg1888, local1768));
    };
    ifBlock(node640, (fn) => {
      get(derived70) && fn(handler255);
    });
  }
  var node641 = siblingNode(node640, 2);
  VolumeControlView(node641, {
    bright: !0,
  });
  var node642 = siblingNode(node616, 2);
  let local1747;
  var node643 = siblingNode(childNode(node642), 2);
  (each(
    node643,
    23,
    () => get(derived77),
    (arg1893, arg1894) => arg1893.id + ":" + arg1894,
    (arg1895, arg1896, arg1897) => {
      var local1770 = tplFragment7(),
        node669 = childNodeNormalized(local1770);
      {
        var handler262 = (arg1898) => {
          var local1771 = tplDivLabel4();
          appendNode(arg1898, local1771);
        };
        ifBlock(node669, (fn) => {
          get(arg1897) === 0 && get(derived78) !== 0 && fn(handler262);
        });
      }
      var node670 = siblingNode(node669, 2);
      {
        var handler263 = (arg1900) => {
          var local1772 = tplDivLabel5();
          appendNode(arg1900, local1772);
        };
        ifBlock(node670, (fn) => {
          get(arg1897) === get(derived78) && fn(handler263);
        });
      }
      var node671 = siblingNode(node670, 2),
        handler264 = () => playRelative(get(arg1897));
      attributeEffect(
        node671,
        (arg1902) => ({
          class: "item",
          ...arg1902,
          onclick: handler264,
          [classSymbol]: {
            dragging: store15.from === get(arg1897),
            target:
              store15.over === get(arg1897) && store15.from !== get(arg1897),
          },
        }),
        [() => sortIndexAttribute(get(arg1897))],
        void 0,
        void 0,
        "svelte-18dlyq5",
      );
      var node672 = childNode(node671),
        node673 = childNode(node672);
      CoverImageView(node673, {
        get url() {
          return get(arg1896).thumbnail;
        },
        size: 48,
      });
      var node674 = siblingNode(node672, 2),
        node675 = childNode(node674),
        node676 = firstChildNode(node675, !0),
        node677 = siblingNode(node675),
        node678 = firstChildNode(node677, !0),
        node679 = siblingNode(node674, 2),
        node680 = firstChildNode(node679, !0);
      (templateEffect(
        (arg1903, arg1904) => {
          (setText(node676, arg1903),
            setText(node678, get(arg1896).artist),
            setText(node680, arg1904));
        },
        [
          () => cleanTrackTitle(get(arg1896).title),
          () =>
            get(arg1896).duration ? formatTime(get(arg1896).duration) : "",
        ],
      ),
        appendNode(arg1895, local1770));
    },
    (arg1905) => {
      var local1773 = tplPEmpty4(),
        node681 = firstChildNode(local1773, !0);
      (templateEffect(() =>
        setText(
          node681,
          store11.autoplay
            ? "Cerco brani simili…"
            : "Nessun altro brano in coda.",
        ),
      ),
        appendNode(arg1905, local1773));
    },
  ),
    action(
      node643,
      (arg1906, arg1907) => createSortableList?.(arg1906, arg1907),
      () => config9,
    ),
    templateEffect(
      (arg1908, arg1909, arg1910) => {
        ((local1741 = setClass(
          local1740,
          1,
          "now svelte-18dlyq5",
          null,
          local1741,
          {
            open: local1735(),
            idle: get(state56),
          },
        )),
          setAttributeCached(local1740, "aria-hidden", !local1735()),
          (local1740.inert = !local1735()),
          (local1742 = setClass(
            node605,
            1,
            "glass svelte-18dlyq5",
            null,
            local1742,
            {
              on: get(state58) && !get(derived75),
              off: get(derived75),
            },
          )),
          setAttributeCached(
            node605,
            "aria-label",
            get(derived75)
              ? "Testo non disponibile per questo brano"
              : get(state58)
                ? "Nascondi testo"
                : "Mostra testo",
          ),
          setAttributeCached(node605, "aria-pressed", get(state58)),
          (local1743 = setClass(
            node607,
            1,
            "glass svelte-18dlyq5",
            null,
            local1743,
            {
              on: get(state57),
            },
          )),
          setAttributeCached(node607, "aria-pressed", get(state57)),
          (local1744 = setClass(
            node610,
            1,
            "layout svelte-18dlyq5",
            null,
            local1744,
            {
              solo: get(derived76),
              narrow: get(state57),
            },
          )),
          setAttributeCached(node614, "aria-hidden", get(derived76)),
          setText(node619, arg1908),
          setAttributeCached(node620, "max", store11.duration || 0),
          setValue(node620, store11.position),
          setStyle(
            node620,
            `--p:${store11.duration ? (store11.position / store11.duration) * 100 : 0}%`,
          ),
          setText(node622, `-${arg1909 ?? ""}`),
          setText(node626, arg1910),
          (local1745 = setClass(
            node629,
            1,
            "tool toggle svelte-18dlyq5",
            null,
            local1745,
            {
              on: store11.shuffle,
            },
          )),
          setAttributeCached(
            node633,
            "aria-label",
            store11.playing ? "Pausa" : "Riproduci",
          ),
          (local1746 = setClass(
            node637,
            1,
            "tool toggle svelte-18dlyq5",
            null,
            local1746,
            {
              on: store11.repeat !== "off",
            },
          )),
          (local1747 = setClass(
            node642,
            1,
            "queue svelte-18dlyq5",
            null,
            local1747,
            {
              open: get(state57),
            },
          )),
          setAttributeCached(node642, "aria-hidden", !get(state57)),
          (node642.inert = !get(state57)));
      },
      [
        () => formatTime(store11.position),
        () => formatTime(Math.max(0, store11.duration - store11.position)),
        () =>
          get(derived70)
            ? cleanTrackTitle(get(derived70).title)
            : "Nessun brano",
      ],
    ),
    eventDirective("click", node602, () => local1735(!1)),
    eventDirective("click", node605, toggleLyrics),
    eventDirective("click", node607, () => setNumber(state57, !get(state57))),
    eventHandler("wheel", node614, onLyricsWheel),
    bindElementSize(node614, "clientHeight", (arg1911) =>
      setNumber(state54, arg1911),
    ),
    eventHandler("pointerenter", node616, () => {
      ((local1738 = !0), showControlsTemporarily());
    }),
    eventHandler("pointerleave", node616, () => {
      ((local1738 = !1), showControlsTemporarily());
    }),
    eventDirective("input", node620, (event) =>
      seekTo(+event.currentTarget.value),
    ),
    eventDirective("click", node629, function (...arg1913) {
      toggleShuffle?.apply(this, arg1913);
    }),
    eventDirective("click", node631, function (...arg1914) {
      previousTrack?.apply(this, arg1914);
    }),
    eventDirective("click", node633, function (...arg1915) {
      togglePlayback?.apply(this, arg1915);
    }),
    eventDirective("click", node635, () => onTrackEnded()),
    eventDirective("click", node637, function (...arg1916) {
      cycleRepeat?.apply(this, arg1916);
    }),
    appendNode(node950, local1740),
    pop());
}
delegateEvents(["click", "input"]);
const wrappedImageWidth = 1080,
  wrappedImageHeight = 1920,
  handler89 = (arg1917) =>
    new Intl.NumberFormat("it-IT", {
      useGrouping: "always",
    }).format(arg1917);
function updatePath(newPath) {
  return new Promise((fn) => {
    if (!newPath) return fn(null);
    const image = new Image();
    ((image.crossOrigin = "anonymous"),
      (image.onload = () => fn(image)),
      (image.onerror = () => fn(null)),
      (image.src = newPath));
  });
}
async function coverToDataUrl(arg1920, arg1921) {
  return updatePath(await getCoverUrl(arg1920, arg1921).catch(() => ""));
}
function roundRectPath(arg1922, arg1923, arg1924, arg1925, arg1926, arg1927) {
  (arg1922.beginPath(),
    arg1922.roundRect(arg1923, arg1924, arg1925, arg1926, arg1927));
}
function ellipsizeText(arg1928, arg1929, arg1930) {
  if (arg1928.measureText(arg1929).width <= arg1930) return arg1929;
  let local1775 = arg1929;
  for (
    ;
    local1775.length > 1 &&
    arg1928.measureText(`${local1775}…`).width > arg1930;
  )
    local1775 = local1775.slice(0, -1);
  return `${local1775.trimEnd()}…`;
}
function drawWrappedLogo(arg1931, arg1932, arg1933, arg1934) {
  ((arg1931.fillStyle = "#fff"),
    roundRectPath(arg1931, arg1932, arg1933, arg1934, arg1934, arg1934 * 0.28),
    arg1931.fill());
  const items = [0.22, 0.42, 0.6, 0.42, 0.22],
    local1777 = arg1934 * 0.08,
    local1778 = arg1934 * 0.08,
    local1779 =
      arg1932 +
      (arg1934 - (items.length * local1778 + (items.length - 1) * local1777)) /
        2;
  ((arg1931.fillStyle = "#07070a"),
    items.forEach((item, index) => {
      const local1780 = arg1934 * item;
      (roundRectPath(
        arg1931,
        local1779 + index * (local1778 + local1777),
        arg1933 + (arg1934 - local1780) / 2,
        local1778,
        local1780,
        local1778 / 2,
      ),
        arg1931.fill());
    }));
}
async function renderWrappedImage(arg1937, arg1938) {
  const element = document.createElement("canvas");
  ((element.width = wrappedImageWidth), (element.height = wrappedImageHeight));
  const local1782 = element.getContext("2d");
  local1782.imageSmoothingQuality = "high";
  const local1783 = arg1937.top_tracks.slice(0, 5),
    local1784 = arg1937.top_artists.slice(0, 5),
    [local1785, ...local1786] = await Promise.all([
      coverToDataUrl(local1783[0]?.image, 300),
      ...local1783.map((item) => coverToDataUrl(item.image, 300)),
    ]),
    result = await Promise.all(
      local1784.map((item) => coverToDataUrl(item.image, 120)),
    );
  ((local1782.fillStyle = "#07070a"),
    local1782.fillRect(0, 0, wrappedImageWidth, wrappedImageHeight),
    local1785 &&
      (local1782.save(),
      (local1782.filter = "blur(90px) saturate(1.7) brightness(0.75)"),
      local1782.drawImage(
        local1785,
        -260,
        -260,
        wrappedImageWidth + 520,
        wrappedImageWidth + 520,
      ),
      local1782.restore()));
  const local1788 = local1782.createLinearGradient(0, 0, 0, wrappedImageHeight);
  (local1788.addColorStop(0, "rgba(7,7,10,0.15)"),
    local1788.addColorStop(0.42, "rgba(7,7,10,0.72)"),
    local1788.addColorStop(1, "rgba(7,7,10,0.97)"),
    (local1782.fillStyle = local1788),
    local1782.fillRect(0, 0, wrappedImageWidth, wrappedImageHeight));
  const local1789 = 88;
  ((local1782.textBaseline = "alphabetic"),
    drawWrappedLogo(local1782, local1789, 96, 72),
    (local1782.fillStyle = "#fff"),
    (local1782.font = '700 48px "Segoe UI"'),
    local1782.fillText("onda", local1789 + 96, 148),
    (local1782.font = '600 32px "Segoe UI"'),
    (local1782.fillStyle = "rgba(255,255,255,0.7)"),
    (local1782.textAlign = "right"),
    local1782.fillText(arg1938, wrappedImageWidth - local1789, 145),
    (local1782.textAlign = "left"),
    (local1782.fillStyle = "rgba(255,255,255,0.8)"),
    (local1782.font = '700 44px "Segoe UI"'),
    local1782.fillText("Il mio Wrapped", local1789, 330),
    (local1782.fillStyle = "#fff"),
    (local1782.font = '900 230px "Segoe UI Black", "Segoe UI"'),
    local1782.fillText(handler89(arg1937.minutes), local1789 - 8, 540),
    (local1782.font = '700 54px "Segoe UI"'),
    local1782.fillText("minuti di ascolto", local1789, 620));
  const items = [
      [arg1937.plays, "ascolti"],
      [arg1937.tracks, "brani"],
      [arg1937.artists, "artisti"],
    ],
    local1791 = (wrappedImageWidth - local1789 * 2 - 40) / 3;
  (items.forEach(([arg1941, arg1942], index) => {
    const local1793 = local1789 + index * (local1791 + 20);
    ((local1782.fillStyle = "rgba(255,255,255,0.08)"),
      roundRectPath(local1782, local1793, 690, local1791, 150, 28),
      local1782.fill(),
      (local1782.fillStyle = "#fff"),
      (local1782.font = '900 64px "Segoe UI Black", "Segoe UI"'),
      local1782.fillText(handler89(arg1941), local1793 + 30, 775),
      (local1782.fillStyle = "rgba(255,255,255,0.62)"),
      (local1782.font = '600 30px "Segoe UI"'),
      local1782.fillText(arg1942, local1793 + 30, 818));
  }),
    (local1782.fillStyle = "#fff"),
    (local1782.font = '800 46px "Segoe UI"'),
    local1782.fillText("Brani più ascoltati", local1789, 940),
    local1783.forEach((item, index) => {
      const local1794 = 980 + index * 118;
      ((local1782.fillStyle = "rgba(255,255,255,0.55)"),
        (local1782.font = '800 40px "Segoe UI"'),
        local1782.fillText(String(index + 1), local1789, local1794 + 62));
      const local1795 = local1786[index];
      (local1782.save(),
        roundRectPath(local1782, local1789 + 52, local1794, 96, 96, 16),
        local1782.clip(),
        local1795
          ? local1782.drawImage(local1795, local1789 + 52, local1794, 96, 96)
          : ((local1782.fillStyle = "rgba(255,255,255,0.1)"),
            local1782.fillRect(local1789 + 52, local1794, 96, 96)),
        local1782.restore(),
        (local1782.fillStyle = "#fff"),
        (local1782.font = '700 38px "Segoe UI"'),
        local1782.fillText(
          ellipsizeText(
            local1782,
            item.name,
            wrappedImageWidth - local1789 * 2 - 190,
          ),
          local1789 + 172,
          local1794 + 42,
        ),
        (local1782.fillStyle = "rgba(255,255,255,0.62)"),
        (local1782.font = '500 30px "Segoe UI"'),
        local1782.fillText(
          ellipsizeText(
            local1782,
            item.subtitle,
            wrappedImageWidth - local1789 * 2 - 190,
          ),
          local1789 + 172,
          local1794 + 82,
        ));
    }),
    (local1782.fillStyle = "#fff"),
    (local1782.font = '800 46px "Segoe UI"'),
    local1782.fillText("Artisti più ascoltati", local1789, 1640));
  const _ = (wrappedImageWidth - local1789 * 2) / 5;
  (local1784.forEach((item, index) => {
    const local1796 = local1789 + _ * index + _ / 2,
      local1797 = 62;
    (local1782.save(),
      local1782.beginPath(),
      local1782.arc(local1796, 1730, local1797, 0, Math.PI * 2),
      local1782.clip(),
      result[index]
        ? local1782.drawImage(
            result[index],
            local1796 - local1797,
            1730 - local1797,
            local1797 * 2,
            local1797 * 2,
          )
        : ((local1782.fillStyle = "rgba(255,255,255,0.1)"),
          local1782.fillRect(
            local1796 - local1797,
            1730 - local1797,
            local1797 * 2,
            local1797 * 2,
          )),
      local1782.restore(),
      (local1782.fillStyle = "#fff"),
      (local1782.font = '700 26px "Segoe UI"'),
      (local1782.textAlign = "center"),
      local1782.fillText(
        ellipsizeText(local1782, item.name, _ - 12),
        local1796,
        1830,
      ),
      (local1782.textAlign = "left"));
  }),
    (local1782.fillStyle = "rgba(255,255,255,0.45)"),
    (local1782.font = '600 26px "Segoe UI"'),
    (local1782.textAlign = "center"),
    local1782.fillText("Ascoltato con Onda", wrappedImageWidth / 2, 1885),
    (local1782.textAlign = "left"));
  const promise = await new Promise((resolve) =>
    element.toBlob(resolve, "image/png"),
  );
  return new Uint8Array(await promise.arrayBuffer());
}
var tplButton15 = template("<button> </button>"),
  tplOption = template('<option class="svelte-1a649e4"> </option>'),
  tplSelect = template(
    '<select aria-label="Mese passato"><option class="svelte-1a649e4">Mese passato…</option><!></select>',
  ),
  tplLabelPhone = template(
    '<label class="phone svelte-1a649e4"><input type="checkbox"/> Includi iPhone</label>',
  ),
  tplSpanRecord = template('<span class="record svelte-1a649e4"> </span>'),
  tplDivTile = template(
    '<div class="tile rise svelte-1a649e4"><strong class="svelte-1a649e4"> </strong><span class="svelte-1a649e4"> </span></div>',
  ),
  tplButtonBar = template(
    '<button class="bar svelte-1a649e4"><span class="svelte-1a649e4"></span></button>',
  ),
  tplDivTip = template(
    '<div class="tip svelte-1a649e4"><strong class="svelte-1a649e4"> </strong><span> </span></div>',
  ),
  tplDivChart = template(
    '<div class="chart rise svelte-1a649e4" style="--i:7"><h2 class="svelte-1a649e4">Minuti al giorno</h2> <div class="bars svelte-1a649e4" role="img" aria-label="Minuti di ascolto per giorno"><!> <!></div> <div class="axis svelte-1a649e4"><span> </span><span> </span></div></div>',
  ),
  tplButtonEntry = template(
    '<button class="entry svelte-1a649e4"><span class="rank svelte-1a649e4"></span> <span class="cover svelte-1a649e4"><!></span> <span class="text svelte-1a649e4"><span class="name svelte-1a649e4"> </span><span class="sub svelte-1a649e4"> </span></span> <span class="value svelte-1a649e4"> </span></button>',
  ),
  tplButtonEntry2 = template(
    '<button class="entry svelte-1a649e4"><span class="rank svelte-1a649e4"></span> <span class="cover round svelte-1a649e4"><!></span> <span class="text svelte-1a649e4"><span class="name svelte-1a649e4"> </span></span> <span class="value svelte-1a649e4"> </span></button>',
  ),
  tplDivHero2 = template(
    '<div class="hero rise svelte-1a649e4" style="--i:2"><span class="big svelte-1a649e4"> </span> <span class="unit svelte-1a649e4">minuti di ascolto</span> <!></div> <div class="tiles svelte-1a649e4"></div> <!> <div class="lists svelte-1a649e4"><div class="rise" style="--i:8"><h2 class="svelte-1a649e4">Brani più ascoltati</h2> <!></div> <div class="rise" style="--i:9"><h2 class="svelte-1a649e4">Artisti più ascoltati</h2> <!></div></div>',
    1,
  ),
  tplDiv2 = template(
    '<div class="svelte-1a649e4"><strong class="svelte-1a649e4"> </strong><span class="svelte-1a649e4"> </span></div>',
  ),
  tplDiv3 = template(
    '<div class="svelte-1a649e4"><strong class="svelte-1a649e4"> </strong><span translate="no" class="svelte-1a649e4"> </span></div>',
  ),
  tplSpanCol = template(
    '<span class="col svelte-1a649e4"><span></span><small class="svelte-1a649e4"></small></span>',
  ),
  tplSpanCol2 = template(
    '<span class="col svelte-1a649e4"><span></span><small class="svelte-1a649e4"> </small></span>',
  ),
  tplDivCardBlock = template(
    '<div class="card-block rise svelte-1a649e4" style="--i:11"><h2 class="svelte-1a649e4">Quando ascolti</h2> <p class="note svelte-1a649e4"> </p> <div class="mini-bars svelte-1a649e4"></div> <div class="mini-bars week svelte-1a649e4"></div></div>',
  ),
  tplSection6 = template(
    '<section><header class="svelte-1a649e4"><h1 class="rise svelte-1a649e4">Il tuo Wrapped</h1> <div class="tools rise svelte-1a649e4" style="--i:1"><button class="save svelte-1a649e4"><!> </button> <div><span class="thumb svelte-1a649e4" aria-hidden="true"></span> <!></div> <!> <!></div></header> <!> <div class="lists extra svelte-1a649e4"><div class="card-block rise svelte-1a649e4" style="--i:10"><h2 class="svelte-1a649e4">Serie e record</h2> <div class="facts svelte-1a649e4"><div class="svelte-1a649e4"><strong class="svelte-1a649e4"> </strong><span class="svelte-1a649e4"> </span></div> <div class="svelte-1a649e4"><strong class="svelte-1a649e4"> </strong><span class="svelte-1a649e4">serie più lunga</span></div> <!> <!></div></div> <!></div></section>',
  );
function QuestoMeseView(arg1949, arg1950) {
  push(arg1950, !0);
  let derived84 = userDerived(
      () => Object.keys(store1.extra.remote ?? {}).length > 0,
    ),
    state59 = state(!0),
    derived85 = userDerived(() => mergeRemoteExtra(store1.extra));
  userEffect(() => {
    loadStats();
  });
  let derived86 = userDerived(() =>
    [
      ...new Set([
        ...Object.keys(store9.months ?? {}),
        ...(get(derived84) ? Object.keys(get(derived85).months) : []),
      ]),
    ]
      .filter((item) => item !== local1801[0].key)
      .sort()
      .reverse()
      .slice(0, 24),
  );
  const handler265 = (arg1952) =>
    new Date(`${arg1952}-15T12:00:00`).toLocaleDateString(handler67(), {
      month: "long",
      year: "numeric",
    });
  let derived87 = userDerived(() =>
      get(state59) && get(derived84)
        ? handler44(store1.extra.hours, get(derived85).hours)
        : store1.extra.hours,
    ),
    derived88 = userDerived(() =>
      get(state59) && get(derived84)
        ? handler44(store1.extra.weekdays, get(derived85).weekdays)
        : store1.extra.weekdays,
    ),
    derived89 = userDerived(() =>
      get(state59) && get(derived84)
        ? sumCounters(store9.days, get(derived85).days)
        : store9.days,
    ),
    derived90 = userDerived(() => computeStreak(get(derived89))),
    derived91 = userDerived(() =>
      computeTopEntries(
        get(derived89),
        get(state59) && get(derived84)
          ? collectHistory(store1.extra)
          : store1.extra.history,
      ),
    );
  const items = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
    _ = (arg1953) =>
      arg1953.some((item) => item > 0)
        ? arg1953.indexOf(Math.max(...arg1953))
        : -1,
    handler266 = (arg1955) => {
      const local1804 = Math.max(1, ...arg1955);
      return arg1955.map((item) => item / local1804);
    },
    handler267 = (arg1957) =>
      arg1957 < 6
        ? "di notte"
        : arg1957 < 12
          ? "la mattina"
          : arg1957 < 18
            ? "il pomeriggio"
            : arg1957 < 22
              ? "la sera"
              : "a tarda sera",
    local1799 = [
      "il lunedì",
      "il martedì",
      "il mercoledì",
      "il giovedì",
      "il venerdì",
      "il sabato",
      "la domenica",
    ];
  let state60 = state(!1);
  async function invokeSavePng2() {
    if (!(!get(state62) || get(state60))) {
      setNumber(state60, !0);
      try {
        const local1805 =
            local1801.find((item) => item.key === get(state61))?.label ?? "",
          result = await renderWrappedImage(get(state62), local1805),
          local1807 = `Onda Wrapped ${local1805} ${new Date().toISOString().slice(0, 10)}`;
        if (isTauri) {
          const { invoke: local1808 } = await handler2(async () => {
            const { invoke: local1809 } = await import("./tauri-core.js");
            return {
              invoke: local1809,
            };
          }, []);
          (await local1808("save_png", {
            name: local1807,
            bytes: Array.from(result),
          }),
            showToast("Immagine salvata in Immagini \\ Onda"));
        } else {
          const element = document.createElement("a");
          ((element.href = URL.createObjectURL(
            new Blob([result], {
              type: "image/png",
            }),
          )),
            (element.download = `${local1807}.png`),
            element.click());
        }
      } catch (local1811) {
        showToast(`Immagine non salvata: ${local1811}`);
      } finally {
        setNumber(state60, !1);
      }
    }
  }
  const date = new Date(),
    local1801 = [
      {
        key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
        label: "Questo mese",
      },
      {
        key: String(date.getFullYear()),
        label: "Quest'anno",
      },
      {
        key: "",
        label: "Sempre",
      },
    ];
  let state61 = state(storeSource(local1801[0].key)),
    state62 = state(null),
    state63 = state(0);
  userEffect(() => {
    const local1812 = get(state61),
      local1813 =
        get(state59) && get(derived84)
          ? snapshot({
              months: get(derived85).months,
              days: get(derived85).days,
              meta: get(derived85).meta,
            })
          : null;
    invokeStatsSummary(local1812, local1813).then((value) => {
      local1812 === get(state61) &&
        (setNumber(state62, value, !0), animateScrollTo(value.minutes));
    });
  });
  function animateScrollTo(arg1960) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return setNumber(state63, arg1960, !0);
    const local1814 = performance.now(),
      handler276 = (arg1961) => {
        const local1815 = Math.min(1, (arg1961 - local1814) / 1100);
        (setNumber(
          state63,
          Math.round(arg1960 * (1 - Math.pow(1 - local1815, 3))),
          !0,
        ),
          local1815 < 1 && requestAnimationFrame(handler276));
      };
    requestAnimationFrame(handler276);
  }
  const handler268 = (arg1962) =>
      new Intl.NumberFormat(handler67(), {
        useGrouping: "always",
      }).format(arg1962),
    handler269 = (arg1963) =>
      new Date(`${arg1963}T12:00:00`).toLocaleDateString(handler67(), {
        day: "numeric",
        month: "long",
      });
  let derived92 = userDerived(() => (get(state62)?.daily ?? []).slice(-31)),
    derived93 = userDerived(() =>
      Math.max(1, ...get(derived92).map(([, arg1964]) => arg1964)),
    ),
    state64 = state(-1),
    derived94 = userDerived(() =>
      local1801.findIndex((item) => item.key === get(state61)),
    ),
    derived95 = userDerived(() =>
      get(derived86).includes(get(state61)) ? handler265(get(state61)) : "",
    );
  var local1802 = tplSection6(),
    node682 = childNode(local1802),
    node683 = siblingNode(childNode(node682), 2),
    node684 = childNode(node683),
    node685 = childNode(node684);
  IconView(node685, {
    name: "download",
    size: 17,
  });
  var node686 = siblingNode(node685),
    node687 = siblingNode(node684, 2);
  let local1803;
  var node688 = siblingNode(childNode(node687), 2);
  each(
    node688,
    17,
    () => local1801,
    eachIndex,
    (arg1966, arg1967) => {
      var local1816 = tplButton15();
      let local1817;
      var node706 = firstChildNode(local1816, !0);
      (templateEffect(() => {
        ((local1817 = setClass(
          local1816,
          1,
          "svelte-1a649e4",
          null,
          local1817,
          {
            on: get(arg1967).key === get(state61),
          },
        )),
          setText(node706, get(arg1967).label));
      }),
        eventDirective("click", local1816, () =>
          setNumber(state61, get(arg1967).key, !0),
        ),
        appendNode(arg1966, local1816));
    },
  );
  var node689 = siblingNode(node687, 2);
  {
    var handler270 = (arg1968) => {
      var local1818 = tplSelect();
      let local1819;
      var node707 = childNode(local1818);
      node707.value = node707.__value = "";
      var node708 = siblingNode(node707);
      each(
        node708,
        17,
        () => get(derived86),
        eachIndex,
        (arg1969, arg1970) => {
          var local1821 = tplOption(),
            node709 = firstChildNode(local1821, !0),
            config38 = {};
          (templateEffect(
            (arg1971) => {
              (setText(node709, arg1971),
                config38 !== (config38 = get(arg1970)) &&
                  (local1821.value = (local1821.__value = config38) ?? ""));
            },
            [() => handler265(get(arg1970))],
          ),
            appendNode(arg1969, local1821));
        },
      );
      var local1820;
      (observeSelectValue(local1818),
        templateEffect(() => {
          ((local1819 = setClass(
            local1818,
            1,
            "months svelte-1a649e4",
            null,
            local1819,
            {
              on: !!get(derived95),
            },
          )),
            local1820 !== (local1820 = get(derived95) ? get(state61) : "") &&
              ((local1818.value = (local1818.__value = local1820) ?? ""),
              selectOption(local1818, local1820)));
        }),
        eventDirective(
          "change",
          local1818,
          (event) =>
            event.currentTarget.value &&
            setNumber(state61, event.currentTarget.value, !0),
        ),
        appendNode(arg1968, local1818));
    };
    ifBlock(node689, (fn) => {
      get(derived86).length && fn(handler270);
    });
  }
  var node690 = siblingNode(node689, 2);
  {
    var handler271 = (arg1974) => {
      var local1822 = tplLabelPhone(),
        node710 = childNode(local1822);
      (bindChecked(
        node710,
        () => get(state59),
        (arg1975) => setNumber(state59, arg1975),
      ),
        appendNode(arg1974, local1822));
    };
    ifBlock(node690, (fn) => {
      get(derived84) && fn(handler271);
    });
  }
  var node691 = siblingNode(node682, 2);
  {
    var handler272 = (arg1977) => {
      var node711 = empty(),
        node712 = childNodeNormalized(node711);
      (key(
        node712,
        () => get(state61),
        (arg1978) => {
          var local1823 = tplDivHero2(),
            node713 = childNodeNormalized(local1823),
            node714 = childNode(node713),
            node715 = firstChildNode(node714, !0),
            node716 = siblingNode(node714, 4);
          {
            var handler277 = (arg1979) => {
              var local1824 = tplSpanRecord(),
                node724 = firstChildNode(local1824);
              (templateEffect(
                (arg1980, arg1981) =>
                  setText(
                    node724,
                    `Giorno record: ${arg1980 ?? ""}, ${arg1981 ?? ""} minuti`,
                  ),
                [
                  () => handler269(get(state62).best_day[0]),
                  () => handler268(get(state62).best_day[1]),
                ],
              ),
                appendNode(arg1979, local1824));
            };
            ifBlock(node716, (fn) => {
              get(state62).best_day && fn(handler277);
            });
          }
          var node717 = siblingNode(node713, 2);
          each(
            node717,
            21,
            () => [
              [get(state62).plays, "ascolti"],
              [get(state62).tracks, "brani diversi"],
              [get(state62).artists, "artisti"],
              [get(state62).days_active, "giorni di musica"],
            ],
            eachIndex,
            (arg1983, arg1984, arg1985) => {
              var derived97 = userDerived(() => toArray(get(arg1984), 2));
              let handler279 = () => get(derived97)[0],
                handler280 = () => get(derived97)[1];
              var local1825 = tplDivTile();
              setStyle(local1825, `--i:${3 + arg1985}`);
              var node725 = childNode(local1825),
                node726 = firstChildNode(node725, !0),
                node727 = siblingNode(node725),
                node728 = firstChildNode(node727, !0);
              (templateEffect(
                (arg1986) => {
                  (setText(node726, arg1986), setText(node728, handler280()));
                },
                [() => handler268(handler279())],
              ),
                appendNode(arg1983, local1825));
            },
          );
          var node718 = siblingNode(node717, 2);
          {
            var handler278 = (arg1987) => {
              var local1826 = tplDivChart(),
                node729 = siblingNode(childNode(local1826), 2),
                node730 = childNode(node729);
              each(
                node730,
                17,
                () => get(derived92),
                eachIndex,
                (arg1988, arg1989, arg1990) => {
                  var derived98 = userDerived(() => toArray(get(arg1989), 2));
                  let handler282 = () => get(derived98)[0],
                    handler283 = () => get(derived98)[1];
                  var local1827 = tplButtonBar();
                  (templateEffect(
                    (arg1991) => {
                      (setStyle(
                        local1827,
                        `--h:${(handler283() / get(derived93)) * 100}%; --d:${arg1990 * 18}ms`,
                      ),
                        setAttributeCached(
                          local1827,
                          "aria-label",
                          `${arg1991 ?? ""}: ${handler283() ?? ""} minuti`,
                        ));
                    },
                    [() => handler269(handler282())],
                  ),
                    eventHandler("pointerenter", local1827, () =>
                      setNumber(state64, arg1990, !0),
                    ),
                    eventHandler("pointerleave", local1827, () =>
                      setNumber(state64, -1),
                    ),
                    appendNode(arg1988, local1827));
                },
              );
              var node731 = siblingNode(node730, 2);
              {
                var handler281 = (arg1992) => {
                  var local1828 = tplDivTip(),
                    node737 = childNode(local1828),
                    node738 = firstChildNode(node737),
                    node739 = siblingNode(node737),
                    node740 = firstChildNode(node739, !0);
                  (templateEffect(
                    (arg1993, arg1994) => {
                      (setStyle(
                        local1828,
                        `left:${((get(state64) + 0.5) / get(derived92).length) * 100}%`,
                      ),
                        setText(node738, `${arg1993 ?? ""} min`),
                        setText(node740, arg1994));
                    },
                    [
                      () => handler268(get(derived92)[get(state64)][1]),
                      () => handler269(get(derived92)[get(state64)][0]),
                    ],
                  ),
                    appendNode(arg1992, local1828));
                };
                ifBlock(node731, (fn) => {
                  get(state64) >= 0 && fn(handler281);
                });
              }
              var node732 = siblingNode(node729, 2),
                node733 = childNode(node732),
                node734 = firstChildNode(node733, !0),
                node735 = siblingNode(node733),
                node736 = firstChildNode(node735, !0);
              (templateEffect(
                (arg1996, arg1997) => {
                  (setText(node734, arg1996), setText(node736, arg1997));
                },
                [
                  () => handler269(get(derived92)[0][0]),
                  () =>
                    handler269(get(derived92)[get(derived92).length - 1][0]),
                ],
              ),
                appendNode(arg1987, local1826));
            };
            ifBlock(node718, (fn) => {
              get(derived92).length > 1 && fn(handler278);
            });
          }
          var node719 = siblingNode(node718, 2),
            node720 = childNode(node719),
            node721 = siblingNode(childNode(node720), 2);
          each(
            node721,
            17,
            () => get(state62).top_tracks,
            eachIndex,
            (arg1999, arg2000, arg2001) => {
              var local1829 = tplButtonEntry(),
                node741 = childNode(local1829);
              node741.textContent = arg2001 + 1;
              var node742 = siblingNode(node741, 2),
                node743 = childNode(node742);
              CoverImageView(node743, {
                get url() {
                  return get(arg2000).image;
                },
                size: 56,
              });
              var node744 = siblingNode(node742, 2),
                node745 = childNode(node744),
                node746 = firstChildNode(node745, !0),
                node747 = siblingNode(node745),
                node748 = firstChildNode(node747),
                node749 = siblingNode(node744, 2),
                node750 = firstChildNode(node749);
              (templateEffect(
                (arg2002) => {
                  (setText(node746, get(arg2000).name),
                    setText(
                      node748,
                      `${get(arg2000).subtitle ?? ""} · ${get(arg2000).plays ?? ""} ascolti`,
                    ),
                    setText(node750, `${arg2002 ?? ""} min`));
                },
                [() => handler268(get(arg2000).minutes)],
              ),
                eventDirective(
                  "click",
                  local1829,
                  () =>
                    get(arg2000).id &&
                    playTrackNow({
                      id: get(arg2000).id,
                      title: get(arg2000).name,
                      artist: get(arg2000).subtitle,
                      album: "",
                      duration: 0,
                      thumbnail: get(arg2000).image,
                    }),
                ),
                appendNode(arg1999, local1829));
            },
          );
          var node722 = siblingNode(node720, 2),
            node723 = siblingNode(childNode(node722), 2);
          (each(
            node723,
            17,
            () => get(state62).top_artists,
            eachIndex,
            (arg2003, arg2004, arg2005) => {
              var local1830 = tplButtonEntry2(),
                node751 = childNode(local1830);
              node751.textContent = arg2005 + 1;
              var node752 = siblingNode(node751, 2),
                node753 = childNode(node752);
              CoverImageView(node753, {
                get url() {
                  return get(arg2004).image;
                },
                size: 56,
              });
              var node754 = siblingNode(node752, 2),
                node755 = childNode(node754),
                node756 = firstChildNode(node755, !0),
                node757 = siblingNode(node754, 2),
                node758 = firstChildNode(node757);
              (templateEffect(
                (arg2006) => {
                  (setText(node756, get(arg2004).name),
                    setText(node758, `${arg2006 ?? ""} min`));
                },
                [() => handler268(get(arg2004).minutes)],
              ),
                eventDirective("click", local1830, () =>
                  openArtistByName({
                    name: get(arg2004).name,
                    id: "",
                  }),
                ),
                appendNode(arg2003, local1830));
            },
          ),
            templateEffect(
              (arg2007) => setText(node715, arg2007),
              [() => handler268(get(state63))],
            ),
            appendNode(arg1978, local1823));
        },
      ),
        appendNode(arg1977, node711));
    };
    ifBlock(node691, (fn) => {
      get(state62) && fn(handler272);
    });
  }
  var node692 = siblingNode(node691, 2),
    node693 = childNode(node692),
    node694 = siblingNode(childNode(node693), 2),
    node695 = childNode(node694),
    node696 = childNode(node695),
    node697 = firstChildNode(node696, !0),
    node698 = siblingNode(node696),
    node699 = firstChildNode(node698, !0),
    node700 = siblingNode(node695, 2),
    node701 = childNode(node700),
    node702 = firstChildNode(node701, !0),
    node703 = siblingNode(node700, 2);
  {
    var handler273 = (arg2009) => {
      var local1831 = tplDiv2(),
        node759 = childNode(local1831),
        node760 = firstChildNode(node759),
        node761 = siblingNode(node759),
        node762 = firstChildNode(node761);
      (templateEffect(
        (arg2010, arg2011) => {
          (setText(node760, `${arg2010 ?? ""} min`),
            setText(node762, `giorno record, ${arg2011 ?? ""}`));
        },
        [
          () => handler268(Math.round(get(derived91).bestDay.ms / 6e4)),
          () => handler269(get(derived91).bestDay.key),
        ],
      ),
        appendNode(arg2009, local1831));
    };
    ifBlock(node703, (fn) => {
      get(derived91).bestDay && fn(handler273);
    });
  }
  var node704 = siblingNode(node703, 2);
  {
    var handler274 = (arg2013) => {
      const derived99 = userDerived(
        () =>
          findTrackMeta(store1.extra, get(derived91).repeat.id) ??
          store9.meta?.[get(derived91).repeat.id],
      );
      var node763 = empty(),
        node764 = childNodeNormalized(node763);
      {
        var handler284 = (arg2014) => {
          var local1832 = tplDiv3(),
            node765 = childNode(local1832),
            node766 = firstChildNode(node765),
            node767 = siblingNode(node765),
            node768 = firstChildNode(node767);
          (templateEffect(
            (arg2015) => {
              (setText(node766, `${get(derived91).repeat.n ?? ""} volte`),
                setText(
                  node768,
                  `«${get(derived99).title ?? ""}» in un giorno (${arg2015 ?? ""})`,
                ));
            },
            [() => handler269(get(derived91).repeat.key)],
          ),
            appendNode(arg2014, local1832));
        };
        ifBlock(node764, (fn) => {
          get(derived99) && fn(handler284);
        });
      }
      appendNode(arg2013, node763);
    };
    ifBlock(node704, (fn) => {
      get(derived91).repeat && fn(handler274);
    });
  }
  var node705 = siblingNode(node693, 2);
  {
    var handler275 = (arg2018) => {
        var local1833 = tplDivCardBlock(),
          node769 = siblingNode(childNode(local1833), 2),
          node770 = firstChildNode(node769),
          node771 = siblingNode(node769, 2);
        each(
          node771,
          21,
          () => handler266(get(derived87)),
          eachIndex,
          (arg2019, arg2020, arg2021) => {
            var local1834 = tplSpanCol(),
              node773 = childNode(local1834);
            let local1835;
            var node774 = siblingNode(node773);
            ((node774.textContent = arg2021 % 6 === 0 ? arg2021 : ""),
              templateEffect(
                (arg2022, peak, arg2024) => {
                  (setAttributeCached(
                    local1834,
                    "title",
                    `${arg2021}:00 · ${arg2022 ?? ""} min`,
                  ),
                    (local1835 = setClass(
                      node773,
                      1,
                      "b svelte-1a649e4",
                      null,
                      local1835,
                      {
                        peak: peak,
                      },
                    )),
                    setStyle(node773, `--h:${arg2024 ?? ""}%`));
                },
                [
                  () => Math.round(get(derived87)[arg2021] / 6e4),
                  () => arg2021 === _(get(derived87)),
                  () => Math.max(0.03, get(arg2020)) * 100,
                ],
              ),
              appendNode(arg2019, local1834));
          },
        );
        var node772 = siblingNode(node771, 2);
        (each(
          node772,
          21,
          () => handler266(get(derived88)),
          eachIndex,
          (arg2025, arg2026, arg2027) => {
            var local1836 = tplSpanCol2(),
              node775 = childNode(local1836);
            let local1837;
            var node776 = siblingNode(node775),
              node777 = firstChildNode(node776, !0);
            (templateEffect(
              (arg2028, peak, arg2030) => {
                (setAttributeCached(
                  local1836,
                  "title",
                  `${items[arg2027] ?? ""} · ${arg2028 ?? ""} min`,
                ),
                  (local1837 = setClass(
                    node775,
                    1,
                    "b svelte-1a649e4",
                    null,
                    local1837,
                    {
                      peak: peak,
                    },
                  )),
                  setStyle(node775, `--h:${arg2030 ?? ""}%`),
                  setText(node777, items[arg2027]));
              },
              [
                () => Math.round(get(derived88)[arg2027] / 6e4),
                () => arg2027 === _(get(derived88)),
                () => Math.max(0.03, get(arg2026)) * 100,
              ],
            ),
              appendNode(arg2025, local1836));
          },
        ),
          templateEffect(
            (arg2031, arg2032, arg2033) =>
              setText(
                node770,
                `Soprattutto ${arg2031 ?? ""}, verso le ${arg2032 ?? ""}:00${arg2033 ?? ""}. Conteggio dalla versione con la cronologia in poi.`,
              ),
            [
              () => handler267(_(get(derived87))),
              () => _(get(derived87)),
              () =>
                _(get(derived88)) >= 0
                  ? `, e ${local1799[_(get(derived88))]}`
                  : "",
            ],
          ),
          appendNode(arg2018, local1833));
      },
      derived96 = userDerived(() => _(get(derived87)) >= 0);
    ifBlock(node705, (fn) => {
      get(derived96) && fn(handler275);
    });
  }
  (templateEffect(
    (arg2035) => {
      ((node684.disabled = !get(state62) || get(state60)),
        setText(
          node686,
          ` ${get(state60) ? "Creo l’immagine…" : "Scarica immagine"}`,
        ),
        (local1803 = setClass(
          node687,
          1,
          "segmented svelte-1a649e4",
          null,
          local1803,
          {
            none: get(derived94) < 0,
          },
        )),
        setStyle(
          node687,
          `--n:${local1801.length ?? ""}; --at:${arg2035 ?? ""}`,
        ),
        setText(node697, get(derived90).current),
        setText(
          node699,
          get(derived90).current === 1
            ? "giorno di fila, ora"
            : "giorni di fila, ora",
        ),
        setText(node702, get(derived90).best));
    },
    [() => Math.max(0, get(derived94))],
  ),
    eventDirective("click", node684, invokeSavePng2),
    appendNode(arg1949, local1802),
    pop());
}
delegateEvents(["click", "change"]);
var tplSmall = template('<small class="svelte-1h4rl9v"> </small>'),
  tplDivRow2 = template(
    '<div class="row svelte-1h4rl9v" role="button" tabindex="0"><span class="time svelte-1h4rl9v"> <!></span> <button class="cover svelte-1h4rl9v" aria-label="Riproduci"><!><span class="overlay svelte-1h4rl9v"><!></span></button> <span class="text svelte-1h4rl9v" translate="no"><span class="title svelte-1h4rl9v"> </span><span class="meta svelte-1h4rl9v"> </span></span> <button class="more svelte-1h4rl9v" aria-label="Altre azioni"><!></button></div>',
  ),
  tplH26 = template('<h2 class="svelte-1h4rl9v"> </h2> <!>', 1),
  tplPEmpty5 = template(
    '<p class="empty svelte-1h4rl9v">I brani che ascolti per almeno 30 secondi compariranno qui, con giorno e ora.</p>',
  ),
  tplButtonLoad = template(
    '<button class="load svelte-1h4rl9v">Mostra altri</button>',
  ),
  tplSection7 = template(
    '<section><header class="svelte-1h4rl9v"><h1 class="svelte-1h4rl9v">Cronologia</h1><p class="svelte-1h4rl9v"> </p></header> <!> <!></section>',
  );
function HistoryView(arg2036, arg2037) {
  push(arg2037, !0);
  let state65 = state(200),
    derived100 = userDerived(() =>
      collectHistory(store1.extra)
        .map((item) => ({
          ...item,
          track: findTrackMeta(store1.extra, item.id) ?? store9.meta?.[item.id],
        }))
        .filter((item) => item.track),
    ),
    derived101 = userDerived(() => {
      const items = [];
      for (const [local1840, local1841] of get(derived100)
        .slice(0, get(state65))
        .entries()) {
        const local1842 = formatDayLabel(local1841.at);
        (items.at(-1)?.label !== local1842 &&
          items.push({
            label: local1842,
            items: [],
          }),
          items.at(-1).items.push({
            ...local1841,
            i: local1840,
          }));
      }
      return items;
    });
  const handler285 = (date) =>
    new Date(date).toLocaleTimeString(handler67(), {
      hour: "2-digit",
      minute: "2-digit",
    });
  function playHistoryFrom(arg2041) {
    const set = new Set(),
      items = [];
    for (const local1845 of get(derived100).slice(arg2041))
      set.has(local1845.id) ||
        (set.add(local1845.id), items.push(local1845.track));
    setQueue(items.slice(0, 200), 0);
  }
  var local1838 = tplSection7(),
    node778 = childNode(local1838),
    node779 = siblingNode(childNode(node778)),
    node780 = firstChildNode(node779),
    node781 = siblingNode(node778, 2);
  each(
    node781,
    17,
    () => get(derived101),
    (arg2042) => arg2042.label,
    (arg2043, arg2044) => {
      var local1846 = tplH26(),
        node783 = childNodeNormalized(local1846),
        node784 = firstChildNode(node783, !0),
        node785 = siblingNode(node783, 2);
      (each(
        node785,
        17,
        () => get(arg2044).items,
        (arg2045) => arg2045.at + arg2045.id + arg2045.device,
        (arg2046, arg2047) => {
          var local1847 = tplDivRow2(),
            node786 = childNode(local1847),
            node787 = childNode(node786),
            node788 = siblingNode(node787);
          {
            var handler286 = (arg2048) => {
              var local1848 = tplSmall(),
                node800 = firstChildNode(local1848, !0);
              (templateEffect(() => setText(node800, get(arg2047).device)),
                appendNode(arg2048, local1848));
            };
            ifBlock(node788, (fn) => {
              get(arg2047).device && fn(handler286);
            });
          }
          var node789 = siblingNode(node786, 2),
            node790 = childNode(node789);
          CoverImageView(node790, {
            get url() {
              return get(arg2047).track.thumbnail;
            },
            size: 56,
          });
          var node791 = siblingNode(node790),
            node792 = childNode(node791);
          IconView(node792, {
            name: "play",
            size: 14,
            filled: !0,
          });
          var node793 = siblingNode(node789, 2),
            node794 = childNode(node793),
            node795 = firstChildNode(node794, !0),
            node796 = siblingNode(node794),
            node797 = firstChildNode(node796, !0),
            node798 = siblingNode(node793, 2),
            node799 = childNode(node798);
          (IconView(node799, {
            name: "more",
            size: 18,
          }),
            templateEffect(
              (arg2050, arg2051) => {
                (setText(node787, arg2050),
                  setText(node795, arg2051),
                  setText(node797, get(arg2047).track.artist));
              },
              [
                () => handler285(get(arg2047).at),
                () => cleanTrackTitle(get(arg2047).track.title),
              ],
            ),
            eventDirective("dblclick", local1847, () =>
              playHistoryFrom(get(arg2047).i),
            ),
            eventDirective(
              "keydown",
              local1847,
              (arg2052) =>
                arg2052.key === "Enter" && playHistoryFrom(get(arg2047).i),
            ),
            eventDirective("contextmenu", local1847, (arg2053) =>
              trackContextMenu(arg2053, get(arg2047).track),
            ),
            eventDirective("click", node789, () =>
              playHistoryFrom(get(arg2047).i),
            ),
            eventDirective("click", node798, (arg2054) =>
              trackContextMenu(arg2054, get(arg2047).track),
            ),
            appendNode(arg2046, local1847));
        },
      ),
        templateEffect(() => setText(node784, get(arg2044).label)),
        appendNode(arg2043, local1846));
    },
    (arg2055) => {
      var local1849 = tplPEmpty5();
      appendNode(arg2055, local1849);
    },
  );
  var node782 = siblingNode(node781, 2);
  {
    var _ = (arg2056) => {
      var local1850 = tplButtonLoad();
      (eventDirective("click", local1850, () =>
        setNumber(state65, get(state65) + 400),
      ),
        appendNode(arg2056, local1850));
    };
    ifBlock(node782, (fn) => {
      get(derived100).length > get(state65) && fn(_);
    });
  }
  (templateEffect(
    (arg2058) =>
      setText(
        node780,
        `${get(derived100).length ?? ""} ascolti${arg2058 ?? ""}`,
      ),
    [
      () =>
        Object.keys(store1.extra.remote ?? {}).length
          ? ", anche dall’iPhone"
          : "",
    ],
  ),
    appendNode(arg2036, local1838),
    pop());
}
delegateEvents(["dblclick", "keydown", "contextmenu", "click"]);
var tplH13 = template(
    '<h1 class="svelte-12dd066"> </h1> <p class="status svelte-12dd066"> </p>',
    1,
  ),
  tplH14 = template(
    '<h1 class="svelte-12dd066"> </h1> <div class="loading svelte-12dd066" aria-label="Caricamento"><i class="svelte-12dd066"></i><i class="svelte-12dd066"></i><i class="svelte-12dd066"></i></div>',
    1,
  );
function TrackListView(arg2059, arg2060) {
  push(arg2060, !0);
  let local1851 = prop(arg2060, "title", 3, ""),
    local1852 = prop(arg2060, "subtitle", 3, ""),
    local1853 = prop(arg2060, "empty", 3, "Nessun brano disponibile."),
    state66 = state(null),
    state67 = state("");
  userEffect(() => {
    const load = arg2060.load;
    (setNumber(state66, null),
      setNumber(state67, ""),
      load()
        .then((_) => {
          load === arg2060.load && setNumber(state66, _, !0);
        })
        .catch((_) => {
          load === arg2060.load &&
            setNumber(state67, String(_?.message ?? _), !0);
        }));
  });
  var node801 = empty(),
    node802 = childNodeNormalized(node801);
  {
    var handler287 = (arg2061) => {
        {
          let _ = userDerived(() => get(state66).title ?? local1851()),
            derived102 = userDerived(
              () => get(state66).subtitle ?? local1852(),
            ),
            derived103 = userDerived(() => get(state66).cover ?? "");
          FineSelezioneView(arg2061, {
            get title() {
              return get(_);
            },
            get subtitle() {
              return get(derived102);
            },
            get cover() {
              return get(derived103);
            },
            get tracks() {
              return get(state66).tracks;
            },
            get empty() {
              return local1853();
            },
          });
        }
      },
      handler288 = (arg2062) => {
        var _ = tplH13(),
          node803 = childNodeNormalized(_),
          node804 = firstChildNode(node803, !0),
          node805 = siblingNode(node803, 2),
          node806 = firstChildNode(node805);
        (templateEffect(() => {
          (setText(node804, local1851()),
            setText(node806, `Non disponibile: ${get(state67) ?? ""}`));
        }),
          appendNode(arg2062, _));
      },
      handler289 = (arg2063) => {
        var _ = tplH14(),
          node807 = childNodeNormalized(_),
          node808 = firstChildNode(node807, !0);
        (templateEffect(() => setText(node808, local1851())),
          appendNode(arg2063, _));
      };
    ifBlock(node802, (fn) => {
      get(state66)
        ? fn(handler287)
        : get(state67)
          ? fn(handler288, 1)
          : fn(handler289, -1);
    });
  }
  (appendNode(arg2059, node801), pop());
}
var tplImgGlow = template(
    '<img class="glow svelte-ij7lkd" alt="" aria-hidden="true"/>',
  ),
  tplSpan7 = template("<span><!></span>"),
  tplSpanDot = template(
    '<span class="dot svelte-ij7lkd">·</span><span class="dim svelte-ij7lkd"> </span>',
    1,
  ),
  tplB = template("<b> </b><!>", 1),
  tplDivHead = template(
    '<div class="head svelte-ij7lkd" data-tauri-drag-region=""><span><!></span> <div class="text svelte-ij7lkd" data-tauri-drag-region="" translate="no"><b class="svelte-ij7lkd"> </b> <small> </small></div></div>',
  ),
  tplButton16 = template(
    '<button><span class="words svelte-ij7lkd"> </span></button>',
  ),
  tplDivScroller2 = template('<div class="scroller svelte-ij7lkd"></div>'),
  tplDivSkeleton2 = template(
    '<div class="skeleton svelte-ij7lkd"><i class="svelte-ij7lkd"></i><i class="svelte-ij7lkd"></i><i class="svelte-ij7lkd"></i><i class="svelte-ij7lkd"></i></div>',
  ),
  tplPNone = template('<p class="none svelte-ij7lkd"> </p>'),
  tplDivLyrics = template(
    '<div class="lyrics svelte-ij7lkd" translate="no"><!></div>',
  ),
  tplDiv4 = template(
    '<div data-tauri-drag-region=""><!> <div class="shade svelte-ij7lkd" data-tauri-drag-region=""></div> <div class="pill svelte-ij7lkd" data-tauri-drag-region=""><!> <span class="line svelte-ij7lkd" data-tauri-drag-region="" translate="no"><!></span> <span class="pill-controls svelte-ij7lkd"><button aria-label="Precedente" class="svelte-ij7lkd"><!></button> <button class="svelte-ij7lkd"><!></button> <button aria-label="Successivo" class="svelte-ij7lkd"><!></button></span></div> <div class="card svelte-ij7lkd"><div class="left svelte-ij7lkd"><!> <div class="timeline svelte-ij7lkd"><span class="svelte-ij7lkd"> </span> <button class="bar svelte-ij7lkd" aria-label="Posizione"><span class="svelte-ij7lkd"></span></button> <span class="svelte-ij7lkd"> </span></div> <div class="controls svelte-ij7lkd"><button><!></button> <button class="step svelte-ij7lkd" aria-label="Precedente"><!></button> <button class="play svelte-ij7lkd"><!></button> <button class="step svelte-ij7lkd" aria-label="Successivo"><!></button> <button class="side svelte-ij7lkd" aria-label="Torna alla finestra completa"><!></button></div> <label class="volume svelte-ij7lkd"><!> <input type="range" min="0" max="1" step="0.01" aria-label="Volume" class="svelte-ij7lkd"/> <span class="svelte-ij7lkd"> </span></label></div> <!> <button class="close svelte-ij7lkd" aria-label="Chiudi"><!></button></div></div>',
  );
function BranoStrumentaleView2(arg2065, arg2066) {
  push(arg2066, !0);
  let derived104 = userDerived(currentTrack),
    derived105 = userDerived(() =>
      store11.duration
        ? Math.min(100, (store11.position / store11.duration) * 100)
        : 0,
    ),
    state68 = state("");
  userEffect(() => {
    const thumbnail = get(derived104)?.thumbnail;
    if (!thumbnail) {
      setNumber(state68, "");
      return;
    }
    getCoverUrl(thumbnail, 120).then((value) => {
      thumbnail === get(derived104)?.thumbnail && setNumber(state68, value, !0);
    });
  });
  let state69 = state(storeSource([])),
    state70 = state(""),
    local1855 = "";
  userEffect(() => {
    const local1861 = get(derived104),
      local1862 = local1861?.id ?? "";
    local1862 !== local1855 &&
      ((local1855 = local1862),
      setNumber(state69, [], !0),
      setNumber(state70, local1861 ? "loading" : "", !0),
      local1861 &&
        fetchLyrics(local1861)
          .then((value) => {
            local1855 === local1862 &&
              (setNumber(
                state69,
                (value?.lines ?? []).filter(
                  (item) => Array.isArray(item) && Number.isFinite(item[0]),
                ),
                !0,
              ),
              setNumber(
                state70,
                get(state69).length
                  ? ""
                  : value?.instrumental
                    ? "Brano strumentale"
                    : "Testo non disponibile",
                !0,
              ));
          })
          .catch(() => {
            local1855 === local1862 &&
              setNumber(state70, "Testo non disponibile");
          }));
  });
  let derived106 = userDerived(() => {
      const local1863 = store11.position * 1e3 + 300;
      let local1864 = -1;
      for (
        let local1865 = 0;
        local1865 < get(state69).length &&
        get(state69)[local1865][0] <= local1863;
        local1865++
      )
        local1864 = local1865;
      return local1864;
    }),
    derived107 = userDerived(() =>
      get(derived106) >= 0
        ? (get(state69)[get(derived106)][1] || "").trim()
        : "",
    ),
    derived108 = userDerived(() => {
      if (get(derived106) < 0) return 0;
      const local1866 = get(state69)[get(derived106)][0],
        local1867 = get(state69)[get(derived106) + 1]?.[0] ?? local1866 + 5e3,
        local1868 =
          (store11.position * 1e3 + 300 - local1866) /
          Math.max(1200, local1867 - local1866);
      return Math.max(0, Math.min(1, (local1868 - 0.12) / 0.73));
    }),
    state71 = state(void 0),
    state72 = state(void 0),
    _ = state(0);
  userEffect(() => {
    (get(derived107),
      get(derived104)?.id,
      store25.expanded,
      queueMicrotask(() => {
        setNumber(
          _,
          get(state71) && get(state72)
            ? Math.max(0, get(state72).scrollWidth - get(state71).clientWidth)
            : 0,
          !0,
        );
      }));
  });
  let state73 = state(0);
  userEffect(() => {
    const local1869 = get(derived106);
    (store25.expanded,
      store25.lyrics,
      queueMicrotask(() => {
        const local1870 = store27[local1869],
          firstElementChild = local1870?.firstElementChild;
        setNumber(
          state73,
          local1870 && firstElementChild
            ? Math.max(0, firstElementChild.scrollWidth - local1870.clientWidth)
            : 0,
          !0,
        );
      }));
  });
  let state74 = state(void 0),
    state75 = state(0),
    store27 = storeSource([]),
    derived109 = userDerived(() => {
      const local1872 = store27[Math.max(0, get(derived106))];
      return !local1872 || !get(state75)
        ? 0
        : local1872.offsetTop +
            local1872.offsetHeight / 2 -
            get(state75) * 0.45;
    }),
    state76 = state(void 0);
  userEffect(() => {
    if (!isTauri || !get(state76)) return;
    let local1873 = 0,
      local1874 = "",
      local1875 = null;
    handler2(() => import("./tauri-core.js"), []).then(
      (value) => (local1875 = value.invoke),
    );
    const handler293 = () => {
      const local1876 = get(state76).getBoundingClientRect(),
        local1877 = window.devicePixelRatio || 1,
        local1878 =
          parseFloat(getComputedStyle(get(state76)).borderTopLeftRadius) || 0,
        mapped = [
          local1876.left,
          local1876.top,
          local1876.width,
          local1876.height,
          local1878,
        ].map((item) => Math.round(item * local1877)),
        text = mapped.join(",");
      if (local1875 && text !== local1874) {
        local1874 = text;
        const [local1881, local1882, local1883, local1884, local1885] = mapped;
        local1875("window_shape", {
          x: local1881,
          y: local1882,
          width: local1883,
          height: local1884,
          radius: local1885,
        }).catch(() => {});
      }
      local1873 = requestAnimationFrame(handler293);
    };
    return (
      (local1873 = requestAnimationFrame(handler293)),
      () => {
        (cancelAnimationFrame(local1873),
          local1875?.("window_shape", {
            x: 0,
            y: 0,
            width: 0,
            height: 0,
            radius: 0,
          }).catch(() => {}));
      }
    );
  });
  let local1856;
  function expandMiniSoon() {
    (clearTimeout(local1856),
      (local1856 = setTimeout(() => expandMiniPlayer(!0), 120)));
  }
  function collapseMiniSoon() {
    (clearTimeout(local1856),
      (local1856 = setTimeout(() => expandMiniPlayer(!1), 420)));
  }
  function onMiniKey(event) {
    if (formatShortcut(event) === store8.miniShortcut) {
      (event.preventDefault(), arg2066.onexpand());
      return;
    }
    (event.code === "Space" &&
      event.target.tagName !== "BUTTON" &&
      event.target.tagName !== "INPUT" &&
      (event.preventDefault(), togglePlayback()),
      event.key === "Escape" && arg2066.onexpand());
  }
  function seekFromClick(event) {
    const local1886 = event.currentTarget.getBoundingClientRect();
    store11.duration &&
      seekTo(
        ((event.clientX - local1886.left) / local1886.width) * store11.duration,
      );
  }
  let derived110 = userDerived(() => Math.round(store11.volume * 100)),
    derived111 = userDerived(() =>
      store25.expanded
        ? store25.lyrics
          ? config11.width
          : 300
        : config10.width,
    ),
    derived112 = userDerived(() =>
      store25.expanded ? config11.height : config10.height,
    );
  const handler290 = () => ({
    x: 22 * store11.direction,
    duration: 380,
    easing: easeOutCubicAlt,
  });
  var local1857 = tplDiv4();
  (eventHandler("keydown", windowObject, onMiniKey),
    eventHandler("mouseleave", documentObject, collapseMiniSoon));
  let local1858;
  var node809 = childNode(local1857);
  {
    var handler291 = (arg2074) => {
      var local1887 = tplImgGlow();
      (templateEffect(() => setAttributeCached(local1887, "src", get(state68))),
        appendNode(arg2074, local1887));
    };
    ifBlock(node809, (fn) => {
      get(state68) && fn(handler291);
    });
  }
  var node810 = siblingNode(node809, 4),
    node811 = childNode(node810);
  key(
    node811,
    () => get(derived104)?.id,
    (arg2076) => {
      var local1888 = tplSpan7();
      let local1889;
      var node850 = childNode(local1888);
      {
        let derived113 = userDerived(() => get(derived104)?.thumbnail);
        CoverImageView(node850, {
          get url() {
            return get(derived113);
          },
          size: 80,
          lazy: !1,
        });
      }
      (templateEffect(
        () =>
          (local1889 = setClass(
            local1888,
            1,
            "disc svelte-ij7lkd",
            null,
            local1889,
            {
              spinning: store11.playing,
            },
          )),
      ),
        transition(1, local1888, () => flyTransition, handler290),
        appendNode(arg2076, local1888));
    },
  );
  var node812 = siblingNode(node811, 2),
    node813 = childNode(node812);
  (key(
    node813,
    () => get(derived107) || get(derived104)?.id,
    (arg2077) => {
      var local1890 = tplSpan7();
      let local1891;
      var node851 = childNode(local1890);
      {
        var handler294 = (arg2078) => {
            var node852 = textNode();
            (templateEffect(() => setText(node852, get(derived107))),
              appendNode(arg2078, node852));
          },
          handler295 = (arg2079) => {
            var local1892 = tplB(),
              node853 = childNodeNormalized(local1892),
              node854 = firstChildNode(node853, !0),
              node855 = siblingNode(node853);
            {
              var handler296 = (arg2080) => {
                var local1893 = tplSpanDot(),
                  node856 = siblingNode(childNodeNormalized(local1893)),
                  node857 = firstChildNode(node856, !0);
                (templateEffect(() => setText(node857, get(derived104).artist)),
                  appendNode(arg2080, local1893));
              };
              ifBlock(node855, (fn) => {
                get(derived104)?.artist && fn(handler296);
              });
            }
            (templateEffect(
              (arg2082) => setText(node854, arg2082),
              [
                () =>
                  get(derived104)
                    ? cleanTrackTitle(get(derived104).title)
                    : "Onda",
              ],
            ),
              appendNode(arg2079, local1892));
          };
        ifBlock(node851, (fn) => {
          get(derived107) ? fn(handler294) : fn(handler295, -1);
        });
      }
      (bindThis(
        local1890,
        (arg2084) => setNumber(state72, arg2084),
        () => get(state72),
      ),
        templateEffect(
          (arg2085) => {
            ((local1891 = setClass(
              local1890,
              1,
              "scroll svelte-ij7lkd",
              null,
              local1891,
              {
                marquee: get(_) > 0 && !get(derived107),
                synced: get(_) > 0 && !!get(derived107),
              },
            )),
              setStyle(
                local1890,
                `--shift:-${get(_) ?? ""}px; --time:${arg2085 ?? ""}s; --x:${-get(_) * get(derived108)}px`,
              ));
          },
          [() => Math.max(5, get(_) / 22)],
        ),
        transition(
          1,
          local1890,
          () => flyTransition,
          () => ({
            y: 10,
            duration: 320,
            easing: easeOutCubicAlt,
          }),
        ),
        appendNode(arg2077, local1890));
    },
  ),
    bindThis(
      node812,
      (arg2086) => setNumber(state71, arg2086),
      () => get(state71),
    ));
  var node814 = siblingNode(node812, 2),
    node815 = childNode(node814),
    node816 = childNode(node815);
  (IconView(node816, {
    name: "prev",
    size: 16,
    filled: !0,
  }),
    action(
      node815,
      (arg2087, arg2088) => popAction?.(arg2087, arg2088),
      () => "prev",
    ));
  var node817 = siblingNode(node815, 2),
    node818 = childNode(node817);
  {
    let derived114 = userDerived(() => (store11.playing ? "pause" : "play"));
    IconView(node818, {
      get name() {
        return get(derived114);
      },
      size: 18,
      filled: !0,
    });
  }
  action(
    node817,
    (arg2089, arg2090) => popAction?.(arg2089, arg2090),
    () => "play",
  );
  var node819 = siblingNode(node817, 2),
    node820 = childNode(node819);
  (IconView(node820, {
    name: "next",
    size: 16,
    filled: !0,
  }),
    action(
      node819,
      (arg2091, arg2092) => popAction?.(arg2091, arg2092),
      () => "next",
    ));
  var node821 = siblingNode(node810, 2),
    node822 = childNode(node821),
    node823 = childNode(node822);
  key(
    node823,
    () => get(derived104)?.id,
    (arg2093) => {
      var local1894 = tplDivHead(),
        node858 = childNode(local1894);
      let local1895;
      var node859 = childNode(node858);
      {
        let derived115 = userDerived(() => get(derived104)?.thumbnail);
        CoverImageView(node859, {
          get url() {
            return get(derived115);
          },
          size: 140,
          lazy: !1,
        });
      }
      var node860 = siblingNode(node858, 2),
        node861 = childNode(node860),
        node862 = firstChildNode(node861, !0),
        node863 = siblingNode(node861, 2);
      let local1896;
      var node864 = firstChildNode(node863, !0);
      (templateEffect(
        (arg2094) => {
          ((local1895 = setClass(
            node858,
            1,
            "art svelte-ij7lkd",
            null,
            local1895,
            {
              loading: store11.loading,
            },
          )),
            setText(node862, arg2094),
            (local1896 = setClass(
              node863,
              1,
              "svelte-ij7lkd",
              null,
              local1896,
              {
                error: store11.error,
              },
            )),
            setText(
              node864,
              store11.error || get(derived104)?.artist || "Scegli un brano",
            ));
        },
        [
          () =>
            get(derived104) ? cleanTrackTitle(get(derived104).title) : "Onda",
        ],
      ),
        transition(1, local1894, () => flyTransition, handler290),
        appendNode(arg2093, local1894));
    },
  );
  var node824 = siblingNode(node823, 2),
    node825 = childNode(node824),
    node826 = firstChildNode(node825, !0),
    node827 = siblingNode(node825, 2),
    node828 = firstChildNode(node827),
    node829 = siblingNode(node827, 2),
    node830 = firstChildNode(node829),
    node831 = siblingNode(node824, 2),
    node832 = childNode(node831);
  let local1859;
  var node833 = childNode(node832);
  (IconView(node833, {
    name: "lyrics",
    size: 17,
  }),
    action(
      node832,
      (arg2095, arg2096) => popAction?.(arg2095, arg2096),
      () => "hop",
    ));
  var node834 = siblingNode(node832, 2),
    node835 = childNode(node834);
  (IconView(node835, {
    name: "prev",
    size: 20,
    filled: !0,
  }),
    action(
      node834,
      (arg2097, arg2098) => popAction?.(arg2097, arg2098),
      () => "prev",
    ));
  var node836 = siblingNode(node834, 2),
    node837 = childNode(node836);
  {
    let derived116 = userDerived(() => (store11.playing ? "pause" : "play"));
    IconView(node837, {
      get name() {
        return get(derived116);
      },
      size: 20,
      filled: !0,
    });
  }
  action(
    node836,
    (arg2099, arg2100) => popAction?.(arg2099, arg2100),
    () => "play",
  );
  var node838 = siblingNode(node836, 2),
    node839 = childNode(node838);
  (IconView(node839, {
    name: "next",
    size: 20,
    filled: !0,
  }),
    action(
      node838,
      (arg2101, arg2102) => popAction?.(arg2101, arg2102),
      () => "next",
    ));
  var node840 = siblingNode(node838, 2),
    node841 = childNode(node840);
  (IconView(node841, {
    name: "maximize",
    size: 15,
  }),
    action(
      node840,
      (arg2103, arg2104) => popAction?.(arg2103, arg2104),
      () => "hop",
    ));
  var node842 = siblingNode(node831, 2),
    node843 = childNode(node842);
  {
    let derived117 = userDerived(() =>
      get(derived110) === 0
        ? "volume-off"
        : get(derived110) < 50
          ? "volume-low"
          : "volume-high",
    );
    IconView(node843, {
      get name() {
        return get(derived117);
      },
      size: 15,
    });
  }
  var node844 = siblingNode(node843, 2),
    node845 = siblingNode(node844, 2),
    node846 = firstChildNode(node845),
    node847 = siblingNode(node822, 2);
  {
    var handler292 = (arg2105) => {
      var local1897 = tplDivLyrics(),
        node865 = childNode(local1897);
      {
        var handler297 = (arg2106) => {
            var local1898 = tplDivScroller2();
            (each(
              local1898,
              21,
              () => get(state69),
              eachIndex,
              (arg2107, arg2108, arg2109) => {
                var derived118 = userDerived(() => toArray(get(arg2108), 2));
                let handler300 = () => get(derived118)[0],
                  handler301 = () => get(derived118)[1];
                var local1899 = tplButton16();
                let local1900;
                var node866 = childNode(local1899),
                  node867 = firstChildNode(node866, !0);
                (bindThis(
                  local1899,
                  (arg2110, arg2111) => (store27[arg2111] = arg2110),
                  (arg2112) => store27?.[arg2112],
                  () => [arg2109],
                ),
                  templateEffect(() => {
                    ((local1900 = setClass(
                      local1899,
                      1,
                      "lyric svelte-ij7lkd",
                      null,
                      local1900,
                      {
                        now: arg2109 === get(derived106),
                        past: arg2109 < get(derived106),
                      },
                    )),
                      setStyle(
                        node866,
                        arg2109 === get(derived106) && get(state73)
                          ? `transform: translateX(${-get(state73) * get(derived108)}px)`
                          : "",
                      ),
                      setText(node867, handler301() || "♪"));
                  }),
                  eventDirective("click", local1899, () =>
                    seekTo(handler300() / 1e3),
                  ),
                  appendNode(arg2107, local1899));
              },
            ),
              templateEffect(() =>
                setStyle(
                  local1898,
                  `transform: translate3d(0, ${-get(derived109)}px, 0)`,
                ),
              ),
              appendNode(arg2106, local1898));
          },
          handler298 = (arg2113) => {
            var local1901 = tplDivSkeleton2();
            appendNode(arg2113, local1901);
          },
          handler299 = (arg2114) => {
            var local1902 = tplPNone(),
              node868 = firstChildNode(local1902, !0);
            (templateEffect(() => setText(node868, get(state70))),
              appendNode(arg2114, local1902));
          };
        ifBlock(node865, (fn) => {
          get(state69).length
            ? fn(handler297)
            : get(state70) === "loading"
              ? fn(handler298, 1)
              : fn(handler299, -1);
        });
      }
      (bindThis(
        local1897,
        (arg2116) => setNumber(state74, arg2116),
        () => get(state74),
      ),
        bindElementSize(local1897, "clientHeight", (arg2117) =>
          setNumber(state75, arg2117),
        ),
        appendNode(arg2105, local1897));
    };
    ifBlock(node847, (fn) => {
      store25.lyrics && fn(handler292);
    });
  }
  var node848 = siblingNode(node847, 2),
    node849 = childNode(node848);
  (IconView(node849, {
    name: "close",
    size: 13,
  }),
    action(
      node848,
      (arg2119, arg2120) => popAction?.(arg2119, arg2120),
      () => "hop",
    ),
    bindThis(
      local1857,
      (arg2121) => setNumber(state76, arg2121),
      () => get(state76),
    ),
    templateEffect(
      (arg2122, arg2123) => {
        ((local1858 = setClass(
          local1857,
          1,
          "mini svelte-ij7lkd",
          null,
          local1858,
          {
            open: store25.expanded,
            bottom: store25.anchor === "bottom",
          },
        )),
          setStyle(
            local1857,
            `--w:${get(derived111) ?? ""}px; --h:${get(derived112) ?? ""}px; --ms:${panelAnimationMs}ms`,
          ),
          setAttributeCached(node810, "aria-hidden", store25.expanded),
          setAttributeCached(
            node817,
            "aria-label",
            store11.playing ? "Pausa" : "Riproduci",
          ),
          setAttributeCached(node821, "aria-hidden", !store25.expanded),
          setText(node826, arg2122),
          setStyle(node828, `width:${get(derived105) ?? ""}%`),
          setText(node830, `-${arg2123 ?? ""}`),
          (local1859 = setClass(
            node832,
            1,
            "side svelte-ij7lkd",
            null,
            local1859,
            {
              on: store25.lyrics,
            },
          )),
          setAttributeCached(
            node832,
            "aria-label",
            store25.lyrics ? "Nascondi testo" : "Mostra testo",
          ),
          setAttributeCached(
            node836,
            "aria-label",
            store11.playing ? "Pausa" : "Riproduci",
          ),
          setAttributeCached(
            node840,
            "title",
            `Finestra completa (${store8.miniShortcut ?? ""})`,
          ),
          setValue(node844, store11.volume),
          setStyle(node844, `--v:${get(derived110) ?? ""}%`),
          setText(node846, `${get(derived110) ?? ""}%`));
      },
      [
        () => formatTime(store11.position),
        () => formatTime(Math.max(0, store11.duration - store11.position)),
      ],
    ),
    eventHandler("mouseenter", local1857, expandMiniSoon),
    eventHandler("mouseleave", local1857, collapseMiniSoon),
    eventDirective("click", node815, function (...arg2124) {
      previousTrack?.apply(this, arg2124);
    }),
    eventDirective("click", node817, function (...arg2125) {
      togglePlayback?.apply(this, arg2125);
    }),
    eventDirective("click", node819, () => onTrackEnded()),
    eventDirective("click", node827, seekFromClick),
    eventDirective("click", node832, () => (store25.lyrics = !store25.lyrics)),
    eventDirective("click", node834, function (...arg2126) {
      previousTrack?.apply(this, arg2126);
    }),
    eventDirective("click", node836, function (...arg2127) {
      togglePlayback?.apply(this, arg2127);
    }),
    eventDirective("click", node838, () => onTrackEnded()),
    eventDirective("click", node840, function (...arg2128) {
      arg2066.onexpand?.apply(this, arg2128);
    }),
    eventDirective("input", node844, (event) =>
      setVolume(+event.currentTarget.value),
    ),
    eventDirective("click", node848, () => windowAction("close")),
    appendNode(arg2065, local1857),
    pop());
}
delegateEvents(["click", "input"]);
var tplI = template("<i></i>"),
  tplButtonSkip = template('<button class="skip svelte-wgx9f2">Salta</button>'),
  tplButton17 = template('<button translate="no"> </button>'),
  tplDivLogo = template(
    '<div class="logo svelte-wgx9f2" aria-hidden="true"><span class="svelte-wgx9f2"></span><span class="svelte-wgx9f2"></span><span class="svelte-wgx9f2"></span><span class="svelte-wgx9f2"></span><span class="svelte-wgx9f2"></span></div> <h1 class="svelte-wgx9f2">Benvenuto in Onda</h1> <p class="lead svelte-wgx9f2">Scegli la lingua</p> <div class="choices svelte-wgx9f2"></div>',
    1,
  ),
  tplButton18 = template(
    '<button><span class="swatch svelte-wgx9f2"><i class="svelte-wgx9f2"></i><i class="svelte-wgx9f2"></i></span> <span class="svelte-wgx9f2"> </span></button>',
  ),
  tplH15 = template(
    '<h1 class="svelte-wgx9f2">Che aspetto preferisci?</h1> <p class="lead svelte-wgx9f2">Si cambia quando vuoi dalle Impostazioni.</p> <div class="themes svelte-wgx9f2"></div>',
    1,
  ),
  tplButton19 = template("<button> </button>"),
  tplH16 = template(
    '<h1 class="svelte-wgx9f2">Che generi ascolti?</h1> <p class="lead svelte-wgx9f2">Scegline quanti vuoi: servono a suggerirti artisti e brani.</p> <div class="genres svelte-wgx9f2"></div>',
    1,
  ),
  tplSpanChip = template(
    '<span class="chip svelte-wgx9f2" translate="no"> <button aria-label="Togli" class="svelte-wgx9f2"><!></button></span>',
  ),
  tplDivChips = template('<div class="chips svelte-wgx9f2"></div>'),
  tplPHint4 = template(
    '<p class="hint svelte-wgx9f2">Cerco artisti per i tuoi generi…</p>',
  ),
  tplButtonArtist = template(
    '<button class="artist svelte-wgx9f2"><span class="avatar svelte-wgx9f2"><!></span> <span translate="no" class="svelte-wgx9f2"> </span> <!></button>',
  ),
  tplH17 = template(
    '<h1 class="svelte-wgx9f2">Quali artisti ascolti di più?</h1> <p class="lead svelte-wgx9f2">Aggiungine quanti vuoi. Li useremo per i consigli e la radio.</p> <form class="search svelte-wgx9f2"><!> <input placeholder="Cerca artisti" spellcheck="false" class="svelte-wgx9f2"/> <button type="submit" class="svelte-wgx9f2">Aggiungi</button></form> <!> <div class="found svelte-wgx9f2"><!> <!></div>',
    1,
  ),
  tplPHint5 = template('<p class="hint svelte-wgx9f2">Cerco brani per te…</p>'),
  tplButtonTrack = template(
    '<button class="track svelte-wgx9f2"><span class="cover svelte-wgx9f2"><!></span> <span class="meta svelte-wgx9f2" translate="no"><b class="svelte-wgx9f2"> </b><small class="svelte-wgx9f2"> </small></span> <!></button>',
  ),
  tplH18 = template(
    '<h1 class="svelte-wgx9f2">Quali brani ti piacciono?</h1> <p class="lead svelte-wgx9f2">Suggeriti in base a generi e artisti scelti. Aggiungine quanti vuoi.</p> <form class="search svelte-wgx9f2"><!> <input placeholder="Cerca brani" spellcheck="false" class="svelte-wgx9f2"/></form> <!> <div class="tracks svelte-wgx9f2"><!> <!></div>',
    1,
  ),
  tplH19 = template(
    '<h1 class="svelte-wgx9f2">Come ascolti di solito?</h1> <div class="options svelte-wgx9f2"><label class="svelte-wgx9f2"><span class="svelte-wgx9f2">Continua con brani simili a fine coda</span><button role="switch" aria-label="Autoplay"><span class="svelte-wgx9f2"></span></button></label> <label class="svelte-wgx9f2"><span class="svelte-wgx9f2">Musica in sottofondo quando chiudi la finestra</span><button role="switch" aria-label="Continua in sottofondo"><span class="svelte-wgx9f2"></span></button></label> <label class="svelte-wgx9f2"><span class="svelte-wgx9f2">Mostra cosa ascolti su Discord</span><button role="switch" aria-label="Mostra su Discord"><span class="svelte-wgx9f2"></span></button></label> <label class="svelte-wgx9f2"><span class="svelte-wgx9f2">Dissolvenza tra i brani</span><button role="switch" aria-label="Dissolvenza"><span class="svelte-wgx9f2"></span></button></label></div>',
    1,
  ),
  tplPLead = template(
    '<p class="lead svelte-wgx9f2">Creo la playlist “Per te”…</p> <div class="loading svelte-wgx9f2"><i class="svelte-wgx9f2"></i><i class="svelte-wgx9f2"></i><i class="svelte-wgx9f2"></i></div>',
    1,
  ),
  tplPLead2 = template('<p class="lead svelte-wgx9f2"> </p>'),
  tplPLead3 = template(
    '<p class="lead svelte-wgx9f2">Il questionario si può rifare dalle Impostazioni.</p>',
  ),
  tplDivCheck = template(
    '<div class="check svelte-wgx9f2"><!></div> <h1 class="svelte-wgx9f2">Tutto pronto</h1> <!>',
    1,
  ),
  tplDivBody = template('<div class="body svelte-wgx9f2"><!></div>'),
  tplButtonGhost2 = template(
    '<button class="ghost svelte-wgx9f2">Indietro</button>',
  ),
  tplSpan8 = template('<span class="svelte-wgx9f2"></span>'),
  tplButtonPrimary2 = template(
    '<button class="primary svelte-wgx9f2">Avanti</button>',
  ),
  tplSpanEnd = template(
    '<span class="end svelte-wgx9f2"><button class="ghost svelte-wgx9f2">Chiudi</button><button class="primary svelte-wgx9f2">Ascolta “Per te”</button></span>',
  ),
  tplButtonPrimary3 = template(
    '<button class="primary svelte-wgx9f2">Inizia</button>',
  ),
  tplDivScrim3 = template(
    '<div class="scrim svelte-wgx9f2"><div class="card svelte-wgx9f2" data-tauri-drag-region=""><div class="top svelte-wgx9f2"><span class="dots svelte-wgx9f2"></span> <!></div> <!> <div class="bottom svelte-wgx9f2"><!> <!></div></div></div>',
  );
function OnboardingView(arg2130, arg2131) {
  push(arg2131, !0);
  const local1903 = 7;
  let state77 = state(storeSource(store24.step)),
    state78 = state(1);
  function goToStep(arg2132) {
    (setNumber(state78, arg2132 > get(state77) ? 1 : -1, !0),
      setNumber(state77, arg2132, !0));
  }
  const handler302 = (item, arg2134) =>
    item.trim().toLowerCase() === arg2134.trim().toLowerCase();
  let state79 = state(storeSource(getLikedGenres()));
  const handler303 = (arg2135) =>
    setNumber(
      state79,
      get(state79).includes(arg2135)
        ? get(state79).filter((item) => item !== arg2135)
        : [...get(state79), arg2135],
      !0,
    );
  let state80 = state(storeSource(getLikedArtists())),
    state81 = state(""),
    state82 = state(storeSource([])),
    state83 = state(storeSource([])),
    _ = state(!1),
    local1904 = "";
  (userEffect(() => {
    if (get(state77) !== 3) return;
    const text = get(state79).join(",");
    if (text !== local1904) {
      if (((local1904 = text), !get(state79).length)) {
        setNumber(state83, [], !0);
        return;
      }
      (setNumber(_, !0),
        suggestArtists(get(state79))
          .then((value) => {
            local1904 === text && setNumber(state83, value, !0);
          })
          .finally(() => {
            local1904 === text && setNumber(_, !1);
          }));
    }
  }),
    userEffect(() => {
      const text = get(state81).trim();
      if (text.length < 2) {
        setNumber(state82, [], !0);
        return;
      }
      const timeout = setTimeout(() => {
        invokeSearchCards(text)
          .then((value) => {
            get(state81).trim() === text &&
              setNumber(state82, value.artists.slice(0, 8), !0);
          })
          .catch(() => {});
      }, 250);
      return () => clearTimeout(timeout);
    }));
  let derived119 = userDerived(() =>
    (get(state81).trim().length >= 2 ? get(state82) : get(state83)).filter(
      (item) =>
        !get(state80).some((arg2140) => handler302(arg2140, item.title)),
    ),
  );
  function addGenre(arg2141) {
    ((arg2141 = arg2141.trim()),
      arg2141 &&
        !get(state80).some((item) => handler302(item, arg2141)) &&
        setNumber(state80, [...get(state80), arg2141], !0),
      setNumber(state81, ""));
  }
  let state84 = state(storeSource(getLikedSongs())),
    state85 = state(""),
    state86 = state(storeSource([])),
    state87 = state(storeSource([])),
    state88 = state(!1),
    local1905 = "";
  (userEffect(() => {
    if (get(state77) !== 4) return;
    const local1909 = `${get(state79).join(",")}|${get(state80).join(",")}`;
    if (local1909 !== local1905) {
      if (
        ((local1905 = local1909), !get(state79).length && !get(state80).length)
      ) {
        setNumber(state87, [], !0);
        return;
      }
      (setNumber(state88, !0),
        suggestSongs(get(state79), get(state80))
          .then((value) => {
            local1905 === local1909 && setNumber(state87, value, !0);
          })
          .finally(() => {
            local1905 === local1909 && setNumber(state88, !1);
          }));
    }
  }),
    userEffect(() => {
      const text = get(state85).trim();
      if (text.length < 2) {
        setNumber(state86, [], !0);
        return;
      }
      const timeout = setTimeout(() => {
        invokeSearchSongs(text)
          .then((value) => {
            get(state85).trim() === text &&
              setNumber(state86, value.slice(0, 8), !0);
          })
          .catch(() => {});
      }, 250);
      return () => clearTimeout(timeout);
    }));
  let derived120 = userDerived(() =>
    (get(state85).trim().length >= 2 ? get(state86) : get(state87)).filter(
      (item) => !get(state84).some((arg2146) => arg2146.id === item.id),
    ),
  );
  function addArtist(arg2147) {
    (get(state84).some((item) => item.id === arg2147.id) ||
      setNumber(state84, [...get(state84), arg2147], !0),
      setNumber(state85, ""));
  }
  function saveOnboardingTaste() {
    (setLikedGenres(get(state79)),
      setLikedArtists(get(state80)),
      setLikedSongs(get(state84)));
  }
  let state89 = state(null),
    state90 = state(!1),
    state91 = state("");
  userEffect(() => {
    get(state77) !== 6 ||
      get(state89) ||
      get(state90) ||
      (saveOnboardingTaste(),
      !(!get(state79).length && !get(state80).length && !get(state84).length) &&
        (setNumber(state90, !0),
        buildDiscoveryPool({
          genres: get(state79),
          artists: get(state80),
          songs: get(state84),
        })
          .then((value) => setNumber(state89, value, !0))
          .catch((error) =>
            setNumber(state91, String(error?.message ?? error), !0),
          )
          .finally(() => setNumber(state90, !1))));
  });
  function finishOnboardingNow() {
    (saveOnboardingTaste(), finishOnboarding());
  }
  function playOnboardingPlaylist() {
    (get(state89) &&
      (setQueue(get(state89).tracks, 0),
      (store14.request = `playlist:${get(state89).id}`)),
      finishOnboardingNow());
  }
  var node869 = empty(),
    node870 = childNodeNormalized(node869);
  {
    var handler304 = (arg2151) => {
      var local1912 = tplDivScrim3(),
        node871 = childNode(local1912),
        node872 = childNode(node871),
        node873 = childNode(node872);
      each(
        node873,
        21,
        () => Array(local1903),
        eachIndex,
        (arg2152, arg2153, arg2154) => {
          var local1913 = tplI();
          let local1914;
          (templateEffect(
            () =>
              (local1914 = setClass(
                local1913,
                1,
                "svelte-wgx9f2",
                null,
                local1914,
                {
                  on: arg2154 === get(state77),
                  past: arg2154 < get(state77),
                },
              )),
          ),
            appendNode(arg2152, local1913));
        },
      );
      var node874 = siblingNode(node873, 2);
      {
        var handler305 = (arg2155) => {
          var local1915 = tplButtonSkip();
          (eventDirective("click", local1915, finishOnboardingNow),
            appendNode(arg2155, local1915));
        };
        ifBlock(node874, (fn) => {
          get(state77) < local1903 - 1 && fn(handler305);
        });
      }
      var node875 = siblingNode(node872, 2);
      key(
        node875,
        () => get(state77),
        (arg2157) => {
          var local1916 = tplDivBody(),
            node879 = childNode(local1916);
          {
            var handler311 = (arg2158) => {
                var local1917 = tplDivLogo(),
                  node880 = siblingNode(childNodeNormalized(local1917), 6);
                (each(
                  node880,
                  21,
                  () => languages,
                  eachIndex,
                  (arg2159, arg2160) => {
                    var local1918 = tplButton17();
                    let local1919;
                    var node881 = firstChildNode(local1918, !0);
                    (templateEffect(() => {
                      ((local1919 = setClass(
                        local1918,
                        1,
                        "choice svelte-wgx9f2",
                        null,
                        local1919,
                        {
                          on: store16.value === get(arg2160).id,
                        },
                      )),
                        setText(node881, get(arg2160).label));
                    }),
                      eventDirective("click", local1918, () =>
                        setLanguage(get(arg2160).id),
                      ),
                      appendNode(arg2159, local1918));
                  },
                ),
                  appendNode(arg2158, local1917));
              },
              handler312 = (arg2161) => {
                var local1920 = tplH15(),
                  node882 = siblingNode(childNodeNormalized(local1920), 4);
                (each(
                  node882,
                  21,
                  () => themes,
                  eachIndex,
                  (arg2162, arg2163) => {
                    var local1921 = tplButton18();
                    let local1922;
                    var node883 = childNode(local1921),
                      node884 = siblingNode(node883, 2),
                      node885 = firstChildNode(node884, !0);
                    (templateEffect(() => {
                      ((local1922 = setClass(
                        local1921,
                        1,
                        "theme svelte-wgx9f2",
                        null,
                        local1922,
                        {
                          on: store22.mode === get(arg2163).id,
                        },
                      )),
                        setAttributeCached(
                          node883,
                          "data-swatch",
                          get(arg2163).id,
                        ),
                        setText(node885, get(arg2163).label));
                    }),
                      eventDirective("click", local1921, () =>
                        setTheme(get(arg2163).id),
                      ),
                      appendNode(arg2162, local1921));
                  },
                ),
                  appendNode(arg2161, local1920));
              },
              handler313 = (arg2164) => {
                var local1923 = tplH16(),
                  node886 = siblingNode(childNodeNormalized(local1923), 4);
                (each(
                  node886,
                  21,
                  () => genrePresets,
                  (arg2165) => arg2165.id,
                  (arg2166, arg2167) => {
                    var local1924 = tplButton19();
                    let local1925;
                    var node887 = firstChildNode(local1924, !0);
                    (templateEffect(
                      (arg2168, arg2169) => {
                        ((local1925 = setClass(
                          local1924,
                          1,
                          "genre svelte-wgx9f2",
                          null,
                          local1925,
                          {
                            on: arg2168,
                          },
                        )),
                          setAttributeCached(
                            local1924,
                            "aria-pressed",
                            arg2169,
                          ),
                          setText(node887, get(arg2167).label));
                      },
                      [
                        () => get(state79).includes(get(arg2167).id),
                        () => get(state79).includes(get(arg2167).id),
                      ],
                    ),
                      eventDirective("click", local1924, () =>
                        handler303(get(arg2167).id),
                      ),
                      appendNode(arg2166, local1924));
                  },
                ),
                  appendNode(arg2164, local1923));
              },
              handler314 = (arg2170) => {
                var local1926 = tplH17(),
                  node888 = siblingNode(childNodeNormalized(local1926), 4),
                  node889 = childNode(node888);
                IconView(node889, {
                  name: "search",
                  size: 16,
                });
                var node890 = siblingNode(node889, 2),
                  node891 = siblingNode(node890, 2),
                  node892 = siblingNode(node888, 2);
                {
                  var handler318 = (arg2171) => {
                    var local1927 = tplDivChips();
                    (each(
                      local1927,
                      20,
                      () => get(state80),
                      (arg2172) => arg2172,
                      (arg2173, arg2174) => {
                        var local1928 = tplSpanChip(),
                          node896 = childNode(local1928),
                          node897 = siblingNode(node896),
                          node898 = childNode(node897);
                        (IconView(node898, {
                          name: "close",
                          size: 12,
                        }),
                          templateEffect(() => setText(node896, arg2174)),
                          eventDirective("click", node897, () =>
                            setNumber(
                              state80,
                              get(state80).filter((item) => item !== arg2174),
                              !0,
                            ),
                          ),
                          appendNode(arg2173, local1928));
                      },
                    ),
                      appendNode(arg2171, local1927));
                  };
                  ifBlock(node892, (fn) => {
                    get(state80).length && fn(handler318);
                  });
                }
                var node893 = siblingNode(node892, 2),
                  node894 = childNode(node893);
                {
                  var handler319 = (arg2177) => {
                    var local1929 = tplPHint4();
                    appendNode(arg2177, local1929);
                  };
                  ifBlock(node894, (fn) => {
                    get(_) && !get(derived119).length && fn(handler319);
                  });
                }
                var node895 = siblingNode(node894, 2);
                (each(
                  node895,
                  17,
                  () => get(derived119),
                  (arg2179) => arg2179.id,
                  (arg2180, arg2181) => {
                    var local1930 = tplButtonArtist(),
                      node899 = childNode(local1930),
                      node900 = childNode(node899);
                    CoverImageView(node900, {
                      get url() {
                        return get(arg2181).thumbnail;
                      },
                      size: 48,
                    });
                    var node901 = siblingNode(node899, 2),
                      node902 = firstChildNode(node901, !0),
                      node903 = siblingNode(node901, 2);
                    (IconView(node903, {
                      name: "plus",
                      size: 14,
                    }),
                      templateEffect(() =>
                        setText(node902, get(arg2181).title),
                      ),
                      eventDirective("click", local1930, () =>
                        addGenre(get(arg2181).title),
                      ),
                      appendNode(arg2180, local1930));
                  },
                ),
                  templateEffect(
                    (disabled) => (node891.disabled = disabled),
                    [() => !get(state81).trim()],
                  ),
                  eventHandler("submit", node888, (event) => {
                    (event.preventDefault(), addGenre(get(state81)));
                  }),
                  bindValue(
                    node890,
                    () => get(state81),
                    (arg2184) => setNumber(state81, arg2184),
                  ),
                  appendNode(arg2170, local1926));
              },
              handler315 = (arg2185) => {
                var local1931 = tplH18(),
                  node904 = siblingNode(childNodeNormalized(local1931), 4),
                  node905 = childNode(node904);
                IconView(node905, {
                  name: "search",
                  size: 16,
                });
                var node906 = siblingNode(node905, 2),
                  node907 = siblingNode(node904, 2);
                {
                  var handler320 = (arg2186) => {
                    var local1932 = tplDivChips();
                    (each(
                      local1932,
                      21,
                      () => get(state84),
                      (arg2187) => arg2187.id,
                      (arg2188, arg2189) => {
                        var local1933 = tplSpanChip(),
                          node911 = childNode(local1933),
                          node912 = siblingNode(node911),
                          node913 = childNode(node912);
                        (IconView(node913, {
                          name: "close",
                          size: 12,
                        }),
                          templateEffect(
                            (arg2190) => setText(node911, arg2190),
                            [() => cleanTrackTitle(get(arg2189).title)],
                          ),
                          eventDirective("click", node912, () =>
                            setNumber(
                              state84,
                              get(state84).filter(
                                (item) => item.id !== get(arg2189).id,
                              ),
                              !0,
                            ),
                          ),
                          appendNode(arg2188, local1933));
                      },
                    ),
                      appendNode(arg2186, local1932));
                  };
                  ifBlock(node907, (fn) => {
                    get(state84).length && fn(handler320);
                  });
                }
                var node908 = siblingNode(node907, 2),
                  node909 = childNode(node908);
                {
                  var handler321 = (arg2193) => {
                    var local1934 = tplPHint5();
                    appendNode(arg2193, local1934);
                  };
                  ifBlock(node909, (fn) => {
                    get(state88) && !get(derived120).length && fn(handler321);
                  });
                }
                var node910 = siblingNode(node909, 2);
                (each(
                  node910,
                  17,
                  () => get(derived120),
                  (arg2195) => arg2195.id,
                  (arg2196, arg2197) => {
                    var local1935 = tplButtonTrack(),
                      node914 = childNode(local1935),
                      node915 = childNode(node914);
                    CoverImageView(node915, {
                      get url() {
                        return get(arg2197).thumbnail;
                      },
                      size: 48,
                    });
                    var node916 = siblingNode(node914, 2),
                      node917 = childNode(node916),
                      node918 = firstChildNode(node917, !0),
                      node919 = siblingNode(node917),
                      node920 = firstChildNode(node919, !0),
                      node921 = siblingNode(node916, 2);
                    (IconView(node921, {
                      name: "plus",
                      size: 16,
                    }),
                      templateEffect(
                        (arg2198) => {
                          (setText(node918, arg2198),
                            setText(node920, get(arg2197).artist));
                        },
                        [() => cleanTrackTitle(get(arg2197).title)],
                      ),
                      eventDirective("click", local1935, () =>
                        addArtist(get(arg2197)),
                      ),
                      appendNode(arg2196, local1935));
                  },
                ),
                  eventHandler("submit", node904, (event) => {
                    (event.preventDefault(),
                      get(derived120)[0] && addArtist(get(derived120)[0]));
                  }),
                  bindValue(
                    node906,
                    () => get(state85),
                    (arg2200) => setNumber(state85, arg2200),
                  ),
                  appendNode(arg2185, local1931));
              },
              handler316 = (arg2201) => {
                var local1936 = tplH19(),
                  node922 = siblingNode(childNodeNormalized(local1936), 2),
                  node923 = childNode(node922),
                  node924 = siblingNode(childNode(node923));
                let local1937;
                var node925 = siblingNode(node923, 2),
                  node926 = siblingNode(childNode(node925));
                let local1938;
                var node927 = siblingNode(node925, 2),
                  node928 = siblingNode(childNode(node927));
                let local1939;
                var node929 = siblingNode(node927, 2),
                  node930 = siblingNode(childNode(node929));
                let local1940;
                (templateEffect(() => {
                  ((local1937 = setClass(
                    node924,
                    1,
                    "switch svelte-wgx9f2",
                    null,
                    local1937,
                    {
                      on: store11.autoplay,
                    },
                  )),
                    setAttributeCached(
                      node924,
                      "aria-checked",
                      store11.autoplay,
                    ),
                    (local1938 = setClass(
                      node926,
                      1,
                      "switch svelte-wgx9f2",
                      null,
                      local1938,
                      {
                        on: store8.background,
                      },
                    )),
                    setAttributeCached(
                      node926,
                      "aria-checked",
                      store8.background,
                    ),
                    (local1939 = setClass(
                      node928,
                      1,
                      "switch svelte-wgx9f2",
                      null,
                      local1939,
                      {
                        on: store23.enabled,
                      },
                    )),
                    setAttributeCached(
                      node928,
                      "aria-checked",
                      store23.enabled,
                    ),
                    (local1940 = setClass(
                      node930,
                      1,
                      "switch svelte-wgx9f2",
                      null,
                      local1940,
                      {
                        on: store11.fade > 0,
                      },
                    )),
                    setAttributeCached(
                      node930,
                      "aria-checked",
                      store11.fade > 0,
                    ));
                }),
                  eventDirective(
                    "click",
                    node924,
                    () => (store11.autoplay = !store11.autoplay),
                  ),
                  eventDirective("click", node926, () =>
                    setBackgroundAudio(!store8.background),
                  ),
                  eventDirective("click", node928, () =>
                    setDiscordPresence(!store23.enabled),
                  ),
                  eventDirective("click", node930, () =>
                    setFadeSeconds(store11.fade > 0 ? 0 : 3),
                  ),
                  appendNode(arg2201, local1936));
              },
              handler317 = (arg2202) => {
                var local1941 = tplDivCheck(),
                  node931 = childNodeNormalized(local1941),
                  node932 = childNode(node931);
                IconView(node932, {
                  name: "check",
                  size: 34,
                });
                var node933 = siblingNode(node931, 4);
                {
                  var handler322 = (arg2203) => {
                      var local1942 = tplPLead();
                      appendNode(arg2203, local1942);
                    },
                    handler323 = (arg2204) => {
                      var local1943 = tplPLead2(),
                        node934 = firstChildNode(local1943);
                      (templateEffect(() =>
                        setText(
                          node934,
                          `Playlist “Per te” pronta: ${get(state89).tracks.length ?? ""} brani.`,
                        ),
                      ),
                        appendNode(arg2204, local1943));
                    },
                    handler324 = (arg2205) => {
                      var local1944 = tplPLead2(),
                        node935 = firstChildNode(local1944);
                      (templateEffect(() =>
                        setText(
                          node935,
                          `Playlist non creata: ${get(state91) ?? ""}`,
                        ),
                      ),
                        appendNode(arg2205, local1944));
                    },
                    handler325 = (arg2206) => {
                      var local1945 = tplPLead3();
                      appendNode(arg2206, local1945);
                    };
                  ifBlock(node933, (fn) => {
                    get(state90)
                      ? fn(handler322)
                      : get(state89)
                        ? fn(handler323, 1)
                        : get(state91)
                          ? fn(handler324, 2)
                          : fn(handler325, -1);
                  });
                }
                appendNode(arg2202, local1941);
              };
            ifBlock(node879, (fn) => {
              get(state77) === 0
                ? fn(handler311)
                : get(state77) === 1
                  ? fn(handler312, 1)
                  : get(state77) === 2
                    ? fn(handler313, 2)
                    : get(state77) === 3
                      ? fn(handler314, 3)
                      : get(state77) === 4
                        ? fn(handler315, 4)
                        : get(state77) === 5
                          ? fn(handler316, 5)
                          : fn(handler317, -1);
            });
          }
          (transition(
            1,
            local1916,
            () => flyTransition,
            () => ({
              x: 40 * get(state78),
              duration: 320,
            }),
          ),
            appendNode(arg2157, local1916));
        },
      );
      var node876 = siblingNode(node875, 2),
        node877 = childNode(node876);
      {
        var handler306 = (arg2209) => {
            var local1946 = tplButtonGhost2();
            (eventDirective("click", local1946, () =>
              goToStep(get(state77) - 1),
            ),
              appendNode(arg2209, local1946));
          },
          handler307 = (arg2210) => {
            var local1947 = tplSpan8();
            appendNode(arg2210, local1947);
          };
        ifBlock(node877, (fn) => {
          get(state77) > 0 ? fn(handler306) : fn(handler307, -1);
        });
      }
      var node878 = siblingNode(node877, 2);
      {
        var handler308 = (arg2212) => {
            var local1948 = tplButtonPrimary2();
            (eventDirective("click", local1948, () =>
              goToStep(get(state77) + 1),
            ),
              appendNode(arg2212, local1948));
          },
          handler309 = (arg2213) => {
            var local1949 = tplSpanEnd(),
              node936 = childNode(local1949),
              node937 = siblingNode(node936);
            (eventDirective("click", node936, finishOnboardingNow),
              eventDirective("click", node937, playOnboardingPlaylist),
              appendNode(arg2213, local1949));
          },
          handler310 = (arg2214) => {
            var local1950 = tplButtonPrimary3();
            (templateEffect(() => (local1950.disabled = get(state90))),
              eventDirective("click", local1950, finishOnboardingNow),
              appendNode(arg2214, local1950));
          };
        ifBlock(node878, (fn) => {
          get(state77) < local1903 - 1
            ? fn(handler308)
            : get(state89)
              ? fn(handler309, 1)
              : fn(handler310, -1);
        });
      }
      (templateEffect(() =>
        setAttributeCached(
          node873,
          "aria-label",
          `Passo ${get(state77) + 1} di 7`,
        ),
      ),
        transition(
          3,
          local1912,
          () => fadeTransition,
          () => ({
            duration: 200,
          }),
        ),
        appendNode(arg2151, local1912));
    };
    ifBlock(node870, (fn) => {
      store24.open && fn(handler304);
    });
  }
  (appendNode(arg2130, node869), pop());
}
delegateEvents(["click"]);
var tplInputQuery = template(
    '<input class="query svelte-1n46o8q" placeholder="Brani, artisti, album o link" spellcheck="false"/>',
  ),
  tplButton20 = template('<button aria-label="Indietro"><!></button> <!>', 1),
  tplDivActivity = template(
    '<div class="activity svelte-1n46o8q" role="status"> </div>',
  ),
  tplButtonActivity = template(
    '<button class="activity svelte-1n46o8q"> </button>',
  ),
  tplDivSaveError = template(
    '<div class="save-error svelte-1n46o8q" role="alert"><span class="svelte-1n46o8q"> </span><button class="svelte-1n46o8q">Riprova salvataggio</button></div>',
  ),
  tplDivSaveError2 = template(
    '<div class="save-error svelte-1n46o8q" role="alert"><span class="svelte-1n46o8q"> </span><button class="svelte-1n46o8q">Riprova sessione</button></div>',
  ),
  tplSpanUpdateActions = template(
    '<span class="update-actions svelte-1n46o8q"><button class="primary svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Più tardi</button> <button class="svelte-1n46o8q">Salta versione</button></span>',
  ),
  tplDivUpdate = template(
    '<div class="update svelte-1n46o8q" role="status"><span><!></span> <!></div>',
  ),
  tplDivEnter = template('<div class="enter svelte-1n46o8q"><!></div>'),
  tplDivShell = template(
    '<div class="shell svelte-1n46o8q"><!> <main class="svelte-1n46o8q"><!> <!> <!> <!> <!> <!> <div class="stage svelte-1n46o8q"><!> <div class="page svelte-1n46o8q"><!></div></div> <!></main> <!></div>',
  ),
  tplP2 = template(
    '<p class="svelte-1n46o8q"> </p> <p class="svelte-1n46o8q">I dati esistenti sono conservati. Riprova dopo aver risolto il problema.</p> <button class="svelte-1n46o8q">Riprova</button>',
    1,
  ),
  tplDivStartup = template(
    '<div class="startup svelte-1n46o8q" role="status"><h1 class="svelte-1n46o8q"> </h1> <!> <button class="svelte-1n46o8q">Chiudi Onda</button></div>',
  ),
  tplFragment8 = template("<!> <!> <!>", 1);
function ASeguireView(arg2217, arg2218) {
  push(arg2218, !0);
  let state92 = state("home"),
    state93 = state(storeSource([])),
    state94 = state(""),
    state95 = state(void 0),
    state96 = state(!1),
    state97 = state(!1);
  function openCardRoute(arg2219) {
    arg2219.kind === "artist"
      ? setNumber(state92, `artist:${arg2219.id}`)
      : arg2219.kind === "album"
        ? setNumber(state92, `album:${arg2219.id}`)
        : arg2219.kind === "playlist"
          ? setNumber(state92, `playlist:${arg2219.id}`)
          : arg2219.kind === "favorites"
            ? setNumber(state92, "favorites")
            : arg2219.kind === "daily" &&
              setNumber(state92, `daily:${arg2219.index}`);
  }
  userEffect(() => {
    store1.ready && loadStats();
  });
  let derived121 = userDerived(() => ({
      favorites: store1.favorites,
      playlists: store1.playlists,
      recent: store1.recent,
      months: mergeRemoteStats(
        store9.months,
        mergeRemoteExtra(store1.extra).months,
      ),
      extra: store1.extra,
    })),
    derived122 = userDerived(() =>
      get(state92).startsWith("smart:")
        ? handler56(get(state92).slice(6))
        : null,
    ),
    derived123 = userDerived(() =>
      get(derived122)
        ? buildWrappedData(get(derived122).rule, get(derived121))
        : [],
    );
  function openDailyMixMenu(arg2220, arg2221 = []) {
    const local1952 = get(derived122),
      local1953 = get(derived123);
    openContextMenu(arg2220, [
      ...arg2221,
      {
        label: "Salva come playlist normale",
        action: () => {
          const playlist = createPlaylist(local1952.name, local1953);
          showToast(`Creata ${playlist.name}`);
        },
      },
      {
        label: "Rinomina…",
        action: async () => {
          const input = await promptInput("Rinomina", local1952.name);
          input && renameSmartPlaylist(local1952.id, input);
        },
      },
      "separator",
      {
        label: "Elimina",
        danger: !0,
        action: async () => {
          (await confirmDialog(`Eliminare “${local1952.name}”?`, "Elimina")) &&
            (deleteSmartPlaylist(local1952.id),
            setNumber(state92, "playlists"));
        },
      },
    ]);
  }
  async function _(arg2222) {
    const value = tracksById.get(arg2222),
      filtered = (await fetchRadio(arg2222)).filter(
        (item) => item.id !== arg2222,
      );
    return {
      title: value ? `Simili a ${value.title}` : "Brani simili",
      subtitle: value?.artist ?? "",
      tracks: value ? [value, ...filtered] : filtered,
    };
  }
  async function loadDailyMixContent(arg2224) {
    const { card: local1958, tracks: local1959 } = await loadDailyMix(arg2224);
    return {
      title: local1958.title,
      subtitle: local1958.subtitle,
      tracks: local1959,
    };
  }
  let constantHome = "home";
  if (
    (userEffect(() => {
      get(state92) !== constantHome &&
        ((constantHome = get(state92)), setNumber(state97, !1));
    }),
    !isTauri && location.hash.startsWith("#demo"))
  ) {
    const items = location.hash.slice(6);
    handler2(async () => {
      const { default: local1961 } = await import("./demo-tracks.js");
      return {
        default: local1961,
      };
    }, []).then(({ default: arg2225 }) => {
      store11.queue = arg2225;
      const local1962 = parseInt(items.split("-")[1] || "0", 10) || 0;
      ((store11.index = local1962),
        (store11.position = 47),
        (store11.duration = arg2225[local1962].duration),
        (store11.playing = !0),
        items.startsWith("now")
          ? (setNumber(state97, !0),
            items.endsWith("q") &&
              setTimeout(
                () =>
                  document.querySelector('[aria-label="A seguire"]')?.click(),
                300,
              ))
          : items === "queue"
            ? setNumber(state96, !0)
            : items === "nolyrics"
              ? setNumber(state97, !0)
              : items.startsWith("mini")
                ? ((store24.open = !1),
                  setMiniPlayer(!0).then(() => {
                    items === "mini-open" &&
                      ((store25.lyrics = !0), (store25.expanded = !0));
                  }))
                : items === "trim"
                  ? handler2(
                      () => Promise.resolve().then(() => moduleExports4),
                      void 0,
                    ).then((value) => value.openTrim(arg2225[0]))
                  : items && setNumber(state92, items, !0));
    });
  }
  (loadLibrary(),
    listenOfflineProgress(),
    isTauri && restoreSession(),
    isTauri &&
      handler2(() => import("./tauri-core.js"), []).then(
        async ({ invoke: arg2227 }) => {
          if (!(await arg2227("tour_mode").catch(() => !1))) return;
          const handler330 = (arg2228) =>
              new Promise((resolve) => setTimeout(resolve, arg2228)),
            handler331 = (name) =>
              arg2227("tour_shot", {
                name: name,
              }).catch(() => {}),
            handler332 = async (arg2231, arg2232, arg2233) => {
              try {
                await arg2233?.();
              } catch {}
              (await handler330(arg2232), await handler331(arg2231));
            };
          (await handler332("01-benvenuto", 4e3),
            await handler332("02-benvenuto-passo-2", 1500, () => {
              store24.step = 1;
            }),
            await handler332("03-home", 7e3, () => {
              (finishOnboarding(), setNumber(state92, "home"));
            }),
            await handler332("04-ricerca", 8e3, () => {
              (setNumber(state94, "Papa V"), setNumber(state92, "search"));
            }));
          const result = await invokeSearchCards("Papa V").catch(() => ({
            artists: [],
            albums: [],
          }));
          (result.artists?.[0] &&
            (await handler332("05-artista", 7e3, () => {
              setNumber(state92, `artist:${result.artists[0].id}`);
            })),
            result.albums?.[0] &&
              (await handler332("06-album", 7e3, () => {
                setNumber(state92, `album:${result.albums[0].id}`);
              })));
          const local1964 = await invokeSearchSongs(
            "Papa V Latte in polvere",
          ).catch(() => []);
          local1964[0] &&
            (await handler332("07-in-riproduzione", 9e3, () => {
              (setNumber(state92, "home"), playTrackNow(local1964[0]));
            }),
            await handler332("08-schermo-intero", 6e3, () => {
              setNumber(state97, !0);
            }),
            await handler332("09-coda", 2500, () => {
              (setNumber(state97, !1), setNumber(state96, !0));
            }),
            setNumber(state96, !1));
          for (const [local1965, local1966] of [
            ["playlists", "10-playlist"],
            ["favorites", "11-preferiti"],
            ["recent", "12-recenti"],
            ["downloads", "13-scaricati"],
            ["wrapped", "14-statistiche"],
            ["settings", "15-impostazioni"],
          ])
            await handler332(local1966, 3500, () => {
              setNumber(state92, local1965, !0);
            });
          (await handler332("16-mini-player", 3500, () => setMiniPlayer(!0)),
            await setMiniPlayer(!1).catch(() => {}),
            await arg2227("tour_done").catch(() => {}));
        },
      ));
  let constantHome2 = "home";
  userEffect(() => {
    get(state92) !== constantHome2 &&
      (setNumber(state93, [...get(state93), constantHome2].slice(-30), !0),
      (constantHome2 = get(state92)));
  });
  function goBack() {
    const local1967 = get(state93)[get(state93).length - 1];
    (setNumber(state93, get(state93).slice(0, -1), !0),
      local1967 &&
        ((constantHome2 = local1967), setNumber(state92, local1967, !0)));
  }
  function openSearch() {
    (setNumber(state92, "search"), queueMicrotask(() => get(state95)?.focus()));
  }
  (userEffect(() => {
    store14.request &&
      (setNumber(state92, store14.request, !0),
      (store14.request = null),
      setNumber(state97, !1));
  }),
    userEffect(() => {
      get(state92) === "search" && queueMicrotask(() => get(state95)?.focus());
    }));
  let derived124 = userDerived(() =>
      get(state92).startsWith("playlist:") ? get(state92).slice(9) : null,
    ),
    derived125 = userDerived(() =>
      get(derived124) ? findPlaylist(get(derived124)) : null,
    );
  function openPlaylistMenu(arg2234, arg2235 = []) {
    const local1968 = get(derived125),
      local1969 = countPlaylistDuplicates(local1968.id);
    openContextMenu(arg2234, [
      ...arg2235,
      {
        label: "Rinomina…",
        action: async () => {
          const input = await promptInput("Rinomina playlist", local1968.name);
          input && renamePlaylist(local1968.id, input);
        },
      },
      {
        label: "Cambia copertina…",
        action: async () => {
          try {
            const result = await handler26(local1968.id);
            result &&
              (setPlaylistCover(local1968.id, result),
              showToast("Copertina aggiornata"));
          } catch (local1972) {
            showToast(`Copertina non cambiata: ${local1972}`);
          }
        },
      },
      ...(local1968.cover
        ? [
            {
              label: "Usa copertine dei brani",
              action: () => {
                (setPlaylistCover(local1968.id, ""),
                  handler27(local1968.id).catch(() => {}));
              },
            },
          ]
        : []),
      {
        label: local1969
          ? `Rimuovi ${local1969} duplicati`
          : "Nessun duplicato",
        action: () => {
          local1969 &&
            showToast(`Tolti ${dedupePlaylist(local1968.id)} duplicati`);
        },
      },
      {
        label: handler55(local1968.id)
          ? `Cartella: ${handler55(local1968.id).name}`
          : "Sposta in cartella",
        items: [
          {
            label: "Nuova cartella…",
            action: async () => {
              const input = await promptInput("Nuova cartella", "", "Crea");
              if (input) {
                const folder = createFolder(input);
                (togglePlaylistInFolder(local1968.id, folder.id),
                  showToast(`Spostata in ${folder.name}`));
              }
            },
          },
          ...store1.extra.folders.map((item) => ({
            label: `${handler55(local1968.id)?.id === item.id ? "✓ " : ""}${item.name}`,
            action: () => {
              (togglePlaylistInFolder(local1968.id, item.id),
                showToast(`Spostata in ${item.name}`));
            },
          })),
          ...(handler55(local1968.id)
            ? [
                "separator",
                {
                  label: "Togli dalla cartella",
                  action: () => togglePlaylistInFolder(local1968.id, null),
                },
              ]
            : []),
        ],
      },
      {
        label: "Copia codice di condivisione",
        action: async () => {
          try {
            (await navigator.clipboard.writeText(
              await encodeShareCode(local1968.name, local1968.tracks),
            ),
              showToast("Codice copiato: incollalo in Playlist › Importa"));
          } catch (local1975) {
            showToast(`Codice non creato: ${local1975?.message ?? local1975}`);
          }
        },
      },
      {
        label: "Condividi come file .onda…",
        action: async () => {
          try {
            (await handler25(
              local1968.name,
              exportPlaylistJson(local1968.id),
            )) && showToast("Playlist salvata: si apre da Playlist > Importa");
          } catch (local1976) {
            showToast(`Condivisione non riuscita: ${local1976}`);
          }
        },
      },
      "separator",
      {
        label: "Elimina playlist",
        danger: !0,
        action: async () => {
          (await confirmDialog(`Eliminare “${local1968.name}”?`, "Elimina")) &&
            (local1968.cover && handler27(local1968.id).catch(() => {}),
            deletePlaylist(local1968.id),
            setNumber(state92, "playlists"));
        },
      },
    ]);
  }
  function onGlobalKey(event) {
    const local1977 = ["INPUT", "TEXTAREA"].includes(event.target.tagName);
    if (
      !event.target.closest?.("[data-shortcut-recorder]") &&
      formatShortcut(event) === store8.miniShortcut
    ) {
      (event.preventDefault(), handler86());
      return;
    }
    (event.code === "Space" &&
      !local1977 &&
      event.target.tagName !== "BUTTON" &&
      (event.preventDefault(), togglePlayback()),
      (((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") ||
        (event.key === "/" && !local1977)) &&
        (event.preventDefault(), openSearch()),
      event.altKey && event.key === "ArrowLeft" && goBack(),
      event.key === "Escape" && get(state97) && setNumber(state97, !1));
  }
  var local1951 = tplFragment8();
  eventHandler("keydown", windowObject, function (...arg2238) {
    (store25.on ? void 0 : onGlobalKey)?.apply(this, arg2238);
  });
  var node938 = childNodeNormalized(local1951);
  {
    var handler326 = (arg2239) => {
        BranoStrumentaleView2(arg2239, {
          onexpand: () => setMiniPlayer(!1),
        });
      },
      handler327 = (arg2240) => {
        var local1978 = tplDivShell(),
          node941 = childNode(local1978);
        WrappedView(node941, {
          get page() {
            return get(state92);
          },
          set page(arg2241) {
            setNumber(state92, arg2241, !0);
          },
        });
        var node942 = siblingNode(node941, 2),
          node943 = childNode(node942);
        HeaderTitlebarView(node943, {
          children: (arg2242, arg2243) => {
            var local1979 = tplButton20(),
              node955 = childNodeNormalized(local1979);
            let local1980;
            var node956 = childNode(node955);
            IconView(node956, {
              name: "back",
              size: 20,
            });
            var node957 = siblingNode(node955, 2);
            {
              var handler338 = (arg2244) => {
                var local1981 = tplInputQuery();
                (bindThis(
                  local1981,
                  (arg2245) => setNumber(state95, arg2245),
                  () => get(state95),
                ),
                  bindValue(
                    local1981,
                    () => get(state94),
                    (arg2246) => setNumber(state94, arg2246),
                  ),
                  appendNode(arg2244, local1981));
              };
              ifBlock(node957, (fn) => {
                get(state92) === "search" && fn(handler338);
              });
            }
            (templateEffect(
              () =>
                (local1980 = setClass(
                  node955,
                  1,
                  "back svelte-1n46o8q",
                  null,
                  local1980,
                  {
                    hidden: !get(state93).length,
                  },
                )),
            ),
              eventDirective("click", node955, goBack),
              appendNode(arg2242, local1979));
          },
          $$slots: {
            default: !0,
          },
        });
        var node944 = siblingNode(node943, 2);
        {
          var handler333 = (arg2248) => {
            var local1982 = tplDivActivity(),
              node958 = firstChildNode(local1982);
            (templateEffect(() =>
              setText(
                node958,
                `${store20.label ?? ""}${store20.total ? ` ${store20.done}/${store20.total}` : ""}`,
              ),
            ),
              appendNode(arg2248, local1982));
          };
          ifBlock(node944, (fn) => {
            store20.active && fn(handler333);
          });
        }
        var node945 = siblingNode(node944, 2);
        {
          var handler334 = (arg2250) => {
              var local1983 = tplButtonActivity(),
                node959 = firstChildNode(local1983, !0);
              (templateEffect(
                (arg2251) => setText(node959, arg2251),
                [
                  () =>
                    store19.importing
                      ? "Caricamento dei tuoi brani…"
                      : `${activeDownloads().length} download in corso · Mostra`,
                ],
              ),
                eventDirective("click", local1983, () =>
                  setNumber(
                    state92,
                    store19.importing ? "uploads" : "downloads",
                    !0,
                  ),
                ),
                appendNode(arg2250, local1983));
            },
            derived126 = userDerived(
              () => store19.importing || activeDownloads().length,
            );
          ifBlock(node945, (fn) => {
            get(derived126) && fn(handler334);
          });
        }
        var node946 = siblingNode(node945, 2);
        {
          var handler335 = (arg2253) => {
            var local1984 = tplDivSaveError(),
              node960 = childNode(local1984),
              node961 = firstChildNode(node960, !0),
              node962 = siblingNode(node960);
            (templateEffect(() => setText(node961, store1.saveError)),
              eventDirective("click", node962, () =>
                flushLibrarySave().catch(() => {}),
              ),
              appendNode(arg2253, local1984));
          };
          ifBlock(node946, (fn) => {
            store1.saveError && fn(handler335);
          });
        }
        var node947 = siblingNode(node946, 2);
        {
          var handler336 = (arg2255) => {
            var local1985 = tplDivSaveError2(),
              node963 = childNode(local1985),
              node964 = firstChildNode(node963, !0),
              node965 = siblingNode(node963);
            (templateEffect(() => setText(node964, store11.sessionError)),
              eventDirective("click", node965, function (...arg2256) {
                saveSession?.apply(this, arg2256);
              }),
              appendNode(arg2255, local1985));
          };
          ifBlock(node947, (fn) => {
            store11.sessionError && fn(handler336);
          });
        }
        var node948 = siblingNode(node947, 2);
        {
          var handler337 = (arg2258) => {
            var local1986 = tplDivUpdate(),
              node966 = childNode(local1986),
              node967 = childNode(node966);
            {
              var handler339 = (arg2259) => {
                  var node969 = textNode();
                  (templateEffect(() => setText(node969, store26.error)),
                    appendNode(arg2259, node969));
                },
                handler340 = (arg2260) => {
                  var node970 = textNode();
                  (templateEffect(() =>
                    setText(
                      node970,
                      store26.progress < 100
                        ? `Scarico Onda ${store26.release.version}… ${store26.progress}%`
                        : "Avvio l’installazione: Onda si riaprirà aggiornata",
                    ),
                  ),
                    appendNode(arg2260, node970));
                },
                handler341 = (arg2261) => {
                  var node971 = textNode();
                  (templateEffect(() =>
                    setText(
                      node971,
                      `Onda ${store26.release.version ?? ""} è pronta: si installa quando esci da Onda`,
                    ),
                  ),
                    appendNode(arg2261, node971));
                },
                handler342 = (arg2262) => {
                  var node972 = textNode();
                  (templateEffect(() =>
                    setText(
                      node972,
                      `Scarico Onda ${store26.release.version ?? ""} in sottofondo…`,
                    ),
                  ),
                    appendNode(arg2262, node972));
                },
                handler343 = (arg2263) => {
                  var node973 = textNode();
                  (templateEffect(() =>
                    setText(
                      node973,
                      `È disponibile Onda ${store26.release.version ?? ""}${store26.release.installable ? "" : ": scaricala dalla pagina della release"}`,
                    ),
                  ),
                    appendNode(arg2263, node973));
                };
              ifBlock(node967, (fn) => {
                store26.error
                  ? fn(handler339)
                  : store26.progress >= 0
                    ? fn(handler340, 1)
                    : store26.ready
                      ? fn(handler341, 2)
                      : store26.background
                        ? fn(handler342, 3)
                        : fn(handler343, -1);
              });
            }
            var node968 = siblingNode(node966, 2);
            {
              var handler344 = (arg2265) => {
                var local1987 = tplSpanUpdateActions(),
                  node974 = childNode(local1987),
                  node975 = firstChildNode(node974, !0),
                  node976 = siblingNode(node974, 2),
                  node977 = siblingNode(node976, 2);
                (templateEffect(() =>
                  setText(
                    node975,
                    store26.ready
                      ? "Riavvia e aggiorna"
                      : store26.release.installable
                        ? "Aggiorna ora"
                        : "Apri pagina",
                  ),
                ),
                  eventDirective("click", node974, function (...arg2266) {
                    openUpdatePage?.apply(this, arg2266);
                  }),
                  eventDirective("click", node976, () => (store26.hidden = !0)),
                  eventDirective("click", node977, function (...arg2267) {
                    skipUpdate?.apply(this, arg2267);
                  }),
                  appendNode(arg2265, local1987));
              };
              ifBlock(node968, (fn) => {
                store26.progress < 0 && !store26.background && fn(handler344);
              });
            }
            appendNode(arg2258, local1986);
          };
          ifBlock(node948, (fn) => {
            store26.release && !store26.hidden && fn(handler337);
          });
        }
        var node949 = siblingNode(node948, 2),
          node950 = childNode(node949);
        BranoStrumentaleView(node950, {
          get open() {
            return get(state97);
          },
          set open(arg2270) {
            setNumber(state97, arg2270, !0);
          },
        });
        var node951 = siblingNode(node950, 2),
          node952 = childNode(node951);
        key(
          node952,
          () => get(state92),
          (arg2271) => {
            var local1988 = tplDivEnter(),
              node978 = childNode(local1988);
            {
              var handler345 = (arg2272) => {
                  BuonanotteView(arg2272, {
                    onsearch: openSearch,
                    onopen: openCardRoute,
                  });
                },
                handler346 = (arg2273) => {
                  ImportaComePlaylistView(arg2273, {
                    get query() {
                      return get(state94);
                    },
                    onopen: openCardRoute,
                  });
                },
                handler347 = (arg2274) => {
                  FineSelezioneView(arg2274, {
                    title: "Preferiti",
                    get tracks() {
                      return store1.favorites;
                    },
                    empty: "Tocca il cuore su un brano per ritrovarlo qui.",
                  });
                },
                handler348 = (arg2275) => {
                  FineSelezioneView(arg2275, {
                    title: "Recenti",
                    get tracks() {
                      return store1.recent;
                    },
                    empty: "I brani che ascolti compariranno qui.",
                  });
                },
                handler349 = (arg2276) => {
                  NuovaPlaylistView(arg2276, {
                    onopen: (arg2277) =>
                      setNumber(state92, `playlist:${arg2277}`),
                  });
                },
                handler350 = (arg2278) => {
                  {
                    let derived133 = userDerived(() => get(state92).slice(7));
                    NuovaPlaylistView(arg2278, {
                      get folderId() {
                        return get(derived133);
                      },
                      onopen: (arg2279) =>
                        setNumber(state92, `playlist:${arg2279}`),
                    });
                  }
                },
                derived127 = userDerived(() =>
                  get(state92).startsWith("folder:"),
                ),
                handler351 = (arg2280) => {
                  HistoryView(arg2280, {});
                },
                handler352 = (arg2281) => {
                  {
                    let derived134 = userDerived(() =>
                      handler45(get(derived122).rule),
                    );
                    FineSelezioneView(arg2281, {
                      get title() {
                        return get(derived122).name;
                      },
                      get subtitle() {
                        return get(derived134);
                      },
                      get tracks() {
                        return get(derived123);
                      },
                      empty:
                        "Ancora nessun brano: si riempie da sola mentre ascolti.",
                      onmore: openDailyMixMenu,
                    });
                  }
                },
                handler353 = (arg2282) => {
                  const derived135 = userDerived(() => get(state92).slice(4));
                  {
                    let derived136 = userDerived(() => `#${get(derived135)}`),
                      derived137 = userDerived(() =>
                        buildWrappedData(
                          {
                            kind: "tag",
                            tag: get(derived135),
                          },
                          get(derived121),
                        ),
                      );
                    FineSelezioneView(arg2282, {
                      get title() {
                        return get(derived136);
                      },
                      subtitle: "Tag",
                      get tracks() {
                        return get(derived137);
                      },
                      empty: "Nessun brano con questo tag.",
                      onmore: (arg2283, arg2284 = []) =>
                        openContextMenu(arg2283, [
                          ...arg2284,
                          {
                            label: "Crea playlist intelligente",
                            action: () =>
                              setNumber(
                                state92,
                                `smart:${
                                  createSmartPlaylist(`#${get(derived135)}`, {
                                    kind: "tag",
                                    tag: get(derived135),
                                  }).id
                                }`,
                              ),
                          },
                        ]),
                    });
                  }
                },
                derived128 = userDerived(() => get(state92).startsWith("tag:")),
                handler354 = (arg2285) => {
                  TrackListView(arg2285, {
                    title: "Mix del giorno",
                    load: () =>
                      loadDailyMixContent(Number(get(state92).slice(6))),
                  });
                },
                derived129 = userDerived(() =>
                  get(state92).startsWith("daily:"),
                ),
                handler355 = (arg2286) => {
                  TrackListView(arg2286, {
                    title: "Brani simili",
                    load: () => _(get(state92).slice(8)),
                  });
                },
                derived130 = userDerived(() =>
                  get(state92).startsWith("similar:"),
                ),
                handler356 = (arg2287) => {
                  InAttesaView(arg2287, {
                    get kind() {
                      return get(state92);
                    },
                  });
                },
                handler357 = (arg2288) => {
                  {
                    let derived138 = userDerived(
                      () => get(derived125).cover ?? "",
                    );
                    FineSelezioneView(arg2288, {
                      get title() {
                        return get(derived125).name;
                      },
                      get tracks() {
                        return get(derived125).tracks;
                      },
                      get playlistId() {
                        return get(derived125).id;
                      },
                      get customCover() {
                        return get(derived138);
                      },
                      empty:
                        "Playlist vuota. Aggiungi brani dal menu ⋯ di qualsiasi canzone.",
                      onmore: openPlaylistMenu,
                    });
                  }
                },
                handler358 = (arg2289) => {
                  {
                    let derived139 = userDerived(() => get(state92).slice(7));
                    SingoliEdEPView(arg2289, {
                      get id() {
                        return get(derived139);
                      },
                      onopen: openCardRoute,
                    });
                  }
                },
                derived131 = userDerived(() =>
                  get(state92).startsWith("artist:"),
                ),
                handler359 = (arg2290) => {
                  {
                    let derived140 = userDerived(() => get(state92).slice(6));
                    AlbumView(arg2290, {
                      get id() {
                        return get(derived140);
                      },
                    });
                  }
                },
                derived132 = userDerived(() =>
                  get(state92).startsWith("album:"),
                ),
                handler360 = (arg2291) => {
                  QuestoMeseView(arg2291, {});
                },
                handler361 = (arg2292) => {
                  ContinuaView(arg2292, {});
                };
              ifBlock(node978, (fn) => {
                get(state92) === "home"
                  ? fn(handler345)
                  : get(state92) === "search"
                    ? fn(handler346, 1)
                    : get(state92) === "favorites"
                      ? fn(handler347, 2)
                      : get(state92) === "recent"
                        ? fn(handler348, 3)
                        : get(state92) === "playlists"
                          ? fn(handler349, 4)
                          : get(derived127)
                            ? fn(handler350, 5)
                            : get(state92) === "history"
                              ? fn(handler351, 6)
                              : get(derived122)
                                ? fn(handler352, 7)
                                : get(derived128)
                                  ? fn(handler353, 8)
                                  : get(derived129)
                                    ? fn(handler354, 9)
                                    : get(derived130)
                                      ? fn(handler355, 10)
                                      : get(state92) === "downloads" ||
                                          get(state92) === "uploads"
                                        ? fn(handler356, 11)
                                        : get(derived125)
                                          ? fn(handler357, 12)
                                          : get(derived131)
                                            ? fn(handler358, 13)
                                            : get(derived132)
                                              ? fn(handler359, 14)
                                              : get(state92) === "wrapped"
                                                ? fn(handler360, 15)
                                                : get(state92) === "settings" &&
                                                  fn(handler361, 16);
              });
            }
            appendNode(arg2271, local1988);
          },
        );
        var node953 = siblingNode(node949, 2);
        AFineBranoView(node953, {
          get queueOpen() {
            return get(state96);
          },
          set queueOpen(arg2294) {
            setNumber(state96, arg2294, !0);
          },
          get nowOpen() {
            return get(state97);
          },
          set nowOpen(arg2295) {
            setNumber(state97, arg2295, !0);
          },
        });
        var node954 = siblingNode(node942, 2);
        (SalvaLaCodaComePlaylistView(node954, {
          get open() {
            return get(state96);
          },
          set open(arg2296) {
            setNumber(state96, arg2296, !0);
          },
        }),
          appendNode(arg2240, local1978));
      },
      handler328 = (arg2297) => {
        var local1989 = tplDivStartup(),
          node979 = childNode(local1989),
          node980 = firstChildNode(node979, !0),
          node981 = siblingNode(node979, 2);
        {
          var handler362 = (arg2298) => {
            var local1990 = tplP2(),
              node983 = childNodeNormalized(local1990),
              node984 = firstChildNode(node983, !0),
              node985 = siblingNode(node983, 4);
            (templateEffect(() => {
              (setText(node984, store1.loadError),
                (node985.disabled = store1.loading));
            }),
              eventDirective("click", node985, function (...arg2299) {
                loadLibrary?.apply(this, arg2299);
              }),
              appendNode(arg2298, local1990));
          };
          ifBlock(node981, (fn) => {
            store1.loadError && fn(handler362);
          });
        }
        var node982 = siblingNode(node981, 2);
        (templateEffect(() =>
          setText(
            node980,
            store1.loadError
              ? "Libreria non disponibile"
              : "Apro la tua libreria…",
          ),
        ),
          eventDirective("click", node982, async () => {
            const { windowAction: local1991 } = await handler2(
              async () => {
                const { windowAction: local1992 } =
                  await Promise.resolve().then(() => moduleExports2);
                return {
                  windowAction: local1992,
                };
              },
              void 0,
            );
            await local1991("close");
          }),
          appendNode(arg2297, local1989));
      };
    ifBlock(node938, (fn) => {
      store1.ready && store25.on
        ? fn(handler326)
        : store1.ready
          ? fn(handler327, 1)
          : fn(handler328, -1);
    });
  }
  var node939 = siblingNode(node938, 2);
  EscapeView3(node939, {});
  var node940 = siblingNode(node939, 2);
  {
    var handler329 = (arg2302) => {
      OnboardingView(arg2302, {});
    };
    ifBlock(node940, (fn) => {
      store1.ready && store24.open && fn(handler329);
    });
  }
  (appendNode(arg2217, local1951), pop());
}
delegateEvents(["click"]);
mount(ASeguireView, {
  target: document.getElementById("app"),
});
"__TAURI_INTERNALS__" in window &&
  requestAnimationFrame(() =>
    requestAnimationFrame(async () => {
      await applyWindowShape();
      const { launchMinimized: local1993 } = await handler2(
        async () => {
          const { launchMinimized: local1996 } = await Promise.resolve().then(
            () => moduleExports2,
          );
          return {
            launchMinimized: local1996,
          };
        },
        void 0,
      );
      if (await local1993()) return;
      const { getCurrentWindow: local1994 } = await handler2(
          async () => {
            const { getCurrentWindow: local1997 } =
              await import("./tauri-window.js").then(
                (value) => value.moduleExports,
              );
            return {
              getCurrentWindow: local1997,
            };
          },
          __vite__mapDeps([0, 1, 2]),
        ),
        local1995 = local1994();
      (await local1995.show(), await local1995.setFocus());
    }),
  );
