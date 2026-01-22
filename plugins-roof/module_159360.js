/**
 * Module: module_159360
 * Original ID: 159360
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(713688)),
    u = a(n(690294)),
    c = a(n(473363));

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var f = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = d(this, t, [{

                name: "Molding Brush Plugin",
                description: "Apply styles of a molding on another molding",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.LeftMenu]
            }]))._handler = new c.default,
    e
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, r, o, i, u;
            (a = t, r = "onActive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(o, e)
            } : u)([e]), this._handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "enterMoldingBrush",
value: function() {

    this._handler.enterMoldingBrush()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.MoldingBrush, f)
}
