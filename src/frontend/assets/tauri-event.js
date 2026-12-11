// Tauri v2 event API: listen, once, emit, emitTo, TauriEvent names.

import { invoke, transformCallback } from "./tauri-core.js";
var TauriEvent;
(function (arg1) {
  ((arg1.WINDOW_RESIZED = "tauri://resize"),
    (arg1.WINDOW_MOVED = "tauri://move"),
    (arg1.WINDOW_CLOSE_REQUESTED = "tauri://close-requested"),
    (arg1.WINDOW_DESTROYED = "tauri://destroyed"),
    (arg1.WINDOW_FOCUS = "tauri://focus"),
    (arg1.WINDOW_BLUR = "tauri://blur"),
    (arg1.WINDOW_SCALE_FACTOR_CHANGED = "tauri://scale-change"),
    (arg1.WINDOW_THEME_CHANGED = "tauri://theme-changed"),
    (arg1.WINDOW_CREATED = "tauri://window-created"),
    (arg1.WINDOW_SUSPENDED = "tauri://suspended"),
    (arg1.WINDOW_RESUMED = "tauri://resumed"),
    (arg1.WEBVIEW_CREATED = "tauri://webview-created"),
    (arg1.DRAG_ENTER = "tauri://drag-enter"),
    (arg1.DRAG_OVER = "tauri://drag-over"),
    (arg1.DRAG_DROP = "tauri://drag-drop"),
    (arg1.DRAG_LEAVE = "tauri://drag-leave"));
})(TauriEvent || (TauriEvent = {}));
async function _(arg2, arg3) {
  (window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(arg2, arg3),
    await invoke("plugin:event|unlisten", {
      event: arg2,
      eventId: arg3,
    }));
}
async function invokeListen(arg4, arg5, arg6) {
  var local1;
  const local2 =
    typeof arg6?.target == "string"
      ? {
          kind: "AnyLabel",
          label: arg6.target,
        }
      : (local1 = arg6?.target) !== null && local1 !== void 0
        ? local1
        : {
            kind: "Any",
          };
  return invoke("plugin:event|listen", {
    event: arg4,
    target: local2,
    handler: transformCallback(arg5),
  }).then((arg7) => async () => _(arg4, arg7));
}
async function invokeOnce(arg8, arg9, arg10) {
  return invokeListen(
    arg8,
    (arg11) => {
      (_(arg8, arg11.id), arg9(arg11));
    },
    arg10,
  );
}
async function invokeEmit(arg12, arg13) {
  await invoke("plugin:event|emit", {
    event: arg12,
    payload: arg13,
  });
}
async function invokeEmitTo(arg14, arg15, arg16) {
  await invoke("plugin:event|emit_to", {
    target:
      typeof arg14 == "string"
        ? {
            kind: "AnyLabel",
            label: arg14,
          }
        : arg14,
    event: arg15,
    payload: arg16,
  });
}
export { TauriEvent, invokeEmit, invokeEmitTo, invokeListen, invokeOnce };
