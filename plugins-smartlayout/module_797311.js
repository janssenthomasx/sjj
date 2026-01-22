/**
 * Module: module_797311
 * Original ID: 797311
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(592136)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(286787)),
d = o(n(294474)),
p = ["name"];

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n) {

        var o;
        (0, i.default)(this, t);
        var r = e.name,
        l = (0, a.default)(e, p);
        return (o = g(this, t, [r, n])).setData(l),
        o
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "type",
        get: function() {

            return d.default.divider
        }
}])
}(u.default)
}
