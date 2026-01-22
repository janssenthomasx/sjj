/**
 * Module: module_906457
 * Original ID: 906457
 */

(e, n, t) => {

    "use strict";
    var r = t(14709),
    a = t(948496),
    o = t(700846),
    i = t(702695),
    l = t(170452),
    c = t(880591),
    s = t(711282),
    u = t(260934),
    d = t(823986),
    f = t(716176),
    p = t(116605),
    m = t(446898),
    h = t(684964),
    b = t(253722),
    g = i.PROPER,
    v = i.CONFIGURABLE,
    y = b.IteratorPrototype,
    w = b.BUGGY_SAFARI_ITERATORS,
    x = m("iterator"),
    k = "keys",
    O = "values",
    E = "entries",
    C = function() {

        return this
    };
e.exports = function(e, n, t, i, m, b, P) {

    c(t, n, i);
    var _,
    M,
    j,
    S = function(e) {

        if (e   == =  m  &&  R) return R;
        if (!w  &&  e in T) return T[e];
        switch (e) {

            case k:
            case O:
            case E:
            return function() {

                return new t(this, e)
            }
    }
return function() {

    return new t(this)
}
},
N = n + " Iterator",
I = !1,
T = e.prototype,
D = T[x]  ||  T["@@iterator"]  ||  m  &&  T[m],
R = !w  &&  D  ||  S(m),
z = "Array"  ==  n  &&  T.entries  ||  D;
if (z  &&  (_ = s(z.call(new e)))  ! ==   Object.prototype  &&  _.next  &&  (o  ||  s(_)   == =  y  ||  (u ? u(_, y) : l(_[x])  ||  p(_, x, C)), d(_, N, !0, !0), o  &&  (h[N] = C)), g  &&  m  ==  O  &&  D  &&  D.name  ! ==   O  &&  (!o  &&  v ? f(T, "name", O) : (I = !0, R = function() {

    return a(D, this)
})), m)
if (M = {

    values: S(O),
    keys: b ? R : S(k),
    entries: S(E)
}, P)
for (j in M)(w  ||  I  ||  !(j in T))  &&  p(T, j, M[j]);
else r({

    target: n,
    proto: !0,
    forced: w  ||  I
}, M);
return o  &&  !P  ||  T[x]   == =  R  ||  p(T, x, R, {

    name: m
}),
h[n] = R,
M
}
}
