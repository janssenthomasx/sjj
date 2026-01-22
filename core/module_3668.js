/**
 * Module: module_3668
 * Original ID: 3668
 */

(e, t, o) => {

    var i = o(61259),
    n = o(87524),
    r = o(52530),
    a = o(56276),
    s = o(13270),
    l = o(94351),
    c = function () {

    },
d = [],
h = s("Reflect", "construct"),
u = /^\s*(?:class|function)\b/,
g = i(u.exec),
p = !u.exec(c),
f = function (e) {

    if (!r(e)) return !1;
    try {

        return h(c, d, e),
        !0
    } catch (e) {

    return !1
}
},
m = function (e) {

    if (!r(e)) return !1;
    switch (a(e)) {

        case "AsyncFunction":
        case "GeneratorFunction":
        case "AsyncGeneratorFunction":
        return !1
    }
try {

    return p  ||  !!g(u, l(e))
} catch (e) {

return !0
}
};
m.sham = !0,
e.exports = !h  ||  n((function () {

    var e;
    return f(f.call)  ||  !f(Object)  ||  !f((function () {

        e = !0
    }))  ||  e
})) ? m : f
}
