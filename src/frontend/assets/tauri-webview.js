// Tauri v2 webview API: WebviewWindow, getAllWebviews, getCurrentWebview.

import {
  PhysicalPosition,
  PhysicalSize,
  Size,
  Position,
  Window,
  getCurrentWindow,
} from "./tauri-window.js";
import {
  invokeListen,
  invokeOnce,
  invokeEmit,
  invokeEmitTo,
  TauriEvent,
} from "./tauri-event.js";
import { invoke } from "./tauri-core.js";
function getCurrentWebview() {
  return new WebviewWindow(
    getCurrentWindow(),
    window.__TAURI_INTERNALS__.metadata.currentWebview.label,
    {
      skip: !0,
    },
  );
}
async function invokeGetAllWebviews() {
  return invoke("plugin:webview|get_all_webviews").then((arg1) =>
    arg1.map(
      (arg2) =>
        new WebviewWindow(
          new Window(arg2.windowLabel, {
            skip: !0,
          }),
          arg2.label,
          {
            skip: !0,
          },
        ),
    ),
  );
}
const shared1 = ["tauri://created", "tauri://error"];
class WebviewWindow {
  constructor(arg3, arg4, arg5) {
    ((this.window = arg3),
      (this.label = arg4),
      (this.listeners = Object.create(null)),
      arg5?.skip ||
        invoke("plugin:webview|create_webview", {
          windowLabel: arg3.label,
          options: {
            ...arg5,
            label: arg4,
          },
        })
          .then(async () => this.emit("tauri://created"))
          .catch(async (arg6) => this.emit("tauri://error", arg6)));
  }
  static async getByLabel(arg7) {
    var local1;
    return (local1 = (await invokeGetAllWebviews()).find(
      (arg8) => arg8.label === arg7,
    )) !== null && local1 !== void 0
      ? local1
      : null;
  }
  static getCurrent() {
    return getCurrentWebview();
  }
  static async getAll() {
    return invokeGetAllWebviews();
  }
  async listen(arg9, arg10) {
    return this._handleTauriEvent(arg9, arg10)
      ? () => {
          const local2 = this.listeners[arg9];
          local2.splice(local2.indexOf(arg10), 1);
        }
      : invokeListen(arg9, arg10, {
          target: {
            kind: "Webview",
            label: this.label,
          },
        });
  }
  async once(arg11, arg12) {
    return this._handleTauriEvent(arg11, arg12)
      ? () => {
          const local3 = this.listeners[arg11];
          local3.splice(local3.indexOf(arg12), 1);
        }
      : invokeOnce(arg11, arg12, {
          target: {
            kind: "Webview",
            label: this.label,
          },
        });
  }
  async emit(arg13, arg14) {
    if (shared1.includes(arg13)) {
      for (const local4 of this.listeners[arg13] || [])
        local4({
          event: arg13,
          id: -1,
          payload: arg14,
        });
      return;
    }
    return invokeEmit(arg13, arg14);
  }
  async emitTo(arg15, arg16, arg17) {
    if (shared1.includes(arg16)) {
      for (const local5 of this.listeners[arg16] || [])
        local5({
          event: arg16,
          id: -1,
          payload: arg17,
        });
      return;
    }
    return invokeEmitTo(arg15, arg16, arg17);
  }
  _handleTauriEvent(arg18, arg19) {
    return shared1.includes(arg18)
      ? (arg18 in this.listeners
          ? this.listeners[arg18].push(arg19)
          : (this.listeners[arg18] = [arg19]),
        !0)
      : !1;
  }
  async position() {
    return invoke("plugin:webview|webview_position", {
      label: this.label,
    }).then((arg20) => new PhysicalPosition(arg20));
  }
  async size() {
    return invoke("plugin:webview|webview_size", {
      label: this.label,
    }).then((arg21) => new PhysicalSize(arg21));
  }
  async close() {
    return invoke("plugin:webview|webview_close", {
      label: this.label,
    });
  }
  async setSize(arg22) {
    return invoke("plugin:webview|set_webview_size", {
      label: this.label,
      value: arg22 instanceof Size ? arg22 : new Size(arg22),
    });
  }
  async setPosition(arg23) {
    return invoke("plugin:webview|set_webview_position", {
      label: this.label,
      value: arg23 instanceof Position ? arg23 : new Position(arg23),
    });
  }
  async setFocus() {
    return invoke("plugin:webview|set_webview_focus", {
      label: this.label,
    });
  }
  async setAutoResize(arg24) {
    return invoke("plugin:webview|set_webview_auto_resize", {
      label: this.label,
      value: arg24,
    });
  }
  async hide() {
    return invoke("plugin:webview|webview_hide", {
      label: this.label,
    });
  }
  async show() {
    return invoke("plugin:webview|webview_show", {
      label: this.label,
    });
  }
  async setZoom(arg25) {
    return invoke("plugin:webview|set_webview_zoom", {
      label: this.label,
      value: arg25,
    });
  }
  async reparent(arg26) {
    return invoke("plugin:webview|reparent", {
      label: this.label,
      window: typeof arg26 == "string" ? arg26 : arg26.label,
    });
  }
  async clearAllBrowsingData() {
    return invoke("plugin:webview|clear_all_browsing_data");
  }
  async setBackgroundColor(arg27) {
    return invoke("plugin:webview|set_webview_background_color", {
      label: this.label,
      value: arg27,
    });
  }
  async onDragDropEvent(arg28) {
    const local6 = await this.listen(TauriEvent.DRAG_ENTER, (arg29) => {
        arg28({
          ...arg29,
          payload: {
            type: "enter",
            paths: arg29.payload.paths,
            position: new PhysicalPosition(arg29.payload.position),
          },
        });
      }),
      local7 = await this.listen(TauriEvent.DRAG_OVER, (arg30) => {
        arg28({
          ...arg30,
          payload: {
            type: "over",
            position: new PhysicalPosition(arg30.payload.position),
          },
        });
      }),
      local8 = await this.listen(TauriEvent.DRAG_DROP, (arg31) => {
        arg28({
          ...arg31,
          payload: {
            type: "drop",
            paths: arg31.payload.paths,
            position: new PhysicalPosition(arg31.payload.position),
          },
        });
      }),
      local9 = await this.listen(TauriEvent.DRAG_LEAVE, (arg32) => {
        arg28({
          ...arg32,
          payload: {
            type: "leave",
          },
        });
      });
    return async () => {
      await Promise.all([local6(), local8(), local7(), local9()]);
    };
  }
}
export { WebviewWindow, invokeGetAllWebviews, getCurrentWebview };
