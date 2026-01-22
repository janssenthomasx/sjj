/**
 * Module: module_200998
 * Original ID: 200998
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(999944)),
a = i(n(684190)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(626776));

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, i, o) {

        var r;
        return (0, a.default)(this, t),
        (r = u(this, t, [e, n, i])).addChildGizmo(new c.default(e, n, i, o)),
        r
    }
return (0, l.default)(t, e),
(0, o.default)(t)
}(HSApp.View.Base.Gizmo)
}
