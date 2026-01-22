/**
 * Module: module_28243
 * Original ID: 28243
 */

(e, t, a) => {

    "use strict";
    var n,
    r = a(283673),
    o = r(a(684190)),
    i = r(a(999944)),
    l = r(a(126007)),
    c = r(a(474653)),
    s = r(a(713688)),
    u = r(a(690294)),
    d = r(a(682739)),
    p = a(787356);

    function f(e, t, a) {

        return t = (0, c.default)(t),
        (0, l.default)(e, m() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
    }

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var g = function() {

    return n ? Promise.resolve(n) : (n = new p.PromiseWrapper(new d.default)).postMessage({

        method: "load"
    }).then((function(e) {

    return n
})).catch((function(e) {

throw n = void 0, e
}))
},
h = function(e) {

    function t() {

        return (0, o.default)(this, t),
        f(this, t, [{

                name: "3D Modeler Plugin",
                description: "3D Modeler related function supports",
                dependencies: []
            }])
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            var a, n, r, o, i;
            (a = t, n = "onActive", r = this, o = 3, i = (0, s.default)((0, c.default)(1 & o ? a.prototype : a), n, r), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(r, e)
            } : i)([e])
    }
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.3dmodeler.Plugin", h, (function() {

    return a.g.getModeler = g, Promise.resolve()
}))
}
