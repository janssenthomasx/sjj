/**
 * Module: module_596953
 * Original ID: 596953
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(324164));

    function u(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var p = HSFPConstants.PluginType,
g = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t, [{

                name: "roof obstacle",
                description: "process obstacles in roof",
                dependencies: [p.ContextualTools, p.PropertyBar, p.Catalog, p.MaterialImage, p.LeftMenu, p.RightMenu]
            }]))._handler = new c.default,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init(e, t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(p.RoofObstacle, g)
}
