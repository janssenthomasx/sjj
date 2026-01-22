/**
 * Module: module_815524
 * Original ID: 815524
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(684190)),
    a = i(n(999944)),
    r = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    c = i(n(690294)),
    u = n(278175);

    function d(e, t, n) {

        return t = (0, s.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var h = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = d(this, t, [{

                name: "Mirror plugin",
                description: "Mirror floorplan",
                dependencies: [HSFPConstants.PluginType.Toolbar]
            }]))._handler = new u.Handler,
    e
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, o, a, r, c;
            (i = t, o = "onActive", a = this, r = 3, c = (0, l.default)((0, s.default)(1 & r ? i.prototype : i), o, a), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(a, e)
            } : c)([e]), this._handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "mirrorfloorplan",
value: function(e, t) {

    this._handler._mirrorfloorplan(e, t)
}
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.FloorplanMirror, h)
}
