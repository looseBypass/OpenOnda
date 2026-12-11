//! Reconstructed Tauri command surface of Onda 0.7.0.
//!
//! This file is **not** the original source. The executable contains compiled
//! x64 machine code; the original Rust cannot be recovered. What is written
//! here is what the binary and the frontend prove:
//!
//! * command names        - exact (IPC strings in the binary and in app.js)
//! * argument names       - exact (the keys app.js sends)
//! * value shapes         - exact where the frontend reads fields
//! * bodies               - not recoverable, documented in comments only
//!
//! The crate layout is known from panic paths:
//! `onda-core/src/{hls,fast,catalog,lyrics}.rs`,
//! `onda/src/{proxy,stream,library,media,stats,sync,extras,updates}.rs`.

use serde::{Deserialize, Serialize};

/// A catalog or local track. Field names come from the binary
/// (`title artist album duration line thumbnail artist_id artists`).
#[derive(Serialize, Deserialize, Clone)]
pub struct Track {
    pub id: String,
    pub title: String,
    pub artist: String,
    #[serde(default)]
    pub album: String,
    #[serde(default)]
    pub duration: f64,
    #[serde(default)]
    pub thumbnail: String,
    #[serde(default)]
    pub artist_id: Option<String>,
    #[serde(default)]
    pub artists: Option<Vec<ArtistRef>>,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct ArtistRef {
    pub name: String,
    #[serde(default)]
    pub id: Option<String>,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Playlist {
    pub id: String,
    pub name: String,
    #[serde(default)]
    pub tracks: Vec<Track>,
    #[serde(default)]
    pub cover: Option<String>,
}

/// `library.json`: `{ "version": 1, "playlists": [...], "favorites": [...], "recent": [...] }`
#[derive(Serialize, Deserialize, Clone)]
pub struct Library {
    pub version: u32,
    #[serde(default)]
    pub playlists: Vec<Playlist>,
    #[serde(default)]
    pub favorites: Vec<Track>,
    #[serde(default)]
    pub recent: Vec<Track>,
}

/// One finished listen, sent by `stats_record`.
#[derive(Serialize, Deserialize, Clone)]
pub struct Listen {
    pub id: String,
    pub title: String,
    pub artist: String,
    #[serde(default)]
    pub artist_id: Option<String>,
    #[serde(default)]
    pub album: Option<String>,
    #[serde(default)]
    pub duration: f64,
    #[serde(default)]
    pub played: f64,
    #[serde(default)]
    pub at: Option<String>,
}

#[derive(Serialize, Deserialize, Clone)]
pub struct Lyrics {
    /// `[[timestamp_ms, text], ...]`
    pub lines: Vec<(u64, String)>,
    #[serde(default)]
    pub plain: String,
    #[serde(default)]
    pub instrumental: bool,
}

/* ------------------------------------------------------------------ */
/* library and playback                                                */
/* ------------------------------------------------------------------ */

/// Reads `library.json`. The UI shows a retry screen when this fails.
#[tauri::command]
async fn library_load() -> Result<Library, String> { unimplemented!() }

/// Writes `library.json` atomically (temp file + rename).
#[tauri::command]
async fn library_save(library: Library) -> Result<(), String> { unimplemented!() }

/// Returns a playable URL, or `local:<path>` for a downloaded file
/// (the frontend converts that with `convertFileSrc`).
#[tauri::command]
async fn stream_url(id: String) -> Result<String, String> { unimplemented!() }

/// Warms the stream cache for the next track.
#[tauri::command]
async fn prefetch(id: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn stream_invalidate(id: String) -> Result<(), String> { unimplemented!() }

/// Track loudness in LKFS for normalisation (`trackAbsoluteLoudnessLkfs`).
#[tauri::command]
async fn loudness(id: String) -> Result<Option<f64>, String> { unimplemented!() }

#[tauri::command]
async fn radio(id: String) -> Result<Vec<Track>, String> { unimplemented!() }

/* ------------------------------------------------------------------ */
/* catalog                                                             */
/* ------------------------------------------------------------------ */

#[tauri::command]
async fn search_songs(query: String) -> Result<Vec<Track>, String> { unimplemented!() }

#[tauri::command]
async fn search_cards(query: String) -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn search_soundcloud(query: String) -> Result<Vec<Track>, String> { unimplemented!() }

#[tauri::command]
async fn search_all(query: String) -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn artist(id: String) -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn album(id: String) -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn song_cover(title: String, artist: String) -> Result<String, String> { unimplemented!() }

/// YouTube / YouTube Music / SoundCloud / Spotify link resolution.
#[tauri::command]
async fn import_link(url: String) -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn lyrics(title: String, artist: String, duration: u64) -> Result<Lyrics, String> { unimplemented!() }

#[tauri::command]
async fn lyrics_search(query: String) -> Result<serde_json::Value, String> { unimplemented!() }

/* ------------------------------------------------------------------ */
/* local files and downloads                                           */
/* ------------------------------------------------------------------ */

#[tauri::command]
async fn media_list() -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn media_pick() -> Result<Vec<String>, String> { unimplemented!() }

#[tauri::command]
async fn media_import(paths: Vec<String>) -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn media_download(track: Track, token: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn media_cancel(token: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn media_remove(id: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn save_png(data: String) -> Result<String, String> { unimplemented!() }

/* ------------------------------------------------------------------ */
/* statistics                                                          */
/* ------------------------------------------------------------------ */

#[tauri::command]
async fn stats_record(listen: Listen) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn stats_summary(period: String, remote: bool) -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn stats_export() -> Result<serde_json::Value, String> { unimplemented!() }

/* ------------------------------------------------------------------ */
/* playlists, backup, iPhone sync                                      */
/* ------------------------------------------------------------------ */

#[tauri::command]
async fn pick_playlist_file() -> Result<Option<String>, String> { unimplemented!() }

#[tauri::command]
async fn save_onda(name: String, content: String) -> Result<String, String> { unimplemented!() }

#[tauri::command]
async fn pick_cover(playlist_id: String) -> Result<Option<String>, String> { unimplemented!() }

#[tauri::command]
async fn clear_cover(playlist_id: String) -> Result<(), String> { unimplemented!() }

/// Writes `library.json`, `stats.json`, `impostazioni.json` and `LEGGIMI.txt`
/// into a folder picked by the user.
#[tauri::command]
async fn backup_create(settings: serde_json::Value) -> Result<String, String> { unimplemented!() }

#[tauri::command]
async fn backup_restore() -> Result<(), String> { unimplemented!() }

/// `Onda-PC.onda-sync` / `Onda-iPhone.onda-sync` files in a shared folder.
#[tauri::command]
async fn sync_save(name: String, content: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn sync_pick() -> Result<Option<String>, String> { unimplemented!() }

#[tauri::command]
async fn sync_folder_pick() -> Result<Option<String>, String> { unimplemented!() }

#[tauri::command]
async fn sync_folder_read(folder: String) -> Result<String, String> { unimplemented!() }

#[tauri::command]
async fn sync_folder_write(folder: String, content: String) -> Result<(), String> { unimplemented!() }

/* ------------------------------------------------------------------ */
/* window, tray, system                                                */
/* ------------------------------------------------------------------ */

#[tauri::command]
async fn launch_minimized() -> Result<bool, String> { unimplemented!() }

#[tauri::command]
async fn window_shape(shape: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn tray_tooltip(text: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn autostart_get() -> Result<bool, String> { unimplemented!() }

/// `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, value `app.onda`,
/// command `"<exe>" --minimized`.
#[tauri::command]
async fn autostart_set(enabled: bool) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn discord_update(presence: serde_json::Value) -> Result<(), String> { unimplemented!() }

/* ------------------------------------------------------------------ */
/* updates and yt-dlp                                                  */
/* ------------------------------------------------------------------ */

#[tauri::command]
async fn update_check() -> Result<Option<serde_json::Value>, String> { unimplemented!() }

#[tauri::command]
async fn update_download(release: serde_json::Value) -> Result<String, String> { unimplemented!() }

#[tauri::command]
async fn update_apply(path: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn update_at_exit(path: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn update_open(url: String) -> Result<(), String> { unimplemented!() }

#[tauri::command]
async fn ytdlp_info() -> Result<serde_json::Value, String> { unimplemented!() }

#[tauri::command]
async fn ytdlp_update() -> Result<(), String> { unimplemented!() }
