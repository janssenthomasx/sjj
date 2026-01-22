/**
 * Module: module_494562
 * Original ID: 494562
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = i(n(481281)),
    u = i(n(736760));

    function d(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "WallBoard Plugin",
                description: "add wallboard to a wall",
                dependencies: [HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.MaterialImage, "hsw.plugin.WallMolding.Plugin", HSFPConstants.PluginType.Ngmmixpaint]
            }]))._wp = new u.default,
    e
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.app = e.app, this._handler = new c.default(e.app, t), this._handler.init()
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "getWallBoardClipGraphicData",
value: function(e) {

    var t = [],
    n = [],
    i = HSApp.App.getApp();
    return this._wp.wallboradclip(!e  ||  e.isClipMeshData).then((function(a) {

        a.forEach((function(e) {

            i.geometryManager.convertUnit(e.objects, e.meshDefs), t = t.concat(e.meshDefs), n = n.concat(e.objects)
        }));
    var o = {

        meshDefs: t,
        objects: n
    };
return e  &&  e.isChangeMeshRef  &&  i.geometryManager._convertMeshRefToArray(o.objects, o.meshDefs), o
}))
}
}, {

key: "isWaistlineEnabled",
value: function() {

    return this._handler.waistlineEnabled
}
}, {

key: "isBaseboardEnabled",
value: function() {

    return this._handler.baseboardEnabled
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.wallboard.Plugin", g)
}
