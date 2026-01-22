/**
 * Module: module_494049
 * Original ID: 494049
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(713688)),
    c = i(n(690294)),
    u = n(360596);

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

                name: "ViewSwitch Plugin",
                description: "provide ViewSwitch for floorplan",
                dependencies: ["hsw.plugin.orbitview.orbitviewpopup.Plugin", HSFPConstants.PluginType.ContextualTools, "hsw.brand.ezhome.ysjjenv.Plugin"]
            }]))._handler = void 0,
    e._handler = new u.Handler,
    e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, a, o, r, c;
            (i = t, a = "onActive", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(o, e)
            } : c)([e]), this._handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "onViewChanged",
value: function() {

    this._handler._onViewChanged()
}
}, {

key: "show",
value: function() {

    this._handler.show()
}
}, {

key: "hide",
value: function() {

    this._handler.hide()
}
}, {

key: "switchActiveView",
value: function(e) {

    this._handler.switchActiveView(e)
}
}, {

key: "showAutoSwitchTip",
value: function(e) {

    this._handler.showAutoSwitchTip(e)
}
}, {

key: "storeViewMode",
value: function() {

    this._handler.storeViewMode()
}
}, {

key: "restoreViewMode",
value: function() {

    this._handler.restoreViewMode()
}
}, {

key: "switch3DView",
value: function(e, t) {

    this._handler.switch3DView(void 0, e, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ViewSwitch, g)
}
