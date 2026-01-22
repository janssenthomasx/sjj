/**
 * Module: module_86812
 * Original ID: 86812
 */

(e, t, o) => {

    var i,
    n,
    r,
    a = o(67711),
    s = o(81482),
    l = o(17029),
    c = o(71154),
    d = o(98324),
    h = o(65144),
    u = o(55570),
    g = o(92826),
    p = "Object already initialized",
    f = s.TypeError,
    m = s.WeakMap;
    if (a  ||  h.state) {

        var y = h.state  ||  (h.state = new m);
        y.get = y.get,
        y.has = y.has,
        y.set = y.set,
        i = function (e, t) {

            if (y.has(e)) throw f(p);
            return t.facade = e,
            y.set(e, t),
            t
        },
    n = function (e) {

        return y.get(e)  ||  {
        }
},
r = function (e) {

    return y.has(e)
}
} else {

var _ = u("state");
g[_] = !0,
i = function (e, t) {

    if (d(e, _)) throw f(p);
    return t.facade = e,
    c(e, _, t),
    t
},
n = function (e) {

    return d(e, _) ? e[_] : {
    }
},
r = function (e) {

    return d(e, _)
}
}
e.exports = {

    set: i,
    get: n,
    has: r,
    enforce: function (e) {

        return r(e) ? n(e) : i(e, {
        })
},
getterFor: function (e) {

    return function (t) {

        var o;
        if (!l(t)  ||  (o = n(t)).type  ! ==   e) throw f("Incompatible receiver, " + e + " required");
        return o
    }
}
}
}
