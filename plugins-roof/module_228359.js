/**
 * Module: module_228359
 * Original ID: 228359
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = n(518193),
    c = n(350938),
    d = n(378394);

    function p(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = p(this, t, [{

                name: "outdoor drawing",
                description: "",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.PageHeader]
            }]))._handler = void 0,
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler = new c.Handler, this._handler.init(e.app, t)
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "enterOutdoorDrawing",
value: function() {

    var e = u.HSApp.App.getApp().floorplan.scene.rootLayer;
    this._handler.enterEnvironment(e)
}
}, {

key: "exitOutdoorDrawing",
value: function() {

    this._handler.exitEnvironment()
}
}, {

key: "couldDeleteOutdoorFace",
value: function(e) {

    return d.OutdoorDrawingUtil.couldDeleteOutdoorFace(e)
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.OutdoorDrawing, g)
}
