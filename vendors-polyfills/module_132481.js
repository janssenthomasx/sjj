/**
 * Module: module_132481
 * Original ID: 132481
 */

(e, n, t) => {

    var r = t(194243),
    a = t(474213),
    o = t(948496),
    i = t(742706),
    l = t(920174),
    c = t(848794),
    s = t(268485),
    u = t(862730),
    d = t(163782),
    f = t(232250),
    p = t(126348),
    m = TypeError,
    h = function(e, n) {

        this.stopped = e,
        this.result = n
    },
b = h.prototype;
e.exports = function(e, n, t) {

    var g,
    v,
    y,
    w,
    x,
    k,
    O,
    E = t  &&  t.that,
    C = !(!t  ||  !t.AS_ENTRIES),
    P = !(!t  ||  !t.IS_RECORD),
    _ = !(!t  ||  !t.IS_ITERATOR),
    M = !(!t  ||  !t.INTERRUPTED),
    j = a(n, E),
    S = function(e) {

        return g  &&  p(g, "normal", e),
        new h(!0, e)
    },
N = function(e) {

    return C ? (i(e), M ? j(e[0], e[1], S) : j(e[0], e[1])) : M ? j(e, S) : j(e)
};
if (P) g = e.iterator;
else if (_) g = e;
else {

    if (!(v = f(e))) throw m(l(e) + " is not iterable");
    if (c(v)) {

        for (y = 0, w = s(e); w > y; y++)
        if ((x = N(e[y]))  &&  u(b, x)) return x;
        return new h(!1)
    }
g = d(e, v)
}
for (k = P ? e.next : g.next; !(O = o(k, g)).done;) {

    try {

        x = N(O.value)
    } catch (e) {

    p(g, "throw", e)
}
if ("object"  ==  r(x)  &&  x  &&  u(b, x)) return x
}
return new h(!1)
}
}
