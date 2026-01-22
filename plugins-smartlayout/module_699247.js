/**
 * Module: module_699247
 * Original ID: 699247
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(713688)),
    c = o(n(690294)),
    u = o(n(523014)),
    d = n(359718);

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
var m = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t, [{

                name: "Space Rebuild Plugin",
                description: "Simple space rebuild ability for supporting DWG export.",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.Persistence]
            }])).registerOnSaveOriginExtend = d.registerOnSaveOriginExtend,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var o, a, i, r, c;
            (o = t, a = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e]), this.signalSaveOriginDesign = new HSCore.Util.Signal(this), this._handler  ||  (this._handler = new u.default(n), this._handler.init())
    }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "diffWalls",
value: function() {

    return this._handler.diffWalls()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.SpaceRebuild, m)
}
