/**
 * Module: module_57129
 * Original ID: 57129
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = n(518193),
    u = n(944200),
    d = i(n(802748));

    function p(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var h = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t, [{

                name: "wall face assembly",
                description: "Process wall face assemble commands and its gizmos.",
                dependencies: [HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.ContentMaterialReplace, HSFPConstants.PluginType.ContentManipulation, HSFPConstants.PluginType.ParametricOpening, "hsw.plugin.openingpocket.Plugin"]
            }]))._handler = void 0,
    e._handler = new d.default,
    e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init({

                dependencies: t,
                context: e
            })
    }
}, {

key: "getWallFaceAssemblyUtil",
value: function() {

    return u.WallFaceAssemblyUtil
}
}, {

key: "uploadAssembly",
value: function(e) {

    this._handler.uploadWallFaceAssembly(e)
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.App.getApp().pluginManager.registerPlugin(HSFPConstants.PluginType.WallFaceAssembly, h)
}
