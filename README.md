# OpenOnda — reverse-engineered source of `Onda-Windows.exe`

`Onda-Windows.exe` 0.7.0 is a **Tauri v2** application: a Rust native core plus a
web frontend (Svelte 5 + Tailwind) that the bundler embedded in the executable.
This folder contains the recovered source in readable form.

Everything here was produced from the executable only. The author does not
publish the source (`VoidAle/Onda` ships binaries).

## What is in here

```
src/frontend/                     the web app, extracted from the binary
  index.html                      entry page (as shipped)
  assets/app.js                   main bundle: state, API layer, all views
  assets/app.css                  compiled Tailwind stylesheet
  assets/tauri-core.js            Tauri IPC client (invoke, channels, resources)
  assets/tauri-event.js           Tauri event API
  assets/tauri-window.js          Tauri window API (sizes, monitors, effects)
  assets/tauri-webview.js         Tauri webview API
  assets/demo-tracks.js           demo data used outside the desktop shell
  original/                       the same files before de-minification
src/native/                       the Rust side: what can be recovered
  commands.md                     every Tauri command, arguments, return shape
  commands.rs                     reconstructed command signatures with notes
  modules.md                      module map, data files, update/yt-dlp flows
reports/                          evidence and audits
  binary-layout.md                PE layout, versions, dependencies
  strings.txt                     every printable string in the binary
  deobfuscation-audit.md          proof that no obfuscation is left
  assets-manifest.json            offsets and sizes of the embedded assets
  rename-map.json                 old name -> new name for every binding
tools/                            the scripts used to do all of this
```

## How it was done

1. **Triage.** PE headers, version resource, imports, Rust crate paths and panic
   strings show a Tauri 2.12.7 / wry app built from `onda-rs` (crates
   `onda-core` and the app crate).
2. **Asset recovery.** Tauri v2 keeps the frontend in a table of
   `(path_ptr, path_len, data_ptr, data_len)` entries, each file Brotli
   compressed. `tools/tauri_assets.py` finds the table, decompresses all 8
   entries and writes them out byte for byte.
3. **Formatting.** Prettier expands the minified bundles (319 kB -> 22.2 k
   lines) and the 88 kB stylesheet.
4. **De-minification.** `tools/deobfuscate.js` parses the bundles, gives every
   binding a name from what it holds (Tauri command, template markup, Svelte
   rune, element node, handler, parameter) and rewrites the code. It also
   renames imports to the name they import, so cross-file aliases disappear.
5. **Checks.** Every output must parse, keep a byte-identical list of string
   literals, contain no binding of 1-3 random characters and no reference that
   does not resolve to a binding. `tools/audit.js` repeats the scan over the
   final tree.

## What is exact and what is reconstructed

| Part | Status |
|---|---|
| `src/frontend/**` | Recovered exactly from the binary, then renamed. Strings, markup, CSS, class names and logic are unchanged (proved in `reports/deobfuscation-audit.md`). |
| Command names, argument names, return shapes | Recovered from the binary and from the call sites in the frontend. Exact. |
| `src/native/commands.rs` | Reconstructed signatures with notes. The machine code is not decompiled into original Rust; no Rust decompiler exists for x64. |
| Rust function bodies | Not recoverable. Behaviour is documented from strings, error messages, call sites and external behaviour (yt-dlp, HLS, HTTP). |

## Version facts

- Product `Onda` 0.7.0, company `VoidAle`, bundle id `app.onda` (data folder
  `%LOCALAPPDATA%\app.onda.player`).
- Tauri 2.12.7, `tao` 0.37.3, `wry` 0.57.3, `reqwest` 0.12, `rustls` 0.23,
  `lofty` 0.22, `rfd` 0.17, `phf` 0.13.
- Mounted views: Home, Search, Wrapped, Library, Favorites, Recent, Playlists,
  Downloads, My tracks, Settings, Now playing, Mini player.
