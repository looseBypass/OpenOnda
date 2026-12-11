# Frontend source

Recovered from the Brotli-compressed asset table inside `Onda-Windows.exe`
(Tauri v2 embeds the built frontend in the executable). The code is the real
shipped code: same logic, same strings, same markup. Only the names changed.

| File | Origin | What it is |
|---|---|---|
| `index.html` | `/index.html` | Entry page. Sets the theme colour before CSS loads, mounts `#app`. |
| `assets/app.js` | `/assets/index-DJS-0Mfj.js` | The whole application: Svelte 5 runtime, Tauri bridge, i18n, player, views. |
| `assets/app.css` | `/assets/index-Cf7KfhRQ.css` | Compiled Tailwind + component styles (Svelte scoped classes). |
| `assets/tauri-core.js` | `/assets/core-BUhCcD2K.js` | `invoke`, `Channel`, `Resource`, `convertFileSrc`, `isTauri`. |
| `assets/tauri-event.js` | `/assets/event-Cs6lN1fb.js` | `listen`, `once`, `emit`, `emitTo`, event names. |
| `assets/tauri-window.js` | `/assets/window-m13RUFBM.js` | Window API: sizes, positions, monitors, effects, `Window` class. |
| `assets/tauri-webview.js` | `/assets/webview-CVmV2dWk.js` | Webview API (unused by the app, kept because it is embedded). |
| `assets/demo-tracks.js` | `/assets/demo-tracks-Dm85O5ys.js` | Demo tracks for browser/demo mode. |
| `original/` | — | The same files exactly as extracted, before formatting and renaming. |

## How to read `app.js`

The bundle is one module. It runs top to bottom:

1. **Vite preload polyfill** - `__vite__mapDeps`, `modulepreload` links.
2. **Svelte 5 runtime** - signals (`state`, `derived`, `getSignal`,
   `setSignal`), effects, template/DOM helpers (`template`, `appendNode`,
   `siblingNode`, `setText`, `ifBlock`), dev warnings and errors
   (`svelteError*`, `svelteWarning*`).
3. **Tauri bridge** - `invoke` wrapper (`invokeXxx` functions), window and tray
   helpers, updater helpers.
4. **i18n** - the Italian/English dictionary and the language store.
5. **Player** - queue, audio element, media session, crossfade, sleep timer.
6. **Catalog API** - `invokeSearchSongs`, `invokeArtist`, `invokeAlbum`,
   `invokeLyrics`, `invokeRadio`, `invokeStreamUrl`, ...
7. **Views** - each compiled Svelte component is a function named after its
   most distinctive text, e.g. `IlTuoWrappedView`, `LibreriaView`.
8. **Mount** - `mount(App, { target: document.getElementById("app") })` and the
   window show/focus logic.

## Naming scheme used by the de-minifier

| Pattern | Meaning |
|---|---|
| `argN` | function parameter |
| `localN` | local variable |
| `handlerN` | arrow callback stored in a const |
| `sharedN` | module-level constant |
| `stateN`, `derivedN`, `storeN` | Svelte rune result (`$state`, `$derived`, store) |
| `nodeN` | DOM node returned by a template/child helper |
| `handlerN` | callback / event handler |
| `tpl_tag_class` | compiled template string (`template("<div class=...>")`) |
| `invokeXxx` | function that calls the Tauri command `xxx` |
| `XxxView` | compiled Svelte component |
| `svelteErrorXxx`, `svelteWarningXxx` | Svelte dev error/warning helper |
| `constant_xxx` | module-level constant with a known value |

No generated function name is left: every function has a name that says what
it does. 216 of them are the real Svelte 5 names, recovered by matching the
bundle against the `svelte@5.60.2` source.

Property names, string literals, CSS classes and HTML are untouched, so the
code still matches the original behaviour and the stylesheet.
