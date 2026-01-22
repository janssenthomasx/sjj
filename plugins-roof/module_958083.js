/**
 * Module: module_958083
 * Original ID: 958083
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(796219)),
    o = a(n(751224)),
    i = a(n(684190)),
    s = a(n(999944)),
    l = a(n(126007)),
    u = a(n(474653)),
    c = a(n(690294)),
    d = n(518193),
    p = n(499231);

    function f(e, t, n) {

        return t = (0, u.default)(t),
        (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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
var h = function(e) {

    function t() {

        return (0, i.default)(this, t),
        f(this, t, [{

                name: "open local design plugin",
                description: "open local design in order to clone and save design to server"
            }])
}
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "openLocalDesign",
        value: (n = (0, o.default)(r.default.mark((function e(t) {

            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.next = 1, (0, p.loadUniversalDesignJson)(t);
                    case 1:
                    case "end":
                    return e.stop()
                }
        }), e)
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n
}(d.HSApp.Plugin.IPlugin);
d.HSApp.Plugin.registerPlugin("hsw.plugin.openlocaldesign.Plugin", h, (function() {
}))
}
