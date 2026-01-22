/**
 * Module: module_9684
 * Original ID: 9684
 */

(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_464433__) => {

    "use strict";
    __nested_webpack_require_464433__.d(__nested_webpack_exports__, {

        $x: () => preloadAll,
        F3: () => registerPlugin,
        KM: () => unRegisterPlugin,
        Yr: () => replacePlugin,
        mS: () => Manager
    });
var _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_464433__(9859),
_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0___default = __nested_webpack_require_464433__.n(_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__),
_iplugin__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_464433__(2387),
__awaiter = function(e, t, i, n) {

    return new(i  ||  (i = Promise))((function(s, o) {

        function r(e) {

            try {

                l(n.next(e))
            } catch (e) {

            o(e)
        }
}

function a(e) {

    try {

        l(n.throw(e))
    } catch (e) {

    o(e)
}
}

function l(e) {

    var t;
    e.done ? s(e.value) : (t = e.value, t instanceof i ? t : new i((function(e) {

        e(t)
    }))).then(r, a)
}
l((n = n.apply(e, t  ||  [])).next())
}))
},
PluginStatus,
e;
e = PluginStatus  ||  (PluginStatus = {
}),
e[e.UnLoaded = -1] = "UnLoaded",
e[e.Loading = 0] = "Loading",
e[e.Loaded = 1] = "Loaded";
const gPluginMap = new Map,
registerPlugin = (e, t, i) => {

    gPluginMap.set(e, {

        pluginClass: t,
        preloader: i
    })
},
replacePlugin = (e, t) => {

    gPluginMap.has(e)  &&  gPluginMap.has(t)  &&  (gPluginMap.set(e, gPluginMap.get(t)), gPluginMap.delete(t))
},
unRegisterPlugin = e => gPluginMap.delete(e),
preloadAll = () => {

    const e = [];
    return gPluginMap.forEach((({

        preloader: t
    }) => {

    t  &&  e.push(t())
})),
Promise.all(e)
};
class Manager {

    constructor(e) {

        this.signalPluginActived = new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__.HSCore.Util.Signal(this),
        this.signalPluginDeactived = new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_0__.HSCore.Util.Signal(this),
        this.plugins = {
        },
    this._pluginClassByType = new Map,
    this.context = {

        app: e
    },
this._loadingPlugins = [],
this._preloaders = {
},
this._loadedUrlScripts = [],
this._dynamicPluginConfig = [],
this._loadedPlugins = {
}
}
_init() {

    gPluginMap.forEach((({

        pluginClass: e,
        preloader: t
    }, i) => {

    this.registerPlugin(i, e, t)
}), this)
}
registerPlugin(e, t, i) {

    void 0   == =  this.plugins[e]  &&  (this.plugins[e] = null, t  &&  (this._pluginClassByType.set(e, t), i  &&  (this._preloaders[e] = i)))
}
unRegisterPlugin(e) {

    this.unload(e),
    this._pluginClassByType.delete(e),
    delete this._preloaders[e]
}
loadAll() {

    this._init();
    for (const e in this.plugins) e  &&  this.load(e);
    for (const e in this._loadedPlugins) e  &&  this.activate(e)
}
unloadAll() {

    for (const e in this.plugins) e  &&  this.unload(e)
}
getPlugin(e) {

    return this.plugins[e]
}
replacePlugin(e, t) {

    this._pluginClassByType.has(e)  &&  this._pluginClassByType.has(t)  &&  (this._pluginClassByType.set(e, this._pluginClassByType.get(t)), delete this.plugins[t])
}
load(type) {

    if (assert(type  &&  "string"  ==  typeof type, "Invalid type of plugin type."), this._loadingPlugins.includes(type)) return assert(!1, `loading plugin for another time: ${
        type
    }. is there a circular reference between plugins?`),
void assert(!1, `current loading plugins: [${
        this._loadingPlugins.join(", ")
    }]`);
if (null  ! ==   this.plugins[type]) return this.plugins[type];
this._loadingPlugins.push(type);
let PluginClass = this._pluginClassByType.get(type);
if (PluginClass  ||  (PluginClass = eval(type)), !PluginClass) return;
const plugin = new PluginClass;
if (assert(plugin instanceof _iplugin__WEBPACK_IMPORTED_MODULE_1__.J, 'all plugins should derived from "HSApp.Plugin.IPlugin" interface'), plugin.type = type, this.plugins[type] = plugin, plugin.onCreate(this.context), plugin.enable) {

    const e = {
    };
plugin.dependencies.forEach((t => {

    this._loadedPlugins[t]  &&  this._loadedPlugins[t].status  ! ==   PluginStatus.Loaded  &&  this.activate(t), e[t] = this.load(t)
}), this),
plugin.onActive(this.context, e),
this.signalPluginActived.dispatch({

    type,
    plugin
})
}
return this._loadingPlugins.xRemove(type),
this._loadedPlugins[type] = {

    plugin,
    status: PluginStatus.Loaded
},
plugin
}
unload(e) {

    const t = this.plugins[e];
    t  &&  (t.onDeactive(this.context), delete this.plugins[e], this.signalPluginDeactived.dispatch({

        type: e,
        plugin: t
    })),
this._loadedPlugins[e]  &&  (this._loadedPlugins[e].status = PluginStatus.UnLoaded)
}
getUrlPlugin(e, t) {

    return __awaiter(this, void 0, void 0, (function*() {

        if (!this._loadedUrlScripts.includes(t)  &&  (yield importModule(t), this._loadedUrlScripts.push(t), gPluginMap.has(e))) {

            const {

                pluginClass: t,
                preloader: i
            } = gPluginMap.get(e);
        return this.registerPlugin(e, t, i), i  &&  (yield i()), this.load(e)
    }
return this.plugins[e]
}))
}
getExternalPlugin(e, t) {

    return __awaiter(this, void 0, void 0, (function*() {

        const i = function(e, t) {

            return `http://localhost:80000/${
                e
            }_${
            t
        }.js`
}(e, t);
return this.getUrlPlugin(e, i)
}))
}
mergeDynamicPluginConfig(e) {

    Array.isArray(e) ? this._dynamicPluginConfig = [...this._dynamicPluginConfig,
        ...e] : console.warn(`插件配置必须是数组。plugin config should be an array.(dynamicPluginConfig: ${
        JSON.stringify(e)
    })`)
}
asyncLoad(pluginName) {

    assert(pluginName  &&  "string"  ==  typeof pluginName, `Invalid type of plugin type.(pluginName: ${
        pluginName
    })`);
const queryStrings = HSApp.Util.Url.getQueryStrings();
if (!pluginName  ||  "ihomeDecoration"  ! ==   queryStrings.env  &&  pluginName   == =  HSFPConstants.PluginType.BomIhomeDecoration) return Promise.resolve();
if (gPluginMap.get(pluginName)) return Promise.resolve();
if (this._loadedPlugins[pluginName]) return Promise.resolve(this._loadedPlugins[pluginName]);
const pluginConfig = this._dynamicPluginConfig.find((e => e.name   == =  pluginName));
if (!pluginConfig) throw new Error(`插件不存在。Plugin not exist.(pluginName: ${
    pluginName
})`);
let pluginClassPromise;
if (window.ihomePluginAdaptor  &&  window.ihomePluginAdaptor[pluginName]) pluginClassPromise = Promise.resolve(window.ihomePluginAdaptor[pluginName]);
else {

    const pluginWithSameUrl = this._dynamicPluginConfig.filter((e => e.url  &&  pluginConfig.url  &&  e.url.split("?")[0]   == =  pluginConfig.url.split("?")[0]  &&  e.name  ! ==   pluginConfig.name));
    if (pluginWithSameUrl.length > 0)
    for (let e = 0; e < pluginWithSameUrl.length; e++)
    if (this._loadedPlugins[pluginWithSameUrl[e].name]) {

        pluginClassPromise = this._loadedPlugins[pluginWithSameUrl[e].name].plugin.then((() => this._pluginClassByType.get(pluginConfig.name)));
        break
    }
if (!pluginClassPromise) {

    const app = HSApp.App.getApp();
    pluginClassPromise = NWTK.ajax.get(pluginConfig.url, {

        dataType: "html"
    }).then((pluginContext => {

    let PluginClass;
    try {

        PluginClass = eval(pluginContext)
    } catch (e) {

    console.error(e.message, e), app.errorLogger.push(`动态加载插件 ${
        pluginName
    }文件资源报错`, {

    errorStack: e.stack,
    description: pluginName + "动态加载插件文件资源报错: " + e.message,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/app/plugin/manager.js",
            functionName: "asyncLoad"
        }
}
}, {
})
}
return PluginClass  &&  !_iplugin__WEBPACK_IMPORTED_MODULE_1__.J.isPrototypeOf(PluginClass)  &&  (PluginClass = this._pluginClassByType.get(pluginConfig.name)), PluginClass  ||  "hsw.plugin.CustomizedProducts.Plugin"  ! ==   pluginConfig.name  ||  (PluginClass = this._pluginClassByType.get(pluginConfig.name)), PluginClass  ||  (PluginClass = eval(pluginConfig.name)), PluginClass
})).catch((e => {

console.error(e.message, e), "hsw.plugin.CustomizedProducts.Plugin"   == =  pluginName  &&  window.confirm("部分插件加载失败, 将会导致功能无法正常使用, 请刷新重试")  &&  window.location.reload(), app.errorLogger.push(`动态加载插件 ${
    pluginName
}文件资源报错`, {

errorStack: e.stack,
description: pluginName + "动态加载插件文件资源报错: " + e.message,
errorInfo: {

    info: e,
    path: {

        file: "homestyler-tools-web/web/app/plugin/manager.js",
        functionName: "asyncLoad"
    }
}
}, {
}), delete this.plugins[pluginConfig.name], delete this._loadedPlugins[pluginConfig.name]
}))
}
}
const pluginLoadingPromise = pluginClassPromise.then((e => {

    if (!e) return;
    const t = new e;
    if (!(t instanceof _iplugin__WEBPACK_IMPORTED_MODULE_1__.J)) throw new Error(`插件类型错误。all plugins should derived from "HSApp.Plugin.IPlugin" interface.(pluginName: ${
        pluginName
    })`);
return t.type = pluginConfig.name, this.plugins[pluginConfig.name] = t, Promise.resolve().then((() => t.onCreate(this.context))).then((() => {

    if (t.enable) return Promise.all(t.dependencies.map((e => this.asyncLoad(e))))
})).then((() => (this._loadedPlugins[pluginConfig.name].plugin = t, this._loadedPlugins[pluginConfig.name].status = -1, t))).catch((e => {

console.error(e.message, e), HSApp.App.getApp().errorLogger.push("oncreate或依赖项的asyncLoad报错", {

    errorStack: e.stack,
    description: "oncreate或依赖项的asyncLoad报错: " + e.message,
    errorInfo: {

        info: e,
        path: {

            file: "homestyler-tools-web/web/app/plugin/manager.js",
            functionName: "pluginLoadingPromise"
        }
}
}, {
}), delete this.plugins[pluginConfig.name], delete this._loadedPlugins[pluginConfig.name]
}))
}));
return pluginLoadingPromise  &&  (this._loadedPlugins[pluginConfig.name] = {

    plugin: pluginLoadingPromise,
    status: 0
}),
pluginLoadingPromise  ||  Promise.resolve()
}
activate(e) {

    assert(e  &&  "string"  ==  typeof e, `Invalid type of plugin type.(pluginName: ${
        e
    })`);
const t = this._loadedPlugins[e];
if (!t  ||  t.status   == =  PluginStatus.Loading) throw new Error(`插件未加载完成。plugin not loaded.(pluginName: ${
    e
})`);
if (t.status   == =  PluginStatus.Loaded) return;
const i = t.plugin;
if (i.enable) {

    const t = i.dependencies.reduce(((t, i) => {

        if (!this._loadedPlugins[i]) {

            if (!gPluginMap.get(i)) throw new Error(`插件依赖错误。Dependent plugin does not exist.(pluginName: ${
                e
            };
        dependentPluginName: ${
            i
        })`);
    this.load(i)
}
return t[i] = this._loadedPlugins[i].plugin, t
}), {
});
i.onActive(this.context, t),
this.signalPluginActived.dispatch({

    type: e,
    plugin: i
}),
this._loadedPlugins[e].status = PluginStatus.Loaded
}
}
}

function importModule(e) {

    return new Promise(((t, i) => {

        const n = `$importModule$${
            Math.random().toString(32).slice(2)
        }`,
    s = document.createElement("script"),
    o = () => {

        delete window[n], s.onerror = null, s.onload = null, s.remove(), URL.revokeObjectURL(s.src), s.src = ""
    };
s.defer = !0, s.type = "module", s.onerror = () => {

    i(new Error(`Failed to import: ${
        e
    }`)), o()
}, s.onload = () => {

t(window[n]), o()
};
const r = function(e) {

    const t = document.createElement("a");
    return t.setAttribute("href", e), t.cloneNode(!1).href
}(e),
a = new Blob([`import * as m from "${
        r
    }";
window.${
    n
} = m;
`], {

type: "text/javascript"
});
s.src = URL.createObjectURL(a), document.head.appendChild(s)
}))
}
}
