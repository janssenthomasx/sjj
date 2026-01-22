/**
 * Module: module_334586
 * Original ID: 334586
 */

(e, n, t) => {

    var r = t(92617),
    a = t(679594),
    o = t(170452),
    i = t(357142),
    l = t(738380),
    c = t(720045),
    s = function() {
    },
u = [],
d = l("Reflect", "construct"),
f = /^\s*(?:class|function)\b/,
p = r(f.exec),
m = !f.exec(s),
h = function(e) {

    if (!o(e)) return !1;
    try {

        return d(s, u, e),
        !0
    } catch (e) {

    return !1
}
},
b = function(e) {

    if (!o(e)) return !1;
    switch (i(e)) {

        case "AsyncFunction":
        case "GeneratorFunction":
        case "AsyncGeneratorFunction":
        return !1
    }
try {

    return m  ||  !!p(f, c(e))
} catch (e) {

return !0
}
};
b.sham = !0,
e.exports = !d  ||  a((function() {

    var e;
    return h(h.call)  ||  !h(Object)  ||  !h((function() {

        e = !0
    }))  ||  e
})) ? b : h
}
