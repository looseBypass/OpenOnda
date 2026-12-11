# Native commands (Rust side)

Sources: command strings in the binary, `invoke()` call sites in
`src/frontend/assets/app.js`, and the argument names the frontend sends.
Return shapes come from how the frontend consumes each result.

Success values are wrapped by Tauri: a command returns `Result<T, String>`, so
the frontend sees `T` or a rejected promise with the error text.

## Library and playback

| Command | Arguments | Returns | Notes |
|---|---|---|---|
| `library_load` | — | `Library` | Reads `library.json`. On failure the UI shows a retry screen ("Libreria non disponibile"). |
| `library_save` | `library: Library` | `()` | Writes `library.json`. Error text "Riprova salvataggio". |
| `stream_url` | `id: String` | `String` | Returns a playable URL, or `local:<path>` for a downloaded track; the frontend converts it with `convertFileSrc`. |
| `prefetch` | `id: String` | `()` | Warms the stream cache for the next track. |
| `stream_invalidate` | `id: String` | `()` | Drops a cached stream. |
| `loudness` | `id: String` | `Option<f64>` | Track loudness in LKFS, used for normalisation. Errors are swallowed by the caller. |
| `radio` | `id: String` | `Vec<Track>` | Similar tracks / radio seed. |
| `lyrics` | `title: String, artist: String, duration: u64` | `Lyrics { lines, plain, instrumental }` | Lines are `[timestamp_ms, text]` pairs (LRCLIB). |
| `lyrics_search` | `query: String` | `Vec<...>` | Manual lyrics search. |
| `search_songs` | `query: String` | `Vec<Track>` | YouTube Music search. |
| `search_cards` | `query: String` | `{ artists, albums }` | Search page cards. |
| `search_soundcloud` | `query: String` | `Vec<Track>` | SoundCloud search (`scsearch10:` via yt-dlp). |
| `search_all` | `query: String` | combined results | Present in the binary; the frontend calls `search_songs` + `search_cards` separately. |
| `artist` | `id: String` | `{ name, thumbnail, listeners, songs, albums, singles, related }` | |
| `album` | `id: String` | `{ title, artist, year, thumbnail, tracks }` | |
| `song_cover` | `title, artist` | `String` (URL) | Cover lookup when the catalog has none. |
| `import_link` | `url: String` | `{ ... }` | YouTube / YouTube Music / SoundCloud / Spotify link resolution. |

## Downloads and local files

| Command | Arguments | Returns |
|---|---|---|
| `media_list` | — | `Vec<MediaEntry>` (index kept in `media.json`) |
| `media_pick` | — | `Vec<String>` (file dialog) |
| `media_import` | `paths: Vec<String>` | import result (`added/skipped/errors`) |
| `media_download` | `track: Track, token: String` | starts a download job |
| `media_cancel` | `token: String` | cancels the job |
| `media_remove` | `id: String` | removes a local file from the index |
| `save_png` | base64 payload | saves a Wrapped image |

## Statistics

| Command | Arguments | Returns |
|---|---|---|
| `stats_record` | `listen: Listen` | `()` |
| `stats_summary` | `period: String, remote: bool` | `{ play, month, day, minutes, plays, days_active, best_day, top_tracks, top_artists, daily, hours, weekdays, history, ... }` |
| `stats_export` | — | `{ months, days, meta }` |

## Playlists, backup and sync

| Command | Arguments | Returns |
|---|---|---|
| `pick_playlist_file` | — | path or `.onda` content |
| `save_onda` | `name: String, content: String` | saved path |
| `pick_cover` | `playlistId: String` | cover path |
| `clear_cover` | `playlistId: String` | `()` |
| `backup_create` | `settings: ...` | backup folder (`library.json`, `stats.json`, `impostazioni.json`, `LEGGIMI.txt`) |
| `backup_restore` | — | restores from a chosen folder |
| `sync_save` | `name: String, content: String` | iPhone sync file (`Onda-PC.onda-sync`) |
| `sync_pick` | — | picks a `.onda-sync` file |
| `sync_folder_pick` | — | picks a shared folder |
| `sync_folder_read` | `folder: String` | file content |
| `sync_folder_write` | `folder: String, content: String` | `()` |

## Window, tray, system

| Command | Arguments | Notes |
|---|---|---|
| `launch_minimized` | — | true when started with `--minimized` |
| `window_shape` | shape descriptor | mini player / expanded window geometry |
| `tray_tooltip` | `text: String` | tray tooltip ("Mostra Onda") |
| `autostart_get` / `autostart_set` | `enabled: bool` | `HKCU\...\CurrentVersion\Run`, value `app.onda`, `"-minimized"` |
| `discord_update` | `presence: ...` | Discord rich presence, optional |

## Updates and yt-dlp

| Command | Arguments | Returns |
|---|---|---|
| `update_check` | — | release or `null` (`VoidAle/Onda`, `browser_download_url`) |
| `update_download` | `release: ...` | local file path, emits `update-progress` |
| `update_apply` | `path: String` | runs the installer (silent `/S`) |
| `update_at_exit` | `path: String` | installs when the app quits |
| `update_open` | `url: String` | opens a URL in the browser |
| `ytdlp_info` | — | yt-dlp version and path |
| `ytdlp_update` | — | updates the bundled `yt-dlp.exe` |

## Other names found in the binary

`settings`, `playlists`, `home`, `uploads`, `track`, `tour_mode`, `tour_done`,
`tour_shot`, `obsolete`, `file_focus`, `tray`, `noise`, `abort`. Some are called
from tray/menu handlers rather than from `app.js`, so their argument names
cannot be read from the frontend.

## Events emitted by the backend

`tray` (payload `quit`, `show`, playback actions), `mini-open`,
`update-progress`, `offline-progress`, media key events (`nexttrack`,
`previoustrack`, `play`, `pause`), window events from `tauri://*`.
