// Tauri v2 IPC client: invoke, Channel, Resource, convertFileSrc, isTauri.

function readPrivateField(arg1, arg2, arg3, arg4) {
  if (arg3 === "a" && !arg4)
    throw new TypeError("Private accessor was defined without a getter");
  if (typeof arg2 == "function" ? arg1 !== arg2 || !arg4 : !arg2.has(arg1))
    throw new TypeError(
      "Cannot read private member from an object whose class did not declare it",
    );
  return arg3 === "m"
    ? arg4
    : arg3 === "a"
      ? arg4.call(arg1)
      : arg4
        ? arg4.value
        : arg2.get(arg1);
}
function writePrivateField(arg5, arg6, arg7, arg8, arg9) {
  if (typeof arg6 == "function" ? arg5 !== arg6 || !0 : !arg6.has(arg5))
    throw new TypeError(
      "Cannot write private member to an object whose class did not declare it",
    );
  return (arg6.set(arg5, arg7), arg7);
}
var channelPrivateSet,
  channelOnMessage,
  channelIndex,
  channelPending,
  channelEnd,
  channelDispatch,
  _;
const constant_TAURI_TO_IPC_KEY = "__TAURI_TO_IPC_KEY__";
function transformCallback(arg10, arg11 = !1) {
  return window.__TAURI_INTERNALS__.transformCallback(arg10, arg11);
}
class Channel {
  constructor(arg12) {
    (channelPrivateSet.add(this),
      channelOnMessage.set(this, void 0),
      channelIndex.set(this, 0),
      channelPending.set(this, []),
      channelEnd.set(this, void 0),
      writePrivateField(this, channelOnMessage, arg12 || (() => {})),
      (this.id = transformCallback((arg13) => {
        const local1 = arg13.index;
        if ("end" in arg13) {
          local1 == readPrivateField(this, channelIndex, "f")
            ? this.cleanupCallback()
            : writePrivateField(this, channelEnd, local1);
          return;
        }
        const local2 = arg13.message;
        if (local1 == readPrivateField(this, channelIndex, "f")) {
          for (
            readPrivateField(
              this,
              channelPrivateSet,
              "m",
              channelDispatch,
            ).call(this, local2),
              writePrivateField(
                this,
                channelIndex,
                readPrivateField(this, channelIndex, "f") + 1,
              );
            readPrivateField(this, channelIndex, "f") in
            readPrivateField(this, channelPending, "f");
          ) {
            const local3 = readPrivateField(this, channelPending, "f")[
              readPrivateField(this, channelIndex, "f")
            ];
            (readPrivateField(
              this,
              channelPrivateSet,
              "m",
              channelDispatch,
            ).call(this, local3),
              delete readPrivateField(this, channelPending, "f")[
                readPrivateField(this, channelIndex, "f")
              ],
              writePrivateField(
                this,
                channelIndex,
                readPrivateField(this, channelIndex, "f") + 1,
              ));
          }
          readPrivateField(this, channelIndex, "f") ===
            readPrivateField(this, channelEnd, "f") && this.cleanupCallback();
        } else readPrivateField(this, channelPending, "f")[local1] = local2;
      })));
  }
  cleanupCallback() {
    window.__TAURI_INTERNALS__.unregisterCallback(this.id);
  }
  set onmessage(arg14) {
    writePrivateField(this, channelOnMessage, arg14);
  }
  get onmessage() {
    return readPrivateField(this, channelOnMessage, "f");
  }
  [((channelOnMessage = new WeakMap()),
  (channelIndex = new WeakMap()),
  (channelPending = new WeakMap()),
  (channelEnd = new WeakMap()),
  (channelPrivateSet = new WeakSet()),
  (channelDispatch = function (arg15) {
    try {
      readPrivateField(this, channelOnMessage, "f").call(this, arg15);
    } catch (local4) {
      queueMicrotask(() => {
        throw local4;
      });
    }
  }),
  constant_TAURI_TO_IPC_KEY)]() {
    return `__CHANNEL__:${this.id}`;
  }
  toJSON() {
    return this[constant_TAURI_TO_IPC_KEY]();
  }
}
class PluginListener {
  constructor(arg16, arg17, arg18) {
    ((this.plugin = arg16), (this.event = arg17), (this.channelId = arg18));
  }
  async unregister() {
    return invoke(`plugin:${this.plugin}|remove_listener`, {
      event: this.event,
      channelId: this.channelId,
    });
  }
}
async function registerPluginListener(arg19, arg20, arg21) {
  const local5 = new Channel(arg21);
  try {
    return (
      await invoke(`plugin:${arg19}|register_listener`, {
        event: arg20,
        handler: local5,
      }),
      new PluginListener(arg19, arg20, local5.id)
    );
  } catch {
    return (
      await invoke(`plugin:${arg19}|registerListener`, {
        event: arg20,
        handler: local5,
      }),
      new PluginListener(arg19, arg20, local5.id)
    );
  }
}
async function checkPluginPermissions(arg22) {
  return invoke(`plugin:${arg22}|check_permissions`);
}
async function requestPluginPermissions(arg23) {
  return invoke(`plugin:${arg23}|request_permissions`);
}
async function invoke(arg24, arg25 = {}, arg26) {
  return window.__TAURI_INTERNALS__.invoke(arg24, arg25, arg26);
}
function convertFileSrc(arg27, arg28 = "asset") {
  return window.__TAURI_INTERNALS__.convertFileSrc(arg27, arg28);
}
class Resource {
  get rid() {
    return readPrivateField(this, _, "f");
  }
  constructor(arg29) {
    (_.set(this, void 0), writePrivateField(this, _, arg29));
  }
  async close() {
    return invoke("plugin:resources|close", {
      rid: this.rid,
    });
  }
  async [((_ = new WeakMap()), Symbol.asyncDispose)]() {
    await this.close();
  }
}
function isTauri() {
  return !!(globalThis || window).isTauri;
}
export {
  Channel,
  PluginListener,
  Resource,
  constant_TAURI_TO_IPC_KEY,
  registerPluginListener,
  checkPluginPermissions,
  convertFileSrc,
  invoke,
  isTauri,
  requestPluginPermissions,
  transformCallback,
};
