// Tauri v2 window API: sizes, positions, monitors, effects, Window class.

import { constant_TAURI_TO_IPC_KEY, Resource, invoke } from "./tauri-core.js";
import {
  invokeListen,
  invokeOnce,
  invokeEmit,
  invokeEmitTo,
  TauriEvent,
} from "./tauri-event.js";
class LogicalSize {
  constructor(...arg1) {
    ((this.type = "Logical"),
      arg1.length === 1
        ? "Logical" in arg1[0]
          ? ((this.width = arg1[0].Logical.width),
            (this.height = arg1[0].Logical.height))
          : ((this.width = arg1[0].width), (this.height = arg1[0].height))
        : ((this.width = arg1[0]), (this.height = arg1[1])));
  }
  toPhysical(arg2) {
    return new PhysicalSize(this.width * arg2, this.height * arg2);
  }
  [constant_TAURI_TO_IPC_KEY]() {
    return {
      width: this.width,
      height: this.height,
    };
  }
  toJSON() {
    return this[constant_TAURI_TO_IPC_KEY]();
  }
}
class PhysicalSize {
  constructor(...arg3) {
    ((this.type = "Physical"),
      arg3.length === 1
        ? "Physical" in arg3[0]
          ? ((this.width = arg3[0].Physical.width),
            (this.height = arg3[0].Physical.height))
          : ((this.width = arg3[0].width), (this.height = arg3[0].height))
        : ((this.width = arg3[0]), (this.height = arg3[1])));
  }
  toLogical(arg4) {
    return new LogicalSize(this.width / arg4, this.height / arg4);
  }
  [constant_TAURI_TO_IPC_KEY]() {
    return {
      width: this.width,
      height: this.height,
    };
  }
  toJSON() {
    return this[constant_TAURI_TO_IPC_KEY]();
  }
}
class Size {
  constructor(arg5) {
    this.size = arg5;
  }
  toLogical(arg6) {
    return this.size instanceof LogicalSize
      ? this.size
      : this.size.toLogical(arg6);
  }
  toPhysical(arg7) {
    return this.size instanceof PhysicalSize
      ? this.size
      : this.size.toPhysical(arg7);
  }
  [constant_TAURI_TO_IPC_KEY]() {
    return {
      [`${this.size.type}`]: {
        width: this.size.width,
        height: this.size.height,
      },
    };
  }
  toJSON() {
    return this[constant_TAURI_TO_IPC_KEY]();
  }
}
class LogicalPosition {
  constructor(...arg8) {
    ((this.type = "Logical"),
      arg8.length === 1
        ? "Logical" in arg8[0]
          ? ((this.x = arg8[0].Logical.x), (this.y = arg8[0].Logical.y))
          : ((this.x = arg8[0].x), (this.y = arg8[0].y))
        : ((this.x = arg8[0]), (this.y = arg8[1])));
  }
  toPhysical(arg9) {
    return new PhysicalPosition(this.x * arg9, this.y * arg9);
  }
  [constant_TAURI_TO_IPC_KEY]() {
    return {
      x: this.x,
      y: this.y,
    };
  }
  toJSON() {
    return this[constant_TAURI_TO_IPC_KEY]();
  }
}
class PhysicalPosition {
  constructor(...arg10) {
    ((this.type = "Physical"),
      arg10.length === 1
        ? "Physical" in arg10[0]
          ? ((this.x = arg10[0].Physical.x), (this.y = arg10[0].Physical.y))
          : ((this.x = arg10[0].x), (this.y = arg10[0].y))
        : ((this.x = arg10[0]), (this.y = arg10[1])));
  }
  toLogical(arg11) {
    return new LogicalPosition(this.x / arg11, this.y / arg11);
  }
  [constant_TAURI_TO_IPC_KEY]() {
    return {
      x: this.x,
      y: this.y,
    };
  }
  toJSON() {
    return this[constant_TAURI_TO_IPC_KEY]();
  }
}
class Position {
  constructor(arg12) {
    this.position = arg12;
  }
  toLogical(arg13) {
    return this.position instanceof LogicalPosition
      ? this.position
      : this.position.toLogical(arg13);
  }
  toPhysical(arg14) {
    return this.position instanceof PhysicalPosition
      ? this.position
      : this.position.toPhysical(arg14);
  }
  [constant_TAURI_TO_IPC_KEY]() {
    return {
      [`${this.position.type}`]: {
        x: this.position.x,
        y: this.position.y,
      },
    };
  }
  toJSON() {
    return this[constant_TAURI_TO_IPC_KEY]();
  }
}
class Class12 extends Resource {
  constructor(arg15) {
    super(arg15);
  }
  static async new(arg16, arg17, arg18) {
    return invoke("plugin:image|new", {
      rgba: arg16,
      width: arg17,
      height: arg18,
    }).then((arg19) => new Class12(arg19));
  }
  static async fromBytes(arg20) {
    return invoke("plugin:image|from_bytes", {
      bytes: arg20,
    }).then((arg21) => new Class12(arg21));
  }
  static async fromPath(arg22) {
    return invoke("plugin:image|from_path", {
      path: arg22,
    }).then((arg23) => new Class12(arg23));
  }
  async rgba() {
    return invoke("plugin:image|rgba", {
      rid: this.rid,
    }).then((arg24) => new Uint8Array(arg24));
  }
  async size() {
    return invoke("plugin:image|size", {
      rid: this.rid,
    });
  }
}
function mapResourceId(arg25) {
  return arg25 == null
    ? null
    : typeof arg25 == "string"
      ? arg25
      : arg25 instanceof Class12
        ? arg25.rid
        : arg25;
}
var shared1;
(function (arg26) {
  ((arg26[(arg26.Critical = 1)] = "Critical"),
    (arg26[(arg26.Informational = 2)] = "Informational"));
})(shared1 || (shared1 = {}));
class CloseRequestedEvent {
  constructor(arg27) {
    ((this._preventDefault = !1),
      (this.event = arg27.event),
      (this.id = arg27.id));
  }
  preventDefault() {
    this._preventDefault = !0;
  }
  isPreventDefault() {
    return this._preventDefault;
  }
}
var progressBarStatus;
(function (arg28) {
  ((arg28.None = "none"),
    (arg28.Normal = "normal"),
    (arg28.Indeterminate = "indeterminate"),
    (arg28.Paused = "paused"),
    (arg28.Error = "error"));
})(progressBarStatus || (progressBarStatus = {}));
function getCurrentWindow() {
  return new Window(window.__TAURI_INTERNALS__.metadata.currentWindow.label, {
    skip: !0,
  });
}
async function getAllWindows() {
  return invoke("plugin:window|get_all_windows").then((arg29) =>
    arg29.map(
      (arg30) =>
        new Window(arg30, {
          skip: !0,
        }),
    ),
  );
}
const shared2 = ["tauri://created", "tauri://error"];
class Window {
  constructor(arg31, arg32 = {}) {
    var local1;
    ((this.label = arg31),
      (this.listeners = Object.create(null)),
      arg32?.skip ||
        invoke("plugin:window|create", {
          options: {
            ...arg32,
            parent:
              typeof arg32.parent == "string"
                ? arg32.parent
                : (local1 = arg32.parent) === null || local1 === void 0
                  ? void 0
                  : local1.label,
            label: arg31,
          },
        })
          .then(async () => this.emit("tauri://created"))
          .catch(async (arg33) => this.emit("tauri://error", arg33)));
  }
  static async getByLabel(arg34) {
    var local2;
    return (local2 = (await getAllWindows()).find(
      (arg35) => arg35.label === arg34,
    )) !== null && local2 !== void 0
      ? local2
      : null;
  }
  static getCurrent() {
    return getCurrentWindow();
  }
  static async getAll() {
    return getAllWindows();
  }
  static async getFocusedWindow() {
    for (const local3 of await getAllWindows())
      if (await local3.isFocused()) return local3;
    return null;
  }
  async listen(arg36, arg37) {
    return this._handleTauriEvent(arg36, arg37)
      ? () => {
          const local4 = this.listeners[arg36];
          local4.splice(local4.indexOf(arg37), 1);
        }
      : invokeListen(arg36, arg37, {
          target: {
            kind: "Window",
            label: this.label,
          },
        });
  }
  async once(arg38, arg39) {
    return this._handleTauriEvent(arg38, arg39)
      ? () => {
          const local5 = this.listeners[arg38];
          local5.splice(local5.indexOf(arg39), 1);
        }
      : invokeOnce(arg38, arg39, {
          target: {
            kind: "Window",
            label: this.label,
          },
        });
  }
  async emit(arg40, arg41) {
    if (shared2.includes(arg40)) {
      for (const local6 of this.listeners[arg40] || [])
        local6({
          event: arg40,
          id: -1,
          payload: arg41,
        });
      return;
    }
    return invokeEmit(arg40, arg41);
  }
  async emitTo(arg42, arg43, arg44) {
    if (shared2.includes(arg43)) {
      for (const local7 of this.listeners[arg43] || [])
        local7({
          event: arg43,
          id: -1,
          payload: arg44,
        });
      return;
    }
    return invokeEmitTo(arg42, arg43, arg44);
  }
  _handleTauriEvent(arg45, arg46) {
    return shared2.includes(arg45)
      ? (arg45 in this.listeners
          ? this.listeners[arg45].push(arg46)
          : (this.listeners[arg45] = [arg46]),
        !0)
      : !1;
  }
  async scaleFactor() {
    return invoke("plugin:window|scale_factor", {
      label: this.label,
    });
  }
  async innerPosition() {
    return invoke("plugin:window|inner_position", {
      label: this.label,
    }).then((arg47) => new PhysicalPosition(arg47));
  }
  async outerPosition() {
    return invoke("plugin:window|outer_position", {
      label: this.label,
    }).then((arg48) => new PhysicalPosition(arg48));
  }
  async innerSize() {
    return invoke("plugin:window|inner_size", {
      label: this.label,
    }).then((arg49) => new PhysicalSize(arg49));
  }
  async outerSize() {
    return invoke("plugin:window|outer_size", {
      label: this.label,
    }).then((arg50) => new PhysicalSize(arg50));
  }
  async isFullscreen() {
    return invoke("plugin:window|is_fullscreen", {
      label: this.label,
    });
  }
  async isMinimized() {
    return invoke("plugin:window|is_minimized", {
      label: this.label,
    });
  }
  async isMaximized() {
    return invoke("plugin:window|is_maximized", {
      label: this.label,
    });
  }
  async isFocused() {
    return invoke("plugin:window|is_focused", {
      label: this.label,
    });
  }
  async isDecorated() {
    return invoke("plugin:window|is_decorated", {
      label: this.label,
    });
  }
  async isResizable() {
    return invoke("plugin:window|is_resizable", {
      label: this.label,
    });
  }
  async isMaximizable() {
    return invoke("plugin:window|is_maximizable", {
      label: this.label,
    });
  }
  async isMinimizable() {
    return invoke("plugin:window|is_minimizable", {
      label: this.label,
    });
  }
  async isClosable() {
    return invoke("plugin:window|is_closable", {
      label: this.label,
    });
  }
  async isVisible() {
    return invoke("plugin:window|is_visible", {
      label: this.label,
    });
  }
  async title() {
    return invoke("plugin:window|title", {
      label: this.label,
    });
  }
  async theme() {
    return invoke("plugin:window|theme", {
      label: this.label,
    });
  }
  async isAlwaysOnTop() {
    return invoke("plugin:window|is_always_on_top", {
      label: this.label,
    });
  }
  async activityName() {
    return invoke("plugin:window|activity_name", {
      label: this.label,
    });
  }
  async sceneIdentifier() {
    return invoke("plugin:window|scene_identifier", {
      label: this.label,
    });
  }
  async center() {
    return invoke("plugin:window|center", {
      label: this.label,
    });
  }
  async requestUserAttention(arg51) {
    let local8 = null;
    return (
      arg51 &&
        (arg51 === shared1.Critical
          ? (local8 = {
              type: "Critical",
            })
          : (local8 = {
              type: "Informational",
            })),
      invoke("plugin:window|request_user_attention", {
        label: this.label,
        value: local8,
      })
    );
  }
  async setResizable(arg52) {
    return invoke("plugin:window|set_resizable", {
      label: this.label,
      value: arg52,
    });
  }
  async setEnabled(arg53) {
    return invoke("plugin:window|set_enabled", {
      label: this.label,
      value: arg53,
    });
  }
  async isEnabled() {
    return invoke("plugin:window|is_enabled", {
      label: this.label,
    });
  }
  async setMaximizable(arg54) {
    return invoke("plugin:window|set_maximizable", {
      label: this.label,
      value: arg54,
    });
  }
  async setMinimizable(arg55) {
    return invoke("plugin:window|set_minimizable", {
      label: this.label,
      value: arg55,
    });
  }
  async setClosable(arg56) {
    return invoke("plugin:window|set_closable", {
      label: this.label,
      value: arg56,
    });
  }
  async setTitle(arg57) {
    return invoke("plugin:window|set_title", {
      label: this.label,
      value: arg57,
    });
  }
  async maximize() {
    return invoke("plugin:window|maximize", {
      label: this.label,
    });
  }
  async unmaximize() {
    return invoke("plugin:window|unmaximize", {
      label: this.label,
    });
  }
  async toggleMaximize() {
    return invoke("plugin:window|toggle_maximize", {
      label: this.label,
    });
  }
  async minimize() {
    return invoke("plugin:window|minimize", {
      label: this.label,
    });
  }
  async unminimize() {
    return invoke("plugin:window|unminimize", {
      label: this.label,
    });
  }
  async show() {
    return invoke("plugin:window|show", {
      label: this.label,
    });
  }
  async hide() {
    return invoke("plugin:window|hide", {
      label: this.label,
    });
  }
  async close() {
    return invoke("plugin:window|close", {
      label: this.label,
    });
  }
  async destroy() {
    return invoke("plugin:window|destroy", {
      label: this.label,
    });
  }
  async setDecorations(arg58) {
    return invoke("plugin:window|set_decorations", {
      label: this.label,
      value: arg58,
    });
  }
  async setShadow(arg59) {
    return invoke("plugin:window|set_shadow", {
      label: this.label,
      value: arg59,
    });
  }
  async setEffects(arg60) {
    return invoke("plugin:window|set_effects", {
      label: this.label,
      value: arg60,
    });
  }
  async clearEffects() {
    return invoke("plugin:window|set_effects", {
      label: this.label,
      value: null,
    });
  }
  async setAlwaysOnTop(arg61) {
    return invoke("plugin:window|set_always_on_top", {
      label: this.label,
      value: arg61,
    });
  }
  async setAlwaysOnBottom(arg62) {
    return invoke("plugin:window|set_always_on_bottom", {
      label: this.label,
      value: arg62,
    });
  }
  async setContentProtected(arg63) {
    return invoke("plugin:window|set_content_protected", {
      label: this.label,
      value: arg63,
    });
  }
  async setSize(arg64) {
    return invoke("plugin:window|set_size", {
      label: this.label,
      value: arg64 instanceof Size ? arg64 : new Size(arg64),
    });
  }
  async setMinSize(arg65) {
    return invoke("plugin:window|set_min_size", {
      label: this.label,
      value: arg65 instanceof Size ? arg65 : arg65 ? new Size(arg65) : null,
    });
  }
  async setMaxSize(arg66) {
    return invoke("plugin:window|set_max_size", {
      label: this.label,
      value: arg66 instanceof Size ? arg66 : arg66 ? new Size(arg66) : null,
    });
  }
  async setSizeConstraints(arg67) {
    function toLogicalConstraint(arg68) {
      return arg68
        ? {
            Logical: arg68,
          }
        : null;
    }
    return invoke("plugin:window|set_size_constraints", {
      label: this.label,
      value: {
        minWidth: toLogicalConstraint(arg67?.minWidth),
        minHeight: toLogicalConstraint(arg67?.minHeight),
        maxWidth: toLogicalConstraint(arg67?.maxWidth),
        maxHeight: toLogicalConstraint(arg67?.maxHeight),
      },
    });
  }
  async setPosition(arg69) {
    return invoke("plugin:window|set_position", {
      label: this.label,
      value: arg69 instanceof Position ? arg69 : new Position(arg69),
    });
  }
  async setFullscreen(arg70) {
    return invoke("plugin:window|set_fullscreen", {
      label: this.label,
      value: arg70,
    });
  }
  async setFullscreenOnMonitor(arg71) {
    return invoke("plugin:window|set_fullscreen_on_monitor", {
      label: this.label,
      value: arg71,
    });
  }
  async setSimpleFullscreen(arg72) {
    return invoke("plugin:window|set_simple_fullscreen", {
      label: this.label,
      value: arg72,
    });
  }
  async setFocus() {
    return invoke("plugin:window|set_focus", {
      label: this.label,
    });
  }
  async setFocusable(arg73) {
    return invoke("plugin:window|set_focusable", {
      label: this.label,
      value: arg73,
    });
  }
  async setIcon(arg74) {
    return invoke("plugin:window|set_icon", {
      label: this.label,
      value: mapResourceId(arg74),
    });
  }
  async setSkipTaskbar(arg75) {
    return invoke("plugin:window|set_skip_taskbar", {
      label: this.label,
      value: arg75,
    });
  }
  async setCursorGrab(arg76) {
    return invoke("plugin:window|set_cursor_grab", {
      label: this.label,
      value: arg76,
    });
  }
  async setCursorVisible(arg77) {
    return invoke("plugin:window|set_cursor_visible", {
      label: this.label,
      value: arg77,
    });
  }
  async setCursorIcon(arg78) {
    return invoke("plugin:window|set_cursor_icon", {
      label: this.label,
      value: arg78,
    });
  }
  async setBackgroundColor(arg79) {
    return invoke("plugin:window|set_background_color", {
      label: this.label,
      value: arg79,
    });
  }
  async setCursorPosition(arg80) {
    return invoke("plugin:window|set_cursor_position", {
      label: this.label,
      value: arg80 instanceof Position ? arg80 : new Position(arg80),
    });
  }
  async setIgnoreCursorEvents(arg81) {
    return invoke("plugin:window|set_ignore_cursor_events", {
      label: this.label,
      value: arg81,
    });
  }
  async startDragging() {
    return invoke("plugin:window|start_dragging", {
      label: this.label,
    });
  }
  async startResizeDragging(arg82) {
    return invoke("plugin:window|start_resize_dragging", {
      label: this.label,
      value: arg82,
    });
  }
  async setBadgeCount(arg83) {
    return invoke("plugin:window|set_badge_count", {
      label: this.label,
      value: arg83,
    });
  }
  async setBadgeLabel(arg84) {
    return invoke("plugin:window|set_badge_label", {
      label: this.label,
      value: arg84,
    });
  }
  async setOverlayIcon(arg85) {
    return invoke("plugin:window|set_overlay_icon", {
      label: this.label,
      value: arg85 ? mapResourceId(arg85) : void 0,
    });
  }
  async setProgressBar(arg86) {
    return invoke("plugin:window|set_progress_bar", {
      label: this.label,
      value: arg86,
    });
  }
  async setVisibleOnAllWorkspaces(arg87) {
    return invoke("plugin:window|set_visible_on_all_workspaces", {
      label: this.label,
      value: arg87,
    });
  }
  async setTitleBarStyle(arg88) {
    return invoke("plugin:window|set_title_bar_style", {
      label: this.label,
      value: arg88,
    });
  }
  async setTheme(arg89) {
    return invoke("plugin:window|set_theme", {
      label: this.label,
      value: arg89,
    });
  }
  async onResized(arg90) {
    return this.listen(TauriEvent.WINDOW_RESIZED, (arg91) => {
      ((arg91.payload = new PhysicalSize(arg91.payload)), arg90(arg91));
    });
  }
  async onMoved(arg92) {
    return this.listen(TauriEvent.WINDOW_MOVED, (arg93) => {
      ((arg93.payload = new PhysicalPosition(arg93.payload)), arg92(arg93));
    });
  }
  async onCloseRequested(arg94) {
    return this.listen(TauriEvent.WINDOW_CLOSE_REQUESTED, async (arg95) => {
      const local9 = new CloseRequestedEvent(arg95);
      (await arg94(local9),
        local9.isPreventDefault() || (await this.destroy()));
    });
  }
  async onDragDropEvent(arg96) {
    const local10 = await this.listen(TauriEvent.DRAG_ENTER, (arg97) => {
        arg96({
          ...arg97,
          payload: {
            type: "enter",
            paths: arg97.payload.paths,
            position: new PhysicalPosition(arg97.payload.position),
          },
        });
      }),
      local11 = await this.listen(TauriEvent.DRAG_OVER, (arg98) => {
        arg96({
          ...arg98,
          payload: {
            type: "over",
            position: new PhysicalPosition(arg98.payload.position),
          },
        });
      }),
      local12 = await this.listen(TauriEvent.DRAG_DROP, (arg99) => {
        arg96({
          ...arg99,
          payload: {
            type: "drop",
            paths: arg99.payload.paths,
            position: new PhysicalPosition(arg99.payload.position),
          },
        });
      }),
      local13 = await this.listen(TauriEvent.DRAG_LEAVE, (arg100) => {
        arg96({
          ...arg100,
          payload: {
            type: "leave",
          },
        });
      });
    return async () => {
      await Promise.all([local10(), local12(), local11(), local13()]);
    };
  }
  async onFocusChanged(arg101) {
    const local14 = await this.listen(TauriEvent.WINDOW_FOCUS, (arg102) => {
        arg101({
          ...arg102,
          payload: !0,
        });
      }),
      local15 = await this.listen(TauriEvent.WINDOW_BLUR, (arg103) => {
        arg101({
          ...arg103,
          payload: !1,
        });
      });
    return async () => {
      await Promise.all([local14(), local15()]);
    };
  }
  async onScaleChanged(arg104) {
    return this.listen(TauriEvent.WINDOW_SCALE_FACTOR_CHANGED, (arg105) => {
      ((arg105.payload.size = new PhysicalSize(arg105.payload.size)),
        arg104(arg105));
    });
  }
  async onThemeChanged(arg106) {
    return this.listen(TauriEvent.WINDOW_THEME_CHANGED, arg106);
  }
}
var shared3;
(function (arg107) {
  ((arg107.Disabled = "disabled"),
    (arg107.Throttle = "throttle"),
    (arg107.Suspend = "suspend"));
})(shared3 || (shared3 = {}));
var shared4;
(function (arg108) {
  ((arg108.Default = "default"), (arg108.FluentOverlay = "fluentOverlay"));
})(shared4 || (shared4 = {}));
var shared5;
(function (arg109) {
  ((arg109.AppearanceBased = "appearanceBased"),
    (arg109.Light = "light"),
    (arg109.Dark = "dark"),
    (arg109.MediumLight = "mediumLight"),
    (arg109.UltraDark = "ultraDark"),
    (arg109.Titlebar = "titlebar"),
    (arg109.Selection = "selection"),
    (arg109.Menu = "menu"),
    (arg109.Popover = "popover"),
    (arg109.Sidebar = "sidebar"),
    (arg109.HeaderView = "headerView"),
    (arg109.Sheet = "sheet"),
    (arg109.WindowBackground = "windowBackground"),
    (arg109.HudWindow = "hudWindow"),
    (arg109.FullScreenUI = "fullScreenUI"),
    (arg109.Tooltip = "tooltip"),
    (arg109.ContentBackground = "contentBackground"),
    (arg109.UnderWindowBackground = "underWindowBackground"),
    (arg109.UnderPageBackground = "underPageBackground"),
    (arg109.LiquidGlassRegular = "liquidGlassRegular"),
    (arg109.LiquidGlassClear = "liquidGlassClear"),
    (arg109.Mica = "mica"),
    (arg109.Blur = "blur"),
    (arg109.Acrylic = "acrylic"),
    (arg109.Tabbed = "tabbed"),
    (arg109.TabbedDark = "tabbedDark"),
    (arg109.TabbedLight = "tabbedLight"));
})(shared5 || (shared5 = {}));
var shared6;
(function (arg110) {
  ((arg110.FollowsWindowActiveState = "followsWindowActiveState"),
    (arg110.Active = "active"),
    (arg110.Inactive = "inactive"));
})(shared6 || (shared6 = {}));
function toMonitor(arg111) {
  return arg111 === null
    ? null
    : {
        name: arg111.name,
        scaleFactor: arg111.scaleFactor,
        position: new PhysicalPosition(arg111.position),
        size: new PhysicalSize(arg111.size),
        workArea: {
          position: new PhysicalPosition(arg111.workArea.position),
          size: new PhysicalSize(arg111.workArea.size),
        },
      };
}
async function currentMonitor() {
  return invoke("plugin:window|current_monitor").then(toMonitor);
}
async function primaryMonitor() {
  return invoke("plugin:window|primary_monitor").then(toMonitor);
}
async function monitorFromPoint(arg112, arg113) {
  return invoke("plugin:window|monitor_from_point", {
    x: arg112,
    y: arg113,
  }).then(toMonitor);
}
async function availableMonitors() {
  return invoke("plugin:window|available_monitors").then((arg114) =>
    arg114.map(toMonitor),
  );
}
async function cursorPosition() {
  return invoke("plugin:window|cursor_position").then(
    (arg115) => new PhysicalPosition(arg115),
  );
}
const moduleExports = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      CloseRequestedEvent: CloseRequestedEvent,
      get Effect() {
        return shared5;
      },
      get EffectState() {
        return shared6;
      },
      LogicalPosition: LogicalPosition,
      LogicalSize: LogicalSize,
      PhysicalPosition: PhysicalPosition,
      PhysicalSize: PhysicalSize,
      get ProgressBarStatus() {
        return progressBarStatus;
      },
      get UserAttentionType() {
        return shared1;
      },
      Window: Window,
      availableMonitors: availableMonitors,
      currentMonitor: currentMonitor,
      cursorPosition: cursorPosition,
      getAllWindows: getAllWindows,
      getCurrentWindow: getCurrentWindow,
      monitorFromPoint: monitorFromPoint,
      primaryMonitor: primaryMonitor,
    },
    Symbol.toStringTag,
    {
      value: "Module",
    },
  ),
);
export {
  PhysicalPosition,
  Size,
  Window,
  PhysicalSize,
  Position,
  getCurrentWindow,
  moduleExports,
};
