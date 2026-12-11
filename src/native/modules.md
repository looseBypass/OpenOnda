# Native module map

The binary leaks its build paths, which give the module layout. Only the
`onda-core` paths keep the absolute build prefix; app crate paths are relative.

```
onda-core/src/hls.rs        D:\a\onda-rs\onda-core\src\hls.rs
onda-core/src/fast.rs       D:\a\onda-rs\onda-core\src\fast.rs
onda-core/src/catalog.rs    D:\a\onda-rs\onda-core\src\catalog.rs
onda-core/src/lyrics.rs     D:\a\onda-rs\onda-core\src\lyrics.rs
onda/src/proxy.rs           src\proxy.rs
onda/src/stream.rs          src\stream.rs
onda/src/library.rs         src\library.rs
onda/src/media.rs           src\media.rs
onda/src/stats.rs           src\stats.rs
onda/src/sync.rs            src\sync.rs
onda/src/extras.rs          src\extras.rs
onda/src/updates.rs         src\updates.rs
```

## What each module does (from strings and call sites)

| Module | Evidence | Role |
|---|---|---|
| `catalog.rs` | `twoColumnBrowseResultsRenderer`, `musicShelfRenderer`, `browseId`, `browseEndpoint`, `https://music.youtube.com/youtubei/v1` | YouTube Music catalog: search, artist, album, radio, link parsing. |
| `fast.rs` | `format`, `protocol`, `mime_type`, `preset`, `mp4a`, `160`, `hls`, `http_mp3_128`, `HLS: ` | Stream URL resolution for yt-dlp / HLS, format picking. |
| `hls.rs` | `hls_aac_160k`, `http_mp3_128`, `HLS: `, `googlevideo.com` | HLS manifest handling and segment proxying. |
| `lyrics.rs` | `lines`, `plain`, `instrumental`, LRCLIB strings | Lyrics download and LRC parsing. |
| `proxy.rs` | `ondaproxy: http://ondaproxy.localhost`, `googlevideo.com`, `sndcdn.com` | Local HTTP proxy so the webview can play CDN URLs with required headers. |
| `stream.rs` | `src\stream.rs`, `yt-dlp non trovato (`, `--flat-playlist`, `-J` | yt-dlp integration and stream cache. |
| `library.rs` | `library.json`, `Playlist Onda`, fields `id/title/artist/album/duration/thumbnail` | Library, playlists, favourites, recent, trims. |
| `media.rs` | `media.json`, `media.json.tmp`, `.part`, `Carica brani in Onda`, mime list | Local audio files and offline downloads. |
| `stats.rs` | `stats.json`, `entries/added/skipped/errors/ms`, `month/day/minutes/plays/days_active/best_day/top_tracks/top_artists/daily` | Listening statistics and Wrapped data. |
| `sync.rs` | `sync.rs`, `filters`, `multiple`, `recursive`, `pickerMode` | iPhone sync through a shared folder (`Onda-PC.onda-sync`). |
| `extras.rs` | `age_days`, `writable`, `track` | Housekeeping of the data folder. |
| `updates.rs` | `wanted/settings/saved_previous/enabled/playing`, `notes`, `page_url`, `download_url`, `sums_url`, `portable_url`, `portable_size`, `installable` | Self-update from GitHub releases (`VoidAle/Onda`), installer `/S`, `uninstall.exe`. |

## Data files

| File | Location |
|---|---|
| `library.json` | `%LOCALAPPDATA%\app.onda.player` |
| `stats.json` | same |
| `media.json` | same (index of local/offline files) |
| `impostazioni.json` | same (preferences) |
| `engine-cache.json` | same (stream/engine cache) |
| `yt-dlp.exe` | next to the binary or in `../Resources` |

Backups write `library.json`, `stats.json`, `impostazioni.json` and a
`LEGGIMI.txt` that says audio files are not included.

## External services

- `https://music.youtube.com/youtubei/v1` — catalog.
- `https://googlevideo.com`, `sndcdn.com`, `soundcloud.cloud` — media.
- LRCLIB — lyrics.
- `https://open.spotify.com/embed/` + `__NEXT_DATA__` — public Spotify link import.
- `https://api.github.com` / release assets — updates.

## Frontend <-> backend boundary

- The webview talks IPC through `window.__TAURI_INTERNALS__`
  (`src/frontend/assets/tauri-core.js`).
- Custom protocols: `tauri://`, `http://ipc.localhost`,
  `http://asset.localhost`, `http://ondaproxy.localhost`.
- CSP allows `'self'`, `asset:`, `ondaproxy:`, `https:`, `blob:`,
  `data:` and inline styles.
- Capabilities used: `core:default`, `core:path:default`, `core:event:default`,
  `core:window:default`, `core:webview:default`, `core:app:default`,
  `core:image:default`, `core:resources:default`, `core:menu:default`,
  `core:tray:default`, plus `dialog:default`.
- One plugin: `tauri-plugin-dialog` 2.8.4. File dialogs are native (`rfd`).
