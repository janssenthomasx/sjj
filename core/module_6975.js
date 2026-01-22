/**
 * Module: module_6975
 * Original ID: 6975
 */

(e, t, o) => {

    var i = o(7263),
    n = o(47730),
    r = o(77064),
    a = o(60056),
    s = o(96028),
    l = o(40087),
    c = o(6368),
    d = o(20756),
    h = o(74832),
    u = o(50002),
    g = TypeError,
    p = function (e, t) {

        this.stopped = e,
        this.result = t
    },
f = p.prototype;
e.exports = function (e, t, o) {

    var m,
    y,
    _,
    C,
    S,
    P,
    E,
    M = o  &&  o.that,
    v = !(!o  ||  !o.AS_ENTRIES),
    b = !(!o  ||  !o.IS_RECORD),
    T = !(!o  ||  !o.IS_ITERATOR),
    x = !(!o  ||  !o.INTERRUPTED),
    I = i(t, M),
    w = function (e) {

        return m  &&  u(m, "normal", e),
        new p(!0, e)
    },
D = function (e) {

    return v ? (r(e), x ? I(e[0], e[1], w) : I(e[0], e[1])) : x ? I(e, w) : I(e)
};
if (b) m = e.iterator;
else if (T) m = e;
else {

    if (!(y = h(e))) throw g(a(e) + " is not iterable");
    if (s(y)) {

        for (_ = 0, C = l(e); C > _; _++)
        if ((S = D(e[_]))  &&  c(f, S)) return S;
        return new p(!1)
    }
m = d(e, y)
}
for (P = b ? e.next : m.next; !(E = n(P, m)).done;) {

    try {

        S = D(E.value)
    } catch (e) {

    u(m, "throw", e)
}
if ("object"  ==  typeof S  &&  S  &&  c(f, S)) return S
}
return new p(!1)
}
}
