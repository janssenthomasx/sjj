/**
 * Module: module_554660
 * Original ID: 554660
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(518193),
    u = n(304067);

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

                name: "size limit",
                description: "size limit plugin",
                dependencies: [HSFPConstants.PluginType.ContextualTools]
            }])).handler = void 0,
    e.handler = new u.Handler,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this.handler.init({

                context: e,
                dependencies: t
            })
    }
}, {

key: "onDeactive",
value: function() {
}
}])
}(c.HSApp.Plugin.IPlugin);
c.HSApp.App.getApp().pluginManager.registerPlugin(HSFPConstants.PluginType.SizeLimitPlugin, g)
}
