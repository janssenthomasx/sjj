/**
 * Module: module_270509
 * Original ID: 270509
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
    u = n(518193),
    d = n(367441);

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

                name: "T3dCapture Plugin",
                description: "WebT3D Offscreen Capture",
                dependencies: []
            }]))._capture = new u.HSApp.View.T3d.Render.T3dCapture(d.App.Instance),
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var o, a, i, r, c;
            (o = t, a = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e, n])
    }
}, {

key: "update",
value: function(e, t, n, o, a, i, r, l) {

    this._capture  ||  (this._capture = new u.HSApp.View.T3d.Render.T3dCapture(d.App.Instance)), this._capture.update(e, t, n, o, a, i, r, l)
}
}, {

key: "finish",
value: function() {

    this._capture  &&  (this._capture.finish(), this._capture = null)
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.T3dCapture, m)
}
