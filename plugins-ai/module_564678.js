/**
 * Module: module_564678
 * Original ID: 564678
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(999944)),
i = a(n(684190)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(730395));

function u(e, t, n) {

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
t.default = function(e) {

    function t() {

        return (0, i.default)(this, t),
        u(this, t)
    }
return (0, s.default)(t, e),
(0, o.default)(t)
}(c.default)
}
