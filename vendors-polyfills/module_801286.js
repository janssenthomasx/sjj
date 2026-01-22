/**
 * Module: module_801286
 * Original ID: 801286
 */

(e, n, t) => {

    var r,
    a,
    o,
    i = t(789905),
    l = t(339192),
    c = t(808535),
    s = t(716176),
    u = t(791914),
    d = t(497886),
    f = t(343792),
    p = t(624508),
    m = "Object already initialized",
    h = l.TypeError,
    b = l.WeakMap;
    if (i  ||  d.state) {

        var g = d.state  ||  (d.state = new b);
        g.get = g.get,
        g.has = g.has,
        g.set = g.set,
        r = function(e, n) {

            if (g.has(e)) throw h(m);
            return n.facade = e,
            g.set(e, n),
            n
        },
    a = function(e) {

        return g.get(e)  ||  {
        }
},
o = function(e) {

    return g.has(e)
}
} else {

var v = f("state");
p[v] = !0,
r = function(e, n) {

    if (u(e, v)) throw h(m);
    return n.facade = e,
    s(e, v, n),
    n
},
a = function(e) {

    return u(e, v) ? e[v] : {
    }
},
o = function(e) {

    return u(e, v)
}
}
e.exports = {

    set: r,
    get: a,
    has: o,
    enforce: function(e) {

        return o(e) ? a(e) : r(e, {
        })
},
getterFor: function(e) {

    return function(n) {

        var t;
        if (!c(n)  ||  (t = a(n)).type  ! ==   e) throw h("Incompatible receiver, " + e + " required");
        return t
    }
}
}
}
