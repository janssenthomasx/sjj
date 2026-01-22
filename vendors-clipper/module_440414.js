/**
 * Module: module_440414
 * Original ID: 440414
 */

(A, t, e) => {

    var r = e(100156),
    n = e(242017),
    i = e(351504);
    A.exports = function(A, t, e, o, a, g) {

        var I = 1 & e,
        s = A.length,
        u = t.length;
        if (s  !=  u  &&  !(I  &&  u > s)) return !1;
        var C = g.get(A),
        f = g.get(t);
        if (C  &&  f) return C  ==  t  &&  f  ==  A;
        var c = -1,
        l = !0,
        B = 2 & e ? new r : void 0;
        for (g.set(A, t), g.set(t, A); ++c < s;) {

            var Q = A[c],
            E = t[c];
            if (o) var h = I ? o(E, Q, c, t, A, g) : o(Q, E, c, A, t, g);
            if (void 0  ! ==   h) {

                if (h) continue;
                l = !1;
                break
            }
        if (B) {

            if (!n(t, (function(A, t) {

                if (!i(B, t)  &&  (Q   == =  A  ||  a(Q, A, e, o, g))) return B.push(t)
            }))) {

            l = !1;
            break
        }
} else if (Q  ! ==   E  &&  !a(Q, E, e, o, g)) {

l = !1;
break
}
}
return g.delete(A),
g.delete(t),
l
}
}
