/**
 * Module: module_549577
 * Original ID: 549577
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(690294)),
    u = n(721268);

    function c(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
f = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = c(this, t, [{

                name: "kitchen obstacle",
                description: "process obstacles in kitchen",
                dependencies: [p.WallDecoration, p.ContextualTools, p.PropertyBar, p.Catalog, p.CustomizedModeling, p.MaterialImage, "hsw.plugin.WallMolding.Plugin", p.LeftMenu, p.RightMenu]
            }]))._handler = new u.Handler,
    e
}
return (0, l.default)(t, e),
(0, r.default)(t, [{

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
HSApp.Plugin.registerPlugin(p.KitchenObstacle, f)
}
