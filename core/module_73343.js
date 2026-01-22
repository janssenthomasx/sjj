/**
 * Module: module_73343
 * Original ID: 73343
 */

(e, t, o) => {

    "use strict";
    var i = o(79227),
    n = o(47730),
    r = o(28808),
    a = o(45193),
    s = o(52530),
    l = o(54421),
    c = o(8812),
    d = o(7712),
    h = o(28816),
    u = o(71154),
    g = o(13327),
    p = o(46976),
    f = o(70598),
    m = o(30036),
    y = a.PROPER,
    _ = a.CONFIGURABLE,
    C = m.IteratorPrototype,
    S = m.BUGGY_SAFARI_ITERATORS,
    P = p("iterator"),
    E = "keys",
    M = "values",
    v = "entries",
    b = function () {

        return this
    };
e.exports = function (e, t, o, a, p, m, T) {

    l(o, t, a);
    var x,
    I,
    w,
    D = function (e) {

        if (e   == =  p  &&  R) return R;
        if (!S  &&  e in L) return L[e];
        switch (e) {

            case E:
            case M:
            case v:
            return function () {

                return new o(this, e)
            }
    }
return function () {

    return new o(this)
}
},
H = t + " Iterator",
O = !1,
L = e.prototype,
F = L[P]  ||  L["@@iterator"]  ||  p  &&  L[p],
R = !S  &&  F  ||  D(p),
A = "Array"  ==  t  &&  L.entries  ||  F;
if (A  &&  (x = c(A.call(new e)))  ! ==   Object.prototype  &&  x.next  &&  (r  ||  c(x)   == =  C  ||  (d ? d(x, C) : s(x[P])  ||  g(x, P, b)), h(x, H, !0, !0), r  &&  (f[H] = b)), y  &&  p  ==  M  &&  F  &&  F.name  ! ==   M  &&  (!r  &&  _ ? u(L, "name", M) : (O = !0, R = function () {

    return n(F, this)
})), p)
if (I = {

    values: D(M),
    keys: m ? R : D(E),
    entries: D(v)
}, T)
for (w in I) (S  ||  O  ||  !(w in L))  &&  g(L, w, I[w]);
else i({

    target: t,
    proto: !0,
    forced: S  ||  O
}, I);
return r  &&  !T  ||  L[P]   == =  R  ||  g(L, P, R, {

    name: p
}),
f[t] = R,
I
}
}
