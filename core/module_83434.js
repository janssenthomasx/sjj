/**
 * Module: module_83434
 * Original ID: 83434
 */

(e, t, o) => {

    "use strict";
    var i = o(63855),
    n = o(61259),
    r = o(47730),
    a = o(87524),
    s = o(547),
    l = o(32218),
    c = o(74774),
    d = o(13818),
    h = o(96346),
    u = Object.assign,
    g = Object.defineProperty,
    p = n([].concat);
    e.exports = !u  ||  a((function () {

        if (i  &&  1  ! ==   u({

            b: 1
        }, u(g({
    }, "a", {

    enumerable: !0,
    get: function () {

        g(this, "b", {

            value: 3,
            enumerable: !1
        })
}
}), {

b: 2
})).b) return !0;
var e = {
},
t = {
},
o = Symbol(),
n = "abcdefghijklmnopqrst";
return e[o] = 7, n.split("").forEach((function (e) {

    t[e] = e
})), 7  !=  u({
}, e)[o]  ||  s(u({
}, t)).join("")  !=  n
})) ? function (e, t) {

for (var o = d(e), n = arguments.length, a = 1, u = l.f, g = c.f; n > a;)
for (var f, m = h(arguments[a++]), y = u ? p(s(m), u(m)) : s(m), _ = y.length, C = 0; _ > C;) f = y[C++],
i  &&  !r(g, m, f)  ||  (o[f] = m[f]);
return o
} : u
}
