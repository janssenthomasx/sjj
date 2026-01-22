/**
 * Module: module_632185
 * Original ID: 632185
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(690294)),
    u = a(n(508198));

    function c(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = c(this, t, [{

                name: "Performance Optimizer plugin",
                description: "optimize performance when working under 2d view.",
                dependencies: [HSFPConstants.PluginType.ContextualTools]
            }]))._handler = new u.default,
    e
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            n.cmdManager;
            this._localStorage = new HSApp.Util.Storage("hsw.plugin.performanceoptimizer"), this._handler.init(n, t, this._localStorage)
        }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.performanceoptimizer.Plugin", p)
}
