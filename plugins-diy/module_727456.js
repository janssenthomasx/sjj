/**
 * Module: module_727456
 * Original ID: 727456
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(690294)),
    c = a(n(413811));

    function d(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
var p = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = d(this, t, [{

                name: "Curtain plugin",
                description: "Curtain Plugin",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ResizeWidget]
            }]))._handler = new c.default,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init(e.app, t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Curtain, p)
}
